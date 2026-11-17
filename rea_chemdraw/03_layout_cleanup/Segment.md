# 类反汇编规范：`Segment`

- **所属子系统**：`03_layout_cleanup`
- **二进制来源**：`CoreChemistry`
- **方法总数**：163

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Segment::RemoveDefiniteStereo()` | 1476 | Complex |
| `Segment::PurgeHeldStereo()` | 79 | Complex |
| `Segment::DoStereo(bool)` | 1549 | Complex |
| `Segment::LastChunkOf()` | 56 | Complex |
| `Segment::CopyOf(Segment const&)` | 63 | Complex |
| `Segment::DeleteAll()` | 16 | Medium |
| `Segment::operator=(Segment const&)` | 31 | Medium |
| `Segment::DeleteNode(LigandNode**, bool)` | 44 | Complex |
| `Segment::DeleteNode(LigandNode*, bool)` | 38 | Complex |
| `Segment::SplitSegment(LigandNode*)` | 26 | Medium |
| `Segment::~Segment()` | 18 | Medium |
| `Segment::MaybeExpandOnePrefix(LigandNode*, bool)` | 55 | Complex |
| `Segment::CountMulticycleAtoms(LigandNode*)` | 63 | Complex |
| `Segment::ReplaceWithNextLexName(LigandNode*)` | 78 | Complex |
| `Segment::InsertNodeAfter(LigandNode*, LigandNode*)` | 17 | Medium |
| `Segment::AppendSegment(Segment&)` | 36 | Complex |
| `Segment::PrependSegment(Segment&)` | 30 | Medium |
| `Segment::InsertNodeBefore(LigandNode*, LigandNode*)` | 20 | Medium |
| `Segment::AppendNode(LigandNode*)` | 25 | Medium |
| `Segment::~Segment()` | 19 | Medium |
| `Segment::BuildSugars()` | 7146 | Complex |
| `Segment::Segment(Segment const&)` | 27 | Medium |
| `Segment::FixEndingInos()` | 196 | Complex |
| `Segment::FixFalseOPFusers()` | 286 | Complex |
| `Segment::FixAminoAcidStereo(LigandNode*, LigandNode*)` | 620 | Complex |
| `Segment::FixAminoAcidTails()` | 1600 | Complex |
| `Segment::BuildNucleotides()` | 1064 | Complex |
| `Segment::ModifyNaturals()` | 1968 | Complex |
| `Segment::BuildCyanics()` | 486 | Complex |
| `Segment::CheckExacts()` | 78 | Complex |
| `Segment::FuseMultiChunks()` | 319 | Complex |
| `Segment::FindLongUnknowns()` | 716 | Complex |
| `Segment::LooksLikeRatio(LigandNode*, LigandNode*) const` | 62 | Complex |
| `Segment::IsFullyParsed()` | 57 | Complex |
| `Segment::ConsolidateAndedChunks(std::__1::vector<int, std::__1::allocator<int>> const&)` | 343 | Complex |
| `Segment::ConsolidateChunks(bool, bool)` | 251 | Complex |
| `Segment::MarkLeftoverRadicals()` | 777 | Complex |
| `Segment::DoCompoundWith()` | 585 | Complex |
| `Segment::DoPoly(LigandNode*, Segment&, Segment*)` | 1294 | Complex |
| `Segment::MaybeMergeIsotope(LigandNode*, LigandNode*, bool)` | 1265 | Complex |
| `Segment::DoPoly()` | 844 | Complex |
| `Segment::BuildSequences()` | 429 | Complex |
| `Segment::PrepIsotopes()` | 643 | Complex |
| `Segment::BuildHydroLocants()` | 33 | Complex |
| `Segment::FixPrimes()` | 1155 | Complex |
| `Segment::MaybeAttachAromHydros(LigandNode*, LigandNode*, LigandNode*)` | 55 | Complex |
| `Segment::BuildPhenanthrolines()` | 354 | Complex |
| `Segment::BuildCrowns()` | 585 | Complex |
| `Segment::BuildAcetins()` | 391 | Complex |
| `Segment::BuildOins()` | 501 | Complex |
| `Segment::MaybeRemoveNAlkanePrefix(LigandNode*, LigandNode*)` | 266 | Complex |
| `Segment::ReplaceThio()` | 597 | Complex |
| `Segment::DoLambda(LigandNode*, bool)` | 213 | Complex |
| `Segment::BuildToluene()` | 2194 | Complex |
| `Segment::BuildPrefixChains()` | 266 | Complex |
| `Segment::FixLoverAcids()` | 666 | Complex |
| `Segment::CheckHeterocyc()` | 738 | Complex |
| `Segment::FixAlkPrefixes()` | 944 | Complex |
| `Segment::DoTert()` | 256 | Complex |
| `Segment::AssignLabeledValences()` | 184 | Complex |
| `Segment::MakeCycles()` | 1284 | Complex |
| `Segment::MakeAcenes()` | 461 | Complex |
| `Segment::PrepQuinones()` | 724 | Complex |
| `Segment::MakeBenzos()` | 1225 | Complex |
| `Segment::MaybeMergeReplacementsForOneCore(LigandNode*)` | 252 | Complex |
| `Segment::DoOrthoPeri()` | 8511 | Complex |
| `Segment::BuildMethanos()` | 72 | Complex |
| `Segment::AttachMethanos()` | 1302 | Complex |
| `Segment::DoAromaticHydros()` | 124 | Complex |
| `Segment::MakeSpiros()` | 736 | Complex |
| `Segment::LinkSpiros()` | 1542 | Complex |
| `Segment::AttachAneIne()` | 132 | Complex |
| `Segment::ExpandSuffixPrefixes()` | 130 | Complex |
| `Segment::AttachReplacementChargegivers()` | 93 | Complex |
| `Segment::AttachChargegivers()` | 1493 | Complex |
| `Segment::DoReplacements()` | 1350 | Complex |
| `Segment::BuildOrganometallicAnions()` | 1107 | Complex |
| `Segment::ClassifyImines()` | 169 | Complex |
| `Segment::ClassifyBridgingImines()` | 50 | Complex |
| `Segment::CloseImides()` | 204 | Complex |
| `Segment::DoBasics()` | 92 | Complex |
| `Segment::FixSugarOrdinals()` | 435 | Complex |
| `Segment::RemoveSuffixes()` | 5392 | Complex |
| `Segment::DoYlenes()` | 1384 | Complex |
| `Segment::DoImines()` | 728 | Complex |
| `Segment::FixMetalCarbonyls()` | 213 | Complex |
| `Segment::FixInorganicIdos()` | 104 | Complex |
| `Segment::BuildAmines()` | 1010 | Complex |
| `Segment::MaybeAttachHydroRoots(LigandNode*)` | 372 | Complex |
| `Segment::ExpandPrefixes()` | 1180 | Complex |
| `Segment::MergeHydroGroups()` | 1742 | Complex |
| `Segment::AttachCounterions()` | 3618 | Complex |
| `Segment::AttachOxychlorides()` | 493 | Complex |
| `Segment::BuildGlycols()` | 853 | Complex |
| `Segment::ChainKetones()` | 76 | Complex |
| `Segment::ChainPeptides()` | 769 | Complex |
| `Segment::MergeLinkingChains()` | 2349 | Complex |
| `Segment::MergeGroups(bool)` | 4088 | Complex |
| `Segment::JoinEsters()` | 4102 | Complex |
| `Segment::AssignAzos()` | 424 | Complex |
| `Segment::MakeBridges()` | 2392 | Complex |
| `Segment::ExpandRingmults()` | 1018 | Complex |
| `Segment::RemoveInfixes()` | 4139 | Complex |
| `Segment::MergeCarbonylModifiers()` | 809 | Complex |
| `Segment::PrepCharges()` | 1774 | Complex |
| `Segment::MergeImplicitEsters()` | 2157 | Complex |
| `Segment::MergeStandaloneGroups()` | 2993 | Complex |
| `Segment::MergeSemiambigousGroups()` | 1036 | Complex |
| `Segment::MakeSimpleKetones()` | 325 | Complex |
| `Segment::ChainBridges()` | 218 | Complex |
| `Segment::PrepEthers()` | 607 | Complex |
| `Segment::PrepPeroxides()` | 67 | Complex |
| `Segment::PrepKetones()` | 394 | Complex |
| `Segment::ChargeInnerSalts()` | 321 | Complex |
| `Segment::PrepSalts()` | 1444 | Complex |
| `Segment::FixOlines(bool)` | 361 | Complex |
| `Segment::SetRadicals()` | 657 | Complex |
| `Segment::PrepPermult()` | 496 | Complex |
| `Segment::RemoveAlkaneNPrefixes()` | 178 | Complex |
| `Segment::JoinIons()` | 1582 | Complex |
| `Segment::NukeStopwords(bool)` | 740 | Complex |
| `Segment::RecognizeNotThisVersion(bool)` | 239 | Complex |
| `Segment::MergeAllAmbig(bool)` | 19 | Medium |
| `Segment::ConsolidateSpacedChunks()` | 840 | Complex |
| `Segment::AttachAcids()` | 9109 | Complex |
| `Segment::IsAllPrefixes(LigandNode*) const` | 14 | Medium |
| `Segment::FindPrevBeforeDelim(LigandNode*, char)` | 8 | Medium |
| `Segment::FindNextAfterDelim(LigandNode*, char)` | 8 | Medium |
| `Segment::FindPrevRoot(LigandNode*)` | 36 | Complex |
| `Segment::FindPrevRootOrInfix(LigandNode*)` | 38 | Complex |
| `Segment::FindPrevRootOrInfixOrPermult(LigandNode*)` | 51 | Complex |
| `Segment::FindNextRoot(LigandNode*, bool, bool)` | 39 | Complex |
| `Segment::FindNextAcid(LigandNode*)` | 34 | Complex |
| `Segment::FindNextAcidEnder(LigandNode*)` | 45 | Complex |
| `Segment::FindNextTypedChunk(LigandNode*, int, int)` | 10 | Medium |
| `Segment::FindPrevTypedChunk(LigandNode*, int)` | 7 | Medium |
| `Segment::FindPrevTypedChunk(LigandNode*, int, int)` | 10 | Medium |
| `Segment::FindNextTypedChunk(LigandNode*, int)` | 7 | Medium |
| `Segment::CountTypedChunks(LigandNode*, int)` | 15 | Medium |
| `Segment::FindPrevCation(LigandNode*)` | 17 | Medium |
| `Segment::FindPrevAnion(LigandNode*)` | 16 | Medium |
| `Segment::FindNextCation(LigandNode*)` | 17 | Medium |
| `Segment::FindNextAnion(LigandNode*)` | 16 | Medium |
| `Segment::FindStartOfNextRoot(LigandNode*)` | 122 | Complex |
| `Segment::FindLastRoot(LigandNode*)` | 157 | Complex |
| `Segment::FindNextSuffix(LigandNode*)` | 33 | Complex |
| `Segment::FindPriorNonOrdinal(LigandNode*, bool)` | 25 | Medium |
| `Segment::FindNextNonOrdinal(LigandNode*, bool)` | 32 | Medium |
| `Segment::FindPrevOrdinal(LigandNode*, LigandNode*, int)` | 368 | Complex |
| `Segment::CountPrevOrdinals(LigandNode*, bool, bool)` | 39 | Complex |
| `Segment::CheckPrevQuotedOrdinals(LigandNode*, LigandNode&, LigandNode&)` | 133 | Complex |
| `Segment::CheckPrevOrdinals(int, LigandNode*, nomToken&, int)` | 33 | Complex |
| `Segment::CheckPrevOrdinal(LigandNode*, nomToken&, int, bool)` | 289 | Complex |
| `Segment::CheckNextOrdinal(LigandNode*, nomToken&)` | 51 | Complex |
| `Segment::ConfirmOrdinals(LigandNode*, LigandNode*, LigandNode*)` | 100 | Complex |
| `Segment::ConfirmMinimumOrdinals(LigandNode*, LigandNode&, int, bool)` | 570 | Complex |
| `Segment::CountNextOrdinals(LigandNode*, bool)` | 18 | Medium |
| `Segment::CountPrevRoots(LigandNode*, int&, int&, int*, bool, LigandNode*, bool)` | 377 | Complex |
| `Segment::NumNodes()` | 9 | Medium |
| `Segment::IsBetween(LigandNode*, LigandNode*, LigandNode*)` | 8 | Medium |
| `Segment::MergeAmbig(LigandNode*, bool, bool)` | 1630 | Complex |
| `Segment::StashAmbigPre(LigandNode*, LigandNode**, int)` | 342 | Complex |
| `Segment::StashAmbigPost(LigandNode*, LigandNode**, int)` | 550 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Segment::AttachAcids()`

- **符号原名**：`__ZN7Segment11AttachAcidsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9109 行

```asm
0000000000472c08	stp	d13, d12, [sp, #-0x90]!
0000000000472c0c	stp	d11, d10, [sp, #0x10]
0000000000472c10	stp	d9, d8, [sp, #0x20]
0000000000472c14	stp	x28, x27, [sp, #0x30]
0000000000472c18	stp	x26, x25, [sp, #0x40]
0000000000472c1c	stp	x24, x23, [sp, #0x50]
0000000000472c20	stp	x22, x21, [sp, #0x60]
0000000000472c24	stp	x20, x19, [sp, #0x70]
0000000000472c28	stp	x29, x30, [sp, #0x80]
0000000000472c2c	add	x29, sp, #0x80
0000000000472c30	sub	sp, sp, #0x360
0000000000472c34	mov	x19, x0
0000000000472c38	adrp	x8, 1330 ; 0x9a4000
0000000000472c3c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000472c40	ldr	x8, [x8]
0000000000472c44	stur	x8, [x29, #-0x98]
0000000000472c48	add	x0, sp, #0x108
0000000000472c4c	mov	w1, #-0x1
0000000000472c50	bl	__ZN5ccSetC1Ei
0000000000472c54	ldr	x1, [x19, #0x8]
0000000000472c58	str	x1, [sp, #0x100]
0000000000472c5c	cbz	x1, 0x472cd4
0000000000472c60	ldr	w8, [x1, #0x34]
0000000000472c64	cmp	w8, #0x2b
0000000000472c68	b.ne	0x472ccc
0000000000472c6c	ldr	x8, [x1, #0x370]
0000000000472c70	cbz	x8, 0x472cb8
0000000000472c74	cbz	x8, 0x472ca4
0000000000472c78	ldr	w9, [x8, #0x30]
0000000000472c7c	cmp	w9, #0x1
0000000000472c80	ccmp	w9, #0x7, #0x4, ne
0000000000472c84	b.eq	0x472ca4
0000000000472c88	cmp	w9, #0x18
0000000000472c8c	b.eq	0x472cc8
0000000000472c90	mov	x0, x19
0000000000472c94	mov	x1, x8
0000000000472c98	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
0000000000472c9c	mov	x8, x0
0000000000472ca0	b	0x472c74
0000000000472ca4	ldr	x1, [sp, #0x100]
0000000000472ca8	mov	x0, x19
0000000000472cac	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
0000000000472cb0	mov	x1, x0
0000000000472cb4	b	0x472ccc
0000000000472cb8	mov	x0, x19
0000000000472cbc	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
0000000000472cc0	mov	x1, x0
0000000000472cc4	b	0x472ccc
0000000000472cc8	ldr	x1, [sp, #0x100]
0000000000472ccc	ldr	x1, [x1, #0x370]
0000000000472cd0	b	0x472c58
0000000000472cd4	mov	x0, x19
0000000000472cd8	bl	__ZN7Segment11LastChunkOfEv
0000000000472cdc	str	x0, [sp, #0x100]
0000000000472ce0	cbz	x0, 0x472e0c
0000000000472ce4	ldr	w8, [x0, #0x30]
0000000000472ce8	cmp	w8, #0x16
0000000000472cec	b.ne	0x472d04
0000000000472cf0	ldr	x20, [x0, #0x370]
0000000000472cf4	ldr	w8, [x0, #0x34]
0000000000472cf8	cmp	w8, #0x30
0000000000472cfc	ccmp	x20, #0x0, #0x4, eq
0000000000472d00	b.ne	0x472d10
0000000000472d04	ldr	x1, [sp, #0x100]
0000000000472d08	ldr	x0, [x1, #0x378]
0000000000472d0c	b	0x472cdc
0000000000472d10	ldr	w8, [x20, #0x34]
0000000000472d14	cmp	w8, #0x11
0000000000472d18	b.eq	0x472de4
0000000000472d1c	ldr	w8, [x20, #0x30]
0000000000472d20	cmp	w8, #0x18
0000000000472d24	b.ne	0x472d74
0000000000472d28	mov	x0, x20
0000000000472d2c	ldr	x8, [x0, #0x48]!
0000000000472d30	ldr	x8, [x8, #0x130]
0000000000472d34	blr	x8
0000000000472d38	cmp	w0, #0x1
0000000000472d3c	b.lt	0x472d04
0000000000472d40	ldr	x8, [x20, #0x128]
0000000000472d44	ldr	x8, [x8]
0000000000472d48	ldr	w8, [x8, #0x14]
0000000000472d4c	cmp	w8, #0x6
0000000000472d50	b.ne	0x472d04
0000000000472d54	str	wzr, [sp, #0xa0]
0000000000472d58	add	x2, sp, #0xa0
0000000000472d5c	mov	x0, x20
0000000000472d60	mov	w1, #0x6
0000000000472d64	bl	__ZN8nomToken10FindHeteroEiRKi
0000000000472d68	cmn	w0, #0x1
0000000000472d6c	b.eq	0x472d04
0000000000472d70	ldr	w8, [x20, #0x30]
0000000000472d74	cmp	w8, #0x16
0000000000472d78	b.ne	0x472de4
0000000000472d7c	ldr	w8, [x20, #0x34]
0000000000472d80	cmp	w8, #0x30
0000000000472d84	b.eq	0x472d04
0000000000472d88	ldr	x8, [x20, #0x370]
0000000000472d8c	cbz	x8, 0x472de4
0000000000472d90	ldr	w8, [x8, #0x30]
0000000000472d94	cmp	w8, #0x18
0000000000472d98	b.ne	0x472de4
0000000000472d9c	mov	x0, x20
0000000000472da0	ldr	x8, [x0, #0x48]!
0000000000472da4	ldr	x8, [x8, #0x130]
0000000000472da8	blr	x8
0000000000472dac	cmp	w0, #0x1
0000000000472db0	b.lt	0x472d04
0000000000472db4	ldr	x8, [x20, #0x128]
0000000000472db8	ldr	x8, [x8]
0000000000472dbc	ldr	w8, [x8, #0x14]
0000000000472dc0	cmp	w8, #0x6
0000000000472dc4	b.ne	0x472d04
0000000000472dc8	str	wzr, [sp, #0x2c0]
0000000000472dcc	add	x2, sp, #0x2c0
0000000000472dd0	mov	x0, x20
0000000000472dd4	mov	w1, #0x6
0000000000472dd8	bl	__ZN8nomToken10FindHeteroEiRKi
0000000000472ddc	cmn	w0, #0x1
0000000000472de0	b.eq	0x472d04
0000000000472de4	ldr	x1, [sp, #0x100]
0000000000472de8	ldr	x8, [x1, #0x378]
0000000000472dec	cbz	x8, 0x472dfc
0000000000472df0	ldr	w8, [x8, #0x30]
0000000000472df4	cmp	w8, #0x18
0000000000472df8	b.eq	0x472d08
0000000000472dfc	mov	x0, x19
0000000000472e00	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
0000000000472e04	mov	x1, x0
0000000000472e08	b	0x472d08
0000000000472e0c	ldr	x21, [x19, #0x8]
0000000000472e10	str	x21, [sp, #0x100]
0000000000472e14	cbz	x21, 0x473e54
0000000000472e18	add	x8, sp, #0x2c0
0000000000472e1c	add	x9, x8, #0x18
0000000000472e20	add	x8, sp, #0x260
0000000000472e24	add	x8, x8, #0x18
0000000000472e28	stp	x8, x9, [sp, #0x38]
0000000000472e2c	mov	w27, #0x6573
0000000000472e30	mov	w28, #0x6574
0000000000472e34	mov	w24, #0xa
0000000000472e38	adrp	x8, 1265 ; 0x963000
0000000000472e3c	ldr	d8, [x8, #0x8d8]
0000000000472e40	adrp	x8, 1365 ; 0x9c7000
0000000000472e44	add	x8, x8, #0x8d8
0000000000472e48	add	x25, x8, #0x10
0000000000472e4c	adrp	x8, 1361 ; 0x9c3000
0000000000472e50	add	x8, x8, #0xe10
0000000000472e54	add	x23, x8, #0x10
0000000000472e58	adrp	x8, 1267 ; 0x965000
0000000000472e5c	ldr	d9, [x8, #0xdd0]
0000000000472e60	adrp	x8, 1268 ; 0x966000
0000000000472e64	ldr	d10, [x8, #0x1f0]
0000000000472e68	ldr	w8, [x21, #0x30]
0000000000472e6c	cmp	w8, #0x11
0000000000472e70	b.eq	0x472eb0
0000000000472e74	cmp	w8, #0x18
0000000000472e78	b.ne	0x472f24
0000000000472e7c	mov	x0, x21
0000000000472e80	ldr	x8, [x0, #0x48]!
0000000000472e84	ldr	x8, [x8, #0x130]
0000000000472e88	blr	x8
0000000000472e8c	cmp	w0, #0x1
0000000000472e90	b.lt	0x472eb0
0000000000472e94	ldr	x8, [x21, #0x128]
0000000000472e98	ldr	x8, [x8]
0000000000472e9c	ldr	w8, [x8, #0x14]
0000000000472ea0	cmp	w8, #0x6
0000000000472ea4	b.ne	0x472eb0
0000000000472ea8	ldr	x21, [sp, #0x100]
0000000000472eac	b	0x472f20
0000000000472eb0	ldr	x21, [sp, #0x100]
0000000000472eb4	cbz	x21, 0x473758
0000000000472eb8	ldr	w8, [x21, #0x30]
0000000000472ebc	cmp	w8, #0x18
0000000000472ec0	b.ne	0x473588
0000000000472ec4	ldr	x21, [x21, #0x370]
0000000000472ec8	str	x21, [sp, #0x100]
0000000000472ecc	cbz	x21, 0x473758
0000000000472ed0	ldr	w8, [x21, #0x30]
0000000000472ed4	cmp	w8, #0x4
0000000000472ed8	b.ne	0x473574
0000000000472edc	ldr	w8, [x21, #0x34]
0000000000472ee0	cmp	w8, #0x10
0000000000472ee4	b.ne	0x473574
0000000000472ee8	ldr	x21, [x21, #0x370]
0000000000472eec	str	x21, [sp, #0x100]
0000000000472ef0	cbz	x21, 0x473758
0000000000472ef4	ldr	w8, [x21, #0x30]
0000000000472ef8	cmp	w8, #0x15
0000000000472efc	b.ne	0x473574
0000000000472f00	ldr	w8, [x21, #0x34]
0000000000472f04	cmp	w8, #0x83
0000000000472f08	b.ne	0x473574
0000000000472f0c	mov	x0, x19
0000000000472f10	mov	x1, x21
0000000000472f14	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
0000000000472f18	mov	x21, x0
0000000000472f1c	b	0x47356c
0000000000472f20	cbz	x21, 0x473758
0000000000472f24	ldr	w8, [x21, #0x30]
0000000000472f28	cmp	w8, #0x15
0000000000472f2c	b.ne	0x4736bc
0000000000472f30	ldr	w8, [x21, #0x34]
0000000000472f34	cmp	w8, #0x21
0000000000472f38	b.eq	0x4736bc
0000000000472f3c	cmp	w8, #0x2c
0000000000472f40	b.eq	0x4736bc
0000000000472f44	ldrb	w8, [x19, #0x31]
0000000000472f48	cbz	w8, 0x472f54
0000000000472f4c	mov	x22, #0x0
0000000000472f50	b	0x472f68
0000000000472f54	mov	x0, x21
0000000000472f58	mov	w1, #0x11
0000000000472f5c	bl	__ZN7Segment18FindPrevTypedChunkEP10LigandNodei
0000000000472f60	mov	x22, x0
0000000000472f64	ldr	x21, [sp, #0x100]
0000000000472f68	mov	x0, x21
0000000000472f6c	bl	__ZN7Segment19FindPrevRootOrInfixEP10LigandNode
0000000000472f70	mov	x20, x0
0000000000472f74	cbz	x0, 0x472f9c
0000000000472f78	ldr	w8, [x20, #0x30]
0000000000472f7c	cmp	w8, #0x18
0000000000472f80	b.ne	0x472f9c
0000000000472f84	mov	x26, #0x0
0000000000472f88	ldr	w8, [x20, #0x34]
0000000000472f8c	cmp	w8, #0x11
0000000000472f90	b.eq	0x473054
0000000000472f94	cbnz	x22, 0x472fa0
0000000000472f98	b	0x473054
0000000000472f9c	cbz	x22, 0x473050
0000000000472fa0	ldr	w8, [x22, #0x34]
0000000000472fa4	cmp	w8, #0x5
0000000000472fa8	b.eq	0x473050
0000000000472fac	cmp	w8, #0x1c
0000000000472fb0	b.ne	0x472fd8
0000000000472fb4	mov	x0, x22
0000000000472fb8	mov	w1, #0x11
0000000000472fbc	mov	w2, #0x1e
0000000000472fc0	bl	__ZN7Segment18FindPrevTypedChunkEP10LigandNodeii
0000000000472fc4	cbz	x0, 0x473000
0000000000472fc8	ldr	x8, [sp, #0x100]
0000000000472fcc	mov	w9, #0x20
0000000000472fd0	strb	w9, [x8, #0x380]
0000000000472fd4	mov	x22, x0
0000000000472fd8	ldr	w8, [x22, #0x34]
0000000000472fdc	cmp	w8, #0x1c
0000000000472fe0	b.ne	0x472ff8
0000000000472fe4	ldr	x8, [x22, #0x370]
0000000000472fe8	cbz	x8, 0x472ff8
0000000000472fec	ldrb	w9, [x8, #0x380]
; ... (truncated 8859 instructions)
```

### `Segment::DoOrthoPeri()`

- **符号原名**：`__ZN7Segment11DoOrthoPeriEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8511 行

```asm
000000000040cc34	stp	d9, d8, [sp, #-0x70]!
000000000040cc38	stp	x28, x27, [sp, #0x10]
000000000040cc3c	stp	x26, x25, [sp, #0x20]
000000000040cc40	stp	x24, x23, [sp, #0x30]
000000000040cc44	stp	x22, x21, [sp, #0x40]
000000000040cc48	stp	x20, x19, [sp, #0x50]
000000000040cc4c	stp	x29, x30, [sp, #0x60]
000000000040cc50	add	x29, sp, #0x60
000000000040cc54	sub	sp, sp, #0x400
000000000040cc58	str	x0, [sp, #0x58]
000000000040cc5c	add	x10, sp, #0x350
000000000040cc60	adrp	x8, 1432 ; 0x9a4000
000000000040cc64	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000040cc68	ldr	x8, [x8]
000000000040cc6c	add	x9, sp, #0x150
000000000040cc70	stur	x8, [x29, #-0x78]
000000000040cc74	add	x8, x9, #0x18
000000000040cc78	str	x8, [sp, #0x38]
000000000040cc7c	add	x8, sp, #0x90
000000000040cc80	add	x11, x8, #0x18
000000000040cc84	str	x11, [sp, #0x30]
000000000040cc88	add	x8, x8, #0x10
000000000040cc8c	str	x8, [sp, #0x60]
000000000040cc90	add	x8, x9, #0x10
000000000040cc94	str	x8, [sp, #0x50]
000000000040cc98	add	x8, x10, #0x10
000000000040cc9c	str	x8, [sp, #0x40]
000000000040cca0	adrp	x8, 1369 ; 0x965000
000000000040cca4	ldr	d8, [x8, #0xd98]
000000000040cca8	mov	w24, #0x1
000000000040ccac	adrp	x8, 1467 ; 0x9c7000
000000000040ccb0	add	x8, x8, #0x8d8
000000000040ccb4	add	x8, x8, #0x10
000000000040ccb8	str	x8, [sp, #0x28]
000000000040ccbc	adrp	x8, 1463 ; 0x9c3000
000000000040ccc0	add	x8, x8, #0xe10
000000000040ccc4	add	x8, x8, #0x10
000000000040ccc8	str	x8, [sp, #0x20]
000000000040cccc	mov	x26, #0x182
000000000040ccd0	movk	x26, #0x400, lsl #32
000000000040ccd4	ldr	x8, [sp, #0x58]
000000000040ccd8	ldr	x22, [x8, #0x8]
000000000040ccdc	cbz	x22, 0x40e2dc
000000000040cce0	mov	w23, #0x0
000000000040cce4	mov	w27, #0x0
000000000040cce8	ldr	w8, [x22, #0x30]
000000000040ccec	cmp	w8, #0x2c
000000000040ccf0	b.ne	0x40cf24
000000000040ccf4	ldr	x8, [x22, #0x378]
000000000040ccf8	cbz	x8, 0x40cd84
000000000040ccfc	ldr	w9, [x8, #0x30]
000000000040cd00	cmp	w9, #0x6
000000000040cd04	b.ne	0x40cd84
000000000040cd08	ldr	w8, [x8, #0x34]
000000000040cd0c	sub	w8, w8, #0x40
000000000040cd10	cmn	w8, #0x3
000000000040cd14	b.hi	0x40cd84
000000000040cd18	mov	x0, x22
000000000040cd1c	mov	w1, #0x0
000000000040cd20	bl	__ZN7Segment18FindNextNonOrdinalEP10LigandNodeb
000000000040cd24	cbz	x0, 0x40cd84
000000000040cd28	ldr	w8, [x0, #0x30]
000000000040cd2c	cmp	w8, #0x4
000000000040cd30	b.ne	0x40cd84
000000000040cd34	ldr	x8, [sp, #0x58]
000000000040cd38	ldr	x0, [x8, #0x10]
000000000040cd3c	mov	x1, x22
000000000040cd40	bl	__ZN7Lexicon17LookForNextLigandEPK8nomToken
000000000040cd44	cbz	x0, 0x40cf14
000000000040cd48	ldr	w8, [x0, #0x30]
000000000040cd4c	cmp	w8, #0x28
000000000040cd50	lsl	x8, x24, x8
000000000040cd54	mov	x9, #0x8
000000000040cd58	movk	x9, #0x100, lsl #16
000000000040cd5c	movk	x9, #0x1a0, lsl #32
000000000040cd60	and	x8, x8, x9
000000000040cd64	ccmp	x8, #0x0, #0x4, ls
000000000040cd68	b.eq	0x40cf08
000000000040cd6c	ldr	x19, [sp, #0x58]
000000000040cd70	mov	x0, x19
000000000040cd74	mov	x1, x22
000000000040cd78	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
000000000040cd7c	mov	x22, x0
000000000040cd80	b	0x40cf20
000000000040cd84	ldr	x28, [x22, #0x370]
000000000040cd88	cbz	x28, 0x40e2e4
000000000040cd8c	add	x9, x22, #0x370
000000000040cd90	mov	x21, x28
000000000040cd94	ldr	w8, [x21, #0x30]
000000000040cd98	cmp	w8, #0x2a
000000000040cd9c	b.hi	0x40cdd0
000000000040cda0	lsl	x10, x24, x8
000000000040cda4	tst	x10, x26
000000000040cda8	b.eq	0x40cdb8
000000000040cdac	ldr	x21, [x21, #0x370]
000000000040cdb0	cbnz	x21, 0x40cd94
000000000040cdb4	b	0x40cf28
000000000040cdb8	cmp	x8, #0x6
000000000040cdbc	b.ne	0x40cdd0
000000000040cdc0	ldr	w10, [x21, #0x34]
000000000040cdc4	sub	w10, w10, #0x40
000000000040cdc8	cmn	w10, #0x3
000000000040cdcc	b.ls	0x40cdac
000000000040cdd0	ldr	w10, [x21, #0x38]
000000000040cdd4	cmp	w10, #0x1
000000000040cdd8	b.gt	0x40cf28
000000000040cddc	ldr	x10, [x21, #0x378]
000000000040cde0	cbz	x10, 0x40ce00
000000000040cde4	ldr	w11, [x10, #0x30]
000000000040cde8	cmp	w11, #0x6
000000000040cdec	b.ne	0x40ce00
000000000040cdf0	ldr	w10, [x10, #0x34]
000000000040cdf4	sub	w10, w10, #0x40
000000000040cdf8	cmn	w10, #0x2
000000000040cdfc	b.lo	0x40cf28
000000000040ce00	ldr	w9, [x22, #0x34]
000000000040ce04	cmp	w9, #0xd
000000000040ce08	b.ne	0x40ce30
000000000040ce0c	mov	w8, #0x3
000000000040ce10	str	w8, [x22, #0x30]
000000000040ce14	ldr	x0, [sp, #0x58]
000000000040ce18	mov	x1, x22
000000000040ce1c	bl	__ZN7Segment32MaybeMergeReplacementsForOneCoreEP10LigandNode
000000000040ce20	mov	x22, x0
000000000040ce24	str	d8, [x0, #0x30]
000000000040ce28	ldr	x28, [x0, #0x370]
000000000040ce2c	ldr	w8, [x21, #0x30]
000000000040ce30	cmp	w8, #0x28
000000000040ce34	b.hi	0x40cf34
000000000040ce38	mov	w9, w8
000000000040ce3c	lsl	x9, x24, x9
000000000040ce40	mov	x10, #0x8
000000000040ce44	movk	x10, #0x100, lsl #16
000000000040ce48	movk	x10, #0x1a0, lsl #32
000000000040ce4c	tst	x9, x10
000000000040ce50	b.eq	0x40cf34
000000000040ce54	ldr	x8, [x21, #0x378]
000000000040ce58	cbz	x8, 0x40ce78
000000000040ce5c	ldr	w8, [x8, #0x30]
000000000040ce60	cmp	w8, #0x8
000000000040ce64	b.ne	0x40ce78
000000000040ce68	ldr	x0, [sp, #0x58]
000000000040ce6c	mov	x1, x21
000000000040ce70	bl	__ZN7Segment32MaybeMergeReplacementsForOneCoreEP10LigandNode
000000000040ce74	mov	x21, x0
000000000040ce78	ldr	w8, [x22, #0x34]
000000000040ce7c	str	w8, [sp, #0x68]
000000000040ce80	cmp	w8, #0x4b
000000000040ce84	cset	w20, eq
000000000040ce88	ldp	x9, x8, [x22, #0x128]
000000000040ce8c	sub	x8, x8, x9
000000000040ce90	lsr	x8, x8, #3
000000000040ce94	cmp	w8, #0x3
000000000040ce98	b.lt	0x40d070
000000000040ce9c	mov	x25, x22
000000000040cea0	ldr	x8, [x25, #0x48]!
000000000040cea4	ldr	x8, [x8, #0x130]
000000000040cea8	mov	x0, x25
000000000040ceac	blr	x8
000000000040ceb0	ldr	x8, [x25, #0xe0]
000000000040ceb4	cmp	w0, #0x1
000000000040ceb8	b.lt	0x40cecc
000000000040cebc	ldr	x9, [x8]
000000000040cec0	ldr	w9, [x9, #0x14]
000000000040cec4	cmp	w9, #0x6
000000000040cec8	b.eq	0x40d070
000000000040cecc	str	w20, [sp, #0x48]
000000000040ced0	ldr	x9, [x22, #0x130]
000000000040ced4	sub	x19, x9, x8
000000000040ced8	lsr	x20, x19, #3
000000000040cedc	cmp	w20, #0x1
000000000040cee0	b.lt	0x40cefc
000000000040cee4	ldr	x8, [x25]
000000000040cee8	ldr	x8, [x8, #0x130]
000000000040ceec	mov	x0, x25
000000000040cef0	blr	x8
000000000040cef4	cmp	w0, w20
000000000040cef8	b.ge	0x40cfb8
000000000040cefc	str	wzr, [sp, #0x70]
000000000040cf00	ldr	w20, [sp, #0x48]
000000000040cf04	b	0x40d074
000000000040cf08	ldr	w8, [x0, #0x34]
000000000040cf0c	cmp	w8, #0x47
000000000040cf10	b.eq	0x40cd6c
000000000040cf14	mov	w8, #0x3
000000000040cf18	str	w8, [x22, #0x30]
000000000040cf1c	ldr	x19, [sp, #0x58]
000000000040cf20	strb	w24, [x19, #0x30]
000000000040cf24	add	x9, x22, #0x370
000000000040cf28	ldr	x22, [x9]
000000000040cf2c	cbnz	x22, 0x40cce8
000000000040cf30	b	0x40e2e4
000000000040cf34	ldr	w9, [x21, #0x34]
000000000040cf38	cmp	w9, #0x47
000000000040cf3c	b.eq	0x40ce54
000000000040cf40	cmp	w8, #0x2c
000000000040cf44	b.eq	0x40ce54
000000000040cf48	cmp	w8, #0x14
000000000040cf4c	b.eq	0x40ce54
000000000040cf50	cmp	w8, #0x2c
000000000040cf54	b.ne	0x40cf68
000000000040cf58	cmp	w9, #0xd
000000000040cf5c	b.eq	0x40ce54
000000000040cf60	cmp	w9, #0x18
000000000040cf64	b.eq	0x40ce54
000000000040cf68	ldr	x8, [sp, #0x58]
000000000040cf6c	ldr	x0, [x8, #0x10]
000000000040cf70	mov	x1, x22
000000000040cf74	bl	__ZN7Lexicon17LookForNextLigandEPK8nomToken
000000000040cf78	cbz	x0, 0x40d1f0
000000000040cf7c	ldr	w8, [x0, #0x30]
000000000040cf80	cmp	w8, #0x28
000000000040cf84	b.hi	0x40d1e4
000000000040cf88	lsl	x8, x24, x8
000000000040cf8c	mov	x9, #0x8
000000000040cf90	movk	x9, #0x100, lsl #16
000000000040cf94	movk	x9, #0x1a0, lsl #32
000000000040cf98	tst	x8, x9
000000000040cf9c	b.eq	0x40d1e4
000000000040cfa0	ldr	x19, [sp, #0x58]
000000000040cfa4	mov	x0, x19
000000000040cfa8	mov	x1, x22
000000000040cfac	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
000000000040cfb0	mov	x22, x0
000000000040cfb4	b	0x40d200
000000000040cfb8	mov	w8, #-0x1
000000000040cfbc	add	x9, x8, x19, lsr #3
000000000040cfc0	ldr	x8, [x22, #0x128]
000000000040cfc4	ldr	x9, [x8, w9, uxtw #3]
000000000040cfc8	ldr	w9, [x9, #0x14]
000000000040cfcc	cmp	w9, #0x6
000000000040cfd0	ldr	w20, [sp, #0x48]
000000000040cfd4	b.ne	0x40d070
000000000040cfd8	ldr	x9, [x22, #0x130]
000000000040cfdc	sub	x8, x9, x8
000000000040cfe0	lsr	x8, x8, #3
000000000040cfe4	subs	w19, w8, #0x2
000000000040cfe8	b.lt	0x40d070
000000000040cfec	ldr	x8, [x25]
000000000040cff0	ldr	x8, [x8, #0x130]
000000000040cff4	mov	x0, x25
000000000040cff8	blr	x8
000000000040cffc	cmp	w0, w19
000000000040d000	b.le	0x40d070
000000000040d004	ldr	x8, [x22, #0x128]
000000000040d008	ldr	x9, [x8, w19, uxtw #3]
000000000040d00c	ldr	w9, [x9, #0x14]
000000000040d010	cmp	w9, #0x6
000000000040d014	b.ne	0x40d070
000000000040d018	ldr	x9, [x22, #0x130]
; ... (truncated 8261 instructions)
```

### `Segment::BuildSugars()`

- **符号原名**：`__ZN7Segment11BuildSugarsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7146 行

```asm
00000000003916dc	stp	d9, d8, [sp, #-0x70]!
00000000003916e0	stp	x28, x27, [sp, #0x10]
00000000003916e4	stp	x26, x25, [sp, #0x20]
00000000003916e8	stp	x24, x23, [sp, #0x30]
00000000003916ec	stp	x22, x21, [sp, #0x40]
00000000003916f0	stp	x20, x19, [sp, #0x50]
00000000003916f4	stp	x29, x30, [sp, #0x60]
00000000003916f8	add	x29, sp, #0x60
00000000003916fc	sub	sp, sp, #0x300
0000000000391700	adrp	x8, 1555 ; 0x9a4000
0000000000391704	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000391708	ldr	x8, [x8]
000000000039170c	stur	x8, [x29, #-0x78]
0000000000391710	ldr	x8, [x0, #0x8]
0000000000391714	str	x8, [sp, #0x1e0]
0000000000391718	cbz	x8, 0x3979cc
000000000039171c	mov	x19, x0
0000000000391720	add	x9, sp, #0x1f0
0000000000391724	add	x23, x9, #0x18
0000000000391728	sub	x9, x29, #0xb0
000000000039172c	add	x21, x9, #0x18
0000000000391730	sub	x9, x29, #0xe8
0000000000391734	add	x27, x9, #0x18
0000000000391738	add	x9, sp, #0x1a0
000000000039173c	add	x22, x9, #0x18
0000000000391740	adrp	x20, 1590 ; 0x9c7000
0000000000391744	add	x20, x20, #0x8d8
0000000000391748	add	x9, x20, #0x10
000000000039174c	str	x9, [sp, #0x20]
0000000000391750	adrp	x28, 1586 ; 0x9c3000
0000000000391754	add	x28, x28, #0xe10
0000000000391758	add	x9, x28, #0x10
000000000039175c	str	x9, [sp, #0x18]
0000000000391760	ldr	w9, [x8, #0x30]
0000000000391764	cmp	w9, #0x7
0000000000391768	ccmp	w9, #0x1, #0x4, ne
000000000039176c	b.ne	0x3920dc
0000000000391770	ldr	w9, [x8, #0x34]
0000000000391774	cmp	w9, #0x7b
0000000000391778	b.ne	0x3920dc
000000000039177c	ldr	x0, [x8, #0x378]
0000000000391780	cbz	x0, 0x3920dc
0000000000391784	ldr	x8, [x8, #0x370]
0000000000391788	cbz	x8, 0x3920dc
000000000039178c	bl	__ZNK8nomToken16IsNumericOrdinalEv
0000000000391790	cbz	w0, 0x3920dc
0000000000391794	ldr	x8, [sp, #0x1e0]
0000000000391798	ldr	x0, [x8, #0x370]
000000000039179c	bl	__ZNK8nomToken16IsNumericOrdinalEv
00000000003917a0	cbz	w0, 0x3920dc
00000000003917a4	ldr	x0, [sp, #0x1e0]
00000000003917a8	ldr	x8, [x0, #0x370]
00000000003917ac	ldr	x8, [x8, #0x370]
00000000003917b0	cbz	x8, 0x3920dc
00000000003917b4	mov	w1, #0x0
00000000003917b8	bl	__ZN7Segment18FindNextNonOrdinalEP10LigandNodeb
00000000003917bc	cbz	x0, 0x3917f4
00000000003917c0	mov	x24, x0
00000000003917c4	ldr	w8, [x0, #0x30]
00000000003917c8	cmp	w8, #0x3e
00000000003917cc	b.ne	0x3917f4
00000000003917d0	ldr	w8, [x24, #0x34]
00000000003917d4	cmp	w8, #0x7a
00000000003917d8	b.ne	0x3917f4
00000000003917dc	add	x1, sp, #0x1e0
00000000003917e0	mov	x0, x19
00000000003917e4	mov	w2, #0x1
00000000003917e8	bl	__ZN7Segment10DeleteNodeEPP10LigandNodeb
00000000003917ec	str	x24, [sp, #0x1e0]
00000000003917f0	b	0x3920dc
00000000003917f4	ldr	x8, [sp, #0x1e0]
00000000003917f8	ldr	x24, [x8, #0x370]
00000000003917fc	ldr	x1, [x24, #0x370]
0000000000391800	cbz	x1, 0x391858
0000000000391804	ldr	w8, [x1, #0x30]
0000000000391808	cmp	w8, #0x7
000000000039180c	ccmp	w8, #0x1, #0x4, ne
0000000000391810	b.ne	0x391858
0000000000391814	add	x8, x1, #0x18
0000000000391818	ldrsb	w9, [x1, #0x2f]
000000000039181c	tbnz	w9, #0x1f, 0x39182c
0000000000391820	cmp	w9, #0x1
0000000000391824	b.eq	0x39183c
0000000000391828	b	0x391858
000000000039182c	ldr	x9, [x1, #0x20]
0000000000391830	cmp	x9, #0x1
0000000000391834	b.ne	0x391858
0000000000391838	ldr	x8, [x8]
000000000039183c	ldrb	w8, [x8]
0000000000391840	cmp	w8, #0x6f
0000000000391844	b.ne	0x391858
0000000000391848	ldr	x0, [x1, #0x370]
000000000039184c	cbz	x0, 0x39185c
0000000000391850	bl	__ZNK8nomToken16IsNumericOrdinalEv
0000000000391854	tbz	w0, #0x0, 0x391c30
0000000000391858	mov	x1, x24
000000000039185c	ldr	x8, [sp, #0x1e0]
0000000000391860	ldr	x24, [x8, #0x378]
0000000000391864	ldr	x24, [x24, #0x378]
0000000000391868	cbz	x24, 0x391878
000000000039186c	ldrb	w8, [x24, #0x380]
0000000000391870	cmp	w8, #0x20
0000000000391874	b.ne	0x391864
0000000000391878	add	x8, sp, #0x1f0
000000000039187c	mov	x0, x19
0000000000391880	bl	__ZN7Segment12SplitSegmentEP10LigandNode
0000000000391884	add	x0, sp, #0x90
0000000000391888	add	x1, sp, #0x1f0
000000000039188c	bl	__ZN7SegmentC2ERKS_
0000000000391890	ldr	x8, [sp, #0x20]
0000000000391894	str	x8, [sp, #0x90]
0000000000391898	ldr	x8, [sp, #0x18]
000000000039189c	str	x8, [sp, #0x1f0]
00000000003918a0	stur	x23, [x29, #-0xb0]
00000000003918a4	sub	x0, x29, #0xb0
00000000003918a8	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003918ac	ldr	x8, [sp, #0x1e0]
00000000003918b0	ldr	x1, [x8, #0x378]
00000000003918b4	sub	x8, x29, #0xb0
00000000003918b8	mov	x0, x19
00000000003918bc	bl	__ZN7Segment12SplitSegmentEP10LigandNode
00000000003918c0	add	x0, sp, #0x1f0
00000000003918c4	sub	x1, x29, #0xb0
00000000003918c8	bl	__ZN7SegmentC2ERKS_
00000000003918cc	add	x8, x20, #0x10
00000000003918d0	str	x8, [sp, #0x1f0]
00000000003918d4	add	x8, x28, #0x10
00000000003918d8	stur	x8, [x29, #-0xb0]
00000000003918dc	stur	x21, [x29, #-0xe8]
00000000003918e0	sub	x0, x29, #0xe8
00000000003918e4	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003918e8	cbz	x24, 0x3918f4
00000000003918ec	ldr	x1, [x24, #0x378]
00000000003918f0	b	0x3918f8
00000000003918f4	mov	x1, #0x0
00000000003918f8	sub	x8, x29, #0xe8
00000000003918fc	mov	x0, x19
0000000000391900	bl	__ZN7Segment12SplitSegmentEP10LigandNode
0000000000391904	sub	x0, x29, #0xb0
0000000000391908	sub	x1, x29, #0xe8
000000000039190c	bl	__ZN7SegmentC2ERKS_
0000000000391910	add	x8, x20, #0x10
0000000000391914	stur	x8, [x29, #-0xb0]
0000000000391918	add	x8, x28, #0x10
000000000039191c	stur	x8, [x29, #-0xe8]
0000000000391920	str	x27, [sp, #0x1a0]
0000000000391924	add	x0, sp, #0x1a0
0000000000391928	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000039192c	ldr	x8, [sp, #0x98]
0000000000391930	cbz	x8, 0x391a20
0000000000391934	ldr	x24, [x8, #0x370]
0000000000391938	cbz	x24, 0x391a20
000000000039193c	ldr	x1, [x24, #0x378]
0000000000391940	cbz	x1, 0x391a24
0000000000391944	ldrb	w9, [x24, #0x380]
0000000000391948	ldr	w8, [x1, #0x30]
000000000039194c	cmp	w9, #0x20
0000000000391950	b.ne	0x391978
0000000000391954	cmp	w8, #0x11
0000000000391958	b.ne	0x391a24
000000000039195c	ldr	w8, [x1, #0x34]
0000000000391960	cmp	w8, #0x1e
0000000000391964	b.ne	0x391a24
0000000000391968	ldr	w8, [x1, #0x34]
000000000039196c	cmp	w8, #0x47
0000000000391970	b.eq	0x391a00
0000000000391974	b	0x391a18
0000000000391978	cmp	w8, #0x28
000000000039197c	b.hi	0x391968
0000000000391980	mov	w9, #0x1
0000000000391984	lsl	x9, x9, x8
0000000000391988	mov	x10, #0x8
000000000039198c	movk	x10, #0x100, lsl #16
0000000000391990	movk	x10, #0x1a0, lsl #32
0000000000391994	tst	x9, x10
0000000000391998	b.ne	0x391a00
000000000039199c	cmp	x8, #0x4
00000000003919a0	b.eq	0x3919b4
00000000003919a4	cmp	x8, #0x1d
00000000003919a8	b.ne	0x391968
00000000003919ac	mov	w9, #0x2d
00000000003919b0	b	0x3919b8
00000000003919b4	mov	w9, #0x10
00000000003919b8	ldr	w10, [x1, #0x34]
00000000003919bc	cmp	w10, w9
00000000003919c0	b.ne	0x3919dc
00000000003919c4	ldr	x9, [x1, #0x378]
00000000003919c8	cbz	x9, 0x3919dc
00000000003919cc	ldr	w9, [x9, #0x30]
00000000003919d0	orr	w9, w9, #0x4
00000000003919d4	cmp	w9, #0x3c
00000000003919d8	b.eq	0x391a24
00000000003919dc	cmp	w8, #0x28
00000000003919e0	mov	w9, #0x1
00000000003919e4	lsl	x8, x9, x8
00000000003919e8	mov	x9, #0x8
00000000003919ec	movk	x9, #0x100, lsl #16
00000000003919f0	movk	x9, #0x1a0, lsl #32
00000000003919f4	and	x8, x8, x9
00000000003919f8	ccmp	x8, #0x0, #0x4, ls
00000000003919fc	b.eq	0x391968
0000000000391a00	ldr	w8, [x1, #0x34]
0000000000391a04	cmp	w8, #0x65
0000000000391a08	b.ne	0x391a18
0000000000391a0c	mov	x0, x1
0000000000391a10	bl	__ZNK10LigandNode12HasAttachOutEv
0000000000391a14	cbnz	w0, 0x391c28
0000000000391a18	ldr	x24, [x24, #0x370]
0000000000391a1c	cbnz	x24, 0x39193c
0000000000391a20	mov	x1, #0x0
0000000000391a24	add	x8, sp, #0x1a0
0000000000391a28	add	x0, sp, #0x90
0000000000391a2c	bl	__ZN7Segment12SplitSegmentEP10LigandNode
0000000000391a30	sub	x0, x29, #0xe8
0000000000391a34	add	x1, sp, #0x1a0
0000000000391a38	bl	__ZN7SegmentC2ERKS_
0000000000391a3c	add	x8, x20, #0x10
0000000000391a40	stur	x8, [x29, #-0xe8]
0000000000391a44	add	x8, x28, #0x10
0000000000391a48	str	x8, [sp, #0x1a0]
0000000000391a4c	str	x22, [sp, #0x250]
0000000000391a50	add	x0, sp, #0x250
0000000000391a54	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000391a58	ldr	x8, [sp, #0x98]
0000000000391a5c	cbnz	x8, 0x391a6c
0000000000391a60	add	x0, sp, #0x90
0000000000391a64	sub	x1, x29, #0xe8
0000000000391a68	bl	__ZN7Segment13AppendSegmentERS_
0000000000391a6c	sub	x0, x29, #0xb0
0000000000391a70	mov	w1, #0x0
0000000000391a74	mov	w2, #0x0
0000000000391a78	bl	__ZN7Segment17ConsolidateChunksEbb
0000000000391a7c	add	x0, sp, #0x90
0000000000391a80	mov	w1, #0x0
0000000000391a84	mov	w2, #0x0
0000000000391a88	bl	__ZN7Segment17ConsolidateChunksEbb
0000000000391a8c	ldr	x8, [sp, #0x1f8]
0000000000391a90	str	x8, [sp, #0x1e0]
0000000000391a94	sub	x1, x29, #0xb0
0000000000391a98	mov	x0, x19
0000000000391a9c	bl	__ZN7Segment13AppendSegmentERS_
0000000000391aa0	add	x1, sp, #0x1f0
0000000000391aa4	mov	x0, x19
0000000000391aa8	bl	__ZN7Segment13AppendSegmentERS_
0000000000391aac	add	x1, sp, #0x90
0000000000391ab0	mov	x0, x19
0000000000391ab4	bl	__ZN7Segment13AppendSegmentERS_
0000000000391ab8	sub	x1, x29, #0xe8
0000000000391abc	mov	x0, x19
0000000000391ac0	bl	__ZN7Segment13AppendSegmentERS_
; ... (truncated 6896 instructions)
```

### `Segment::RemoveSuffixes()`

- **符号原名**：`__ZN7Segment14RemoveSuffixesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5392 行

```asm
000000000041e3d4	stp	d9, d8, [sp, #-0x70]!
000000000041e3d8	stp	x28, x27, [sp, #0x10]
000000000041e3dc	stp	x26, x25, [sp, #0x20]
000000000041e3e0	stp	x24, x23, [sp, #0x30]
000000000041e3e4	stp	x22, x21, [sp, #0x40]
000000000041e3e8	stp	x20, x19, [sp, #0x50]
000000000041e3ec	stp	x29, x30, [sp, #0x60]
000000000041e3f0	add	x29, sp, #0x60
000000000041e3f4	sub	sp, sp, #0x650
000000000041e3f8	adrp	x8, 1414 ; 0x9a4000
000000000041e3fc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000041e400	ldr	x8, [x8]
000000000041e404	stur	x8, [x29, #-0x78]
000000000041e408	ldr	x20, [x0, #0x8]
000000000041e40c	str	x20, [sp, #0x238]
000000000041e410	cbz	x20, 0x423280
000000000041e414	mov	x19, x0
000000000041e418	mov	w26, #0x1
000000000041e41c	mov	x27, #0x8
000000000041e420	movk	x27, #0x100, lsl #16
000000000041e424	movk	x27, #0x1a0, lsl #32
000000000041e428	adrp	x8, 1351 ; 0x965000
000000000041e42c	ldr	d8, [x8, #0xdb0]
000000000041e430	mov	x21, #0x82
000000000041e434	movk	x21, #0x800, lsl #32
000000000041e438	ldr	w8, [x20, #0x30]
000000000041e43c	cmp	w8, #0x4
000000000041e440	b.ne	0x41e4a0
000000000041e444	mov	x0, x20
000000000041e448	bl	__ZN7Segment19FindPrevRootOrInfixEP10LigandNode
000000000041e44c	cbz	x0, 0x423280
000000000041e450	mov	x22, x0
000000000041e454	bl	__ZNK10LigandNode12HasAttachOutEv
000000000041e458	cbz	w0, 0x41e47c
000000000041e45c	ldr	x8, [x22, #0x378]
000000000041e460	cbz	x8, 0x41e47c
000000000041e464	ldr	w9, [x8, #0x30]
000000000041e468	cmp	w9, #0x6
000000000041e46c	b.ne	0x41e47c
000000000041e470	ldr	w8, [x8, #0x34]
000000000041e474	cmp	w8, #0x3f
000000000041e478	b.eq	0x41e494
000000000041e47c	ldr	w8, [x22, #0x30]
000000000041e480	cmp	w8, #0x3
000000000041e484	b.ne	0x41e4b0
000000000041e488	ldr	w9, [x22, #0x34]
000000000041e48c	cmp	w9, #0x48
000000000041e490	b.ne	0x41e4b0
000000000041e494	ldr	x8, [sp, #0x238]
000000000041e498	ldr	x20, [x8, #0x370]
000000000041e49c	b	0x41e4a4
000000000041e4a0	ldr	x20, [x20, #0x370]
000000000041e4a4	str	x20, [sp, #0x238]
000000000041e4a8	cbnz	x20, 0x41e438
000000000041e4ac	b	0x423280
000000000041e4b0	ldr	x20, [sp, #0x238]
000000000041e4b4	ldr	x9, [x20, #0x378]
000000000041e4b8	cbz	x9, 0x41e4dc
000000000041e4bc	ldr	w9, [x9, #0x30]
000000000041e4c0	cmp	w9, #0x1d
000000000041e4c4	b.ne	0x41e4dc
000000000041e4c8	ldr	w9, [x20, #0x38]
000000000041e4cc	cmp	w9, #0x2
000000000041e4d0	b.ne	0x41e4dc
000000000041e4d4	str	d8, [x20, #0x30]
000000000041e4d8	b	0x41e4a8
000000000041e4dc	cmp	w8, #0x28
000000000041e4e0	b.hi	0x41e558
000000000041e4e4	lsl	x9, x26, x8
000000000041e4e8	tst	x9, x27
000000000041e4ec	b.eq	0x41e558
000000000041e4f0	ldr	w8, [x22, #0x34]
000000000041e4f4	cmp	w8, #0x24
000000000041e4f8	b.ne	0x41e56c
000000000041e4fc	ldr	w8, [x20, #0x34]
000000000041e500	cmp	w8, #0x10
000000000041e504	b.eq	0x41e56c
000000000041e508	ldr	w9, [x20, #0x30]
000000000041e50c	cmp	w9, #0x4
000000000041e510	b.ne	0x41e494
000000000041e514	and	w8, w8, #0xfffffffe
000000000041e518	cmp	w8, #0x5a
000000000041e51c	b.ne	0x41e494
000000000041e520	ldr	x8, [x20]
000000000041e524	ldr	x8, [x8, #0x20]
000000000041e528	mov	x0, x20
000000000041e52c	blr	x8
000000000041e530	cmp	w0, #0x2
000000000041e534	b.ne	0x41e494
000000000041e538	ldp	x9, x8, [x22, #0x128]
000000000041e53c	sub	x8, x8, x9
000000000041e540	lsr	x8, x8, #3
000000000041e544	cmp	w8, #0x3
000000000041e548	b.le	0x41e494
000000000041e54c	ldr	x20, [sp, #0x238]
000000000041e550	cbnz	x20, 0x41e56c
000000000041e554	b	0x41e57c
000000000041e558	ldr	w9, [x22, #0x34]
000000000041e55c	cmp	w9, #0x47
000000000041e560	b.eq	0x41e4f0
000000000041e564	cmp	w8, #0x5
000000000041e568	b.eq	0x41e4f0
000000000041e56c	ldr	w8, [x20, #0x34]
000000000041e570	sub	w8, w8, #0x17
000000000041e574	cmp	w8, #0x2
000000000041e578	b.lo	0x41e59c
000000000041e57c	ldr	x8, [x20, #0x370]
000000000041e580	cbz	x8, 0x41e59c
000000000041e584	ldr	w9, [x8, #0x30]
000000000041e588	cmp	w9, #0x4
000000000041e58c	b.ne	0x41e59c
000000000041e590	ldr	w8, [x8, #0x34]
000000000041e594	cmp	w8, #0xf
000000000041e598	b.eq	0x41e6b8
000000000041e59c	ldr	w8, [x20, #0x30]
000000000041e5a0	cmp	w8, #0x4
000000000041e5a4	b.ne	0x41e5f8
000000000041e5a8	ldr	w8, [x20, #0x34]
000000000041e5ac	sub	w9, w8, #0x94
000000000041e5b0	cmp	w9, #0x2
000000000041e5b4	b.lo	0x41e5c0
000000000041e5b8	cmp	w8, #0x45
000000000041e5bc	b.ne	0x41e5d4
000000000041e5c0	ldr	w8, [x20, #0x40]
000000000041e5c4	cbnz	w8, 0x41e5d4
000000000041e5c8	ldrb	w8, [x20, #0x380]
000000000041e5cc	cmp	w8, #0x61
000000000041e5d0	b.eq	0x41e6b8
000000000041e5d4	ldrb	w8, [x22, #0x369]
000000000041e5d8	cbz	w8, 0x41e5f8
000000000041e5dc	ldr	w8, [x20, #0x34]
000000000041e5e0	and	w8, w8, #0xfffffffe
000000000041e5e4	cmp	w8, #0x5a
000000000041e5e8	b.ne	0x41e5f8
000000000041e5ec	add	x8, x22, #0x369
000000000041e5f0	mov	w9, #0x100
000000000041e5f4	strh	w9, [x8]
000000000041e5f8	ldr	x9, [x20, #0x370]
000000000041e5fc	cbz	x9, 0x41e694
000000000041e600	ldr	w8, [x9, #0x30]
000000000041e604	cmp	w8, #0x4
000000000041e608	b.ne	0x41e694
000000000041e60c	ldr	w8, [x20, #0x34]
000000000041e610	cmp	w8, #0x10
000000000041e614	b.eq	0x41e694
000000000041e618	ldrb	w8, [x9, #0x2f]
000000000041e61c	sxtb	w10, w8
000000000041e620	ldr	x11, [x9, #0x20]
000000000041e624	cmp	w10, #0x0
000000000041e628	csel	x2, x11, x8, lt
000000000041e62c	ldrb	w11, [x20, #0x2f]
000000000041e630	sxtb	w10, w11
000000000041e634	ldr	x12, [x20, #0x20]
000000000041e638	cmp	w10, #0x0
000000000041e63c	csel	x11, x12, x11, lt
000000000041e640	cmp	x2, x11
000000000041e644	b.ne	0x41e694
000000000041e648	add	x9, x9, #0x18
000000000041e64c	mov	x11, x20
000000000041e650	ldr	x12, [x11, #0x18]!
000000000041e654	cmp	w10, #0x0
000000000041e658	csel	x1, x12, x11, lt
000000000041e65c	tbnz	w8, #0x7, 0x41e688
000000000041e660	cbz	x2, 0x41e6b8
000000000041e664	ldrb	w10, [x9]
000000000041e668	ldrb	w11, [x1]
000000000041e66c	cmp	w10, w11
000000000041e670	b.ne	0x41e694
000000000041e674	add	x9, x9, #0x1
000000000041e678	add	x1, x1, #0x1
000000000041e67c	subs	x8, x8, #0x1
000000000041e680	b.ne	0x41e664
000000000041e684	b	0x41e6b8
000000000041e688	ldr	x0, [x9]
000000000041e68c	bl	0x88967c ; symbol stub for: _memcmp
000000000041e690	cbz	w0, 0x41e6b8
000000000041e694	mov	x25, x22
000000000041e698	ldr	w8, [x25, #0x34]!
000000000041e69c	cmp	w8, #0x80
000000000041e6a0	b.eq	0x41e6b8
000000000041e6a4	ldr	w9, [x22, #0x30]
000000000041e6a8	cmp	w9, #0x3
000000000041e6ac	b.ne	0x41e6d0
000000000041e6b0	cmp	w8, #0x49
000000000041e6b4	b.ne	0x41e6d0
000000000041e6b8	mov	x0, x19
000000000041e6bc	mov	x1, x20
000000000041e6c0	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
000000000041e6c4	mov	x20, x0
000000000041e6c8	str	x0, [sp, #0x238]
000000000041e6cc	b	0x41e4a8
000000000041e6d0	ldr	x8, [x20, #0x378]
000000000041e6d4	cbz	x8, 0x41e6f0
000000000041e6d8	ldr	w9, [x8, #0x30]
000000000041e6dc	cmp	w9, #0x2b
000000000041e6e0	lsl	x9, x26, x9
000000000041e6e4	and	x9, x9, x21
000000000041e6e8	ccmp	x9, #0x0, #0x4, ls
000000000041e6ec	b.ne	0x41e73c
000000000041e6f0	ldr	w9, [x20, #0x38]
000000000041e6f4	cmp	w9, #0x2
000000000041e6f8	b.lt	0x41e738
000000000041e6fc	mov	x0, x22
000000000041e700	mov	w1, #0x1
000000000041e704	mov	w2, #0x0
000000000041e708	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
000000000041e70c	ldr	x20, [sp, #0x238]
000000000041e710	ldr	w8, [x20, #0x38]
000000000041e714	cmp	w0, w8
000000000041e718	b.ge	0x41e734
000000000041e71c	cbz	w8, 0x41e72c
000000000041e720	ldr	x8, [x20, #0x378]
000000000041e724	cmp	x8, x22
000000000041e728	b.eq	0x41e7c0
000000000041e72c	mov	w8, #0x1
000000000041e730	b	0x41e844
000000000041e734	ldr	x8, [x20, #0x378]
000000000041e738	cbz	x8, 0x41e74c
000000000041e73c	ldr	w8, [x8, #0x30]
000000000041e740	cmp	w8, #0x1
000000000041e744	ccmp	w8, #0x7, #0x4, ne
000000000041e748	b.eq	0x41e804
000000000041e74c	ldr	x8, [x20, #0x370]
000000000041e750	cbz	x8, 0x41e804
000000000041e754	ldr	w9, [x8, #0x30]
000000000041e758	cmp	w9, #0x4
000000000041e75c	b.ne	0x41e804
000000000041e760	ldr	w8, [x8, #0x38]
000000000041e764	cmp	w8, #0x2
000000000041e768	b.lt	0x41e804
000000000041e76c	ldr	w20, [x20, #0x38]
000000000041e770	mov	x0, x22
000000000041e774	mov	w1, #0x1
000000000041e778	mov	w2, #0x0
000000000041e77c	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
000000000041e780	cmp	w20, w0
000000000041e784	b.ge	0x41e804
000000000041e788	ldr	x8, [sp, #0x238]
000000000041e78c	ldr	w9, [x8, #0x38]
000000000041e790	ldr	x8, [x8, #0x370]
000000000041e794	ldr	w8, [x8, #0x38]
000000000041e798	add	w20, w8, w9
000000000041e79c	mov	w8, #0x1
000000000041e7a0	str	w8, [sp, #0x38]
000000000041e7a4	mov	x0, x22
000000000041e7a8	mov	w1, #0x1
000000000041e7ac	mov	w2, #0x0
000000000041e7b0	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
000000000041e7b4	cmp	w20, w0
000000000041e7b8	b.le	0x41e804
; ... (truncated 5142 instructions)
```

### `Segment::RemoveInfixes()`

- **符号原名**：`__ZN7Segment13RemoveInfixesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：4139 行

```asm
000000000043e048	stp	d11, d10, [sp, #-0x80]!
000000000043e04c	stp	d9, d8, [sp, #0x10]
000000000043e050	stp	x28, x27, [sp, #0x20]
000000000043e054	stp	x26, x25, [sp, #0x30]
000000000043e058	stp	x24, x23, [sp, #0x40]
000000000043e05c	stp	x22, x21, [sp, #0x50]
000000000043e060	stp	x20, x19, [sp, #0x60]
000000000043e064	stp	x29, x30, [sp, #0x70]
000000000043e068	add	x29, sp, #0x70
000000000043e06c	sub	sp, sp, #0x4b0
000000000043e070	adrp	x8, 1382 ; 0x9a4000
000000000043e074	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000043e078	ldr	x8, [x8]
000000000043e07c	stur	x8, [x29, #-0x88]
000000000043e080	ldr	x26, [x0, #0x8]
000000000043e084	cbz	x26, 0x441ca8
000000000043e088	mov	x19, x0
000000000043e08c	sub	x22, x29, #0xc0
000000000043e090	add	x10, x22, #0x18
000000000043e094	add	x9, sp, #0x48
000000000043e098	add	x8, x9, #0x18
000000000043e09c	str	x8, [sp, #0x18]
000000000043e0a0	add	x8, x9, #0x8
000000000043e0a4	stp	x10, x8, [sp, #0x30]
000000000043e0a8	add	x8, sp, #0xc0
000000000043e0ac	add	x8, x8, #0x18
000000000043e0b0	str	x8, [sp, #0x40]
000000000043e0b4	mov	w27, #-0x1
000000000043e0b8	adrp	x8, 1317 ; 0x963000
000000000043e0bc	ldr	d8, [x8, #0x8d8]
000000000043e0c0	adrp	x8, 1417 ; 0x9c7000
000000000043e0c4	add	x8, x8, #0x8d8
000000000043e0c8	add	x8, x8, #0x10
000000000043e0cc	str	x8, [sp, #0x28]
000000000043e0d0	adrp	x8, 1413 ; 0x9c3000
000000000043e0d4	add	x8, x8, #0xe10
000000000043e0d8	add	x8, x8, #0x10
000000000043e0dc	str	x8, [sp, #0x20]
000000000043e0e0	adrp	x8, 1319 ; 0x965000
000000000043e0e4	ldr	d9, [x8, #0xdb0]
000000000043e0e8	movi.2s	v10, #0x5
000000000043e0ec	ldr	x0, [x26, #0x378]
000000000043e0f0	str	x0, [sp, #0xb0]
000000000043e0f4	cbz	x0, 0x43e20c
000000000043e0f8	ldr	w8, [x0, #0x34]
000000000043e0fc	cmp	w8, #0x80
000000000043e100	b.ne	0x43e114
000000000043e104	bl	__ZNK10LigandNode12HasAttachOutEv
000000000043e108	tbz	w0, #0x0, 0x440c58
000000000043e10c	ldr	x0, [sp, #0xb0]
000000000043e110	cbz	x0, 0x43e20c
000000000043e114	ldr	x0, [x0, #0x378]
000000000043e118	cbz	x0, 0x43e20c
000000000043e11c	ldr	w8, [x0, #0x30]
000000000043e120	cmp	w8, #0x6
000000000043e124	b.ne	0x43e20c
000000000043e128	ldr	w8, [x0, #0x34]
000000000043e12c	sub	w8, w8, #0x40
000000000043e130	cmn	w8, #0x3
000000000043e134	b.hi	0x43e20c
000000000043e138	ldr	w23, [x0, #0x40]
000000000043e13c	cmp	w23, #0x2
000000000043e140	b.lt	0x43e20c
000000000043e144	mov	w1, #0x1
000000000043e148	mov	w2, #0x0
000000000043e14c	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
000000000043e150	cmp	w0, w23
000000000043e154	b.lt	0x43e20c
000000000043e158	mov	x0, x26
000000000043e15c	mov	w1, #0x0
000000000043e160	mov	x2, #0x0
000000000043e164	mov	w3, #0x1
000000000043e168	bl	__ZNK8nomToken17TotalFreeValencesEbP5ccSeti
000000000043e16c	cmp	w0, w23
000000000043e170	b.lt	0x43e20c
000000000043e174	ldr	x8, [sp, #0xb0]
000000000043e178	ldr	x1, [x8, #0x378]
000000000043e17c	mov	x0, x19
000000000043e180	mov	x2, x26
000000000043e184	mov	x3, x23
000000000043e188	mov	w4, #0x0
000000000043e18c	bl	__ZN7Segment22ConfirmMinimumOrdinalsEP10LigandNodeRS0_ib
000000000043e190	ldr	x8, [sp, #0xb0]
000000000043e194	ldr	x0, [x8, #0x378]
000000000043e198	mov	w1, #0x1
000000000043e19c	mov	w2, #0x0
000000000043e1a0	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
000000000043e1a4	cmp	w0, w23
000000000043e1a8	b.lt	0x43e1dc
000000000043e1ac	ldr	x8, [sp, #0xb0]
000000000043e1b0	ldr	x24, [x8, #0x378]
000000000043e1b4	ldr	x8, [x24]
000000000043e1b8	ldr	x8, [x8, #0x20]
000000000043e1bc	mov	x0, x24
000000000043e1c0	blr	x8
000000000043e1c4	mov	x3, x0
000000000043e1c8	mov	x0, x23
000000000043e1cc	mov	x1, x24
000000000043e1d0	mov	x2, x26
000000000043e1d4	bl	__ZN7Segment17CheckPrevOrdinalsEiP10LigandNodeR8nomTokeni
000000000043e1d8	tbz	w0, #0x0, 0x43e4b0
000000000043e1dc	ldr	x8, [sp, #0xb0]
000000000043e1e0	ldr	x24, [x8, #0x378]
000000000043e1e4	ldr	x8, [x24]
000000000043e1e8	ldr	x8, [x8, #0x20]
000000000043e1ec	mov	x0, x24
000000000043e1f0	blr	x8
000000000043e1f4	mov	x3, x0
000000000043e1f8	mov	x0, x23
000000000043e1fc	mov	x1, x24
000000000043e200	mov	x2, x26
000000000043e204	bl	__ZN7Segment17CheckPrevOrdinalsEiP10LigandNodeR8nomTokeni
000000000043e208	cbz	w0, 0x440c58
000000000043e20c	mov	w24, #0x0
000000000043e210	ldr	w8, [x26, #0x30]
000000000043e214	cmp	w8, #0x5
000000000043e218	b.ne	0x4403b0
000000000043e21c	ldp	x8, x9, [x26, #0x180]
000000000043e220	cmp	x8, x9
000000000043e224	b.ne	0x43e240
000000000043e228	mov	x0, x26
000000000043e22c	mov	w1, #0x0
000000000043e230	mov	x2, #0x0
000000000043e234	mov	w3, #0x1
000000000043e238	bl	__ZNK8nomToken17TotalFreeValencesEbP5ccSeti
000000000043e23c	cbz	w0, 0x4403b0
000000000043e240	ldr	x8, [sp, #0xb0]
000000000043e244	cbz	x8, 0x4403b0
000000000043e248	ldr	w9, [x8, #0x30]
000000000043e24c	cmp	w9, #0x28
000000000043e250	mov	w10, #0x1
000000000043e254	lsl	x10, x10, x9
000000000043e258	mov	x11, #0x8
000000000043e25c	movk	x11, #0x100, lsl #16
000000000043e260	movk	x11, #0x1a0, lsl #32
000000000043e264	and	x10, x10, x11
000000000043e268	ccmp	x10, #0x0, #0x4, ls
000000000043e26c	b.eq	0x43e3c0
000000000043e270	ldp	x8, x9, [x8, #0x198]
000000000043e274	sub	x8, x9, x8
000000000043e278	cmp	x8, #0xf
000000000043e27c	b.hi	0x4403b0
000000000043e280	mov	x0, x26
000000000043e284	mov	w1, #0x0
000000000043e288	mov	x2, #0x0
000000000043e28c	mov	w3, #0x1
000000000043e290	bl	__ZNK8nomToken17TotalFreeValencesEbP5ccSeti
000000000043e294	cmp	w0, #0x1
000000000043e298	b.gt	0x43e2b4
000000000043e29c	ldr	x0, [sp, #0xb0]
000000000043e2a0	ldr	x8, [x0]
000000000043e2a4	ldr	x8, [x8, #0x20]
000000000043e2a8	blr	x8
000000000043e2ac	cmp	w0, #0x1
000000000043e2b0	b.gt	0x4403b0
000000000043e2b4	ldr	w8, [x26, #0x34]
000000000043e2b8	cmp	w8, #0x5d
000000000043e2bc	b.eq	0x43e2c8
000000000043e2c0	cmp	w8, #0x31
000000000043e2c4	b.ne	0x43e2d0
000000000043e2c8	mov	w8, #0x5
000000000043e2cc	str	w8, [x26, #0x34]
000000000043e2d0	cmn	w27, #0x1
000000000043e2d4	b.ne	0x43e2fc
000000000043e2d8	mov	w8, #0x1
000000000043e2dc	str	w8, [sp, #0xc0]
000000000043e2e0	add	x1, sp, #0xc0
000000000043e2e4	mov	x0, x26
000000000043e2e8	mov	w2, #0x0
000000000043e2ec	mov	w3, #-0x1
000000000043e2f0	mov	x4, #0x0
000000000043e2f4	bl	__ZN8nomToken23FindAttachmentCandidateERKiiiPS_
000000000043e2f8	mov	x27, x0
000000000043e2fc	mov	x0, x26
000000000043e300	mov	x1, x27
000000000043e304	mov	w2, #0x0
000000000043e308	mov	w3, #0x0
000000000043e30c	bl	__ZNK8nomToken12FreeValencesEibb
000000000043e310	cmp	w0, #0x0
000000000043e314	b.le	0x43e3d4
000000000043e318	ldr	x23, [sp, #0xb0]
000000000043e31c	cbz	x23, 0x43e34c
000000000043e320	ldr	w8, [x23, #0x30]
000000000043e324	cmp	w8, #0x3
000000000043e328	b.ne	0x43e34c
000000000043e32c	ldr	w8, [x23, #0x34]
000000000043e330	cmp	w8, #0x3
000000000043e334	b.eq	0x43e344
000000000043e338	cmp	w8, #0x7d
000000000043e33c	ccmp	w8, #0x1b, #0x4, ne
000000000043e340	b.ne	0x43e34c
000000000043e344	mov	w8, #0x3
000000000043e348	str	w8, [x23, #0x30]
000000000043e34c	add	x0, sp, #0xc0
000000000043e350	adrp	x1, 1239 ; 0x915000
000000000043e354	add	x1, x1, #0x4cc ; literal pool for: "omega"
000000000043e358	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000043e35c	add	x1, sp, #0xc0
000000000043e360	mov	x0, x23
000000000043e364	mov	w2, #0x0
000000000043e368	mov	w3, #0x0
000000000043e36c	mov	x4, #0x0
000000000043e370	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000043e374	cmn	w0, #0x1
000000000043e378	b.eq	0x43e3fc
000000000043e37c	sub	x0, x29, #0xc0
000000000043e380	adrp	x1, 1239 ; 0x915000
000000000043e384	add	x1, x1, #0x4cc ; literal pool for: "omega"
000000000043e388	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000043e38c	sub	x1, x29, #0xc0
000000000043e390	mov	x0, x26
000000000043e394	mov	w2, #0x0
000000000043e398	mov	w3, #0x0
000000000043e39c	mov	x4, #0x0
000000000043e3a0	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000043e3a4	cmp	w0, #0x0
000000000043e3a8	cset	w20, eq
000000000043e3ac	ldursb	w8, [x29, #-0xa9]
000000000043e3b0	tbz	w8, #0x1f, 0x43e400
000000000043e3b4	ldur	x0, [x29, #-0xc0]
000000000043e3b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000043e3bc	b	0x43e400
000000000043e3c0	ldr	w10, [x8, #0x34]
000000000043e3c4	cmp	w10, #0x47
000000000043e3c8	ccmp	w9, #0x5, #0x4, ne
000000000043e3cc	b.eq	0x43e270
000000000043e3d0	b	0x4403b0
000000000043e3d4	cmn	w27, #0x1
000000000043e3d8	b.eq	0x43e4a4
000000000043e3dc	ldp	x8, x9, [x26, #0x180]
000000000043e3e0	cmp	x8, x9
000000000043e3e4	b.eq	0x43e4a4
000000000043e3e8	ldr	w10, [x8]
000000000043e3ec	cmp	w10, w27
000000000043e3f0	b.eq	0x43e49c
000000000043e3f4	add	x8, x8, #0x8
000000000043e3f8	b	0x43e3e0
000000000043e3fc	mov	w20, #0x0
000000000043e400	ldrsb	w8, [sp, #0xd7]
000000000043e404	tbnz	w8, #0x1f, 0x43e410
000000000043e408	cbnz	w20, 0x43e41c
000000000043e40c	b	0x43e424
000000000043e410	ldr	x0, [sp, #0xc0]
000000000043e414	bl	0x889280 ; symbol stub for: __ZdlPv
000000000043e418	cbz	w20, 0x43e424
000000000043e41c	mov	x0, x26
000000000043e420	bl	__ZN8nomToken18RemoveOmegaLocantsEv
000000000043e424	ldr	x1, [sp, #0xb0]
000000000043e428	ldr	x8, [x1, #0x378]
000000000043e42c	cbz	x8, 0x43e59c
; ... (truncated 3889 instructions)
```

### `Segment::JoinEsters()`

- **符号原名**：`__ZN7Segment10JoinEstersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：4102 行

```asm
0000000000436448	stp	d9, d8, [sp, #-0x70]!
000000000043644c	stp	x28, x27, [sp, #0x10]
0000000000436450	stp	x26, x25, [sp, #0x20]
0000000000436454	stp	x24, x23, [sp, #0x30]
0000000000436458	stp	x22, x21, [sp, #0x40]
000000000043645c	stp	x20, x19, [sp, #0x50]
0000000000436460	stp	x29, x30, [sp, #0x60]
0000000000436464	add	x29, sp, #0x60
0000000000436468	sub	sp, sp, #0x410
000000000043646c	adrp	x8, 1390 ; 0x9a4000
0000000000436470	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000436474	ldr	x8, [x8]
0000000000436478	stur	x8, [x29, #-0x78]
000000000043647c	ldr	x8, [x0, #0x8]
0000000000436480	cbz	x8, 0x439460
0000000000436484	ldr	x8, [x8, #0x370]
0000000000436488	cbz	x8, 0x439460
000000000043648c	mov	x19, x0
0000000000436490	mov	x24, #0x0
0000000000436494	add	x28, sp, #0x2e0
0000000000436498	add	x22, sp, #0x110
000000000043649c	str	xzr, [x22, #0x1c8]
00000000004364a0	add	x8, sp, #0x2a0
00000000004364a4	add	x9, x8, #0x8
00000000004364a8	add	x8, sp, #0x268
00000000004364ac	add	x8, x8, #0x8
00000000004364b0	stp	x8, x9, [sp, #0x28]
00000000004364b4	add	x8, sp, #0x230
00000000004364b8	add	x8, x8, #0x8
00000000004364bc	str	x8, [sp, #0x20]
00000000004364c0	add	x8, sp, #0x1c0
00000000004364c4	add	x26, x8, #0x18
00000000004364c8	add	x20, sp, #0x110
00000000004364cc	add	x8, x20, #0x18
00000000004364d0	str	x8, [sp, #0x50]
00000000004364d4	add	x8, sp, #0x340
00000000004364d8	add	x8, x8, #0x18
00000000004364dc	str	x8, [sp, #0x40]
00000000004364e0	add	x8, sp, #0x2e0
00000000004364e4	add	x8, x8, #0x18
00000000004364e8	str	x8, [sp, #0x10]
00000000004364ec	adrp	x8, 1425 ; 0x9c7000
00000000004364f0	add	x8, x8, #0x8d8
00000000004364f4	add	x8, x8, #0x10
00000000004364f8	str	x8, [sp, #0x18]
00000000004364fc	adrp	x8, 1421 ; 0x9c3000
0000000000436500	add	x8, x8, #0xe10
0000000000436504	add	x8, x8, #0x10
0000000000436508	str	x8, [sp, #0x8]
000000000043650c	adrp	x8, 1327 ; 0x965000
0000000000436510	ldr	d8, [x8, #0xdd0]
0000000000436514	adrp	x8, 1325 ; 0x963000
0000000000436518	ldr	d9, [x8, #0x8d8]
000000000043651c	str	x26, [sp, #0x58]
0000000000436520	cbz	x24, 0x43652c
0000000000436524	ldr	x0, [x24, #0x370]
0000000000436528	b	0x436530
000000000043652c	ldr	x0, [x19, #0x8]
0000000000436530	bl	__ZN7Segment12FindLastRootEP10LigandNode
0000000000436534	str	x0, [x22, #0x1c8]
0000000000436538	cbz	x0, 0x439460
000000000043653c	ldr	x8, [x19, #0x8]
0000000000436540	cmp	x0, x8
0000000000436544	b.eq	0x438c70
0000000000436548	ldr	x8, [sp, #0x30]
000000000043654c	movi.2d	v0, #0000000000000000
0000000000436550	stur	q0, [x8, #0x1a]
0000000000436554	stp	q0, q0, [x8]
0000000000436558	ldr	x9, [sp, #0x18]
000000000043655c	str	x9, [x22, #0x190]
0000000000436560	ldr	x8, [sp, #0x28]
0000000000436564	stur	q0, [x8, #0x1a]
0000000000436568	stp	q0, q0, [x8]
000000000043656c	str	x9, [x22, #0x158]
0000000000436570	ldr	x8, [sp, #0x20]
0000000000436574	stur	q0, [x8, #0x1a]
0000000000436578	stp	q0, q0, [x8]
000000000043657c	str	x9, [x22, #0x120]
0000000000436580	ldr	x0, [x22, #0x1c8]
0000000000436584	mov	w1, #0x19
0000000000436588	mov	w2, #0x22
000000000043658c	bl	__ZN7Segment18FindPrevTypedChunkEP10LigandNodeii
0000000000436590	str	x0, [x22, #0x118]
0000000000436594	cbz	x0, 0x43662c
0000000000436598	bl	__ZN7Segment12FindLastRootEP10LigandNode
000000000043659c	ldr	x8, [x22, #0x1c8]
00000000004365a0	cmp	x0, x8
00000000004365a4	b.ne	0x439448
00000000004365a8	ldr	x8, [x22, #0x118]
00000000004365ac	cbz	x8, 0x43662c
00000000004365b0	add	x8, sp, #0x1c0
00000000004365b4	mov	x0, x19
00000000004365b8	mov	x1, #0x0
00000000004365bc	bl	__ZN7Segment12SplitSegmentEP10LigandNode
00000000004365c0	add	x0, sp, #0x2a0
00000000004365c4	add	x1, sp, #0x1c0
00000000004365c8	bl	__ZN7SegmentaSERKS_
00000000004365cc	adrp	x8, 1421 ; 0x9c3000
00000000004365d0	add	x8, x8, #0xe10
00000000004365d4	add	x8, x8, #0x10
00000000004365d8	str	x8, [x22, #0xb0]
00000000004365dc	str	x26, [x28, #0xc0]
00000000004365e0	sub	x0, x29, #0xd0
00000000004365e4	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004365e8	ldr	x1, [x22, #0x118]
00000000004365ec	add	x8, sp, #0x1c0
00000000004365f0	add	x0, sp, #0x2a0
00000000004365f4	bl	__ZN7Segment12SplitSegmentEP10LigandNode
00000000004365f8	add	x0, sp, #0x268
00000000004365fc	add	x1, sp, #0x1c0
0000000000436600	bl	__ZN7SegmentaSERKS_
0000000000436604	adrp	x8, 1421 ; 0x9c3000
0000000000436608	add	x8, x8, #0xe10
000000000043660c	add	x8, x8, #0x10
0000000000436610	str	x8, [x22, #0xb0]
0000000000436614	str	x26, [x28, #0xc0]
0000000000436618	sub	x0, x29, #0xd0
000000000043661c	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000436620	add	x1, sp, #0x268
0000000000436624	mov	x0, x19
0000000000436628	bl	__ZN7Segment13AppendSegmentERS_
000000000043662c	mov	x8, #0x0
0000000000436630	str	xzr, [x22, #0x110]
0000000000436634	cbz	x8, 0x436648
0000000000436638	ldr	x0, [x8, #0x370]
000000000043663c	mov	w1, #0x19
0000000000436640	bl	__ZN7Segment18FindNextTypedChunkEP10LigandNodei
0000000000436644	b	0x436654
0000000000436648	ldr	x0, [x22, #0x1c8]
000000000043664c	mov	w1, #0x19
0000000000436650	bl	__ZN7Segment18FindNextTypedChunkEP10LigandNodei
0000000000436654	str	x0, [x22, #0x110]
0000000000436658	cbz	x0, 0x438b44
000000000043665c	ldr	x0, [x22, #0x1c8]
0000000000436660	ldr	x8, [x19, #0x8]
0000000000436664	cmp	x0, x8
0000000000436668	b.eq	0x436704
000000000043666c	ldr	x8, [x22, #0x198]
0000000000436670	cbnz	x8, 0x436860
0000000000436674	ldr	x8, [x22, #0x110]
0000000000436678	ldr	x8, [x8, #0x378]
000000000043667c	cbz	x8, 0x43668c
0000000000436680	ldr	w8, [x8, #0x34]
0000000000436684	cmp	w8, #0x3a
0000000000436688	b.eq	0x436860
000000000043668c	ldr	x25, [x22, #0x1c8]
0000000000436690	ldr	x0, [x25, #0x370]
0000000000436694	bl	__ZN7Segment12FindLastRootEP10LigandNode
0000000000436698	mov	x21, x0
000000000043669c	cbz	x0, 0x4367d8
00000000004366a0	ldr	x0, [x22, #0x1c8]
00000000004366a4	ldr	x2, [x22, #0x110]
00000000004366a8	mov	x1, x21
00000000004366ac	bl	__ZN7Segment9IsBetweenEP10LigandNodeS1_S1_
00000000004366b0	cbz	w0, 0x4367d8
00000000004366b4	ldr	x0, [x21, #0x370]
00000000004366b8	ldr	x8, [x22, #0x110]
00000000004366bc	cmp	x0, x8
00000000004366c0	b.eq	0x4367d8
00000000004366c4	ldr	w8, [x21, #0x38]
00000000004366c8	cmp	w8, #0x1
00000000004366cc	b.ne	0x4367d8
00000000004366d0	ldr	w8, [x21, #0x30]
00000000004366d4	cmp	w8, #0x3
00000000004366d8	b.ne	0x4366f8
00000000004366dc	ldr	w8, [x21, #0x34]
00000000004366e0	cmp	w8, #0x23
00000000004366e4	b.eq	0x4367d8
00000000004366e8	cmp	w8, #0x5c
00000000004366ec	b.eq	0x4367d8
00000000004366f0	cmp	w8, #0x83
00000000004366f4	b.eq	0x4367d8
00000000004366f8	ldr	x25, [x22, #0x1c8]
00000000004366fc	str	x21, [x22, #0x1c8]
0000000000436700	b	0x436694
0000000000436704	ldr	x8, [x0, #0x370]
0000000000436708	cbz	x8, 0x43666c
000000000043670c	ldr	w8, [x8, #0x30]
0000000000436710	cmp	w8, #0x19
0000000000436714	b.ne	0x43666c
0000000000436718	ldp	x8, x9, [x0, #0x180]
000000000043671c	cmp	x8, x9
0000000000436720	b.ne	0x43666c
0000000000436724	ldr	x8, [x0]
0000000000436728	ldr	x8, [x8, #0x40]
000000000043672c	mov	w1, #0x0
0000000000436730	blr	x8
0000000000436734	cbnz	w0, 0x43666c
0000000000436738	ldr	x8, [x22, #0x1c8]
000000000043673c	ldr	x0, [x8, #0x370]
0000000000436740	bl	__ZN7Segment12FindLastRootEP10LigandNode
0000000000436744	str	x0, [x22, #0x1c8]
0000000000436748	cbz	x0, 0x438b44
000000000043674c	mov	w1, #0x19
0000000000436750	mov	w2, #0x22
0000000000436754	bl	__ZN7Segment18FindPrevTypedChunkEP10LigandNodeii
0000000000436758	str	x0, [x22, #0x118]
000000000043675c	cbz	x0, 0x43666c
0000000000436760	add	x8, sp, #0x1c0
0000000000436764	mov	x0, x19
0000000000436768	mov	x1, #0x0
000000000043676c	bl	__ZN7Segment12SplitSegmentEP10LigandNode
0000000000436770	add	x0, sp, #0x2a0
0000000000436774	add	x1, sp, #0x1c0
0000000000436778	bl	__ZN7SegmentaSERKS_
000000000043677c	ldr	x8, [sp, #0x8]
0000000000436780	str	x8, [x22, #0xb0]
0000000000436784	str	x26, [x28, #0xc0]
0000000000436788	sub	x0, x29, #0xd0
000000000043678c	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000436790	ldr	x1, [x22, #0x118]
0000000000436794	add	x8, sp, #0x1c0
0000000000436798	add	x0, sp, #0x2a0
000000000043679c	bl	__ZN7Segment12SplitSegmentEP10LigandNode
00000000004367a0	add	x0, sp, #0x268
00000000004367a4	add	x1, sp, #0x1c0
00000000004367a8	bl	__ZN7SegmentaSERKS_
00000000004367ac	adrp	x8, 1421 ; 0x9c3000
00000000004367b0	add	x8, x8, #0xe10
00000000004367b4	add	x8, x8, #0x10
00000000004367b8	str	x8, [x22, #0xb0]
00000000004367bc	str	x26, [x28, #0xc0]
00000000004367c0	sub	x0, x29, #0xd0
00000000004367c4	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004367c8	add	x1, sp, #0x268
00000000004367cc	mov	x0, x19
00000000004367d0	bl	__ZN7Segment13AppendSegmentERS_
00000000004367d4	b	0x43666c
00000000004367d8	ldr	x24, [x22, #0x1c8]
00000000004367dc	cmp	x25, x24
00000000004367e0	b.eq	0x436864
00000000004367e4	add	x8, sp, #0x1c0
00000000004367e8	mov	x0, x19
00000000004367ec	mov	x1, #0x0
00000000004367f0	bl	__ZN7Segment12SplitSegmentEP10LigandNode
00000000004367f4	add	x0, sp, #0x2a0
00000000004367f8	add	x1, sp, #0x1c0
00000000004367fc	bl	__ZN7SegmentaSERKS_
0000000000436800	adrp	x8, 1421 ; 0x9c3000
0000000000436804	add	x8, x8, #0xe10
0000000000436808	add	x8, x8, #0x10
000000000043680c	str	x8, [x22, #0xb0]
0000000000436810	str	x26, [x28, #0xc0]
0000000000436814	sub	x0, x29, #0xd0
0000000000436818	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000043681c	add	x8, sp, #0x1c0
0000000000436820	add	x0, sp, #0x2a0
0000000000436824	mov	x1, x25
0000000000436828	bl	__ZN7Segment12SplitSegmentEP10LigandNode
000000000043682c	add	x0, sp, #0x268
; ... (truncated 3852 instructions)
```

### `Segment::MergeGroups(bool)`

- **符号原名**：`__ZN7Segment11MergeGroupsEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：4088 行

```asm
0000000000432468	stp	x28, x27, [sp, #-0x60]!
000000000043246c	stp	x26, x25, [sp, #0x10]
0000000000432470	stp	x24, x23, [sp, #0x20]
0000000000432474	stp	x22, x21, [sp, #0x30]
0000000000432478	stp	x20, x19, [sp, #0x40]
000000000043247c	stp	x29, x30, [sp, #0x50]
0000000000432480	add	x29, sp, #0x50
0000000000432484	sub	sp, sp, #0x2d0
0000000000432488	str	w1, [sp, #0x7c]
000000000043248c	mov	x28, x0
0000000000432490	adrp	x8, 1394 ; 0x9a4000
0000000000432494	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000432498	ldr	x8, [x8]
000000000043249c	stur	x8, [x29, #-0x68]
00000000004324a0	ldr	x0, [x0, #0x8]
00000000004324a4	bl	__ZN7Segment12FindLastRootEP10LigandNode
00000000004324a8	cbz	x0, 0x43251c
00000000004324ac	mov	x20, x0
00000000004324b0	mov	x27, x20
00000000004324b4	mov	x0, x27
00000000004324b8	bl	__ZNK8nomToken7IsMetalEv
00000000004324bc	cbz	w0, 0x4324e0
00000000004324c0	ldr	w8, [x27, #0x38]
00000000004324c4	cmp	w8, #0x1
00000000004324c8	b.eq	0x4324e0
00000000004324cc	ldr	x0, [x27, #0x370]
00000000004324d0	bl	__ZN7Segment12FindLastRootEP10LigandNode
00000000004324d4	mov	x27, x0
00000000004324d8	cbnz	x0, 0x4324b4
00000000004324dc	b	0x432500
00000000004324e0	ldr	w8, [x27, #0x38]
00000000004324e4	cmp	w8, #0x1
00000000004324e8	b.eq	0x432560
00000000004324ec	ldr	x0, [x27, #0x378]
00000000004324f0	mov	w1, #0x3
00000000004324f4	bl	__ZN7Segment18FindPrevTypedChunkEP10LigandNodei
00000000004324f8	mov	x27, x0
00000000004324fc	cbnz	x0, 0x4324e0
0000000000432500	ldr	w8, [x20, #0x34]
0000000000432504	cmp	w8, #0x23
0000000000432508	b.eq	0x43251c
000000000043250c	ldr	x0, [x20, #0x370]
0000000000432510	bl	__ZN7Segment12FindLastRootEP10LigandNode
0000000000432514	mov	x20, x0
0000000000432518	cbnz	x0, 0x4324b0
000000000043251c	ldur	x8, [x29, #-0x68]
0000000000432520	adrp	x9, 1394 ; 0x9a4000
0000000000432524	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000432528	ldr	x9, [x9]
000000000043252c	cmp	x9, x8
0000000000432530	b.ne	0x435e24
0000000000432534	mov	x0, x28
0000000000432538	mov	x1, #0x0
000000000043253c	mov	x2, #0x0
0000000000432540	add	sp, sp, #0x2d0
0000000000432544	ldp	x29, x30, [sp, #0x50]
0000000000432548	ldp	x20, x19, [sp, #0x40]
000000000043254c	ldp	x22, x21, [sp, #0x30]
0000000000432550	ldp	x24, x23, [sp, #0x20]
0000000000432554	ldp	x26, x25, [sp, #0x10]
0000000000432558	ldp	x28, x27, [sp], #0x60
000000000043255c	b	__ZN7Segment24MaybeRemoveNAlkanePrefixEP10LigandNodeS1_
0000000000432560	mov	x0, x28
0000000000432564	mov	x1, x27
0000000000432568	mov	x2, #0x0
000000000043256c	bl	__ZN7Segment24MaybeRemoveNAlkanePrefixEP10LigandNodeS1_
0000000000432570	mov	x0, x28
0000000000432574	mov	x1, x27
0000000000432578	mov	w2, #0x0
000000000043257c	bl	__ZN7Segment8DoLambdaEP10LigandNodeb
0000000000432580	ldr	x8, [x27, #0x378]
0000000000432584	cbz	x8, 0x432628
0000000000432588	ldr	w8, [x8, #0x30]
000000000043258c	cmp	w8, #0x1
0000000000432590	b.eq	0x4325a0
0000000000432594	cmp	w8, #0x45
0000000000432598	ccmp	w8, #0x7, #0x4, ne
000000000043259c	b.ne	0x432628
00000000004325a0	mov	x0, x27
00000000004325a4	bl	__ZNK10LigandNode12HasAttachOutEv
00000000004325a8	cbz	w0, 0x432628
00000000004325ac	ldr	x9, [x27, #0x378]
00000000004325b0	add	x8, x9, #0x18
00000000004325b4	ldrsb	w10, [x9, #0x2f]
00000000004325b8	tbnz	w10, #0x1f, 0x4325d4
00000000004325bc	and	w9, w10, #0xff
00000000004325c0	cmp	w9, #0x1
00000000004325c4	b.eq	0x432600
00000000004325c8	cmp	w9, #0x2
00000000004325cc	b.eq	0x4325ec
00000000004325d0	b	0x435d2c
00000000004325d4	ldr	x9, [x9, #0x20]
00000000004325d8	cmp	x9, #0x1
00000000004325dc	b.eq	0x432614
00000000004325e0	cmp	x9, #0x2
00000000004325e4	b.ne	0x435d2c
00000000004325e8	ldr	x8, [x8]
00000000004325ec	ldrh	w8, [x8]
00000000004325f0	mov	w9, #0x6c64
00000000004325f4	cmp	w8, w9
00000000004325f8	b.ne	0x435d2c
00000000004325fc	b	0x432628
0000000000432600	ldrb	w8, [x8]
0000000000432604	orr	w8, w8, #0x8
0000000000432608	cmp	w8, #0x6c
000000000043260c	b.eq	0x432628
0000000000432610	b	0x435d2c
0000000000432614	ldr	x10, [x8]
0000000000432618	ldrb	w10, [x10]
000000000043261c	orr	w10, w10, #0x8
0000000000432620	cmp	w10, #0x6c
0000000000432624	b.ne	0x4325e0
0000000000432628	ldr	x8, [x28, #0x8]
000000000043262c	cmp	x27, x8
0000000000432630	b.ne	0x432640
0000000000432634	ldr	x0, [x27, #0x370]
0000000000432638	bl	__ZN7Segment12FindLastRootEP10LigandNode
000000000043263c	cbz	x0, 0x435d2c
0000000000432640	add	x8, sp, #0xb0
0000000000432644	add	x9, x8, #0x18
0000000000432648	add	x8, sp, #0x200
000000000043264c	add	x8, x8, #0x18
0000000000432650	stp	x8, x9, [sp, #0x8]
0000000000432654	mov	x20, #0x8
0000000000432658	movk	x20, #0x100, lsl #16
000000000043265c	movk	x20, #0x1a0, lsl #32
0000000000432660	adrp	x8, 1319 ; 0x959000
0000000000432664	ldr	q0, [x8, #0x420]
0000000000432668	str	q0, [sp, #0x40]
000000000043266c	adrp	x8, 1319 ; 0x959000
0000000000432670	ldr	q0, [x8, #0x430]
0000000000432674	str	q0, [sp, #0x30]
0000000000432678	adrp	x8, 1429 ; 0x9c7000
000000000043267c	add	x8, x8, #0x8d8
0000000000432680	add	x8, x8, #0x10
0000000000432684	str	x8, [sp, #0x20]
0000000000432688	adrp	x8, 1425 ; 0x9c3000
000000000043268c	add	x8, x8, #0xe10
0000000000432690	add	x8, x8, #0x10
0000000000432694	str	x8, [sp, #0x18]
0000000000432698	mov	w8, #0x1
000000000043269c	str	w8, [sp, #0x8c]
00000000004326a0	str	x28, [sp, #0x70]
00000000004326a4	ldr	w8, [x27, #0x34]
00000000004326a8	cmp	w8, #0x46
00000000004326ac	b.ne	0x4326c4
00000000004326b0	ldr	x0, [x27, #0x370]
00000000004326b4	bl	__ZN7Segment12FindLastRootEP10LigandNode
00000000004326b8	mov	x27, x0
00000000004326bc	cbnz	x0, 0x4326a4
00000000004326c0	b	0x435d2c
00000000004326c4	str	wzr, [sp, #0x84]
00000000004326c8	mov	w8, #0x1
00000000004326cc	mov	x10, x8
00000000004326d0	mov	x21, x27
00000000004326d4	ldr	w8, [x21, #0x30]
00000000004326d8	cmp	w8, #0x28
00000000004326dc	mov	w9, #0x1
00000000004326e0	lsl	x9, x9, x8
00000000004326e4	and	x9, x9, x20
00000000004326e8	ccmp	x9, #0x0, #0x4, ls
00000000004326ec	b.eq	0x432708
00000000004326f0	ldr	w8, [x21, #0x38]
00000000004326f4	cmp	w8, #0x1
00000000004326f8	b.eq	0x43271c
00000000004326fc	ldr	x21, [x21, #0x378]
0000000000432700	cbnz	x21, 0x4326d4
0000000000432704	b	0x435d14
0000000000432708	ldr	w9, [x21, #0x34]
000000000043270c	cmp	w9, #0x47
0000000000432710	ccmp	w8, #0x5, #0x4, ne
0000000000432714	b.eq	0x4326f0
0000000000432718	b	0x4326fc
000000000043271c	str	w10, [sp, #0x54]
0000000000432720	add	x8, x21, #0x180
0000000000432724	stp	x21, x8, [sp, #0xa0]
0000000000432728	add	x9, x21, #0x188
000000000043272c	add	x8, x21, #0x2b8
0000000000432730	stp	x8, x9, [sp, #0x90]
0000000000432734	add	x23, x21, #0x48
0000000000432738	add	x9, x21, #0x18
000000000043273c	add	x8, x21, #0x20
0000000000432740	stp	x8, x9, [sp, #0x60]
0000000000432744	add	x8, x21, #0x260
0000000000432748	str	x8, [sp, #0x58]
000000000043274c	add	x8, x21, #0x198
0000000000432750	str	x8, [sp, #0x28]
0000000000432754	stp	xzr, xzr, [x29, #-0xa0]
0000000000432758	stur	xzr, [x29, #-0x90]
000000000043275c	ldr	x0, [sp, #0xa0]
0000000000432760	bl	__ZN7Segment28FindPrevRootOrInfixOrPermultEP10LigandNode
0000000000432764	mov	x1, x0
0000000000432768	stur	x1, [x29, #-0xa8]
000000000043276c	cbz	x1, 0x432e3c
0000000000432770	ldr	w8, [x1, #0x34]
0000000000432774	cmp	w8, #0x2e
0000000000432778	b.ne	0x4327a8
000000000043277c	ldr	x8, [x1]
0000000000432780	ldr	x8, [x8, #0x20]
0000000000432784	mov	x0, x1
0000000000432788	blr	x8
000000000043278c	ldur	x1, [x29, #-0xa8]
0000000000432790	cmp	w0, #0x1
0000000000432794	b.gt	0x4327a4
0000000000432798	mov	x0, x28
000000000043279c	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
00000000004327a0	b	0x432e3c
00000000004327a4	cbz	x1, 0x432e3c
00000000004327a8	ldr	w8, [x1, #0x30]
00000000004327ac	cmp	w8, #0xd
00000000004327b0	b.ne	0x432b34
00000000004327b4	mov	x0, x28
00000000004327b8	mov	x1, x21
00000000004327bc	mov	w2, #0x0
00000000004327c0	mov	w3, #0x1
00000000004327c4	bl	__ZN7Segment10MergeAmbigEP10LigandNodebb
00000000004327c8	ldur	x1, [x29, #-0xa8]
00000000004327cc	cbz	w0, 0x432b10
00000000004327d0	ldr	w8, [sp, #0x8c]
00000000004327d4	tbz	w8, #0x0, 0x4327f0
00000000004327d8	ldr	x8, [x1, #0x378]
00000000004327dc	cbz	x8, 0x432b18
00000000004327e0	ldr	w8, [x8, #0x30]
00000000004327e4	cmp	w8, #0x7
00000000004327e8	ccmp	w8, #0x1, #0x4, ne
00000000004327ec	b.ne	0x432b18
00000000004327f0	ldr	w19, [x1, #0x1c8]
00000000004327f4	cmn	w19, #0x3
00000000004327f8	b.hi	0x43283c
00000000004327fc	ldp	x9, x8, [x21, #0x128]
0000000000432800	sub	x8, x8, x9
0000000000432804	lsr	x8, x8, #3
0000000000432808	cmp	w19, w8
000000000043280c	b.ge	0x43283c
0000000000432810	mov	w8, #0x1
0000000000432814	str	w8, [sp, #0x140]
0000000000432818	add	x1, sp, #0x140
000000000043281c	mov	x0, x21
0000000000432820	mov	w2, #0x0
0000000000432824	mov	w3, #-0x1
0000000000432828	mov	x4, #0x0
000000000043282c	bl	__ZN8nomToken23FindAttachmentCandidateERKiiiPS_
0000000000432830	add	w19, w19, #0x1
0000000000432834	cmp	w0, w19
0000000000432838	b.le	0x432848
000000000043283c	ldp	x9, x8, [x21, #0x128]
0000000000432840	sub	x8, x8, x9
0000000000432844	lsr	x19, x8, #3
0000000000432848	stp	xzr, xzr, [sp, #0x140]
000000000043284c	str	xzr, [sp, #0x150]
; ... (truncated 3838 instructions)
```

### `Segment::AttachCounterions()`

- **符号原名**：`__ZN7Segment17AttachCounterionsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：3618 行

```asm
000000000042a148	stp	d9, d8, [sp, #-0x70]!
000000000042a14c	stp	x28, x27, [sp, #0x10]
000000000042a150	stp	x26, x25, [sp, #0x20]
000000000042a154	stp	x24, x23, [sp, #0x30]
000000000042a158	stp	x22, x21, [sp, #0x40]
000000000042a15c	stp	x20, x19, [sp, #0x50]
000000000042a160	stp	x29, x30, [sp, #0x60]
000000000042a164	add	x29, sp, #0x60
000000000042a168	sub	sp, sp, #0x1a0
000000000042a16c	mov	x20, x0
000000000042a170	adrp	x8, 1402 ; 0x9a4000
000000000042a174	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000042a178	ldr	x8, [x8]
000000000042a17c	stur	x8, [x29, #-0x78]
000000000042a180	ldr	x0, [x0, #0x8]
000000000042a184	stur	x0, [x29, #-0xd8]
000000000042a188	cbz	x0, 0x42d2b8
000000000042a18c	sub	x28, x29, #0xd0
000000000042a190	add	x8, x28, #0x18
000000000042a194	str	x8, [sp, #0x50]
000000000042a198	mov	w24, #0x1
000000000042a19c	mov	x21, #0x8
000000000042a1a0	movk	x21, #0x100, lsl #16
000000000042a1a4	movk	x21, #0x1a0, lsl #32
000000000042a1a8	adrp	x8, 1437 ; 0x9c7000
000000000042a1ac	add	x8, x8, #0x8d8
000000000042a1b0	add	x8, x8, #0x10
000000000042a1b4	str	x8, [sp, #0x48]
000000000042a1b8	adrp	x8, 1433 ; 0x9c3000
000000000042a1bc	add	x8, x8, #0xe10
000000000042a1c0	add	x8, x8, #0x10
000000000042a1c4	str	x8, [sp, #0x40]
000000000042a1c8	adrp	x8, 1337 ; 0x963000
000000000042a1cc	ldr	d8, [x8, #0x8d8]
000000000042a1d0	adrp	x8, 1339 ; 0x965000
000000000042a1d4	ldr	d9, [x8, #0xdc8]
000000000042a1d8	ldr	w8, [x0, #0x30]
000000000042a1dc	cmp	w8, #0xe
000000000042a1e0	b.eq	0x42a1f0
000000000042a1e4	ldr	w8, [x0, #0x34]
000000000042a1e8	cmp	w8, #0x11
000000000042a1ec	b.ne	0x42a2c8
000000000042a1f0	bl	__ZN7Segment19FindPrevRootOrInfixEP10LigandNode
000000000042a1f4	cbz	x0, 0x42a24c
000000000042a1f8	mov	x19, x0
000000000042a1fc	ldr	w8, [x19, #0x30]
000000000042a200	cmp	w8, #0x3
000000000042a204	b.ne	0x42a2f4
000000000042a208	ldr	w8, [x19, #0x34]
000000000042a20c	cmp	w8, #0x23
000000000042a210	b.eq	0x42a224
000000000042a214	cmp	w8, #0x83
000000000042a218	b.eq	0x42a224
000000000042a21c	cmp	w8, #0x5c
000000000042a220	b.ne	0x42a2f4
000000000042a224	ldr	x8, [x19, #0x378]
000000000042a228	cbz	x8, 0x42a2f4
000000000042a22c	ldr	w8, [x8, #0x30]
000000000042a230	cmp	w8, #0x7
000000000042a234	ccmp	w8, #0x1, #0x4, ne
000000000042a238	b.ne	0x42a2f4
000000000042a23c	mov	x0, x19
000000000042a240	bl	__ZN7Segment19FindPrevRootOrInfixEP10LigandNode
000000000042a244	mov	x19, x0
000000000042a248	cbnz	x0, 0x42a1fc
000000000042a24c	ldur	x0, [x29, #-0xd8]
000000000042a250	cbz	x0, 0x42d21c
000000000042a254	ldr	w8, [x0, #0x34]
000000000042a258	cmp	w8, #0x3c
000000000042a25c	b.ne	0x42d21c
000000000042a260	mov	w1, #0x0
000000000042a264	bl	__ZN7Segment19FindPriorNonOrdinalEP10LigandNodeb
000000000042a268	cbz	x0, 0x42d21c
000000000042a26c	mov	x19, x0
000000000042a270	ldr	w8, [x0, #0x30]
000000000042a274	cmp	w8, #0x19
000000000042a278	b.ne	0x42d21c
000000000042a27c	mov	x0, x19
000000000042a280	bl	__ZN7Segment19FindPrevRootOrInfixEP10LigandNode
000000000042a284	cbz	x0, 0x42d21c
000000000042a288	mov	x19, x0
000000000042a28c	ldr	w8, [x0, #0x30]
000000000042a290	cmp	w8, #0x28
000000000042a294	lsl	x9, x24, x8
000000000042a298	and	x9, x9, x21
000000000042a29c	ccmp	x9, #0x0, #0x4, ls
000000000042a2a0	b.eq	0x42a2b4
000000000042a2a4	mov	x0, x19
000000000042a2a8	bl	__ZNK10LigandNode12HasAttachOutEv
000000000042a2ac	tbnz	w0, #0x0, 0x42a27c
000000000042a2b0	b	0x42a2d8
000000000042a2b4	ldr	w9, [x19, #0x34]
000000000042a2b8	cmp	w9, #0x47
000000000042a2bc	ccmp	w8, #0x5, #0x4, ne
000000000042a2c0	b.eq	0x42a2a4
000000000042a2c4	b	0x42a2dc
000000000042a2c8	ldr	x0, [x0, #0x370]
000000000042a2cc	stur	x0, [x29, #-0xd8]
000000000042a2d0	cbnz	x0, 0x42a1d8
000000000042a2d4	b	0x42d2b8
000000000042a2d8	ldr	w8, [x19, #0x30]
000000000042a2dc	cmp	w8, #0x28
000000000042a2e0	b.hi	0x42a498
000000000042a2e4	mov	w9, w8
000000000042a2e8	lsl	x9, x24, x9
000000000042a2ec	tst	x9, x21
000000000042a2f0	b.eq	0x42a498
000000000042a2f4	ldr	w8, [x19, #0x34]
000000000042a2f8	cmp	w8, #0x3a
000000000042a2fc	b.eq	0x42a308
000000000042a300	cmp	w8, #0x23
000000000042a304	b.ne	0x42a394
000000000042a308	sub	x8, x29, #0xd0
000000000042a30c	mov	x0, x20
000000000042a310	mov	x1, x19
000000000042a314	bl	__ZN7Segment12SplitSegmentEP10LigandNode
000000000042a318	add	x0, sp, #0xd0
000000000042a31c	sub	x1, x29, #0xd0
000000000042a320	bl	__ZN7SegmentC2ERKS_
000000000042a324	ldr	x8, [sp, #0x48]
000000000042a328	str	x8, [sp, #0xd0]
000000000042a32c	ldr	x8, [sp, #0x40]
000000000042a330	stur	x8, [x29, #-0xd0]
000000000042a334	ldr	x8, [sp, #0x50]
000000000042a338	str	x8, [sp, #0xb0]
000000000042a33c	add	x0, sp, #0xb0
000000000042a340	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000042a344	mov	x0, x20
000000000042a348	mov	w1, #0x0
000000000042a34c	mov	w2, #0x0
000000000042a350	bl	__ZN7Segment17ConsolidateChunksEbb
000000000042a354	mov	x0, x20
000000000042a358	bl	__ZN7Segment11LastChunkOfEv
000000000042a35c	mov	x19, x0
000000000042a360	add	x1, sp, #0xd0
000000000042a364	mov	x0, x20
000000000042a368	bl	__ZN7Segment13AppendSegmentERS_
000000000042a36c	cbz	x19, 0x42a480
000000000042a370	ldr	w8, [x19, #0x30]
000000000042a374	cmp	w8, #0x28
000000000042a378	b.hi	0x42a46c
000000000042a37c	lsl	x9, x24, x8
000000000042a380	tst	x9, x21
000000000042a384	b.eq	0x42a46c
000000000042a388	add	x0, sp, #0xd0
000000000042a38c	bl	__ZN11TempSegmentD2Ev
000000000042a390	ldr	w8, [x19, #0x34]
000000000042a394	cmp	w8, #0x40
000000000042a398	b.eq	0x42a3b0
000000000042a39c	ldr	x8, [x19, #0x370]
000000000042a3a0	cbz	x8, 0x42a3c0
000000000042a3a4	ldr	w8, [x8, #0x30]
000000000042a3a8	cmp	w8, #0x10
000000000042a3ac	b.ne	0x42a3c0
000000000042a3b0	ldur	x8, [x29, #-0xd8]
000000000042a3b4	ldr	x8, [x8, #0x370]
000000000042a3b8	stur	x8, [x29, #-0xd8]
000000000042a3bc	b	0x42ccb8
000000000042a3c0	add	x27, x19, #0x128
000000000042a3c4	ldp	x9, x8, [x19, #0x128]
000000000042a3c8	sub	x8, x8, x9
000000000042a3cc	and	x8, x8, #0x7fffffff8
000000000042a3d0	cmp	x8, #0x8
000000000042a3d4	b.ne	0x42a424
000000000042a3d8	mov	x0, x19
000000000042a3dc	ldr	x8, [x0, #0x48]!
000000000042a3e0	ldr	x8, [x8, #0x130]
000000000042a3e4	blr	x8
000000000042a3e8	cmp	w0, #0x1
000000000042a3ec	b.lt	0x42a424
000000000042a3f0	ldr	x8, [x27]
000000000042a3f4	ldr	x8, [x8]
000000000042a3f8	ldr	w8, [x8, #0x14]
000000000042a3fc	cmp	w8, #0x1
000000000042a400	b.ne	0x42a424
000000000042a404	ldur	x0, [x29, #-0xd8]
000000000042a408	bl	__ZNK10LigandNode11HasAttachInEv
000000000042a40c	cbz	w0, 0x42a424
000000000042a410	ldur	x8, [x29, #-0xd8]
000000000042a414	ldr	x9, [x8, #0x198]
000000000042a418	str	x9, [x8, #0x1a0]
000000000042a41c	str	d8, [x8, #0x30]
000000000042a420	b	0x42ccb8
000000000042a424	ldr	w8, [x19, #0x34]
000000000042a428	cmp	w8, #0x2d
000000000042a42c	b.ne	0x42a4d8
000000000042a430	ldr	x8, [x19]
000000000042a434	ldr	x8, [x8, #0x20]
000000000042a438	mov	x0, x19
000000000042a43c	blr	x8
000000000042a440	cmp	w0, #0x1
000000000042a444	b.le	0x42a4b0
000000000042a448	ldr	x8, [x19]
000000000042a44c	ldr	x8, [x8, #0x20]
000000000042a450	mov	x0, x19
000000000042a454	blr	x8
000000000042a458	ldur	x8, [x29, #-0xd8]
000000000042a45c	ldr	w9, [x8, #0x38]
000000000042a460	cmp	w0, w9
000000000042a464	b.ge	0x42a4b4
000000000042a468	b	0x42a4d0
000000000042a46c	ldr	w9, [x19, #0x34]
000000000042a470	cmp	w9, #0x47
000000000042a474	b.eq	0x42a388
000000000042a478	cmp	w8, #0x5
000000000042a47c	b.eq	0x42a388
000000000042a480	ldur	x8, [x29, #-0xd8]
000000000042a484	ldr	x8, [x8, #0x370]
000000000042a488	stur	x8, [x29, #-0xd8]
000000000042a48c	add	x0, sp, #0xd0
000000000042a490	bl	__ZN11TempSegmentD2Ev
000000000042a494	b	0x42ccb8
000000000042a498	ldr	w9, [x19, #0x34]
000000000042a49c	cmp	w8, #0x5
000000000042a4a0	mov	w8, #0x47
000000000042a4a4	ccmp	w9, w8, #0x4, ne
000000000042a4a8	b.eq	0x42a2f4
000000000042a4ac	b	0x42d21c
000000000042a4b0	ldur	x8, [x29, #-0xd8]
000000000042a4b4	ldr	w9, [x8, #0x34]
000000000042a4b8	and	w9, w9, #0xfffffffe
000000000042a4bc	cmp	w9, #0x3c
000000000042a4c0	b.eq	0x42a4d8
000000000042a4c4	ldr	w8, [x8, #0x38]
000000000042a4c8	cmp	w8, #0x2
000000000042a4cc	b.eq	0x42a4d8
000000000042a4d0	mov	x0, x19
000000000042a4d4	bl	__ZN8nomToken20JoinAdjacentRadicalsEv
000000000042a4d8	ldr	w8, [x19, #0x30]
000000000042a4dc	cmp	w8, #0x3
000000000042a4e0	b.ne	0x42a55c
000000000042a4e4	ldr	w8, [x19, #0x34]
000000000042a4e8	cmp	w8, #0x43
000000000042a4ec	b.ne	0x42a55c
000000000042a4f0	ldr	w8, [x19, #0x38]
000000000042a4f4	cmp	w8, #0x1
000000000042a4f8	b.le	0x42a52c
000000000042a4fc	mov	x0, x19
000000000042a500	ldr	x8, [x0, #0x48]!
000000000042a504	ldr	x8, [x8, #0x130]
000000000042a508	blr	x8
000000000042a50c	cmp	w0, #0x1
000000000042a510	b.lt	0x42a55c
000000000042a514	ldr	x8, [x27]
000000000042a518	ldr	x8, [x8]
000000000042a51c	ldr	w8, [x8, #0x14]
000000000042a520	cmp	w8, #0x5
000000000042a524	b.ne	0x42a55c
000000000042a528	b	0x42d434
000000000042a52c	ldr	x8, [x19, #0x378]
; ... (truncated 3368 instructions)
```

### `Segment::MergeStandaloneGroups()`

- **符号原名**：`__ZN7Segment21MergeStandaloneGroupsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2993 行

```asm
0000000000446d2c	stp	x28, x27, [sp, #-0x60]!
0000000000446d30	stp	x26, x25, [sp, #0x10]
0000000000446d34	stp	x24, x23, [sp, #0x20]
0000000000446d38	stp	x22, x21, [sp, #0x30]
0000000000446d3c	stp	x20, x19, [sp, #0x40]
0000000000446d40	stp	x29, x30, [sp, #0x50]
0000000000446d44	add	x29, sp, #0x50
0000000000446d48	sub	sp, sp, #0x520
0000000000446d4c	mov	x19, x0
0000000000446d50	adrp	x8, 1374 ; 0x9a4000
0000000000446d54	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000446d58	ldr	x8, [x8]
0000000000446d5c	stur	x8, [x29, #-0x68]
0000000000446d60	ldr	x0, [x0, #0x8]
0000000000446d64	str	x0, [sp, #0x100]
0000000000446d68	cbz	x0, 0x449798
0000000000446d6c	add	x8, sp, #0x108
0000000000446d70	add	x8, x8, #0x18
0000000000446d74	str	x8, [sp, #0x20]
0000000000446d78	add	x8, sp, #0x160
0000000000446d7c	add	x20, x8, #0x18
0000000000446d80	mov	w22, #0x1
0000000000446d84	mov	x24, #0x8
0000000000446d88	movk	x24, #0x100, lsl #16
0000000000446d8c	movk	x24, #0x1a0, lsl #32
0000000000446d90	adrp	x8, 1409 ; 0x9c7000
0000000000446d94	add	x8, x8, #0x8d8
0000000000446d98	adrp	x25, 1405 ; 0x9c3000
0000000000446d9c	add	x25, x25, #0xe10
0000000000446da0	add	x9, x8, #0x10
0000000000446da4	add	x8, x25, #0x10
0000000000446da8	stp	x8, x9, [sp, #0x28]
0000000000446dac	adrp	x26, 1231 ; 0x915000
0000000000446db0	add	x26, x26, #0x6c1 ; literal pool for: " "
0000000000446db4	adrp	x28, 1234 ; 0x918000
0000000000446db8	add	x28, x28, #0x660 ; literal pool for: ":"
0000000000446dbc	mov	w1, #0x0
0000000000446dc0	mov	w2, #0x1
0000000000446dc4	bl	__ZN7Segment12FindNextRootEP10LigandNodebb
0000000000446dc8	str	x0, [sp, #0xf8]
0000000000446dcc	cbz	x0, 0x447a14
0000000000446dd0	ldr	x0, [sp, #0x100]
0000000000446dd4	cbz	x0, 0x447a14
0000000000446dd8	ldr	w8, [x0, #0x30]
0000000000446ddc	cmp	w8, #0x28
0000000000446de0	lsl	x8, x22, x8
0000000000446de4	and	x8, x8, x24
0000000000446de8	ccmp	x8, #0x0, #0x4, ls
0000000000446dec	b.eq	0x446fd4
0000000000446df0	ldr	x8, [x0]
0000000000446df4	ldr	x8, [x8, #0x30]
0000000000446df8	blr	x8
0000000000446dfc	cbz	w0, 0x446e6c
0000000000446e00	ldr	x0, [sp, #0xf8]
0000000000446e04	ldr	x8, [x0]
0000000000446e08	ldr	x8, [x8, #0x30]
0000000000446e0c	blr	x8
0000000000446e10	cbnz	w0, 0x447a14
0000000000446e14	ldr	x0, [sp, #0x100]
0000000000446e18	bl	__ZNK10LigandNode12HasAttachOutEv
0000000000446e1c	tbnz	w0, #0x0, 0x447a14
0000000000446e20	ldr	x21, [sp, #0xf8]
0000000000446e24	ldr	w0, [x21, #0x2b4]
0000000000446e28	tbz	w0, #0x1f, 0x446e38
0000000000446e2c	add	x0, x21, #0x260
0000000000446e30	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000446e34	str	w0, [x21, #0x2b4]
0000000000446e38	cmp	w0, #0x1
0000000000446e3c	b.ne	0x447a14
0000000000446e40	ldp	x8, x1, [sp, #0xf8]
0000000000446e44	ldr	w0, [x8, #0x38]
0000000000446e48	mov	x2, x1
0000000000446e4c	mov	w3, #0x0
0000000000446e50	bl	__ZN7Segment17CheckPrevOrdinalsEiP10LigandNodeR8nomTokeni
0000000000446e54	tbnz	w0, #0x0, 0x446e6c
0000000000446e58	ldp	x1, x2, [sp, #0xf8]
0000000000446e5c	ldr	w0, [x1, #0x38]
0000000000446e60	mov	w3, #0x0
0000000000446e64	bl	__ZN7Segment17CheckPrevOrdinalsEiP10LigandNodeR8nomTokeni
0000000000446e68	cbz	w0, 0x447a14
0000000000446e6c	ldr	x0, [sp, #0xf8]
0000000000446e70	bl	__ZNK10LigandNode12HasAttachOutEv
0000000000446e74	tbnz	w0, #0x0, 0x447a14
0000000000446e78	ldr	x0, [sp, #0xf8]
0000000000446e7c	cbz	x0, 0x446e90
0000000000446e80	ldrb	w8, [x0, #0x369]
0000000000446e84	cbnz	w8, 0x447a14
0000000000446e88	ldrb	w8, [x0, #0x368]
0000000000446e8c	cbnz	w8, 0x447a14
0000000000446e90	ldp	x8, x9, [x0, #0x180]
0000000000446e94	cmp	x8, x9
0000000000446e98	b.ne	0x446ff0
0000000000446e9c	ldr	x8, [x0]
0000000000446ea0	ldr	x8, [x8, #0x70]
0000000000446ea4	mov	w1, #0x1
0000000000446ea8	blr	x8
0000000000446eac	cmp	w0, #0x0
0000000000446eb0	b.gt	0x446ff0
0000000000446eb4	ldr	x23, [sp, #0xf8]
0000000000446eb8	add	x0, sp, #0x160
0000000000446ebc	adrp	x1, 1231 ; 0x915000
0000000000446ec0	add	x1, x1, #0x4cc ; literal pool for: "omega"
0000000000446ec4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000446ec8	add	x1, sp, #0x160
0000000000446ecc	mov	x0, x23
0000000000446ed0	mov	w2, #0x0
0000000000446ed4	mov	w3, #0x0
0000000000446ed8	mov	x4, #0x0
0000000000446edc	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000446ee0	cmn	w0, #0x1
0000000000446ee4	b.eq	0x446f2c
0000000000446ee8	ldr	x21, [sp, #0xf8]
0000000000446eec	ldp	x9, x8, [x21, #0x128]
0000000000446ef0	sub	x8, x8, x9
0000000000446ef4	lsr	x8, x8, #3
0000000000446ef8	cmp	w8, #0x1
0000000000446efc	b.gt	0x446fc0
0000000000446f00	mov	x0, x21
0000000000446f04	ldr	x8, [x0, #0x48]!
0000000000446f08	ldr	x8, [x8, #0x130]
0000000000446f0c	blr	x8
0000000000446f10	cmp	w0, #0x1
0000000000446f14	b.lt	0x446fc0
0000000000446f18	ldr	x8, [x21, #0x128]
0000000000446f1c	ldr	x8, [x8]
0000000000446f20	ldr	w8, [x8, #0x14]
0000000000446f24	cmp	w8, #0x6
0000000000446f28	b.ne	0x446fc0
0000000000446f2c	ldr	x21, [sp, #0xf8]
0000000000446f30	ldp	x9, x8, [x21, #0x128]
0000000000446f34	sub	x8, x8, x9
0000000000446f38	and	x8, x8, #0x7fffffff8
0000000000446f3c	cmp	x8, #0x8
0000000000446f40	b.ne	0x446f7c
0000000000446f44	ldr	w8, [x21, #0x34]
0000000000446f48	cmp	w8, #0x4
0000000000446f4c	b.eq	0x446f7c
0000000000446f50	mov	x0, x21
0000000000446f54	ldr	x8, [x0, #0x48]!
0000000000446f58	ldr	x8, [x8, #0x130]
0000000000446f5c	blr	x8
0000000000446f60	cmp	w0, #0x1
0000000000446f64	b.lt	0x446fc0
0000000000446f68	ldr	x8, [x21, #0x128]
0000000000446f6c	ldr	x8, [x8]
0000000000446f70	ldr	w8, [x8, #0x14]
0000000000446f74	cmp	w8, #0x6
0000000000446f78	b.ne	0x446fc0
0000000000446f7c	ldr	x0, [sp, #0x100]
0000000000446f80	ldr	x8, [x0]
0000000000446f84	ldr	x8, [x8, #0x30]
0000000000446f88	blr	x8
0000000000446f8c	cmp	w0, #0x1
0000000000446f90	b.lt	0x446fa8
0000000000446f94	ldr	x0, [sp, #0xf8]
0000000000446f98	ldr	x8, [x0]
0000000000446f9c	ldr	x8, [x8, #0x30]
0000000000446fa0	blr	x8
0000000000446fa4	tbnz	w0, #0x1f, 0x446fc0
0000000000446fa8	ldr	x0, [sp, #0xf8]
0000000000446fac	ldr	x8, [x0]
0000000000446fb0	ldr	x8, [x8, #0x30]
0000000000446fb4	blr	x8
0000000000446fb8	cmp	w0, #0x0
0000000000446fbc	b.le	0x4473f8
0000000000446fc0	mov	w23, #0x1
0000000000446fc4	ldrsb	w8, [sp, #0x177]
0000000000446fc8	tbnz	w8, #0x1f, 0x446fe4
0000000000446fcc	cbnz	w23, 0x446ff0
0000000000446fd0	b	0x447a14
0000000000446fd4	ldr	w8, [x0, #0x34]
0000000000446fd8	cmp	w8, #0x47
0000000000446fdc	b.eq	0x446df0
0000000000446fe0	b	0x447a14
0000000000446fe4	ldr	x0, [sp, #0x160]
0000000000446fe8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000446fec	cbz	w23, 0x447a14
0000000000446ff0	ldr	x0, [sp, #0x100]
0000000000446ff4	ldr	x8, [x0]
0000000000446ff8	ldr	x8, [x8, #0x20]
0000000000446ffc	blr	x8
0000000000447000	cmp	w0, #0x1
0000000000447004	b.eq	0x447a14
0000000000447008	cbnz	w0, 0x44711c
000000000044700c	ldrb	w8, [x19, #0x31]
0000000000447010	cbz	w8, 0x44725c
0000000000447014	ldr	x0, [sp, #0x100]
0000000000447018	mov	w1, #0x1
000000000044701c	mov	w2, #0x0
0000000000447020	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
0000000000447024	cmp	w0, #0x1
0000000000447028	b.lt	0x447060
000000000044702c	ldr	x0, [sp, #0x100]
0000000000447030	mov	w1, #0x1
0000000000447034	mov	w2, #0x0
0000000000447038	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
000000000044703c	ldr	x8, [sp, #0xf8]
0000000000447040	ldr	w8, [x8, #0x38]
0000000000447044	cmp	w0, w8
0000000000447048	b.ne	0x447060
000000000044704c	ldr	x1, [sp, #0x100]
0000000000447050	mov	x2, x1
0000000000447054	mov	w3, #0x0
0000000000447058	bl	__ZN7Segment17CheckPrevOrdinalsEiP10LigandNodeR8nomTokeni
000000000044705c	tbnz	w0, #0x0, 0x44746c
0000000000447060	ldr	x0, [sp, #0xf8]
0000000000447064	mov	w1, #0x1
0000000000447068	mov	w2, #0x0
000000000044706c	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
0000000000447070	cmp	w0, #0x1
0000000000447074	b.lt	0x4470a8
0000000000447078	ldr	x0, [sp, #0xf8]
000000000044707c	mov	w1, #0x1
0000000000447080	mov	w2, #0x0
0000000000447084	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
0000000000447088	ldr	x1, [sp, #0xf8]
000000000044708c	ldr	w8, [x1, #0x38]
0000000000447090	cmp	w0, w8
0000000000447094	b.ne	0x4470b0
0000000000447098	ldr	x2, [sp, #0x100]
000000000044709c	mov	w3, #0x0
00000000004470a0	bl	__ZN7Segment17CheckPrevOrdinalsEiP10LigandNodeR8nomTokeni
00000000004470a4	tbnz	w0, #0x0, 0x44746c
00000000004470a8	ldr	x1, [sp, #0xf8]
00000000004470ac	cbz	x1, 0x447a14
00000000004470b0	ldr	w8, [x1, #0x30]
00000000004470b4	cmp	w8, #0x3
00000000004470b8	b.ne	0x447a14
00000000004470bc	ldr	w8, [x1, #0x34]
00000000004470c0	cmp	w8, #0x3
00000000004470c4	b.eq	0x4470d8
00000000004470c8	cmp	w8, #0x7d
00000000004470cc	b.eq	0x4470d8
00000000004470d0	cmp	w8, #0x1b
00000000004470d4	b.ne	0x447a14
00000000004470d8	ldr	x8, [sp, #0x100]
00000000004470dc	add	x0, x8, #0x48
00000000004470e0	mov	w1, #0x0
00000000004470e4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000004470e8	mov	x23, x0
00000000004470ec	ldr	w0, [x0, #0x4bc]
00000000004470f0	tbz	w0, #0x1f, 0x447100
00000000004470f4	add	x0, x23, #0x468
00000000004470f8	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004470fc	str	w0, [x23, #0x4bc]
0000000000447100	ldr	x8, [sp, #0x100]
0000000000447104	ldp	x8, x9, [x8, #0x128]
0000000000447108	sub	x8, x9, x8
000000000044710c	lsr	x8, x8, #3
0000000000447110	cmp	w0, w8
; ... (truncated 2743 instructions)
```

### `Segment::MakeBridges()`

- **符号原名**：`__ZN7Segment11MakeBridgesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2392 行

```asm
000000000043ab00	stp	x28, x27, [sp, #-0x60]!
000000000043ab04	stp	x26, x25, [sp, #0x10]
000000000043ab08	stp	x24, x23, [sp, #0x20]
000000000043ab0c	stp	x22, x21, [sp, #0x30]
000000000043ab10	stp	x20, x19, [sp, #0x40]
000000000043ab14	stp	x29, x30, [sp, #0x50]
000000000043ab18	add	x29, sp, #0x50
000000000043ab1c	sub	sp, sp, #0x1a0
000000000043ab20	ldr	x21, [x0, #0x8]
000000000043ab24	cbz	x21, 0x43cae0
000000000043ab28	mov	x19, x0
000000000043ab2c	sub	x28, x29, #0xe0
000000000043ab30	add	x10, x28, #0x10
000000000043ab34	add	x11, x28, #0x8
000000000043ab38	add	x9, sp, #0xd0
000000000043ab3c	add	x8, x9, #0x8
000000000043ab40	stp	x8, x11, [sp, #0x40]
000000000043ab44	add	x8, sp, #0x90
000000000043ab48	add	x27, x8, #0x18
000000000043ab4c	add	x8, x9, #0x18
000000000043ab50	stp	x8, x10, [sp, #0x50]
000000000043ab54	mov	w20, #0x1
000000000043ab58	mov	x22, #0x8
000000000043ab5c	movk	x22, #0x100, lsl #16
000000000043ab60	movk	x22, #0x1a0, lsl #32
000000000043ab64	adrp	x8, 1311 ; 0x959000
000000000043ab68	ldr	q0, [x8, #0x420]
000000000043ab6c	str	q0, [sp, #0x20]
000000000043ab70	adrp	x8, 1311 ; 0x959000
000000000043ab74	ldr	q0, [x8, #0x430]
000000000043ab78	str	q0, [sp, #0x10]
000000000043ab7c	adrp	x8, 1421 ; 0x9c7000
000000000043ab80	add	x8, x8, #0x8d8
000000000043ab84	add	x8, x8, #0x10
000000000043ab88	str	x8, [sp, #0x38]
000000000043ab8c	adrp	x8, 1417 ; 0x9c3000
000000000043ab90	add	x8, x8, #0xe10
000000000043ab94	add	x8, x8, #0x10
000000000043ab98	str	x8, [sp, #0x30]
000000000043ab9c	ldr	x8, [x21, #0x370]
000000000043aba0	stur	x8, [x29, #-0x60]
000000000043aba4	ldp	x8, x9, [x21, #0x198]
000000000043aba8	cmp	x8, x9
000000000043abac	b.ne	0x43abdc
000000000043abb0	ldr	x8, [x21]
000000000043abb4	ldr	x8, [x8, #0x20]
000000000043abb8	mov	x0, x21
000000000043abbc	blr	x8
000000000043abc0	cmp	w0, #0x2
000000000043abc4	b.lt	0x43abdc
000000000043abc8	mov	x0, x19
000000000043abcc	mov	x1, x21
000000000043abd0	mov	w2, #0x0
000000000043abd4	mov	w3, #0x1
000000000043abd8	bl	__ZN7Segment10MergeAmbigEP10LigandNodebb
000000000043abdc	ldr	w8, [x21, #0x30]
000000000043abe0	cmp	w8, #0x28
000000000043abe4	lsl	x9, x20, x8
000000000043abe8	and	x9, x9, x22
000000000043abec	ccmp	x9, #0x0, #0x4, ls
000000000043abf0	b.eq	0x43acb4
000000000043abf4	ldp	x8, x9, [x21, #0x198]
000000000043abf8	ldur	x0, [x29, #-0x60]
000000000043abfc	cmp	x8, x9
000000000043ac00	ccmp	x0, #0x0, #0x4, ne
000000000043ac04	b.eq	0x43b388
000000000043ac08	ldr	w8, [x0, #0x30]
000000000043ac0c	cmp	w8, #0x28
000000000043ac10	lsl	x9, x20, x8
000000000043ac14	and	x9, x9, x22
000000000043ac18	ccmp	x9, #0x0, #0x4, ls
000000000043ac1c	b.eq	0x43acc8
000000000043ac20	ldrb	w8, [x0, #0x369]
000000000043ac24	cbnz	w8, 0x43b388
000000000043ac28	ldrb	w8, [x0, #0x368]
000000000043ac2c	cbnz	w8, 0x43b388
000000000043ac30	ldr	w8, [x21, #0x34]
000000000043ac34	cmp	w8, #0xa
000000000043ac38	b.ne	0x43ac48
000000000043ac3c	ldr	w8, [x0, #0x38]
000000000043ac40	cmp	w8, #0x1
000000000043ac44	b.gt	0x43b388
000000000043ac48	mov	w1, #0x1
000000000043ac4c	mov	x2, #0x0
000000000043ac50	mov	w3, #0x1
000000000043ac54	bl	__ZNK8nomToken17TotalFreeValencesEbP5ccSeti
000000000043ac58	mov	x8, x0
000000000043ac5c	ldur	x0, [x29, #-0x60]
000000000043ac60	ldp	x10, x9, [x0, #0x180]
000000000043ac64	sub	x9, x9, x10
000000000043ac68	asr	x9, x9, #3
000000000043ac6c	cmn	x9, w8, sxtw
000000000043ac70	b.ne	0x43ada4
000000000043ac74	ldr	w8, [x0, #0x38]
000000000043ac78	cmp	w8, #0x2
000000000043ac7c	b.lt	0x43ad10
000000000043ac80	bl	__ZNK10LigandNode12HasAttachOutEv
000000000043ac84	cbz	w0, 0x43ad10
000000000043ac88	ldur	x8, [x29, #-0x60]
000000000043ac8c	ldr	w23, [x8, #0x38]
000000000043ac90	ldp	x9, x8, [x21, #0x198]
000000000043ac94	sub	x8, x8, x9
000000000043ac98	cmp	x8, #0x9
000000000043ac9c	b.lo	0x43acdc
000000000043aca0	ldr	x8, [x21]
000000000043aca4	ldr	x8, [x8, #0x68]
000000000043aca8	mov	x0, x21
000000000043acac	blr	x8
000000000043acb0	b	0x43ace0
000000000043acb4	ldr	w9, [x21, #0x34]
000000000043acb8	cmp	w9, #0x47
000000000043acbc	ccmp	w8, #0x5, #0x4, ne
000000000043acc0	b.eq	0x43abf4
000000000043acc4	b	0x43b388
000000000043acc8	ldr	w9, [x0, #0x34]
000000000043accc	cmp	w9, #0x47
000000000043acd0	ccmp	w8, #0x5, #0x4, ne
000000000043acd4	b.eq	0x43ac20
000000000043acd8	b	0x43b388
000000000043acdc	mov	w0, #0x1
000000000043ace0	mul	w23, w0, w23
000000000043ace4	ldr	x8, [x21]
000000000043ace8	ldr	x8, [x8, #0x20]
000000000043acec	mov	x0, x21
000000000043acf0	blr	x8
000000000043acf4	cmp	w23, w0
000000000043acf8	b.ne	0x43ad10
000000000043acfc	ldur	x0, [x29, #-0x60]
000000000043ad00	mov	w1, #0x0
000000000043ad04	mov	w2, #0x0
000000000043ad08	bl	__ZN7Segment12FindNextRootEP10LigandNodebb
000000000043ad0c	cbz	x0, 0x43ada4
000000000043ad10	ldur	x0, [x29, #-0x60]
000000000043ad14	ldr	w8, [x0, #0x34]
000000000043ad18	cmp	w8, #0x5
000000000043ad1c	b.ne	0x43ad78
000000000043ad20	ldp	x9, x8, [x0, #0x128]
000000000043ad24	sub	x8, x8, x9
000000000043ad28	and	x8, x8, #0x7fffffff8
000000000043ad2c	cmp	x8, #0x8
000000000043ad30	b.ne	0x43ad78
000000000043ad34	ldr	x8, [x0]
000000000043ad38	ldr	x8, [x8, #0x20]
000000000043ad3c	blr	x8
000000000043ad40	cmp	w0, #0x2
000000000043ad44	b.lt	0x43ad78
000000000043ad48	ldur	x1, [x29, #-0x60]
000000000043ad4c	mov	x0, x19
000000000043ad50	mov	w2, #0x0
000000000043ad54	mov	w3, #0x1
000000000043ad58	bl	__ZN7Segment10MergeAmbigEP10LigandNodebb
000000000043ad5c	cbz	w0, 0x43ad78
000000000043ad60	ldur	x0, [x29, #-0x60]
000000000043ad64	ldr	x8, [x0]
000000000043ad68	ldr	x8, [x8, #0x68]
000000000043ad6c	blr	x8
000000000043ad70	cmp	w0, #0x1
000000000043ad74	b.gt	0x43ada4
000000000043ad78	ldr	x8, [x21]
000000000043ad7c	ldr	x8, [x8, #0x20]
000000000043ad80	mov	x0, x21
000000000043ad84	blr	x8
000000000043ad88	cmp	w0, #0x2
000000000043ad8c	b.lt	0x43b388
000000000043ad90	ldur	x1, [x29, #-0x60]
000000000043ad94	mov	x0, x21
000000000043ad98	mov	x2, x1
000000000043ad9c	bl	__ZN7Segment23CheckPrevQuotedOrdinalsEP10LigandNodeRS0_S2_
000000000043ada0	cbz	x0, 0x43b388
000000000043ada4	ldur	x8, [x29, #-0x60]
000000000043ada8	ldp	x8, x9, [x8, #0x180]
000000000043adac	sub	x8, x9, x8
000000000043adb0	cmp	x8, #0x8
000000000043adb4	b.ne	0x43ae38
000000000043adb8	ldp	x8, x9, [x21, #0x198]
000000000043adbc	cmp	x8, x9
000000000043adc0	b.eq	0x43add0
000000000043adc4	ldr	w23, [x8]
000000000043adc8	tbz	w23, #0x1f, 0x43add4
000000000043adcc	b	0x43ae0c
000000000043add0	mov	x23, #0x0
000000000043add4	mov	x0, x21
000000000043add8	ldr	x8, [x0, #0x48]!
000000000043addc	ldr	x8, [x8, #0x130]
000000000043ade0	blr	x8
000000000043ade4	cmp	w0, w23
000000000043ade8	b.le	0x43ae0c
000000000043adec	ldr	x8, [x21, #0x128]
000000000043adf0	ldr	x8, [x8, x23, lsl #3]
000000000043adf4	ldr	w8, [x8, #0x14]
000000000043adf8	cmp	w8, #0x6
000000000043adfc	b.ne	0x43ae0c
000000000043ae00	ldur	x23, [x29, #-0x60]
000000000043ae04	cbnz	x23, 0x43ae1c
000000000043ae08	b	0x43b0e4
000000000043ae0c	ldur	x23, [x29, #-0x60]
000000000043ae10	ldrb	w8, [x23, #0x380]
000000000043ae14	cmp	w8, #0x20
000000000043ae18	b.ne	0x43ae38
000000000043ae1c	ldr	w8, [x23, #0x30]
000000000043ae20	cmp	w8, #0x28
000000000043ae24	b.hi	0x43b0d8
000000000043ae28	lsl	x8, x20, x8
000000000043ae2c	mov	x9, #0x1a000000000
000000000043ae30	tst	x8, x9
000000000043ae34	b.eq	0x43b0d8
000000000043ae38	ldur	x8, [x29, #-0x60]
000000000043ae3c	ldr	w23, [x8, #0x38]
000000000043ae40	cmp	w23, #0x2
000000000043ae44	b.lt	0x43b388
000000000043ae48	ldr	x8, [x21]
000000000043ae4c	ldr	x8, [x8, #0x20]
000000000043ae50	mov	x0, x21
000000000043ae54	blr	x8
000000000043ae58	mov	x8, x0
000000000043ae5c	ldur	x0, [x29, #-0x60]
000000000043ae60	cmp	w23, w8
000000000043ae64	b.eq	0x43ae7c
000000000043ae68	ldrsw	x8, [x0, #0x38]
000000000043ae6c	ldp	x10, x9, [x21, #0x198]
000000000043ae70	sub	x9, x9, x10
000000000043ae74	cmp	x8, x9, asr #3
000000000043ae78	b.ne	0x43b098
000000000043ae7c	ldr	x8, [x0]
000000000043ae80	ldr	x8, [x8, #0x20]
000000000043ae84	blr	x8
000000000043ae88	cmp	w0, #0x2
000000000043ae8c	b.lt	0x43af78
000000000043ae90	ldur	x0, [x29, #-0x60]
000000000043ae94	ldr	x8, [x0]
000000000043ae98	ldr	x8, [x8, #0x20]
000000000043ae9c	blr	x8
000000000043aea0	mov	x23, x0
000000000043aea4	ldur	x0, [x29, #-0x60]
000000000043aea8	ldr	x8, [x0]
000000000043aeac	ldr	x8, [x8, #0x68]
000000000043aeb0	blr	x8
000000000043aeb4	cmp	w23, w0
000000000043aeb8	b.ne	0x43af78
000000000043aebc	ldur	x23, [x29, #-0x60]
000000000043aec0	sub	x0, x29, #0x90
000000000043aec4	adrp	x1, 1243 ; 0x915000
000000000043aec8	add	x1, x1, #0x4cc ; literal pool for: "omega"
000000000043aecc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000043aed0	sub	x1, x29, #0x90
000000000043aed4	mov	x0, x23
000000000043aed8	mov	w2, #0x0
000000000043aedc	mov	w3, #0x0
000000000043aee0	mov	x4, #0x0
000000000043aee4	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
; ... (truncated 2142 instructions)
```

### `Segment::MergeLinkingChains()`

- **符号原名**：`__ZN7Segment18MergeLinkingChainsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2349 行

```asm
000000000042fc0c	stp	x28, x27, [sp, #-0x60]!
000000000042fc10	stp	x26, x25, [sp, #0x10]
000000000042fc14	stp	x24, x23, [sp, #0x20]
000000000042fc18	stp	x22, x21, [sp, #0x30]
000000000042fc1c	stp	x20, x19, [sp, #0x40]
000000000042fc20	stp	x29, x30, [sp, #0x50]
000000000042fc24	add	x29, sp, #0x50
000000000042fc28	sub	sp, sp, #0x1a0
000000000042fc2c	mov	x19, x0
000000000042fc30	adrp	x8, 1397 ; 0x9a4000
000000000042fc34	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000042fc38	ldr	x8, [x8]
000000000042fc3c	stur	x8, [x29, #-0x68]
000000000042fc40	ldr	x20, [x0, #0x8]
000000000042fc44	cbz	x20, 0x430074
000000000042fc48	mov	w24, #0x1
000000000042fc4c	mov	x25, #0x8
000000000042fc50	movk	x25, #0x100, lsl #16
000000000042fc54	movk	x25, #0x1a0, lsl #32
000000000042fc58	adrp	x21, 1254 ; 0x915000
000000000042fc5c	add	x21, x21, #0x4cc ; literal pool for: "omega"
000000000042fc60	adrp	x22, 1255 ; 0x916000
000000000042fc64	add	x22, x22, #0x255 ; literal pool for: "n"
000000000042fc68	ldr	w8, [x20, #0x30]
000000000042fc6c	cmp	w8, #0x28
000000000042fc70	lsl	x8, x24, x8
000000000042fc74	and	x8, x8, x25
000000000042fc78	ccmp	x8, #0x0, #0x4, ls
000000000042fc7c	b.eq	0x43000c
000000000042fc80	ldr	w8, [x20, #0x38]
000000000042fc84	cmp	w8, #0x1
000000000042fc88	b.ne	0x430018
000000000042fc8c	ldr	x8, [x20, #0x370]
000000000042fc90	cbz	x8, 0x430018
000000000042fc94	ldr	w8, [x8, #0x30]
000000000042fc98	cmp	w8, #0x7
000000000042fc9c	ccmp	w8, #0x1, #0x4, ne
000000000042fca0	b.ne	0x430018
000000000042fca4	mov	x0, x20
000000000042fca8	bl	__ZNK10LigandNode12HasAttachOutEv
000000000042fcac	cbz	w0, 0x430018
000000000042fcb0	ldr	x0, [x20, #0x378]
000000000042fcb4	str	x0, [sp, #0x50]
000000000042fcb8	cbz	x0, 0x430018
000000000042fcbc	ldr	w8, [x0, #0x30]
000000000042fcc0	cmp	w8, #0x28
000000000042fcc4	lsl	x8, x24, x8
000000000042fcc8	and	x8, x8, x25
000000000042fccc	ccmp	x8, #0x0, #0x4, ls
000000000042fcd0	b.eq	0x430024
000000000042fcd4	ldr	x8, [x0, #0x378]
000000000042fcd8	cbz	x8, 0x430018
000000000042fcdc	ldr	w8, [x8, #0x30]
000000000042fce0	cmp	w8, #0x7
000000000042fce4	ccmp	w8, #0x1, #0x4, ne
000000000042fce8	b.ne	0x430018
000000000042fcec	ldr	w8, [x0, #0x34]
000000000042fcf0	cmp	w8, #0x2f
000000000042fcf4	b.ne	0x42fd04
000000000042fcf8	ldrb	w8, [x20, #0x380]
000000000042fcfc	cmp	w8, #0x28
000000000042fd00	b.ne	0x430018
000000000042fd04	bl	__ZNK10LigandNode12HasAttachOutEv
000000000042fd08	cbz	w0, 0x430018
000000000042fd0c	ldr	x0, [sp, #0x50]
000000000042fd10	ldr	x8, [x0]
000000000042fd14	ldr	x8, [x8, #0x20]
000000000042fd18	blr	x8
000000000042fd1c	mov	x23, x0
000000000042fd20	ldr	x0, [sp, #0x50]
000000000042fd24	ldr	x8, [x0]
000000000042fd28	ldr	x8, [x8, #0x60]
000000000042fd2c	blr	x8
000000000042fd30	cmp	w23, w0
000000000042fd34	b.ne	0x430018
000000000042fd38	mov	x0, x20
000000000042fd3c	mov	w1, #0x0
000000000042fd40	mov	x2, #0x0
000000000042fd44	mov	w3, #0x1
000000000042fd48	bl	__ZNK8nomToken17TotalFreeValencesEbP5ccSeti
000000000042fd4c	mov	x23, x0
000000000042fd50	ldr	x0, [sp, #0x50]
000000000042fd54	ldr	x8, [x0]
000000000042fd58	ldr	x8, [x8, #0x20]
000000000042fd5c	blr	x8
000000000042fd60	cmp	w23, w0
000000000042fd64	b.lt	0x430018
000000000042fd68	ldr	x1, [sp, #0x50]
000000000042fd6c	ldr	w3, [x1, #0x38]
000000000042fd70	mov	x0, x19
000000000042fd74	mov	x2, x20
000000000042fd78	mov	w4, #0x0
000000000042fd7c	bl	__ZN7Segment22ConfirmMinimumOrdinalsEP10LigandNodeRS0_ib
000000000042fd80	ldr	x1, [sp, #0x50]
000000000042fd84	ldr	w0, [x1, #0x38]
000000000042fd88	mov	x2, x20
000000000042fd8c	mov	w3, #0x0
000000000042fd90	bl	__ZN7Segment17CheckPrevOrdinalsEiP10LigandNodeR8nomTokeni
000000000042fd94	tbnz	w0, #0x0, 0x430018
000000000042fd98	ldr	x8, [sp, #0x50]
000000000042fd9c	cbz	x8, 0x42fe04
000000000042fda0	ldr	w9, [x8, #0x30]
000000000042fda4	cmp	w9, #0x3
000000000042fda8	b.ne	0x42fe04
000000000042fdac	ldr	w9, [x8, #0x34]
000000000042fdb0	cmp	w9, #0x3
000000000042fdb4	b.eq	0x42fdc8
000000000042fdb8	cmp	w9, #0x7d
000000000042fdbc	b.eq	0x42fdc8
000000000042fdc0	cmp	w9, #0x1b
000000000042fdc4	b.ne	0x42fe04
000000000042fdc8	ldr	w9, [x8, #0x38]
000000000042fdcc	cmp	w9, #0x1
000000000042fdd0	b.ne	0x42fe04
000000000042fdd4	ldr	x8, [x8, #0x378]
000000000042fdd8	add	x0, x8, #0x18
000000000042fddc	mov	x1, x22
000000000042fde0	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000042fde4	cbz	w0, 0x42fe04
000000000042fde8	ldr	x8, [sp, #0x50]
000000000042fdec	ldr	w0, [x8, #0x38]
000000000042fdf0	ldr	x1, [x8, #0x378]
000000000042fdf4	mov	x2, x20
000000000042fdf8	mov	w3, #0x0
000000000042fdfc	bl	__ZN7Segment17CheckPrevOrdinalsEiP10LigandNodeR8nomTokeni
000000000042fe00	tbnz	w0, #0x0, 0x430018
000000000042fe04	ldr	x0, [sp, #0x50]
000000000042fe08	ldr	w8, [x0, #0x38]
000000000042fe0c	cmp	w8, #0x2
000000000042fe10	b.lt	0x42fe30
000000000042fe14	mov	w1, #0x1
000000000042fe18	mov	w2, #0x0
000000000042fe1c	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
000000000042fe20	ldr	x8, [sp, #0x50]
000000000042fe24	ldr	w8, [x8, #0x38]
000000000042fe28	cmp	w0, w8
000000000042fe2c	b.ge	0x430034
000000000042fe30	stp	xzr, xzr, [x29, #-0xc0]
000000000042fe34	stur	xzr, [x29, #-0xb0]
000000000042fe38	add	x0, sp, #0xc0
000000000042fe3c	mov	x1, x21
000000000042fe40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000042fe44	add	x1, sp, #0xc0
000000000042fe48	mov	x0, x20
000000000042fe4c	mov	w2, #0x0
000000000042fe50	mov	w3, #0x0
000000000042fe54	mov	x4, #0x0
000000000042fe58	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000042fe5c	mov	x23, x0
000000000042fe60	ldrsb	w8, [sp, #0xd7]
000000000042fe64	tbz	w8, #0x1f, 0x42fe70
000000000042fe68	ldr	x0, [sp, #0xc0]
000000000042fe6c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000042fe70	cmn	w23, #0x1
000000000042fe74	b.eq	0x42fec0
000000000042fe78	mov	x0, x20
000000000042fe7c	mov	x1, x23
000000000042fe80	mov	w2, #0x0
000000000042fe84	mov	w3, #0x0
000000000042fe88	bl	__ZNK8nomToken12FreeValencesEibb
000000000042fe8c	mov	x23, x0
000000000042fe90	ldr	x0, [sp, #0x50]
000000000042fe94	ldr	x8, [x0]
000000000042fe98	ldr	x8, [x8, #0x60]
000000000042fe9c	blr	x8
000000000042fea0	ldr	x8, [sp, #0x50]
000000000042fea4	ldr	w8, [x8, #0x38]
000000000042fea8	mul	w8, w8, w0
000000000042feac	cmp	w23, w8
000000000042feb0	b.lt	0x42fec0
000000000042feb4	sub	x0, x29, #0xc0
000000000042feb8	mov	x1, x21
000000000042febc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000042fec0	mov	x0, x20
000000000042fec4	mov	w1, #0x0
000000000042fec8	mov	x2, #0x0
000000000042fecc	mov	w3, #0x1
000000000042fed0	bl	__ZNK8nomToken17TotalFreeValencesEbP5ccSeti
000000000042fed4	mov	x23, x0
000000000042fed8	ldr	x0, [sp, #0x50]
000000000042fedc	ldr	x8, [x0]
000000000042fee0	ldr	x8, [x8, #0x60]
000000000042fee4	blr	x8
000000000042fee8	ldr	x1, [sp, #0x50]
000000000042feec	ldr	w8, [x1, #0x38]
000000000042fef0	mul	w9, w8, w0
000000000042fef4	cmp	w23, w9
000000000042fef8	b.eq	0x42ff6c
000000000042fefc	ldr	x8, [x1]
000000000042ff00	ldr	x8, [x8, #0x60]
000000000042ff04	mov	x0, x1
000000000042ff08	blr	x8
000000000042ff0c	stur	w0, [x29, #-0xd0]
000000000042ff10	add	x8, sp, #0xc0
000000000042ff14	sub	x1, x29, #0xd0
000000000042ff18	mov	x0, x20
000000000042ff1c	mov	w2, #0x0
000000000042ff20	mov	w3, #-0x1
000000000042ff24	mov	x4, #0x0
000000000042ff28	bl	__ZN8nomToken27FindAllAttachmentCandidatesERKiiiPS_
000000000042ff2c	ldr	x0, [sp, #0x50]
000000000042ff30	ldr	w23, [x0, #0x38]
000000000042ff34	ldr	x8, [x0]
000000000042ff38	ldr	x8, [x8, #0x60]
000000000042ff3c	blr	x8
000000000042ff40	mov	x3, x0
000000000042ff44	add	x1, sp, #0xc0
000000000042ff48	mov	x0, x20
000000000042ff4c	mov	x2, x23
000000000042ff50	bl	__ZN8nomToken18AtomsAreEquivalentERK5ccSetii
000000000042ff54	tbnz	w0, #0x0, 0x42ff5c
000000000042ff58	strb	w24, [x20, #0x1d2]
000000000042ff5c	add	x0, sp, #0xc0
000000000042ff60	bl	__ZN5ccSetD1Ev
000000000042ff64	ldr	x1, [sp, #0x50]
000000000042ff68	ldr	w8, [x1, #0x38]
000000000042ff6c	cmp	w8, #0x1
000000000042ff70	b.lt	0x42ffe0
000000000042ff74	mov	w26, #0x0
000000000042ff78	add	x23, x20, #0x18
000000000042ff7c	sub	x2, x29, #0xc0
000000000042ff80	mov	x0, x20
000000000042ff84	mov	w3, #0x0
000000000042ff88	mov	w4, #0x0
000000000042ff8c	mov	w5, #0x0
000000000042ff90	mov	w6, #0x0
000000000042ff94	bl	__ZN8nomToken11MergeLigandERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEbbbb
000000000042ff98	ldr	x8, [sp, #0x50]
000000000042ff9c	add	x0, x8, #0x18
000000000042ffa0	add	x8, sp, #0xc0
000000000042ffa4	mov	x1, x23
000000000042ffa8	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
000000000042ffac	ldrsb	w8, [x20, #0x2f]
000000000042ffb0	tbz	w8, #0x1f, 0x42ffbc
000000000042ffb4	ldr	x0, [x23]
000000000042ffb8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000042ffbc	ldr	q0, [sp, #0xc0]
000000000042ffc0	str	q0, [x23]
000000000042ffc4	ldr	x8, [sp, #0xd0]
000000000042ffc8	str	x8, [x23, #0x10]
000000000042ffcc	add	w26, w26, #0x1
000000000042ffd0	ldr	x1, [sp, #0x50]
000000000042ffd4	ldr	w8, [x1, #0x38]
000000000042ffd8	cmp	w26, w8
000000000042ffdc	b.lt	0x42ff7c
000000000042ffe0	mov	x0, x20
000000000042ffe4	bl	__ZN8nomToken18RemoveOmegaLocantsEv
000000000042ffe8	add	x1, sp, #0x50
000000000042ffec	mov	x0, x19
000000000042fff0	mov	w2, #0x1
; ... (truncated 2099 instructions)
```

### `Segment::BuildToluene()`

- **符号原名**：`__ZN7Segment12BuildTolueneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2194 行

```asm
0000000000403ae4	sub	sp, sp, #0x120
0000000000403ae8	stp	d9, d8, [sp, #0xb0]
0000000000403aec	stp	x28, x27, [sp, #0xc0]
0000000000403af0	stp	x26, x25, [sp, #0xd0]
0000000000403af4	stp	x24, x23, [sp, #0xe0]
0000000000403af8	stp	x22, x21, [sp, #0xf0]
0000000000403afc	stp	x20, x19, [sp, #0x100]
0000000000403b00	stp	x29, x30, [sp, #0x110]
0000000000403b04	add	x29, sp, #0x110
0000000000403b08	adrp	x8, 1441 ; 0x9a4000
0000000000403b0c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000403b10	ldr	x8, [x8]
0000000000403b14	stur	x8, [x29, #-0x78]
0000000000403b18	ldr	x21, [x0, #0x8]
0000000000403b1c	cbz	x21, 0x4059d0
0000000000403b20	mov	x19, x0
0000000000403b24	adrp	x20, 1306 ; 0x91d000
0000000000403b28	add	x20, x20, #0xf2 ; literal pool for: "2"
0000000000403b2c	adrp	x23, 1316 ; 0x927000
0000000000403b30	add	x23, x23, #0xbbd ; literal pool for: "3"
0000000000403b34	adrp	x8, 1376 ; 0x963000
0000000000403b38	ldr	d8, [x8, #0x8d8]
0000000000403b3c	ldr	w8, [x21, #0x30]
0000000000403b40	and	w9, w8, #0xfffffffe
0000000000403b44	cmp	w9, #0x1e
0000000000403b48	b.ne	0x405818
0000000000403b4c	cmp	w8, #0x1f
0000000000403b50	b.ne	0x403b5c
0000000000403b54	ldr	x8, [x21, #0x378]
0000000000403b58	cbz	x8, 0x405818
0000000000403b5c	ldr	w8, [x21, #0x34]
0000000000403b60	cmp	w8, #0x84
0000000000403b64	b.ne	0x403d58
0000000000403b68	ldr	x0, [x21, #0x378]
0000000000403b6c	cbz	x0, 0x403f88
0000000000403b70	bl	__ZNK8nomToken16IsNumericOrdinalEv
0000000000403b74	cbz	w0, 0x403e00
0000000000403b78	ldr	x0, [x21, #0x378]
0000000000403b7c	ldr	x8, [x0, #0x378]
0000000000403b80	cbz	x8, 0x403e08
0000000000403b84	mov	x0, x8
0000000000403b88	bl	__ZNK8nomToken16IsNumericOrdinalEv
0000000000403b8c	cbz	w0, 0x403e00
0000000000403b90	ldr	x8, [x21, #0x378]
0000000000403b94	ldr	x8, [x8, #0x378]
0000000000403b98	add	x1, x8, #0x18
0000000000403b9c	mov	x0, x21
0000000000403ba0	mov	w2, #0x0
0000000000403ba4	mov	w3, #0x0
0000000000403ba8	mov	x4, #0x0
0000000000403bac	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000403bb0	mov	x27, x0
0000000000403bb4	ldr	x8, [x21, #0x378]
0000000000403bb8	add	x1, x8, #0x18
0000000000403bbc	mov	x0, x21
0000000000403bc0	mov	w2, #0x0
0000000000403bc4	mov	w3, #0x0
0000000000403bc8	mov	x4, #0x0
0000000000403bcc	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000403bd0	mov	x28, x0
0000000000403bd4	ldr	x8, [x21, #0x378]
0000000000403bd8	ldr	x24, [x8, #0x378]
0000000000403bdc	ldrb	w8, [x24, #0x2f]
0000000000403be0	sxtb	w9, w8
0000000000403be4	ldr	x10, [x24, #0x20]
0000000000403be8	cmp	w9, #0x0
0000000000403bec	csel	x26, x10, x8, lt
0000000000403bf0	add	x1, x26, #0x1
0000000000403bf4	add	x0, sp, #0x60
0000000000403bf8	add	x2, sp, #0x50
0000000000403bfc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000403c00	ldrsb	w8, [sp, #0x77]
0000000000403c04	ldr	x9, [sp, #0x60]
0000000000403c08	cmp	w8, #0x0
0000000000403c0c	add	x8, sp, #0x60
0000000000403c10	csel	x25, x9, x8, lt
0000000000403c14	cbz	x26, 0x403c34
0000000000403c18	ldr	x8, [x24, #0x18]!
0000000000403c1c	ldrsb	w9, [x24, #0x17]
0000000000403c20	cmp	w9, #0x0
0000000000403c24	csel	x1, x8, x24, lt
0000000000403c28	mov	x0, x25
0000000000403c2c	mov	x2, x26
0000000000403c30	bl	0x889694 ; symbol stub for: _memmove
0000000000403c34	mov	w8, #0x2c
0000000000403c38	strh	w8, [x25, x26]
0000000000403c3c	ldr	x8, [x21, #0x378]
0000000000403c40	ldr	x9, [x8, #0x18]!
0000000000403c44	ldrb	w10, [x8, #0x17]
0000000000403c48	sxtb	w11, w10
0000000000403c4c	ldr	x12, [x8, #0x8]
0000000000403c50	cmp	w11, #0x0
0000000000403c54	csel	x1, x9, x8, lt
0000000000403c58	csel	x2, x12, x10, lt
0000000000403c5c	add	x0, sp, #0x60
0000000000403c60	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000403c64	ldr	q0, [x0]
0000000000403c68	ldr	x8, [x0, #0x10]
0000000000403c6c	str	x8, [sp, #0x90]
0000000000403c70	str	q0, [sp, #0x80]
0000000000403c74	stp	xzr, xzr, [x0, #0x8]
0000000000403c78	str	xzr, [x0]
0000000000403c7c	add	x0, sp, #0x80
0000000000403c80	adrp	x1, 1301 ; 0x918000
0000000000403c84	add	x1, x1, #0xe77 ; literal pool for: "-"
0000000000403c88	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000403c8c	ldr	q0, [x0]
0000000000403c90	ldr	x8, [x0, #0x10]
0000000000403c94	str	x8, [sp, #0x20]
0000000000403c98	str	q0, [sp, #0x10]
0000000000403c9c	stp	xzr, xzr, [x0, #0x8]
0000000000403ca0	str	xzr, [x0]
0000000000403ca4	mov	x25, x21
0000000000403ca8	ldr	x8, [x25, #0x20]!
0000000000403cac	mov	x26, x25
0000000000403cb0	ldr	x9, [x26, #-0x8]!
0000000000403cb4	ldrb	w10, [x25, #0xf]
0000000000403cb8	sxtb	w11, w10
0000000000403cbc	cmp	w11, #0x0
0000000000403cc0	csel	x1, x9, x26, lt
0000000000403cc4	csel	x2, x8, x10, lt
0000000000403cc8	add	x0, sp, #0x10
0000000000403ccc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000403cd0	ldp	x24, x8, [x0]
0000000000403cd4	str	x8, [sp, #0x38]
0000000000403cd8	ldur	x8, [x0, #0xf]
0000000000403cdc	stur	x8, [sp, #0x3f]
0000000000403ce0	ldrb	w22, [x0, #0x17]
0000000000403ce4	stp	xzr, xzr, [x0, #0x8]
0000000000403ce8	str	xzr, [x0]
0000000000403cec	ldrsb	w8, [x21, #0x2f]
0000000000403cf0	tbz	w8, #0x1f, 0x403cfc
0000000000403cf4	ldr	x0, [x26]
0000000000403cf8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000403cfc	str	x24, [x21, #0x18]
0000000000403d00	ldr	x8, [sp, #0x38]
0000000000403d04	str	x8, [x25]
0000000000403d08	ldur	x8, [sp, #0x3f]
0000000000403d0c	stur	x8, [x25, #0x7]
0000000000403d10	strb	w22, [x21, #0x2f]
0000000000403d14	ldrsb	w8, [sp, #0x27]
0000000000403d18	tbz	w8, #0x1f, 0x403d24
0000000000403d1c	ldr	x0, [sp, #0x10]
0000000000403d20	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000403d24	ldrsb	w8, [sp, #0x97]
0000000000403d28	tbz	w8, #0x1f, 0x403d34
0000000000403d2c	ldr	x0, [sp, #0x80]
0000000000403d30	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000403d34	ldrsb	w8, [sp, #0x77]
0000000000403d38	tbz	w8, #0x1f, 0x403d44
0000000000403d3c	ldr	x0, [sp, #0x60]
0000000000403d40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000403d44	ldr	x1, [x21, #0x378]
0000000000403d48	mov	x0, x19
0000000000403d4c	mov	w2, #0x1
0000000000403d50	bl	__ZN7Segment10DeleteNodeEP10LigandNodeb
0000000000403d54	b	0x403f74
0000000000403d58	str	xzr, [sp, #0x8]
0000000000403d5c	mov	x0, x21
0000000000403d60	mov	x1, x21
0000000000403d64	mov	w2, #0x0
0000000000403d68	mov	w3, #0x0
0000000000403d6c	bl	__ZN7Segment16CheckPrevOrdinalEP10LigandNodeR8nomTokenib
0000000000403d70	str	x0, [sp]
0000000000403d74	cbnz	x0, 0x403dc8
0000000000403d78	ldr	w8, [x21, #0x30]
0000000000403d7c	cmp	w8, #0x1f
0000000000403d80	b.ne	0x403dc8
0000000000403d84	ldr	x0, [x21, #0x378]
0000000000403d88	cbz	x0, 0x403dc8
0000000000403d8c	ldr	w8, [x0, #0x30]
0000000000403d90	cmp	w8, #0x28
0000000000403d94	mov	w9, #0x1
0000000000403d98	lsl	x8, x9, x8
0000000000403d9c	mov	x9, #0x8
0000000000403da0	movk	x9, #0x100, lsl #16
0000000000403da4	movk	x9, #0x1a0, lsl #32
0000000000403da8	and	x8, x8, x9
0000000000403dac	ccmp	x8, #0x0, #0x4, ls
0000000000403db0	b.eq	0x4041cc
0000000000403db4	mov	x1, x21
0000000000403db8	mov	w2, #0x0
0000000000403dbc	mov	w3, #0x0
0000000000403dc0	bl	__ZN7Segment16CheckPrevOrdinalEP10LigandNodeR8nomTokenib
0000000000403dc4	str	x0, [sp]
0000000000403dc8	ldr	x27, [x21, #0x370]
0000000000403dcc	cbz	x27, 0x4040c0
0000000000403dd0	ldr	w8, [x27, #0x30]
0000000000403dd4	cmp	w8, #0x1d
0000000000403dd8	b.eq	0x4040dc
0000000000403ddc	cmp	w8, #0x6
0000000000403de0	b.ne	0x4040d4
0000000000403de4	ldr	w8, [x27, #0x34]
0000000000403de8	sub	w8, w8, #0x40
0000000000403dec	cmn	w8, #0x3
0000000000403df0	b.hi	0x4040d4
0000000000403df4	ldr	w25, [x27, #0x40]
0000000000403df8	ldr	x27, [x27, #0x370]
0000000000403dfc	b	0x4040e0
0000000000403e00	ldr	x0, [x21, #0x378]
0000000000403e04	cbz	x0, 0x403f88
0000000000403e08	ldr	w8, [x0, #0x30]
0000000000403e0c	cmp	w8, #0x1
0000000000403e10	ccmp	w8, #0x7, #0x4, ne
0000000000403e14	b.ne	0x403f88
0000000000403e18	bl	__ZNK8nomToken7IsGreekEv
0000000000403e1c	tbnz	w0, #0x0, 0x403e30
0000000000403e20	ldr	x8, [x21, #0x378]
0000000000403e24	add	x0, x8, #0x18
0000000000403e28	bl	__ZN8nomToken22LooksLikeOrthoMetaParaERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000403e2c	cbz	w0, 0x404170
0000000000403e30	add	x0, sp, #0x10
0000000000403e34	mov	x1, x20
0000000000403e38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000403e3c	add	x1, sp, #0x10
0000000000403e40	mov	x0, x21
0000000000403e44	mov	w2, #0x0
0000000000403e48	mov	w3, #0x0
0000000000403e4c	mov	x4, #0x0
0000000000403e50	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000403e54	mov	x27, x0
0000000000403e58	ldrsb	w8, [sp, #0x27]
0000000000403e5c	tbz	w8, #0x1f, 0x403e68
0000000000403e60	ldr	x0, [sp, #0x10]
0000000000403e64	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000403e68	ldr	x8, [x21, #0x378]
0000000000403e6c	add	x1, x8, #0x18
0000000000403e70	mov	x0, x21
0000000000403e74	mov	w2, #0x0
0000000000403e78	mov	w3, #0x0
0000000000403e7c	mov	x4, #0x0
0000000000403e80	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000403e84	mov	x28, x0
0000000000403e88	ldr	x24, [x21, #0x378]
0000000000403e8c	ldrb	w8, [x24, #0x2f]
0000000000403e90	sxtb	w9, w8
0000000000403e94	ldr	x10, [x24, #0x20]
0000000000403e98	cmp	w9, #0x0
0000000000403e9c	csel	x26, x10, x8, lt
0000000000403ea0	add	x1, x26, #0x1
0000000000403ea4	add	x0, sp, #0x10
0000000000403ea8	add	x2, sp, #0x60
0000000000403eac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000403eb0	ldrsb	w8, [sp, #0x27]
0000000000403eb4	ldr	x9, [sp, #0x10]
0000000000403eb8	cmp	w8, #0x0
0000000000403ebc	add	x8, sp, #0x10
0000000000403ec0	csel	x25, x9, x8, lt
0000000000403ec4	cbz	x26, 0x403ee4
0000000000403ec8	ldr	x8, [x24, #0x18]!
; ... (truncated 1944 instructions)
```

### `Segment::MergeImplicitEsters()`

- **符号原名**：`__ZN7Segment19MergeImplicitEstersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2157 行

```asm
0000000000444950	stp	x28, x27, [sp, #-0x60]!
0000000000444954	stp	x26, x25, [sp, #0x10]
0000000000444958	stp	x24, x23, [sp, #0x20]
000000000044495c	stp	x22, x21, [sp, #0x30]
0000000000444960	stp	x20, x19, [sp, #0x40]
0000000000444964	stp	x29, x30, [sp, #0x50]
0000000000444968	add	x29, sp, #0x50
000000000044496c	sub	sp, sp, #0x700
0000000000444970	adrp	x8, 1376 ; 0x9a4000
0000000000444974	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000444978	ldr	x8, [x8]
000000000044497c	stur	x8, [x29, #-0x68]
0000000000444980	str	x0, [sp, #0x58]
0000000000444984	ldr	x20, [x0, #0x8]
0000000000444988	cbz	x20, 0x44659c
000000000044498c	sub	x9, x29, #0xa0
0000000000444990	add	x8, sp, #0x168
0000000000444994	add	x8, x8, #0x8
0000000000444998	str	x8, [sp, #0x50]
000000000044499c	add	x10, x9, #0x18
00000000004449a0	add	x8, x9, #0x8
00000000004449a4	stp	x8, x10, [sp, #0x30]
00000000004449a8	add	x8, sp, #0x90
00000000004449ac	add	x8, x8, #0x18
00000000004449b0	str	x8, [sp, #0x40]
00000000004449b4	adrp	x8, 1411 ; 0x9c7000
00000000004449b8	add	x8, x8, #0x8d8
00000000004449bc	add	x8, x8, #0x10
00000000004449c0	str	x8, [sp, #0x28]
00000000004449c4	adrp	x8, 1407 ; 0x9c3000
00000000004449c8	add	x8, x8, #0xe10
00000000004449cc	add	x8, x8, #0x10
00000000004449d0	str	x8, [sp, #0x20]
00000000004449d4	ldr	w8, [x20, #0x30]
00000000004449d8	cmp	w8, #0x28
00000000004449dc	mov	w9, #0x1
00000000004449e0	lsl	x8, x9, x8
00000000004449e4	mov	x9, #0x8
00000000004449e8	movk	x9, #0x100, lsl #16
00000000004449ec	movk	x9, #0x1a0, lsl #32
00000000004449f0	and	x8, x8, x9
00000000004449f4	ccmp	x8, #0x0, #0x4, ls
00000000004449f8	b.eq	0x444c54
00000000004449fc	mov	x0, x20
0000000000444a00	bl	__ZNK10LigandNode12HasAttachOutEv
0000000000444a04	tbnz	w0, #0x0, 0x444c60
0000000000444a08	ldr	w8, [x20, #0x34]
0000000000444a0c	cmp	w8, #0x46
0000000000444a10	b.eq	0x444c60
0000000000444a14	ldr	w9, [x20, #0x30]
0000000000444a18	cmp	w9, #0x3
0000000000444a1c	b.ne	0x444a38
0000000000444a20	cmp	w8, #0x2e
0000000000444a24	b.eq	0x444c60
0000000000444a28	ldp	x9, x8, [x20, #0x198]
0000000000444a2c	sub	x8, x8, x9
0000000000444a30	cmp	x8, #0x8
0000000000444a34	b.hi	0x444c60
0000000000444a38	ldr	x8, [x20, #0x370]
0000000000444a3c	cbz	x8, 0x444a54
0000000000444a40	ldr	w8, [x8, #0x30]
0000000000444a44	cmp	w8, #0x19
0000000000444a48	b.eq	0x444c60
0000000000444a4c	cmp	w8, #0x23
0000000000444a50	b.eq	0x444c60
0000000000444a54	mov	x0, x20
0000000000444a58	bl	__ZN7Segment12FindPrevRootEP10LigandNode
0000000000444a5c	cbz	x0, 0x444c60
0000000000444a60	mov	x21, x0
0000000000444a64	ldr	w8, [x0, #0x30]
0000000000444a68	cmp	w8, #0x28
0000000000444a6c	b.hi	0x444cb0
0000000000444a70	mov	w9, #0x1
0000000000444a74	lsl	x8, x9, x8
0000000000444a78	mov	x9, #0x8
0000000000444a7c	movk	x9, #0x100, lsl #16
0000000000444a80	movk	x9, #0x1a0, lsl #32
0000000000444a84	tst	x8, x9
0000000000444a88	b.eq	0x444cb0
0000000000444a8c	mov	x0, x21
0000000000444a90	bl	__ZNK10LigandNode12HasAttachOutEv
0000000000444a94	tbnz	w0, #0x0, 0x444c60
0000000000444a98	ldr	x8, [sp, #0x58]
0000000000444a9c	ldrb	w8, [x8, #0x31]
0000000000444aa0	cbz	w8, 0x444ab0
0000000000444aa4	ldr	w8, [x20, #0x38]
0000000000444aa8	cmp	w8, #0x1
0000000000444aac	b.eq	0x444c60
0000000000444ab0	ldr	x8, [x20, #0x378]
0000000000444ab4	cbz	x8, 0x444acc
0000000000444ab8	ldr	w8, [x8, #0x30]
0000000000444abc	cmp	w8, #0x1
0000000000444ac0	b.eq	0x444b9c
0000000000444ac4	cmp	w8, #0x7
0000000000444ac8	b.eq	0x444b9c
0000000000444acc	add	x22, x21, #0x2b8
0000000000444ad0	mov	x0, x22
0000000000444ad4	mov	w1, #-0x1
0000000000444ad8	bl	__ZNK5ccSet7NextMemEi
0000000000444adc	cmn	w0, #0x1
0000000000444ae0	b.eq	0x444b9c
0000000000444ae4	mov	x23, x0
0000000000444ae8	add	x24, x21, #0x48
0000000000444aec	add	x25, x21, #0x260
0000000000444af0	tbnz	w23, #0x1f, 0x444b84
0000000000444af4	ldr	x8, [x24]
0000000000444af8	ldr	x8, [x8, #0x130]
0000000000444afc	mov	x0, x24
0000000000444b00	blr	x8
0000000000444b04	cmp	w0, w23
0000000000444b08	b.le	0x444b84
0000000000444b0c	ldr	x8, [x21, #0x128]
0000000000444b10	ldr	x8, [x8, w23, uxtw #3]
0000000000444b14	ldr	w8, [x8, #0x14]
0000000000444b18	cmp	w8, #0x7
0000000000444b1c	b.ne	0x444b84
0000000000444b20	mov	x0, x21
0000000000444b24	mov	x1, x23
0000000000444b28	mov	w2, #0x1
0000000000444b2c	mov	w3, #0x0
0000000000444b30	bl	__ZNK8nomToken12FreeValencesEibb
0000000000444b34	cmp	w0, #0x1
0000000000444b38	b.lt	0x444b84
0000000000444b3c	mov	x0, x24
0000000000444b40	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000444b44	add	x0, x0, #0x38
0000000000444b48	mov	x1, x23
0000000000444b4c	bl	__ZNK10ccSetArrayixEi
0000000000444b50	mov	x1, x22
0000000000444b54	bl	__ZNK5ccSet16IntersectionSizeERKS_
0000000000444b58	mov	x26, x0
0000000000444b5c	mov	x0, x24
0000000000444b60	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000444b64	add	x0, x0, #0x38
0000000000444b68	mov	x1, x23
0000000000444b6c	bl	__ZNK10ccSetArrayixEi
0000000000444b70	mov	x1, x25
0000000000444b74	bl	__ZNK5ccSet16IntersectionSizeERKS_
0000000000444b78	add	w8, w0, w26
0000000000444b7c	cmp	w8, #0x1
0000000000444b80	b.eq	0x444c60
0000000000444b84	mov	x0, x22
0000000000444b88	mov	x1, x23
0000000000444b8c	bl	__ZNK5ccSet7NextMemEi
0000000000444b90	mov	x23, x0
0000000000444b94	cmn	w0, #0x1
0000000000444b98	b.ne	0x444af0
0000000000444b9c	add	x0, sp, #0x288
0000000000444ba0	mov	w1, #-0x1
0000000000444ba4	bl	__ZN5ccSetC1Ei
0000000000444ba8	ldp	x19, x8, [x20, #0x180]
0000000000444bac	cmp	x19, x8
0000000000444bb0	b.eq	0x444c6c
0000000000444bb4	add	x22, x20, #0x48
0000000000444bb8	ldr	w1, [x19]
0000000000444bbc	mov	x0, x20
0000000000444bc0	bl	__ZNK8nomToken5NatchEi
0000000000444bc4	cmp	w0, #0x1
0000000000444bc8	b.ne	0x444c34
0000000000444bcc	bl	__Z11csGetPTablev
0000000000444bd0	ldr	w23, [x19]
0000000000444bd4	tbnz	w23, #0x1f, 0x444c34
0000000000444bd8	ldr	x8, [x22]
0000000000444bdc	ldr	x8, [x8, #0x130]
0000000000444be0	mov	x0, x22
0000000000444be4	blr	x8
0000000000444be8	cmp	w0, w23
0000000000444bec	b.le	0x444c34
0000000000444bf0	ldr	x8, [x20, #0x128]
0000000000444bf4	ldr	x8, [x8, x23, lsl #3]
0000000000444bf8	ldr	w8, [x8, #0x14]
0000000000444bfc	cmp	w8, #0x34
0000000000444c00	mov	w9, #0x1
0000000000444c04	lsl	x9, x9, x8
0000000000444c08	mov	x10, #0x100
0000000000444c0c	movk	x10, #0x1, lsl #16
0000000000444c10	movk	x10, #0x4, lsl #32
0000000000444c14	movk	x10, #0x10, lsl #48
0000000000444c18	and	x9, x9, x10
0000000000444c1c	ccmp	x9, #0x0, #0x4, ls
0000000000444c20	b.eq	0x444c48
0000000000444c24	ldr	w1, [x19]
0000000000444c28	add	x0, sp, #0x288
0000000000444c2c	mov	w2, #0x1
0000000000444c30	bl	__ZN5ccSet6SetMemEib
0000000000444c34	add	x19, x19, #0x8
0000000000444c38	ldr	x8, [x20, #0x188]
0000000000444c3c	cmp	x19, x8
0000000000444c40	b.ne	0x444bb8
0000000000444c44	b	0x444c6c
0000000000444c48	cmp	w8, #0x54
0000000000444c4c	b.eq	0x444c24
0000000000444c50	b	0x444c34
0000000000444c54	ldr	w8, [x20, #0x34]
0000000000444c58	cmp	w8, #0x47
0000000000444c5c	b.eq	0x4449fc
0000000000444c60	ldr	x20, [x20, #0x370]
0000000000444c64	cbnz	x20, 0x4449d4
0000000000444c68	b	0x44659c
0000000000444c6c	ldr	w8, [sp, #0x2d8]
0000000000444c70	cmn	w8, #0x1
0000000000444c74	b.ne	0x444d24
0000000000444c78	add	x0, sp, #0x310
0000000000444c7c	adrp	x1, 1233 ; 0x915000
0000000000444c80	add	x1, x1, #0x4cc ; literal pool for: "omega"
0000000000444c84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000444c88	add	x1, sp, #0x310
0000000000444c8c	mov	x0, x20
0000000000444c90	mov	w2, #0x0
0000000000444c94	mov	w3, #0x0
0000000000444c98	mov	x4, #0x0
0000000000444c9c	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000444ca0	cmn	w0, #0x1
0000000000444ca4	b.eq	0x444cc0
0000000000444ca8	mov	w19, #0x0
0000000000444cac	b	0x444cd8
0000000000444cb0	ldr	w8, [x21, #0x34]
0000000000444cb4	cmp	w8, #0x47
0000000000444cb8	b.eq	0x444a8c
0000000000444cbc	b	0x444c60
0000000000444cc0	ldrb	w8, [x20, #0x3c]
0000000000444cc4	cbnz	w8, 0x444cd4
0000000000444cc8	ldr	w8, [x20, #0x38]
0000000000444ccc	cmp	w8, #0x1
0000000000444cd0	b.le	0x445138
0000000000444cd4	mov	w19, #0x1
0000000000444cd8	ldrsb	w8, [sp, #0x327]
0000000000444cdc	tbnz	w8, #0x1f, 0x444ce8
0000000000444ce0	cbnz	w19, 0x444cf4
0000000000444ce4	b	0x444d18
0000000000444ce8	ldr	x0, [sp, #0x310]
0000000000444cec	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000444cf0	cbz	w19, 0x444d18
0000000000444cf4	add	x8, sp, #0x310
0000000000444cf8	mov	x0, x20
0000000000444cfc	mov	w1, #0x1
0000000000444d00	bl	__ZNK8nomToken15FindAcidTerminiEb
0000000000444d04	add	x0, sp, #0x288
0000000000444d08	add	x1, sp, #0x310
0000000000444d0c	bl	__ZN5ccSetaSERKS_
0000000000444d10	add	x0, sp, #0x310
0000000000444d14	bl	__ZN5ccSetD1Ev
0000000000444d18	ldr	w8, [sp, #0x2d8]
0000000000444d1c	cmn	w8, #0x1
0000000000444d20	b.eq	0x446200
0000000000444d24	ldr	x19, [sp, #0x58]
0000000000444d28	mov	x0, x19
0000000000444d2c	mov	x1, x21
0000000000444d30	mov	w2, #0x0
0000000000444d34	mov	w3, #0x1
; ... (truncated 1907 instructions)
```

### `Segment::ModifyNaturals()`

- **符号原名**：`__ZN7Segment14ModifyNaturalsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1968 行

```asm
00000000003f5b74	stp	x28, x27, [sp, #-0x60]!
00000000003f5b78	stp	x26, x25, [sp, #0x10]
00000000003f5b7c	stp	x24, x23, [sp, #0x20]
00000000003f5b80	stp	x22, x21, [sp, #0x30]
00000000003f5b84	stp	x20, x19, [sp, #0x40]
00000000003f5b88	stp	x29, x30, [sp, #0x50]
00000000003f5b8c	add	x29, sp, #0x50
00000000003f5b90	sub	sp, sp, #0x220
00000000003f5b94	mov	x19, x0
00000000003f5b98	adrp	x8, 1455 ; 0x9a4000
00000000003f5b9c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003f5ba0	ldr	x8, [x8]
00000000003f5ba4	stur	x8, [x29, #-0x68]
00000000003f5ba8	bl	__ZN7Segment11LastChunkOfEv
00000000003f5bac	cbz	x0, 0x3f76b4
00000000003f5bb0	mov	x21, x0
00000000003f5bb4	sub	x23, x29, #0xd0
00000000003f5bb8	mov	w22, #0x6c61
00000000003f5bbc	movk	w22, #0x6870, lsl #16
00000000003f5bc0	add	x8, sp, #0xe0
00000000003f5bc4	add	x8, x8, #0x58
00000000003f5bc8	str	x8, [sp, #0x8]
00000000003f5bcc	adrp	x26, 1315 ; 0x918000
00000000003f5bd0	add	x26, x26, #0xe62 ; literal pool for: "5"
00000000003f5bd4	ldr	w8, [x21, #0x34]
00000000003f5bd8	and	w8, w8, #0xffffffef
00000000003f5bdc	cmp	w8, #0x66
00000000003f5be0	b.ne	0x3f5d98
00000000003f5be4	add	x0, sp, #0xe0
00000000003f5be8	mov	x1, x26
00000000003f5bec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003f5bf0	add	x1, sp, #0xe0
00000000003f5bf4	mov	x0, x21
00000000003f5bf8	mov	w2, #0x1
00000000003f5bfc	mov	w3, #0x1
00000000003f5c00	mov	x4, #0x0
00000000003f5c04	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000003f5c08	mov	x28, x0
00000000003f5c0c	ldrsb	w8, [sp, #0xf7]
00000000003f5c10	tbz	w8, #0x1f, 0x3f5c1c
00000000003f5c14	ldr	x0, [sp, #0xe0]
00000000003f5c18	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003f5c1c	ldr	x1, [x21, #0x378]
00000000003f5c20	cbz	x1, 0x3f5c3c
00000000003f5c24	ldr	w8, [x1, #0x30]
00000000003f5c28	cmp	w8, #0x3e
00000000003f5c2c	b.ne	0x3f5c3c
00000000003f5c30	mov	x0, x19
00000000003f5c34	mov	w2, #0x0
00000000003f5c38	bl	__ZN7Segment20MaybeExpandOnePrefixEP10LigandNodeb
00000000003f5c3c	ldr	x20, [x19, #0x8]
00000000003f5c40	cbz	x20, 0x3f5d48
00000000003f5c44	ldr	w8, [x20, #0x30]
00000000003f5c48	cmp	w8, #0x7
00000000003f5c4c	ccmp	w8, #0x1, #0x4, ne
00000000003f5c50	b.ne	0x3f5d40
00000000003f5c54	ldr	x0, [x20, #0x378]
00000000003f5c58	cbz	x0, 0x3f5d40
00000000003f5c5c	bl	__ZNK8nomToken16IsNumericOrdinalEv
00000000003f5c60	cbz	w0, 0x3f5d40
00000000003f5c64	add	x24, x20, #0x18
00000000003f5c68	ldrsb	w8, [x20, #0x2f]
00000000003f5c6c	tbnz	w8, #0x1f, 0x3f5ca8
00000000003f5c70	and	w9, w8, #0xff
00000000003f5c74	mov	x8, x24
00000000003f5c78	cmp	w9, #0x4
00000000003f5c7c	b.eq	0x3f5ce8
00000000003f5c80	cmp	w9, #0x5
00000000003f5c84	b.ne	0x3f5d40
00000000003f5c88	ldr	w8, [x24]
00000000003f5c8c	eor	w8, w8, w22
00000000003f5c90	ldrb	w9, [x24, #0x4]
00000000003f5c94	mov	w10, #0x61
00000000003f5c98	eor	w9, w9, w10
00000000003f5c9c	orr	w8, w8, w9
00000000003f5ca0	cbnz	w8, 0x3f5d40
00000000003f5ca4	b	0x3f5cfc
00000000003f5ca8	ldr	x8, [x20, #0x20]
00000000003f5cac	cmp	x8, #0x4
00000000003f5cb0	b.eq	0x3f5ce4
00000000003f5cb4	cmp	x8, #0x5
00000000003f5cb8	b.ne	0x3f5d40
00000000003f5cbc	ldr	x9, [x24]
00000000003f5cc0	ldr	w10, [x9]
00000000003f5cc4	eor	w10, w10, w22
00000000003f5cc8	ldrb	w9, [x9, #0x4]
00000000003f5ccc	mov	w11, #0x61
00000000003f5cd0	eor	w9, w9, w11
00000000003f5cd4	orr	w9, w10, w9
00000000003f5cd8	cbz	w9, 0x3f5cfc
00000000003f5cdc	cmp	x8, #0x4
00000000003f5ce0	b.ne	0x3f5d40
00000000003f5ce4	ldr	x8, [x24]
00000000003f5ce8	ldr	w8, [x8]
00000000003f5cec	mov	w9, #0x6562
00000000003f5cf0	movk	w9, #0x6174, lsl #16
00000000003f5cf4	cmp	w8, w9
00000000003f5cf8	b.ne	0x3f5d40
00000000003f5cfc	ldr	x8, [x20, #0x378]
00000000003f5d00	add	x0, x8, #0x18
00000000003f5d04	add	x8, sp, #0xe0
00000000003f5d08	mov	x1, x24
00000000003f5d0c	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
00000000003f5d10	ldrsb	w8, [x20, #0x2f]
00000000003f5d14	tbz	w8, #0x1f, 0x3f5d20
00000000003f5d18	ldr	x0, [x24]
00000000003f5d1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003f5d20	ldr	q0, [sp, #0xe0]
00000000003f5d24	str	q0, [x24]
00000000003f5d28	ldr	x8, [sp, #0xf0]
00000000003f5d2c	str	x8, [x24, #0x10]
00000000003f5d30	ldr	x1, [x20, #0x378]
00000000003f5d34	mov	x0, x19
00000000003f5d38	mov	w2, #0x1
00000000003f5d3c	bl	__ZN7Segment10DeleteNodeEP10LigandNodeb
00000000003f5d40	ldr	x20, [x20, #0x370]
00000000003f5d44	cbnz	x20, 0x3f5c44
00000000003f5d48	ldr	x25, [x21, #0x378]
00000000003f5d4c	cbz	x25, 0x3f5d98
00000000003f5d50	mov	w20, #0x1
00000000003f5d54	mov	x24, #0x82
00000000003f5d58	movk	x24, #0x400, lsl #32
00000000003f5d5c	movk	x24, #0x4000, lsl #48
00000000003f5d60	ldr	w8, [x25, #0x30]
00000000003f5d64	cmp	w8, #0x3e
00000000003f5d68	b.hi	0x3f5d90
00000000003f5d6c	cmp	x8, #0x3
00000000003f5d70	b.ne	0x3f5d84
00000000003f5d74	ldr	w8, [x25, #0x34]
00000000003f5d78	cmp	w8, #0x49
00000000003f5d7c	b.ne	0x3f5d90
00000000003f5d80	b	0x3f5f80
00000000003f5d84	lsl	x8, x20, x8
00000000003f5d88	tst	x8, x24
00000000003f5d8c	b.ne	0x3f5f80
00000000003f5d90	ldr	x25, [x25, #0x378]
00000000003f5d94	cbnz	x25, 0x3f5d60
00000000003f5d98	ldr	x21, [x21, #0x378]
00000000003f5d9c	cbnz	x21, 0x3f5bd4
00000000003f5da0	b	0x3f76b4
00000000003f5da4	ldr	w8, [x25, #0x30]
00000000003f5da8	cmp	w8, #0x3e
00000000003f5dac	b.hi	0x3f5dd4
00000000003f5db0	cmp	x8, #0x3
00000000003f5db4	b.ne	0x3f5dc8
00000000003f5db8	ldr	w8, [x25, #0x34]
00000000003f5dbc	cmp	w8, #0x49
00000000003f5dc0	b.ne	0x3f5dd4
00000000003f5dc4	b	0x3f5f80
00000000003f5dc8	lsl	x8, x20, x8
00000000003f5dcc	tst	x8, x24
00000000003f5dd0	b.ne	0x3f5f80
00000000003f5dd4	ldr	x25, [x25, #0x378]
00000000003f5dd8	cbnz	x25, 0x3f5da4
00000000003f5ddc	b	0x3f5d98
00000000003f5de0	adrp	x1, 1332 ; 0x929000
00000000003f5de4	add	x1, x1, #0x3c1 ; literal pool for: "5alpha"
00000000003f5de8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003f5dec	ldr	x8, [x21, #0x378]
00000000003f5df0	ldrsb	w9, [x8, #0x2f]
00000000003f5df4	tbnz	w9, #0x1f, 0x3f5e0c
00000000003f5df8	ldr	q0, [x8, #0x18]!
00000000003f5dfc	str	q0, [sp, #0xc0]
00000000003f5e00	ldr	x8, [x8, #0x10]
00000000003f5e04	str	x8, [sp, #0xd0]
00000000003f5e08	b	0x3f5e18
00000000003f5e0c	ldp	x1, x2, [x8, #0x18]
00000000003f5e10	add	x0, sp, #0xc0
00000000003f5e14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003f5e18	add	x0, sp, #0xe0
00000000003f5e1c	add	x1, sp, #0xc0
00000000003f5e20	mov	w2, #0x0
00000000003f5e24	bl	__ZN9StereoObjC1ENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
00000000003f5e28	ldrsb	w8, [sp, #0xd7]
00000000003f5e2c	tbz	w8, #0x1f, 0x3f5e38
00000000003f5e30	ldr	x0, [sp, #0xc0]
00000000003f5e34	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003f5e38	add	x0, x21, #0x1b0
00000000003f5e3c	add	x1, sp, #0xe0
00000000003f5e40	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
00000000003f5e44	ldr	x22, [x21, #0x378]
00000000003f5e48	ldrb	w8, [x22, #0x2f]
00000000003f5e4c	sxtb	w9, w8
00000000003f5e50	ldr	x10, [x22, #0x20]
00000000003f5e54	cmp	w9, #0x0
00000000003f5e58	csel	x20, x10, x8, lt
00000000003f5e5c	add	x1, x20, #0x1
00000000003f5e60	add	x0, sp, #0xa0
00000000003f5e64	sub	x2, x29, #0xb0
00000000003f5e68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000003f5e6c	ldrsb	w8, [sp, #0xb7]
00000000003f5e70	ldr	x9, [sp, #0xa0]
00000000003f5e74	cmp	w8, #0x0
00000000003f5e78	add	x8, sp, #0xa0
00000000003f5e7c	csel	x24, x9, x8, lt
00000000003f5e80	cbz	x20, 0x3f5ea4
00000000003f5e84	add	x8, x22, #0x18
00000000003f5e88	ldrsb	w9, [x22, #0x2f]
00000000003f5e8c	ldr	x10, [x22, #0x18]
00000000003f5e90	cmp	w9, #0x0
00000000003f5e94	csel	x1, x10, x8, lt
00000000003f5e98	mov	x0, x24
00000000003f5e9c	mov	x2, x20
00000000003f5ea0	bl	0x889694 ; symbol stub for: _memmove
00000000003f5ea4	mov	w8, #0x2d
00000000003f5ea8	strh	w8, [x24, x20]
00000000003f5eac	mov	x22, x21
00000000003f5eb0	ldr	x8, [x22, #0x18]!
00000000003f5eb4	ldrb	w9, [x22, #0x17]
00000000003f5eb8	sxtb	w10, w9
00000000003f5ebc	mov	x20, x22
00000000003f5ec0	ldr	x11, [x20, #0x8]!
00000000003f5ec4	cmp	w10, #0x0
00000000003f5ec8	csel	x1, x8, x22, lt
00000000003f5ecc	csel	x2, x11, x9, lt
00000000003f5ed0	add	x0, sp, #0xa0
00000000003f5ed4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003f5ed8	ldp	x23, x8, [x0]
00000000003f5edc	stur	x8, [x29, #-0x90]
00000000003f5ee0	ldur	x8, [x0, #0xf]
00000000003f5ee4	sub	x26, x29, #0xd0
00000000003f5ee8	stur	x8, [x26, #0x47]
00000000003f5eec	ldrb	w24, [x0, #0x17]
00000000003f5ef0	stp	xzr, xzr, [x0, #0x8]
00000000003f5ef4	str	xzr, [x0]
00000000003f5ef8	ldrsb	w8, [x21, #0x2f]
00000000003f5efc	tbz	w8, #0x1f, 0x3f5f08
00000000003f5f00	ldr	x0, [x22]
00000000003f5f04	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003f5f08	str	x23, [x21, #0x18]
00000000003f5f0c	ldur	x8, [x29, #-0x90]
00000000003f5f10	str	x8, [x20]
00000000003f5f14	ldur	x8, [x26, #0x47]
00000000003f5f18	stur	x8, [x20, #0x7]
00000000003f5f1c	strb	w24, [x21, #0x2f]
00000000003f5f20	ldrsb	w8, [sp, #0xb7]
00000000003f5f24	sub	x23, x29, #0xd0
00000000003f5f28	tbz	w8, #0x1f, 0x3f5f34
00000000003f5f2c	ldr	x0, [sp, #0xa0]
00000000003f5f30	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003f5f34	ldr	x1, [x21, #0x378]
00000000003f5f38	cmp	x25, x1
00000000003f5f3c	mov	w22, #0x6c61
00000000003f5f40	movk	w22, #0x6870, lsl #16
00000000003f5f44	adrp	x26, 1315 ; 0x918000
00000000003f5f48	add	x26, x26, #0xe62 ; literal pool for: "5"
00000000003f5f4c	mov	w20, #0x1
00000000003f5f50	mov	x24, #0x82
00000000003f5f54	movk	x24, #0x400, lsl #32
00000000003f5f58	movk	x24, #0x4000, lsl #48
; ... (truncated 1718 instructions)
```

### `Segment::PrepCharges()`

- **符号原名**：`__ZN7Segment11PrepChargesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1774 行

```asm
0000000000442d98	stp	x28, x27, [sp, #-0x60]!
0000000000442d9c	stp	x26, x25, [sp, #0x10]
0000000000442da0	stp	x24, x23, [sp, #0x20]
0000000000442da4	stp	x22, x21, [sp, #0x30]
0000000000442da8	stp	x20, x19, [sp, #0x40]
0000000000442dac	stp	x29, x30, [sp, #0x50]
0000000000442db0	add	x29, sp, #0x50
0000000000442db4	sub	sp, sp, #0x1b0
0000000000442db8	str	x0, [sp, #0x40]
0000000000442dbc	ldr	x21, [x0, #0x8]
0000000000442dc0	cbz	x21, 0x444758
0000000000442dc4	mov	x24, #0x0
0000000000442dc8	str	xzr, [sp, #0x30]
0000000000442dcc	add	x8, sp, #0xb8
0000000000442dd0	add	x9, x8, #0x18
0000000000442dd4	add	x8, sp, #0x80
0000000000442dd8	add	x8, x8, #0x18
0000000000442ddc	stp	x8, x9, [sp, #0x18]
0000000000442de0	add	x8, sp, #0x48
0000000000442de4	add	x8, x8, #0x18
0000000000442de8	str	x8, [sp]
0000000000442dec	adrp	x8, 1413 ; 0x9c7000
0000000000442df0	add	x8, x8, #0x8d8
0000000000442df4	add	x8, x8, #0x10
0000000000442df8	str	x8, [sp, #0x10]
0000000000442dfc	adrp	x8, 1409 ; 0x9c3000
0000000000442e00	add	x8, x8, #0xe10
0000000000442e04	add	x8, x8, #0x10
0000000000442e08	str	x8, [sp, #0x8]
0000000000442e0c	sub	x0, x29, #0xb8
0000000000442e10	mov	w1, #-0x1
0000000000442e14	bl	__ZN5ccSetC1Ei
0000000000442e18	ldr	x8, [x21]
0000000000442e1c	ldr	x8, [x8, #0x30]
0000000000442e20	cbz	x24, 0x442e50
0000000000442e24	mov	x0, x21
0000000000442e28	blr	x8
0000000000442e2c	mov	x22, x0
0000000000442e30	ldr	x8, [x21]
0000000000442e34	ldr	x8, [x8, #0x70]
0000000000442e38	mov	x0, x21
0000000000442e3c	mov	w1, #0x0
0000000000442e40	blr	x8
0000000000442e44	cmp	w22, w0
0000000000442e48	b.gt	0x444538
0000000000442e4c	b	0x442f9c
0000000000442e50	mov	x0, x21
0000000000442e54	blr	x8
0000000000442e58	cbz	w0, 0x442f9c
0000000000442e5c	ldr	x8, [sp, #0x40]
0000000000442e60	ldr	x22, [x8, #0x8]
0000000000442e64	cbz	x22, 0x444538
0000000000442e68	ldr	w8, [x22, #0x30]
0000000000442e6c	cmp	w8, #0x28
0000000000442e70	b.hi	0x442f60
0000000000442e74	mov	w9, #0x1
0000000000442e78	lsl	x9, x9, x8
0000000000442e7c	mov	x10, #0x1000000
0000000000442e80	movk	x10, #0x1a0, lsl #32
0000000000442e84	tst	x9, x10
0000000000442e88	b.eq	0x442f48
0000000000442e8c	ldp	x9, x8, [x22, #0x128]
0000000000442e90	sub	x8, x8, x9
0000000000442e94	and	x8, x8, #0x7fffffff8
0000000000442e98	cmp	x8, #0x8
0000000000442e9c	b.ne	0x442f80
0000000000442ea0	mov	x23, x22
0000000000442ea4	ldr	x8, [x23, #0x48]!
0000000000442ea8	ldr	x8, [x8, #0x130]
0000000000442eac	mov	x0, x23
0000000000442eb0	blr	x8
0000000000442eb4	cmp	w0, #0x1
0000000000442eb8	b.lt	0x442f80
0000000000442ebc	ldr	x8, [x22, #0x128]
0000000000442ec0	ldr	x8, [x8]
0000000000442ec4	ldr	w8, [x8, #0x14]
0000000000442ec8	cmp	w8, #0x1
0000000000442ecc	b.ne	0x442f80
0000000000442ed0	ldr	x8, [x23]
0000000000442ed4	ldr	x8, [x8, #0x130]
0000000000442ed8	mov	x0, x23
0000000000442edc	blr	x8
0000000000442ee0	cmp	w0, #0x1
0000000000442ee4	b.lt	0x442ef8
0000000000442ee8	ldr	x8, [x22, #0x128]
0000000000442eec	ldr	x8, [x8]
0000000000442ef0	ldr	w8, [x8, #0x30]
0000000000442ef4	cbnz	w8, 0x442f80
0000000000442ef8	ldr	x8, [x22, #0x370]
0000000000442efc	cbz	x8, 0x442f3c
0000000000442f00	ldr	w9, [x8, #0x30]
0000000000442f04	cmp	w9, #0x28
0000000000442f08	b.hi	0x442f8c
0000000000442f0c	mov	w10, #0x1
0000000000442f10	lsl	x9, x10, x9
0000000000442f14	mov	x10, #0x8
0000000000442f18	movk	x10, #0x100, lsl #16
0000000000442f1c	movk	x10, #0x1a0, lsl #32
0000000000442f20	tst	x9, x10
0000000000442f24	b.eq	0x442f8c
0000000000442f28	ldp	x8, x9, [x8, #0x180]
0000000000442f2c	sub	x8, x9, x8
0000000000442f30	ldrsw	x9, [x22, #0x38]
0000000000442f34	cmp	x9, x8, asr #3
0000000000442f38	b.lo	0x442f80
0000000000442f3c	mov	x0, x22
0000000000442f40	bl	__ZN8nomToken17AttachOutToCationEv
0000000000442f44	b	0x442f80
0000000000442f48	cmp	x8, #0x3
0000000000442f4c	b.ne	0x442f60
0000000000442f50	ldr	w8, [x22, #0x34]
0000000000442f54	cmp	w8, #0x49
0000000000442f58	b.ne	0x442e8c
0000000000442f5c	b	0x442f80
0000000000442f60	ldr	w9, [x22, #0x34]
0000000000442f64	cmp	w9, #0x47
0000000000442f68	b.ne	0x442f80
0000000000442f6c	cmp	w8, #0x2a
0000000000442f70	b.eq	0x442f80
0000000000442f74	cmp	w8, #0x3
0000000000442f78	b.ne	0x442e8c
0000000000442f7c	b	0x442f50
0000000000442f80	ldr	x22, [x22, #0x370]
0000000000442f84	cbnz	x22, 0x442e68
0000000000442f88	b	0x444538
0000000000442f8c	ldr	w9, [x8, #0x34]
0000000000442f90	cmp	w9, #0x47
0000000000442f94	b.eq	0x442f28
0000000000442f98	b	0x442f3c
0000000000442f9c	cmp	x24, #0x0
0000000000442fa0	cset	w25, ne
0000000000442fa4	mov	x0, x21
0000000000442fa8	bl	__ZNK8nomToken7IsMetalEv
0000000000442fac	tbz	w0, #0x0, 0x443008
0000000000442fb0	mov	x0, x21
0000000000442fb4	bl	__ZNK10LigandNode12HasAttachOutEv
0000000000442fb8	tbnz	w0, #0x0, 0x4430bc
0000000000442fbc	ldr	x8, [x21]
0000000000442fc0	ldr	x8, [x8, #0x30]
0000000000442fc4	mov	x0, x21
0000000000442fc8	blr	x8
0000000000442fcc	cbnz	w0, 0x4430bc
0000000000442fd0	ldr	x0, [x21, #0x378]
0000000000442fd4	cbz	x0, 0x4437c8
0000000000442fd8	ldr	x8, [x0]
0000000000442fdc	ldr	x8, [x8, #0x30]
0000000000442fe0	blr	x8
0000000000442fe4	cmp	w0, #0x1
0000000000442fe8	b.lt	0x4437c8
0000000000442fec	ldr	x0, [x21, #0x378]
0000000000442ff0	bl	__ZNK10LigandNode12HasAttachOutEv
0000000000442ff4	tbnz	w0, #0x0, 0x44453c
0000000000442ff8	mov	x0, x21
0000000000442ffc	mov	w1, #0x0
0000000000443000	bl	__ZN8nomToken18SetPreferredChargeEi
0000000000443004	b	0x444524
0000000000443008	ldr	w8, [x21, #0x30]
000000000044300c	cmp	w8, #0x28
0000000000443010	b.hi	0x4430b0
0000000000443014	mov	w9, #0x1
0000000000443018	lsl	x8, x9, x8
000000000044301c	mov	x9, #0x8
0000000000443020	movk	x9, #0x100, lsl #16
0000000000443024	movk	x9, #0x1a0, lsl #32
0000000000443028	tst	x8, x9
000000000044302c	b.eq	0x4430b0
0000000000443030	mov	x22, x21
0000000000443034	ldr	x8, [x22, #0x48]!
0000000000443038	ldr	x8, [x8, #0x130]
000000000044303c	mov	x0, x22
0000000000443040	blr	x8
0000000000443044	cmp	w0, #0x1
0000000000443048	b.lt	0x443060
000000000044304c	ldr	x8, [x21, #0x128]
0000000000443050	ldr	x8, [x8]
0000000000443054	ldr	w8, [x8, #0x14]
0000000000443058	cmp	w8, #0x32
000000000044305c	b.eq	0x44308c
0000000000443060	ldr	x8, [x22]
0000000000443064	ldr	x8, [x8, #0x130]
0000000000443068	mov	x0, x22
000000000044306c	blr	x8
0000000000443070	cmp	w0, #0x1
0000000000443074	b.lt	0x4430bc
0000000000443078	ldr	x8, [x21, #0x128]
000000000044307c	ldr	x8, [x8]
0000000000443080	ldr	w8, [x8, #0x14]
0000000000443084	cmp	w8, #0x34
0000000000443088	b.ne	0x4430bc
000000000044308c	ldp	x8, x9, [x21, #0x180]
0000000000443090	cmp	x8, x9
0000000000443094	b.ne	0x4430bc
0000000000443098	mov	x0, x21
000000000044309c	mov	w1, #0x0
00000000004430a0	bl	__ZNK8nomToken5NatchEi
00000000004430a4	cmp	w0, #0x3
00000000004430a8	b.le	0x442fb0
00000000004430ac	b	0x4430bc
00000000004430b0	ldr	w8, [x21, #0x34]
00000000004430b4	cmp	w8, #0x47
00000000004430b8	b.eq	0x443030
00000000004430bc	ldr	w8, [x21, #0x30]
00000000004430c0	cmp	w8, #0x28
00000000004430c4	b.hi	0x443124
00000000004430c8	mov	w9, #0x1
00000000004430cc	lsl	x8, x9, x8
00000000004430d0	mov	x9, #0x8
00000000004430d4	movk	x9, #0x100, lsl #16
00000000004430d8	movk	x9, #0x1a0, lsl #32
00000000004430dc	tst	x8, x9
00000000004430e0	b.eq	0x443124
00000000004430e4	ldr	x8, [x21, #0x378]
00000000004430e8	cbz	x8, 0x443130
00000000004430ec	ldr	w8, [x8, #0x30]
00000000004430f0	cmp	w8, #0x7
00000000004430f4	b.eq	0x443100
00000000004430f8	cmp	w8, #0x1
00000000004430fc	b.ne	0x443130
0000000000443100	mov	x0, x21
0000000000443104	bl	__ZNK10LigandNode12HasAttachOutEv
0000000000443108	tbnz	w0, #0x0, 0x443130
000000000044310c	ldr	x8, [x21]
0000000000443110	ldr	x8, [x8, #0x30]
0000000000443114	mov	x0, x21
0000000000443118	blr	x8
000000000044311c	cbnz	w0, 0x443130
0000000000443120	b	0x44453c
0000000000443124	ldr	w8, [x21, #0x34]
0000000000443128	cmp	w8, #0x47
000000000044312c	b.eq	0x4430e4
0000000000443130	ldr	x8, [x21]
0000000000443134	ldr	x8, [x8, #0x70]
0000000000443138	mov	x0, x21
000000000044313c	mov	w1, #0x1
0000000000443140	blr	x8
0000000000443144	cmp	w0, #0x0
0000000000443148	b.le	0x443214
000000000044314c	ldp	x8, x9, [x21, #0x180]
0000000000443150	cmp	x8, x9
0000000000443154	b.eq	0x443644
0000000000443158	add	x20, x21, #0x378
000000000044315c	ldr	x0, [x21, #0x378]
0000000000443160	str	x24, [sp, #0x38]
0000000000443164	mov	w26, #0x0
0000000000443168	mov	x23, x21
000000000044316c	cbz	x0, 0x4431ac
0000000000443170	ldr	x8, [x0]
0000000000443174	ldr	x8, [x8, #0x30]
0000000000443178	blr	x8
000000000044317c	cmp	w0, #0x1
; ... (truncated 1524 instructions)
```

### `Segment::MergeHydroGroups()`

- **符号原名**：`__ZN7Segment16MergeHydroGroupsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1742 行

```asm
0000000000428610	stp	x28, x27, [sp, #-0x60]!
0000000000428614	stp	x26, x25, [sp, #0x10]
0000000000428618	stp	x24, x23, [sp, #0x20]
000000000042861c	stp	x22, x21, [sp, #0x30]
0000000000428620	stp	x20, x19, [sp, #0x40]
0000000000428624	stp	x29, x30, [sp, #0x50]
0000000000428628	add	x29, sp, #0x50
000000000042862c	sub	sp, sp, #0x2b0
0000000000428630	adrp	x8, 1404 ; 0x9a4000
0000000000428634	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000428638	ldr	x8, [x8]
000000000042863c	stur	x8, [x29, #-0x68]
0000000000428640	str	x0, [sp, #0x20]
0000000000428644	ldr	x0, [x0, #0x8]
0000000000428648	bl	__ZN7Segment12FindLastRootEP10LigandNode
000000000042864c	cbz	x0, 0x42867c
0000000000428650	mov	x20, x0
0000000000428654	mov	x0, x20
0000000000428658	bl	__ZNK8nomToken7IsMetalEv
000000000042865c	cbz	w0, 0x4286c8
0000000000428660	ldr	w8, [x20, #0x38]
0000000000428664	cmp	w8, #0x1
0000000000428668	b.eq	0x4286c8
000000000042866c	ldr	x0, [x20, #0x370]
0000000000428670	bl	__ZN7Segment12FindLastRootEP10LigandNode
0000000000428674	mov	x20, x0
0000000000428678	cbnz	x0, 0x428654
000000000042867c	ldur	x8, [x29, #-0x68]
0000000000428680	adrp	x9, 1404 ; 0x9a4000
0000000000428684	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000428688	ldr	x9, [x9]
000000000042868c	cmp	x9, x8
0000000000428690	b.ne	0x429bb0
0000000000428694	add	sp, sp, #0x2b0
0000000000428698	ldp	x29, x30, [sp, #0x50]
000000000042869c	ldp	x20, x19, [sp, #0x40]
00000000004286a0	ldp	x22, x21, [sp, #0x30]
00000000004286a4	ldp	x24, x23, [sp, #0x20]
00000000004286a8	ldp	x26, x25, [sp, #0x10]
00000000004286ac	ldp	x28, x27, [sp], #0x60
00000000004286b0	ret
00000000004286b4	ldr	x0, [x20, #0x378]
00000000004286b8	mov	w1, #0x3
00000000004286bc	bl	__ZN7Segment18FindPrevTypedChunkEP10LigandNodei
00000000004286c0	mov	x20, x0
00000000004286c4	cbz	x0, 0x42867c
00000000004286c8	ldr	w8, [x20, #0x38]
00000000004286cc	cmp	w8, #0x1
00000000004286d0	b.ne	0x4286b4
00000000004286d4	ldr	x8, [sp, #0x20]
00000000004286d8	ldr	x8, [x8, #0x8]
00000000004286dc	cmp	x20, x8
00000000004286e0	b.ne	0x4286f0
00000000004286e4	ldr	x0, [x20, #0x370]
00000000004286e8	bl	__ZN7Segment12FindLastRootEP10LigandNode
00000000004286ec	cbz	x0, 0x42867c
00000000004286f0	mov	w21, #0x1
00000000004286f4	mov	w19, #0x1
00000000004286f8	ldr	w8, [x20, #0x34]
00000000004286fc	cmp	w8, #0x46
0000000000428700	b.ne	0x428718
0000000000428704	ldr	x0, [x20, #0x370]
0000000000428708	bl	__ZN7Segment12FindLastRootEP10LigandNode
000000000042870c	mov	x20, x0
0000000000428710	cbnz	x0, 0x4286f8
0000000000428714	b	0x42867c
0000000000428718	sub	x0, x29, #0xd8
000000000042871c	mov	w1, #-0x1
0000000000428720	bl	__ZN5ccSetC1Ei
0000000000428724	mov	w8, #0x1
0000000000428728	str	w19, [sp, #0x1c]
000000000042872c	str	w8, [sp, #0xc]
0000000000428730	mov	x23, x20
0000000000428734	ldr	w8, [x23, #0x30]
0000000000428738	cmp	w8, #0x28
000000000042873c	lsl	x9, x21, x8
0000000000428740	mov	x10, #0x8
0000000000428744	movk	x10, #0x100, lsl #16
0000000000428748	movk	x10, #0x1a0, lsl #32
000000000042874c	and	x9, x9, x10
0000000000428750	ccmp	x9, #0x0, #0x4, ls
0000000000428754	b.eq	0x428770
0000000000428758	ldr	w8, [x23, #0x38]
000000000042875c	cmp	w8, #0x1
0000000000428760	b.eq	0x428784
0000000000428764	ldr	x23, [x23, #0x378]
0000000000428768	cbnz	x23, 0x428734
000000000042876c	b	0x4298ec
0000000000428770	ldr	w9, [x23, #0x34]
0000000000428774	cmp	w9, #0x47
0000000000428778	ccmp	w8, #0x5, #0x4, ne
000000000042877c	b.eq	0x428758
0000000000428780	b	0x428764
0000000000428784	ldr	w8, [sp, #0x1c]
0000000000428788	eor	w8, w8, #0x1
000000000042878c	str	w8, [sp, #0x8]
0000000000428790	mov	x24, x23
0000000000428794	sub	x0, x29, #0xf0
0000000000428798	adrp	x1, 1261 ; 0x915000
000000000042879c	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000004287a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004287a4	mov	x0, x24
00000000004287a8	bl	__ZN7Segment28FindPrevRootOrInfixOrPermultEP10LigandNode
00000000004287ac	mov	x8, x0
00000000004287b0	stur	x8, [x29, #-0xf8]
00000000004287b4	cbz	x8, 0x4287dc
00000000004287b8	ldp	w10, w9, [x8, #0x30]
00000000004287bc	cmp	w10, #0x4a
00000000004287c0	b.eq	0x4287e4
00000000004287c4	cmp	w9, #0x49
00000000004287c8	b.eq	0x4287ec
00000000004287cc	mov	x0, x8
00000000004287d0	bl	__ZN7Segment28FindPrevRootOrInfixOrPermultEP10LigandNode
00000000004287d4	mov	x8, x0
00000000004287d8	b	0x4287b0
00000000004287dc	mov	w25, #0xf
00000000004287e0	b	0x429224
00000000004287e4	cmp	w9, #0x49
00000000004287e8	b.ne	0x428844
00000000004287ec	ldr	x9, [x8, #0x378]
00000000004287f0	cbz	x9, 0x428804
00000000004287f4	ldr	w9, [x9, #0x30]
00000000004287f8	cmp	w9, #0x1
00000000004287fc	ccmp	w9, #0x7, #0x4, ne
0000000000428800	b.eq	0x428844
0000000000428804	ldr	w19, [x8, #0x38]
0000000000428808	cmp	w19, #0x2
000000000042880c	b.lt	0x428844
0000000000428810	mov	x0, x23
0000000000428814	mov	w1, #0x1
0000000000428818	bl	__ZNK8nomToken14CountAromAtomsEb
000000000042881c	subs	w8, w19, w0
0000000000428820	cneg	w9, w8, mi
0000000000428824	ldur	x8, [x29, #-0xf8]
0000000000428828	cmp	w9, #0x1
000000000042882c	b.hi	0x428840
0000000000428830	mov	w9, #0xd
0000000000428834	str	w9, [x8, #0x30]
0000000000428838	str	w21, [x8, #0x38]
000000000042883c	b	0x428850
0000000000428840	cbz	x8, 0x428938
0000000000428844	ldr	w9, [x8, #0x30]
0000000000428848	cmp	w9, #0xd
000000000042884c	b.ne	0x428940
0000000000428850	ldr	w9, [x8, #0x34]
0000000000428854	cmp	w9, #0x49
0000000000428858	b.ne	0x428fc0
000000000042885c	ldp	x10, x9, [x23, #0x140]
0000000000428860	sub	x9, x9, x10
0000000000428864	lsr	x9, x9, #3
0000000000428868	cmp	w9, #0x1
000000000042886c	b.lt	0x42891c
0000000000428870	mov	x19, #0x0
0000000000428874	add	x24, x23, #0x48
0000000000428878	add	x25, x23, #0x310
000000000042887c	ldr	x8, [x24]
0000000000428880	ldr	x8, [x8, #0x138]
0000000000428884	mov	x0, x24
0000000000428888	blr	x8
000000000042888c	cmp	x19, w0, sxtw
0000000000428890	b.ge	0x428900
0000000000428894	ldr	x8, [x23, #0x140]
0000000000428898	ldr	x8, [x8, x19, lsl #3]
000000000042889c	ldr	w8, [x8, #0x1c]
00000000004288a0	cmp	w8, #0x6
00000000004288a4	b.ne	0x428900
00000000004288a8	ldr	x8, [x24]
00000000004288ac	ldr	x8, [x8, #0x138]
00000000004288b0	mov	x0, x24
00000000004288b4	blr	x8
00000000004288b8	cmp	x19, w0, sxtw
00000000004288bc	b.ge	0x4288d4
00000000004288c0	ldr	x8, [x23, #0x140]
00000000004288c4	ldr	x8, [x8, x19, lsl #3]
00000000004288c8	str	w21, [x8, #0x1c]
00000000004288cc	mov	x0, x24
00000000004288d0	bl	__ZN10ccMolecule8ModifiedEv
00000000004288d4	ldr	x8, [x23, #0x140]
00000000004288d8	ldr	x22, [x8, x19, lsl #3]
00000000004288dc	cbz	x22, 0x428900
00000000004288e0	ldr	w1, [x22, #0x14]
00000000004288e4	mov	x0, x25
00000000004288e8	mov	w2, #0x0
00000000004288ec	bl	__ZN5ccSet6SetMemEib
00000000004288f0	ldr	w1, [x22, #0x18]
00000000004288f4	mov	x0, x25
00000000004288f8	mov	w2, #0x0
00000000004288fc	bl	__ZN5ccSet6SetMemEib
0000000000428900	add	x19, x19, #0x1
0000000000428904	ldp	x9, x8, [x23, #0x140]
0000000000428908	sub	x8, x8, x9
000000000042890c	lsr	x8, x8, #3
0000000000428910	cmp	x19, w8, sxtw
0000000000428914	b.lt	0x42887c
0000000000428918	ldur	x8, [x29, #-0xf8]
000000000042891c	ldr	x24, [x8, #0x370]
0000000000428920	sub	x1, x29, #0xf8
0000000000428924	ldr	x0, [sp, #0x20]
0000000000428928	mov	w2, #0x1
000000000042892c	bl	__ZN7Segment10DeleteNodeEPP10LigandNodeb
0000000000428930	mov	w25, #0x10
0000000000428934	b	0x429224
0000000000428938	mov	w9, #0x30
000000000042893c	ldr	w9, [x9]
0000000000428940	cmp	w9, #0x4a
0000000000428944	b.ne	0x428fbc
0000000000428948	ldr	x2, [x8, #0x370]
000000000042894c	cbz	x2, 0x4289a0
0000000000428950	ldr	w9, [x2, #0x30]
0000000000428954	cmp	w9, #0x28
0000000000428958	lsl	x9, x21, x9
000000000042895c	mov	x10, #0x8
0000000000428960	movk	x10, #0x100, lsl #16
0000000000428964	movk	x10, #0x1a0, lsl #32
0000000000428968	and	x9, x9, x10
000000000042896c	ccmp	x9, #0x0, #0x4, ls
0000000000428970	b.eq	0x428994
0000000000428974	ldr	w0, [x8, #0x38]
0000000000428978	mov	x1, x8
000000000042897c	mov	w3, #0x0
0000000000428980	bl	__ZN7Segment17CheckPrevOrdinalsEiP10LigandNodeR8nomTokeni
0000000000428984	ldur	x8, [x29, #-0xf8]
0000000000428988	cbz	w0, 0x4289a0
000000000042898c	ldr	x23, [x8, #0x370]
0000000000428990	b	0x4289b8
0000000000428994	ldr	w9, [x2, #0x34]
0000000000428998	cmp	w9, #0x47
000000000042899c	b.eq	0x428974
00000000004289a0	ldr	w0, [x8, #0x38]
00000000004289a4	mov	x1, x8
00000000004289a8	mov	x2, x23
00000000004289ac	mov	w3, #0x0
00000000004289b0	bl	__ZN7Segment17CheckPrevOrdinalsEiP10LigandNodeR8nomTokeni
00000000004289b4	tbz	w0, #0x0, 0x429074
00000000004289b8	add	x0, sp, #0x1b0
00000000004289bc	mov	w1, #-0x1
00000000004289c0	bl	__ZN5ccSetC1Ei
00000000004289c4	str	x24, [sp, #0x10]
00000000004289c8	add	x0, sp, #0x158
00000000004289cc	mov	w1, #-0x1
00000000004289d0	bl	__ZN5ccSetC1Ei
00000000004289d4	ldur	x8, [x29, #-0xf8]
00000000004289d8	ldr	x19, [x8, #0x378]
00000000004289dc	cbz	x19, 0x428a68
00000000004289e0	mov	w22, #-0x1
00000000004289e4	mov	x24, x19
00000000004289e8	ldur	x8, [x29, #-0xf8]
00000000004289ec	ldr	w8, [x8, #0x38]
00000000004289f0	add	w22, w22, #0x1
00000000004289f4	cmp	w22, w8
; ... (truncated 1492 instructions)
```

### `Segment::MergeAmbig(LigandNode*, bool, bool)`

- **符号原名**：`__ZN7Segment10MergeAmbigEP10LigandNodebb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1630 行

```asm
00000000006ce330	stp	x28, x27, [sp, #-0x60]!
00000000006ce334	stp	x26, x25, [sp, #0x10]
00000000006ce338	stp	x24, x23, [sp, #0x20]
00000000006ce33c	stp	x22, x21, [sp, #0x30]
00000000006ce340	stp	x20, x19, [sp, #0x40]
00000000006ce344	stp	x29, x30, [sp, #0x50]
00000000006ce348	add	x29, sp, #0x50
00000000006ce34c	sub	sp, sp, #0x2a0
00000000006ce350	cbz	x1, 0x6ce394
00000000006ce354	mov	x25, x1
00000000006ce358	ldrb	w19, [x1, #0x398]
00000000006ce35c	cbz	w19, 0x6ce39c
00000000006ce360	mov	x23, x2
00000000006ce364	mov	x26, x0
00000000006ce368	cbz	w3, 0x6ce3a4
00000000006ce36c	add	x20, x25, #0x398
00000000006ce370	mov	w0, #0x10
00000000006ce374	bl	0x889298 ; symbol stub for: __Znwm
00000000006ce378	str	x20, [x0]
00000000006ce37c	strb	w19, [x0, #0x8]
00000000006ce380	mov	w8, #0x1
00000000006ce384	str	x0, [sp, #0x30]
00000000006ce388	strb	w8, [x0, #0x9]
00000000006ce38c	strb	wzr, [x20]
00000000006ce390	b	0x6ce3a8
00000000006ce394	mov	w19, #0x0
00000000006ce398	b	0x6cf754
00000000006ce39c	mov	w19, #0x1
00000000006ce3a0	b	0x6cf754
00000000006ce3a4	str	xzr, [sp, #0x30]
00000000006ce3a8	strb	wzr, [x25, #0x398]
00000000006ce3ac	ldr	x8, [x25, #0x388]
00000000006ce3b0	cbnz	x8, 0x6ce3bc
00000000006ce3b4	ldr	x8, [x25, #0x390]
00000000006ce3b8	cbz	x8, 0x6ce5f8
00000000006ce3bc	ldr	w27, [x25, #0x38]
00000000006ce3c0	mov	w8, #0x1
00000000006ce3c4	str	w8, [x25, #0x38]
00000000006ce3c8	ldrb	w22, [x25, #0x380]
00000000006ce3cc	add	x8, sp, #0x50
00000000006ce3d0	mov	x0, x26
00000000006ce3d4	mov	x1, x25
00000000006ce3d8	bl	__ZN7Segment12SplitSegmentEP10LigandNode
00000000006ce3dc	add	x21, sp, #0x50
00000000006ce3e0	sub	x0, x29, #0x90
00000000006ce3e4	add	x1, sp, #0x50
00000000006ce3e8	bl	__ZN7SegmentC2ERKS_
00000000006ce3ec	adrp	x20, 761 ; 0x9c7000
00000000006ce3f0	add	x20, x20, #0x8d8
00000000006ce3f4	add	x8, x20, #0x10
00000000006ce3f8	stur	x8, [x29, #-0x90]
00000000006ce3fc	adrp	x19, 757 ; 0x9c3000
00000000006ce400	add	x19, x19, #0xe10
00000000006ce404	add	x8, x19, #0x10
00000000006ce408	str	x8, [sp, #0x50]
00000000006ce40c	add	x8, x21, #0x18
00000000006ce410	str	x8, [sp, #0x110]
00000000006ce414	add	x0, sp, #0x110
00000000006ce418	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006ce41c	ldr	x1, [x25, #0x378]
00000000006ce420	add	x8, sp, #0x50
00000000006ce424	mov	x0, x26
00000000006ce428	bl	__ZN7Segment12SplitSegmentEP10LigandNode
00000000006ce42c	add	x21, sp, #0x50
00000000006ce430	sub	x0, x29, #0xc8
00000000006ce434	add	x1, sp, #0x50
00000000006ce438	bl	__ZN7SegmentC2ERKS_
00000000006ce43c	str	w22, [sp, #0x2c]
00000000006ce440	sub	x24, x29, #0x100
00000000006ce444	add	x22, x20, #0x10
00000000006ce448	stur	x22, [x29, #-0xc8]
00000000006ce44c	add	x8, x19, #0x10
00000000006ce450	str	x8, [sp, #0x50]
00000000006ce454	add	x8, x21, #0x18
00000000006ce458	str	x8, [sp, #0x110]
00000000006ce45c	add	x0, sp, #0x110
00000000006ce460	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006ce464	movi.2d	v0, #0000000000000000
00000000006ce468	stur	q0, [x24, #0x22]
00000000006ce46c	stur	q0, [x24, #0x18]
00000000006ce470	stur	q0, [x24, #0x8]
00000000006ce474	stur	x22, [x29, #-0x100]
00000000006ce478	sub	x0, x29, #0x100
00000000006ce47c	sub	x1, x29, #0xc8
00000000006ce480	bl	__ZN7Segment6CopyOfERKS_
00000000006ce484	ldur	x24, [x29, #-0xf8]
00000000006ce488	cbz	x24, 0x6cf714
00000000006ce48c	ldr	x8, [x26, #0x10]
00000000006ce490	add	x21, x19, #0x10
00000000006ce494	stp	x21, xzr, [sp, #0x50]
00000000006ce498	add	x9, sp, #0x50
00000000006ce49c	add	x22, x9, #0x18
00000000006ce4a0	stp	x8, xzr, [sp, #0x60]
00000000006ce4a4	stp	xzr, xzr, [sp, #0x70]
00000000006ce4a8	strh	wzr, [sp, #0x80]
00000000006ce4ac	add	x0, sp, #0x1b8
00000000006ce4b0	add	x1, sp, #0x50
00000000006ce4b4	bl	__ZN7SegmentC2ERKS_
00000000006ce4b8	add	x8, x20, #0x10
00000000006ce4bc	str	x8, [sp, #0x1b8]
00000000006ce4c0	str	x21, [sp, #0x50]
00000000006ce4c4	str	x22, [sp, #0x110]
00000000006ce4c8	add	x0, sp, #0x110
00000000006ce4cc	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006ce4d0	ldr	x8, [x24, #0x388]
00000000006ce4d4	str	x8, [sp, #0x1c0]
00000000006ce4d8	str	xzr, [x24, #0x388]
00000000006ce4dc	ldr	x0, [x25, #0x388]
00000000006ce4e0	cbz	x0, 0x6ce500
00000000006ce4e4	ldr	x21, [x0, #0x370]
00000000006ce4e8	ldr	x8, [x0]
00000000006ce4ec	ldr	x8, [x8, #0x8]
00000000006ce4f0	blr	x8
00000000006ce4f4	str	x21, [x25, #0x388]
00000000006ce4f8	mov	x0, x21
00000000006ce4fc	cbnz	x21, 0x6ce4e4
00000000006ce500	ldr	x8, [x26, #0x10]
00000000006ce504	add	x21, x19, #0x10
00000000006ce508	stp	x21, xzr, [sp, #0x50]
00000000006ce50c	add	x9, sp, #0x50
00000000006ce510	add	x22, x9, #0x18
00000000006ce514	stp	x8, xzr, [sp, #0x60]
00000000006ce518	stp	xzr, xzr, [sp, #0x70]
00000000006ce51c	strh	wzr, [sp, #0x80]
00000000006ce520	add	x0, sp, #0x180
00000000006ce524	add	x1, sp, #0x50
00000000006ce528	bl	__ZN7SegmentC2ERKS_
00000000006ce52c	add	x8, x20, #0x10
00000000006ce530	str	x8, [sp, #0x180]
00000000006ce534	str	x21, [sp, #0x50]
00000000006ce538	str	x22, [sp, #0x110]
00000000006ce53c	add	x0, sp, #0x110
00000000006ce540	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006ce544	ldr	x8, [x24, #0x390]
00000000006ce548	str	x8, [sp, #0x188]
00000000006ce54c	str	xzr, [x24, #0x390]
00000000006ce550	ldr	x0, [x25, #0x390]
00000000006ce554	cbz	x0, 0x6ce578
00000000006ce558	ldr	x20, [x0, #0x370]
00000000006ce55c	ldr	x8, [x0]
00000000006ce560	ldr	x8, [x8, #0x8]
00000000006ce564	blr	x8
00000000006ce568	str	x20, [x25, #0x390]
00000000006ce56c	mov	x0, x20
00000000006ce570	cbnz	x20, 0x6ce558
00000000006ce574	ldr	x8, [sp, #0x188]
00000000006ce578	cbz	x8, 0x6ce6c4
00000000006ce57c	ldr	w9, [x8, #0x30]
00000000006ce580	cmp	w9, #0x4
00000000006ce584	b.ne	0x6ce6c4
00000000006ce588	ldr	w8, [x8, #0x34]
00000000006ce58c	cmp	w8, #0xe
00000000006ce590	b.ne	0x6ce6c4
00000000006ce594	sub	x0, x29, #0x100
00000000006ce598	add	x1, sp, #0x180
00000000006ce59c	bl	__ZN7Segment13AppendSegmentERS_
00000000006ce5a0	ldr	x1, [x24, #0x370]
00000000006ce5a4	add	x8, sp, #0x50
00000000006ce5a8	sub	x0, x29, #0x100
00000000006ce5ac	bl	__ZN7Segment12SplitSegmentEP10LigandNode
00000000006ce5b0	add	x21, sp, #0x50
00000000006ce5b4	add	x0, sp, #0x180
00000000006ce5b8	add	x1, sp, #0x50
00000000006ce5bc	bl	__ZN7SegmentaSERKS_
00000000006ce5c0	add	x8, x19, #0x10
00000000006ce5c4	str	x8, [sp, #0x50]
00000000006ce5c8	add	x8, x21, #0x18
00000000006ce5cc	str	x8, [sp, #0x110]
00000000006ce5d0	add	x0, sp, #0x110
00000000006ce5d4	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006ce5d8	ldr	x8, [x24, #0x370]
00000000006ce5dc	cbz	x8, 0x6ce600
00000000006ce5e0	ldr	w1, [x8, #0x40]
00000000006ce5e4	ldr	w2, [x8, #0x38]
00000000006ce5e8	mov	x0, x24
00000000006ce5ec	bl	__ZN8nomToken40IsAmbiguousWithRegardToBondOrderChangingEii
00000000006ce5f0	strb	w0, [x24, #0x1d1]
00000000006ce5f4	b	0x6ce604
00000000006ce5f8	mov	w19, #0x1
00000000006ce5fc	b	0x6cf734
00000000006ce600	strb	wzr, [x24, #0x1d1]
00000000006ce604	sub	x8, x29, #0x100
00000000006ce608	cmp	x8, x26
00000000006ce60c	b.eq	0x6ce638
00000000006ce610	add	x0, x8, #0x18
00000000006ce614	ldp	x1, x2, [x26, #0x18]
00000000006ce618	sub	x8, x2, x1
00000000006ce61c	asr	x8, x8, #3
00000000006ce620	mov	x9, #0x37a7
00000000006ce624	movk	x9, #0xe9bd, lsl #16
00000000006ce628	movk	x9, #0x6f4d, lsl #32
00000000006ce62c	movk	x9, #0xd37a, lsl #48
00000000006ce630	mul	x3, x8, x9
00000000006ce634	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000006ce638	ldp	x20, x8, [x26, #0x18]
00000000006ce63c	cmp	x8, x20
00000000006ce640	b.eq	0x6ce668
00000000006ce644	sub	x19, x8, #0xb8
00000000006ce648	mov	x21, x19
00000000006ce64c	ldr	x8, [x21], #-0xb8
00000000006ce650	ldr	x8, [x8]
00000000006ce654	mov	x0, x19
00000000006ce658	blr	x8
00000000006ce65c	cmp	x19, x20
00000000006ce660	mov	x19, x21
00000000006ce664	b.ne	0x6ce64c
00000000006ce668	str	x20, [x26, #0x20]
00000000006ce66c	sub	x0, x29, #0x100
00000000006ce670	mov	w1, #0x0
00000000006ce674	mov	w2, #0x0
00000000006ce678	bl	__ZN7Segment17ConsolidateChunksEbb
00000000006ce67c	sub	x0, x29, #0x100
00000000006ce680	mov	w1, #0x0
00000000006ce684	bl	__ZN7Segment8DoStereoEb
00000000006ce688	ldur	x8, [x29, #-0xf8]
00000000006ce68c	cbz	x8, 0x6cf8d8
00000000006ce690	sub	x8, x29, #0x100
00000000006ce694	cmp	x8, x26
00000000006ce698	b.eq	0x6ce6c4
00000000006ce69c	add	x0, x26, #0x18
00000000006ce6a0	ldp	x1, x2, [x29, #-0xe8]
00000000006ce6a4	sub	x8, x2, x1
00000000006ce6a8	asr	x8, x8, #3
00000000006ce6ac	mov	x9, #0x37a7
00000000006ce6b0	movk	x9, #0xe9bd, lsl #16
00000000006ce6b4	movk	x9, #0x6f4d, lsl #32
00000000006ce6b8	movk	x9, #0xd37a, lsl #48
00000000006ce6bc	mul	x3, x8, x9
00000000006ce6c0	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000006ce6c4	str	w27, [sp, #0x14]
00000000006ce6c8	stp	x25, x24, [sp, #0x18]
00000000006ce6cc	mov	w8, #0x0
00000000006ce6d0	add	x9, sp, #0x168
00000000006ce6d4	add	x9, x9, #0x10
00000000006ce6d8	stp	x26, x9, [sp, #0x40]
00000000006ce6dc	add	x9, sp, #0x50
00000000006ce6e0	add	x9, x9, #0x8
00000000006ce6e4	str	x9, [sp, #0x8]
00000000006ce6e8	sub	x9, x29, #0x100
00000000006ce6ec	add	x9, x9, #0x18
00000000006ce6f0	str	x9, [sp, #0x38]
00000000006ce6f4	mov	w9, #0x1
00000000006ce6f8	ldur	x27, [x29, #-0xf8]
00000000006ce6fc	cbz	x27, 0x6cf778
00000000006ce700	mov	x22, x9
00000000006ce704	strb	wzr, [x27, #0x1d1]
00000000006ce708	tst	w9, #0x1
00000000006ce70c	add	x9, sp, #0x1b8
00000000006ce710	add	x10, sp, #0x180
00000000006ce714	csel	x9, x10, x9, ne
; ... (truncated 1380 instructions)
```

### `Segment::FixAminoAcidTails()`

- **符号原名**：`__ZN7Segment17FixAminoAcidTailsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1600 行

```asm
00000000003f31d4	sub	sp, sp, #0x120
00000000003f31d8	stp	d9, d8, [sp, #0xb0]
00000000003f31dc	stp	x28, x27, [sp, #0xc0]
00000000003f31e0	stp	x26, x25, [sp, #0xd0]
00000000003f31e4	stp	x24, x23, [sp, #0xe0]
00000000003f31e8	stp	x22, x21, [sp, #0xf0]
00000000003f31ec	stp	x20, x19, [sp, #0x100]
00000000003f31f0	stp	x29, x30, [sp, #0x110]
00000000003f31f4	add	x29, sp, #0x110
00000000003f31f8	adrp	x8, 1457 ; 0x9a4000
00000000003f31fc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003f3200	ldr	x8, [x8]
00000000003f3204	stur	x8, [x29, #-0x70]
00000000003f3208	ldr	x27, [x0, #0x8]
00000000003f320c	cbz	x27, 0x3f49dc
00000000003f3210	mov	x19, x0
00000000003f3214	add	x28, sp, #0x88
00000000003f3218	mov	w23, #0x1
00000000003f321c	mov	x22, #0x1a000000000
00000000003f3220	adrp	x20, 1314 ; 0x915000
00000000003f3224	add	x20, x20, #0x406 ; literal pool for: "alpha"
00000000003f3228	adrp	x8, 1394 ; 0x965000
00000000003f322c	ldr	d8, [x8, #0xd70]
00000000003f3230	adrp	x8, 1394 ; 0x965000
00000000003f3234	ldr	d9, [x8, #0xd68]
00000000003f3238	ldr	w8, [x27, #0x30]
00000000003f323c	cmp	w8, #0x28
00000000003f3240	lsl	x9, x23, x8
00000000003f3244	and	x9, x9, x22
00000000003f3248	ccmp	x9, #0x0, #0x4, ls
00000000003f324c	b.eq	0x3f331c
00000000003f3250	ldr	x9, [x27, #0x370]
00000000003f3254	cbz	x9, 0x3f3328
00000000003f3258	ldr	w10, [x27, #0x34]
00000000003f325c	sub	w10, w10, #0x17
00000000003f3260	cmp	w10, #0x1
00000000003f3264	b.hi	0x3f3328
00000000003f3268	str	x9, [sp, #0x78]
00000000003f326c	cmp	w8, #0x27
00000000003f3270	b.ne	0x3f32ac
00000000003f3274	ldr	w8, [x9, #0x34]
00000000003f3278	cmp	w8, #0x18
00000000003f327c	b.eq	0x3f32ac
00000000003f3280	mov	x0, x19
00000000003f3284	mov	x1, x27
00000000003f3288	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
00000000003f328c	mov	x27, x0
00000000003f3290	cbz	x0, 0x3f4938
00000000003f3294	ldr	w8, [x27, #0x30]
00000000003f3298	cmp	w8, #0x28
00000000003f329c	b.hi	0x3f351c
00000000003f32a0	lsl	x8, x23, x8
00000000003f32a4	tst	x8, x22
00000000003f32a8	b.eq	0x3f351c
00000000003f32ac	ldr	x8, [x27, #0x378]
00000000003f32b0	str	x8, [sp, #0x70]
00000000003f32b4	add	x0, sp, #0x10
00000000003f32b8	mov	x1, x20
00000000003f32bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003f32c0	add	x1, sp, #0x10
00000000003f32c4	mov	x0, x27
00000000003f32c8	mov	w2, #0x0
00000000003f32cc	mov	w3, #0x0
00000000003f32d0	mov	x4, #0x0
00000000003f32d4	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000003f32d8	mov	x26, x0
00000000003f32dc	ldrsb	w8, [sp, #0x27]
00000000003f32e0	tbz	w8, #0x1f, 0x3f32ec
00000000003f32e4	ldr	x0, [sp, #0x10]
00000000003f32e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003f32ec	ldr	x0, [sp, #0x70]
00000000003f32f0	cbz	x0, 0x3f3368
00000000003f32f4	bl	__ZNK8nomToken7IsGreekEv
00000000003f32f8	cbz	w0, 0x3f33b4
00000000003f32fc	ldr	x8, [sp, #0x70]
00000000003f3300	add	x1, x8, #0x18
00000000003f3304	ldrsb	w9, [x8, #0x2f]
00000000003f3308	tbnz	w9, #0x1f, 0x3f3370
00000000003f330c	mov	x8, x1
00000000003f3310	cmp	w9, #0x1
00000000003f3314	b.eq	0x3f3380
00000000003f3318	b	0x3f338c
00000000003f331c	ldr	w9, [x27, #0x34]
00000000003f3320	cmp	w9, #0x47
00000000003f3324	b.eq	0x3f3250
00000000003f3328	cmp	w8, #0x28
00000000003f332c	b.hi	0x3f3358
00000000003f3330	lsl	x9, x23, x8
00000000003f3334	tst	x9, x22
00000000003f3338	b.eq	0x3f3358
00000000003f333c	ldr	w9, [x27, #0x34]
00000000003f3340	sub	w9, w9, #0x17
00000000003f3344	cmp	w9, #0x2
00000000003f3348	b.lo	0x3f4928
00000000003f334c	cmp	w8, #0x26
00000000003f3350	b.ne	0x3f4938
00000000003f3354	b	0x3f4928
00000000003f3358	ldr	w9, [x27, #0x34]
00000000003f335c	cmp	w9, #0x47
00000000003f3360	b.eq	0x3f333c
00000000003f3364	b	0x3f334c
00000000003f3368	mov	x2, #0x0
00000000003f336c	b	0x3f37f0
00000000003f3370	ldr	x8, [x8, #0x20]
00000000003f3374	cmp	x8, #0x1
00000000003f3378	b.ne	0x3f338c
00000000003f337c	ldr	x8, [x1]
00000000003f3380	ldrb	w8, [x8]
00000000003f3384	cmp	w8, #0x64
00000000003f3388	b.eq	0x3f33b4
00000000003f338c	mov	x0, x27
00000000003f3390	mov	w2, #0x0
00000000003f3394	mov	w3, #0x0
00000000003f3398	mov	x4, #0x0
00000000003f339c	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000003f33a0	cbz	w0, 0x3f33b4
00000000003f33a4	ldr	x8, [sp, #0x78]
00000000003f33a8	ldr	w8, [x8, #0x34]
00000000003f33ac	cmp	w8, #0x10
00000000003f33b0	b.ne	0x3f34c4
00000000003f33b4	ldr	x2, [sp, #0x70]
00000000003f33b8	cbz	x2, 0x3f37f0
00000000003f33bc	ldr	w8, [x2, #0x30]
00000000003f33c0	cmp	w8, #0x49
00000000003f33c4	b.ne	0x3f37f0
00000000003f33c8	mov	x0, x2
00000000003f33cc	mov	x1, x27
00000000003f33d0	mov	w2, #0x0
00000000003f33d4	mov	w3, #0x0
00000000003f33d8	bl	__ZN7Segment16CheckPrevOrdinalEP10LigandNodeR8nomTokenib
00000000003f33dc	str	x0, [sp, #0x68]
00000000003f33e0	cbz	x0, 0x3f3404
00000000003f33e4	add	x1, x0, #0x18
00000000003f33e8	mov	x0, x27
00000000003f33ec	mov	w2, #0x0
00000000003f33f0	mov	w3, #0x0
00000000003f33f4	mov	x4, #0x0
00000000003f33f8	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000003f33fc	cmp	w0, w26
00000000003f3400	b.ne	0x3f34f0
00000000003f3404	add	x0, sp, #0x10
00000000003f3408	adrp	x1, 1322 ; 0x91d000
00000000003f340c	add	x1, x1, #0x14e ; literal pool for: "n2"
00000000003f3410	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003f3414	add	x1, sp, #0x10
00000000003f3418	mov	x0, x27
00000000003f341c	mov	w2, #0x0
00000000003f3420	mov	w3, #0x0
00000000003f3424	mov	x4, #0x0
00000000003f3428	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000003f342c	mov	x24, x0
00000000003f3430	ldrsb	w8, [sp, #0x27]
00000000003f3434	tbz	w8, #0x1f, 0x3f3440
00000000003f3438	ldr	x0, [sp, #0x10]
00000000003f343c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003f3440	cmn	w24, #0x1
00000000003f3444	b.ne	0x3f3484
00000000003f3448	add	x0, sp, #0x10
00000000003f344c	adrp	x1, 1315 ; 0x916000
00000000003f3450	add	x1, x1, #0x255 ; literal pool for: "n"
00000000003f3454	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003f3458	add	x1, sp, #0x10
00000000003f345c	mov	x0, x27
00000000003f3460	mov	w2, #0x0
00000000003f3464	mov	w3, #0x0
00000000003f3468	mov	x4, #0x0
00000000003f346c	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000003f3470	mov	x24, x0
00000000003f3474	ldrsb	w8, [sp, #0x27]
00000000003f3478	tbz	w8, #0x1f, 0x3f3484
00000000003f347c	ldr	x0, [sp, #0x10]
00000000003f3480	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003f3484	ldr	x8, [sp, #0x68]
00000000003f3488	cbz	x8, 0x3f34f8
00000000003f348c	mov	x0, x27
00000000003f3490	mov	x1, x24
00000000003f3494	mov	w2, #0x0
00000000003f3498	bl	__ZN8nomToken10DeleteAtomEib
00000000003f349c	ldr	x8, [sp, #0x68]
00000000003f34a0	cbz	x8, 0x3f352c
00000000003f34a4	add	x1, x8, #0x18
00000000003f34a8	mov	x0, x27
00000000003f34ac	mov	w2, #0x0
00000000003f34b0	mov	w3, #0x0
00000000003f34b4	mov	x4, #0x0
00000000003f34b8	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000003f34bc	mov	x1, x0
00000000003f34c0	b	0x3f3530
00000000003f34c4	cmn	w26, #0x1
00000000003f34c8	b.eq	0x3f3db4
00000000003f34cc	ldr	x8, [sp, #0x70]
00000000003f34d0	cbz	x8, 0x3f3c60
00000000003f34d4	add	x1, x8, #0x18
00000000003f34d8	mov	x0, x27
00000000003f34dc	mov	w2, #0x0
00000000003f34e0	mov	w3, #0x0
00000000003f34e4	mov	x4, #0x0
00000000003f34e8	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000003f34ec	b	0x3f3c64
00000000003f34f0	ldr	x2, [sp, #0x70]
00000000003f34f4	b	0x3f37f0
00000000003f34f8	mov	x0, x27
00000000003f34fc	mov	x1, x24
00000000003f3500	mov	w2, #0x0
00000000003f3504	bl	__ZN8nomToken20AtomBecomesAttachOutEib
00000000003f3508	ldp	x8, x9, [x27, #0x198]
00000000003f350c	cmp	x8, x9
00000000003f3510	b.eq	0x3f3574
00000000003f3514	ldr	w1, [x8]
00000000003f3518	b	0x3f3578
00000000003f351c	ldr	w8, [x27, #0x34]
00000000003f3520	cmp	w8, #0x47
00000000003f3524	b.eq	0x3f32ac
00000000003f3528	b	0x3f4938
00000000003f352c	mov	w1, #-0x1
00000000003f3530	mov	x0, x27
00000000003f3534	mov	w2, #0x0
00000000003f3538	bl	__ZN8nomToken13SetAtomStereoEi14ccStereoCodeNG
00000000003f353c	ldr	x1, [sp, #0x70]
00000000003f3540	mov	x0, x19
00000000003f3544	mov	w2, #0x0
00000000003f3548	mov	w3, #0x1
00000000003f354c	bl	__ZN7Segment10MergeAmbigEP10LigandNodebb
00000000003f3550	ldp	x8, x1, [sp, #0x68]
00000000003f3554	add	x2, x8, #0x18
00000000003f3558	mov	x0, x27
00000000003f355c	mov	w3, #0x0
00000000003f3560	mov	w4, #0x0
00000000003f3564	mov	w5, #0x0
00000000003f3568	mov	w6, #0x0
00000000003f356c	bl	__ZN8nomToken11MergeLigandERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEbbbb
00000000003f3570	b	0x3f35f8
00000000003f3574	mov	w1, #0x0
00000000003f3578	mov	x0, x27
00000000003f357c	mov	w2, #0x0
00000000003f3580	bl	__ZN8nomToken13SetAtomStereoEi14ccStereoCodeNG
00000000003f3584	ldr	x1, [sp, #0x70]
00000000003f3588	mov	x0, x19
00000000003f358c	mov	w2, #0x0
00000000003f3590	mov	w3, #0x1
00000000003f3594	bl	__ZN7Segment10MergeAmbigEP10LigandNodebb
00000000003f3598	ldr	x21, [sp, #0x70]
00000000003f359c	add	x0, sp, #0x10
00000000003f35a0	adrp	x24, 1314 ; 0x915000
00000000003f35a4	add	x24, x24, #0x2f9 ; literal pool for: ""
00000000003f35a8	mov	x1, x24
00000000003f35ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003f35b0	add	x0, sp, #0x88
00000000003f35b4	mov	x1, x24
00000000003f35b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
; ... (truncated 1350 instructions)
```

### `Segment::JoinIons()`

- **符号原名**：`__ZN7Segment8JoinIonsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1582 行

```asm
000000000044fc38	stp	x28, x27, [sp, #-0x60]!
000000000044fc3c	stp	x26, x25, [sp, #0x10]
000000000044fc40	stp	x24, x23, [sp, #0x20]
000000000044fc44	stp	x22, x21, [sp, #0x30]
000000000044fc48	stp	x20, x19, [sp, #0x40]
000000000044fc4c	stp	x29, x30, [sp, #0x50]
000000000044fc50	add	x29, sp, #0x50
000000000044fc54	sub	sp, sp, #0x4b0
000000000044fc58	mov	x28, x0
000000000044fc5c	adrp	x8, 1365 ; 0x9a4000
000000000044fc60	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000044fc64	ldr	x8, [x8]
000000000044fc68	stur	x8, [x29, #-0x68]
000000000044fc6c	ldr	x20, [x0, #0x8]
000000000044fc70	cbz	x20, 0x44fe80
000000000044fc74	mov	w22, #0x0
000000000044fc78	mov	w21, #0x0
000000000044fc7c	mov	w24, #0x0
000000000044fc80	mov	w25, #0x0
000000000044fc84	str	xzr, [sp, #0x20]
000000000044fc88	str	wzr, [sp, #0x10]
000000000044fc8c	str	wzr, [sp, #0x1c]
000000000044fc90	mov	w23, #0x0
000000000044fc94	mov	w26, #0x1
000000000044fc98	mov	x27, #0x8
000000000044fc9c	movk	x27, #0x100, lsl #16
000000000044fca0	movk	x27, #0x1a0, lsl #32
000000000044fca4	ldrb	w8, [x20, #0x368]
000000000044fca8	cbnz	w8, 0x45131c
000000000044fcac	ldrb	w8, [x20, #0x369]
000000000044fcb0	cbnz	w8, 0x45131c
000000000044fcb4	ldr	w8, [x20, #0x30]
000000000044fcb8	cmp	w8, #0x28
000000000044fcbc	lsl	x9, x26, x8
000000000044fcc0	and	x9, x9, x27
000000000044fcc4	ccmp	x9, #0x0, #0x4, ls
000000000044fcc8	b.eq	0x44fd94
000000000044fccc	ldr	x8, [x20]
000000000044fcd0	ldr	x8, [x8, #0x30]
000000000044fcd4	mov	x0, x20
000000000044fcd8	blr	x8
000000000044fcdc	cmp	w0, #0x0
000000000044fce0	b.le	0x44fd0c
000000000044fce4	ldr	w19, [x20, #0x38]
000000000044fce8	add	w22, w19, w22
000000000044fcec	ldr	x8, [x20]
000000000044fcf0	ldr	x8, [x8, #0x30]
000000000044fcf4	mov	x0, x20
000000000044fcf8	blr	x8
000000000044fcfc	ldr	w8, [sp, #0x24]
000000000044fd00	madd	w8, w0, w19, w8
000000000044fd04	str	w8, [sp, #0x24]
000000000044fd08	b	0x44fe48
000000000044fd0c	ldr	w8, [x20, #0x30]
000000000044fd10	cmp	w8, #0x28
000000000044fd14	b.hi	0x44fdcc
000000000044fd18	mov	w9, w8
000000000044fd1c	lsl	x9, x26, x9
000000000044fd20	tst	x9, x27
000000000044fd24	b.eq	0x44fdcc
000000000044fd28	ldr	x8, [x20]
000000000044fd2c	ldr	x8, [x8, #0x30]
000000000044fd30	mov	x0, x20
000000000044fd34	blr	x8
000000000044fd38	tbnz	w0, #0x1f, 0x44fda4
000000000044fd3c	ldr	w8, [x20, #0x30]
000000000044fd40	cmp	w8, #0x28
000000000044fd44	b.hi	0x44fddc
000000000044fd48	mov	w8, w8
000000000044fd4c	lsl	x8, x26, x8
000000000044fd50	tst	x8, x27
000000000044fd54	b.eq	0x44fddc
000000000044fd58	ldr	x8, [x20]
000000000044fd5c	ldr	x8, [x8, #0x30]
000000000044fd60	mov	x0, x20
000000000044fd64	blr	x8
000000000044fd68	cbnz	w0, 0x44fde8
000000000044fd6c	mov	x0, x20
000000000044fd70	bl	__ZNK10LigandNode12HasAttachOutEv
000000000044fd74	cbz	w0, 0x44fde8
000000000044fd78	ldr	w8, [x20, #0x38]
000000000044fd7c	add	w24, w8, w24
000000000044fd80	ldr	x8, [x20]
000000000044fd84	ldr	x8, [x8, #0x30]
000000000044fd88	mov	x0, x20
000000000044fd8c	blr	x8
000000000044fd90	b	0x44fe48
000000000044fd94	ldr	w9, [x20, #0x34]
000000000044fd98	cmp	w9, #0x47
000000000044fd9c	b.eq	0x44fccc
000000000044fda0	b	0x44fd10
000000000044fda4	ldr	w19, [x20, #0x38]
000000000044fda8	add	w21, w19, w21
000000000044fdac	ldr	x8, [x20]
000000000044fdb0	ldr	x8, [x8, #0x30]
000000000044fdb4	mov	x0, x20
000000000044fdb8	blr	x8
000000000044fdbc	ldr	w8, [sp, #0x20]
000000000044fdc0	msub	w8, w0, w19, w8
000000000044fdc4	str	w8, [sp, #0x20]
000000000044fdc8	b	0x44fe48
000000000044fdcc	ldr	w9, [x20, #0x34]
000000000044fdd0	cmp	w9, #0x47
000000000044fdd4	b.eq	0x44fd28
000000000044fdd8	b	0x44fd40
000000000044fddc	ldr	w8, [x20, #0x34]
000000000044fde0	cmp	w8, #0x47
000000000044fde4	b.eq	0x44fd58
000000000044fde8	ldr	w8, [x20, #0x30]
000000000044fdec	cmp	w8, #0x28
000000000044fdf0	b.hi	0x44fe14
000000000044fdf4	lsl	x8, x26, x8
000000000044fdf8	tst	x8, x27
000000000044fdfc	b.eq	0x44fe14
000000000044fe00	ldr	w8, [x20, #0x34]
000000000044fe04	cmp	w8, #0x46
000000000044fe08	b.ne	0x44fe20
000000000044fe0c	add	w23, w23, #0x1
000000000044fe10	b	0x44fe48
000000000044fe14	ldr	w8, [x20, #0x34]
000000000044fe18	cmp	w8, #0x47
000000000044fe1c	b.eq	0x44fe00
000000000044fe20	mov	x0, x20
000000000044fe24	bl	__ZNK8nomToken7IsMetalEv
000000000044fe28	cbz	w0, 0x44fe3c
000000000044fe2c	ldr	w8, [sp, #0x1c]
000000000044fe30	add	w8, w8, #0x1
000000000044fe34	str	w8, [sp, #0x1c]
000000000044fe38	b	0x44fe48
000000000044fe3c	ldr	w8, [sp, #0x10]
000000000044fe40	add	w8, w8, #0x1
000000000044fe44	str	w8, [sp, #0x10]
000000000044fe48	ldr	w8, [x20, #0x34]
000000000044fe4c	cmp	w8, #0x46
000000000044fe50	b.eq	0x44fe6c
000000000044fe54	ldrb	w8, [x20, #0x3c]
000000000044fe58	cbnz	w8, 0x44fe68
000000000044fe5c	ldr	w8, [x20, #0x38]
000000000044fe60	cmp	w8, #0x2
000000000044fe64	b.lt	0x44fe6c
000000000044fe68	mov	w25, #0x1
000000000044fe6c	ldr	x20, [x20, #0x370]
000000000044fe70	cbnz	x20, 0x44fca4
000000000044fe74	cbz	w24, 0x44ff40
000000000044fe78	mov	w26, #0x0
000000000044fe7c	b	0x450008
000000000044fe80	mov	w22, #0x0
000000000044fe84	mov	w21, #0x0
000000000044fe88	mov	w25, #0x0
000000000044fe8c	str	xzr, [sp, #0x20]
000000000044fe90	str	wzr, [sp, #0x10]
000000000044fe94	mov	w9, #0x0
000000000044fe98	mov	w23, #0x0
000000000044fe9c	mov	w24, #0x0
000000000044fea0	add	w8, w22, w21
000000000044fea4	str	w9, [sp, #0x1c]
000000000044fea8	add	w8, w8, w9
000000000044feac	add	w8, w8, w23
000000000044feb0	mov	w26, #0x1
000000000044feb4	cmp	w8, #0x1
000000000044feb8	b.lt	0x450008
000000000044febc	tbnz	w25, #0x0, 0x450008
000000000044fec0	mov	x0, x28
000000000044fec4	bl	__ZN7Segment11LastChunkOfEv
000000000044fec8	cbz	x0, 0x450000
000000000044fecc	mov	x20, x0
000000000044fed0	ldr	w19, [x0, #0x34]
000000000044fed4	cmp	w19, #0x46
000000000044fed8	b.ne	0x44fef0
000000000044fedc	ldr	x20, [x20, #0x378]
000000000044fee0	cbz	x20, 0x450000
000000000044fee4	ldr	w8, [x20, #0x34]
000000000044fee8	cmp	w8, #0x46
000000000044feec	b.eq	0x44fedc
000000000044fef0	mov	x0, x20
000000000044fef4	bl	__ZNK8nomToken16IsNumericOrdinalEv
000000000044fef8	cbz	w0, 0x450000
000000000044fefc	cmp	w19, #0x46
000000000044ff00	b.ne	0x44ff10
000000000044ff04	ldrb	w8, [x20, #0x380]
000000000044ff08	cmp	w8, #0x3a
000000000044ff0c	b.ne	0x450000
000000000044ff10	mov	w25, #0x0
000000000044ff14	mov	w26, #0x1
000000000044ff18	ldr	x0, [x20, #0x378]
000000000044ff1c	cbz	x0, 0x450000
000000000044ff20	bl	__ZNK8nomToken16IsNumericOrdinalEv
000000000044ff24	ldr	x8, [x20, #0x378]
000000000044ff28	cbz	w0, 0x44ff48
000000000044ff2c	add	w25, w25, #0x1
000000000044ff30	mov	x20, x8
000000000044ff34	cbnz	x8, 0x44ff18
000000000044ff38	mov	w24, #0x0
000000000044ff3c	b	0x450008
000000000044ff40	ldr	w9, [sp, #0x1c]
000000000044ff44	b	0x44fe9c
000000000044ff48	mov	w24, #0x0
000000000044ff4c	mov	w26, #0x1
000000000044ff50	cbz	x8, 0x450008
000000000044ff54	add	w8, w25, #0x1
000000000044ff58	cmp	w8, #0x2
000000000044ff5c	b.lo	0x450008
000000000044ff60	cmp	w19, #0x46
000000000044ff64	csel	w9, wzr, w23, eq
000000000044ff68	ldr	w10, [sp, #0x1c]
000000000044ff6c	ldr	w11, [sp, #0x10]
000000000044ff70	add	w10, w11, w10
000000000044ff74	add	w10, w10, w21
000000000044ff78	add	w10, w10, w22
000000000044ff7c	add	w9, w10, w9
000000000044ff80	mvn	w10, w25
000000000044ff84	add	w9, w10, w9
000000000044ff88	cmp	w8, w9
000000000044ff8c	b.ne	0x450000
000000000044ff90	ldr	x19, [x28, #0x8]
000000000044ff94	mov	w24, #0x1
000000000044ff98	cbz	x19, 0x450000
000000000044ff9c	mov	w26, #0x1
000000000044ffa0	mov	x0, x20
000000000044ffa4	bl	__ZNK8nomToken16IsNumericOrdinalEv
000000000044ffa8	cbz	w0, 0x450000
000000000044ffac	mov	x8, x20
000000000044ffb0	ldr	x9, [x8, #0x18]!
000000000044ffb4	ldrsb	w10, [x8, #0x17]
000000000044ffb8	cmp	w10, #0x0
000000000044ffbc	csel	x0, x9, x8, lt
000000000044ffc0	bl	__ZN2cs10csStrToIntEPKc
000000000044ffc4	str	w0, [x19, #0x38]
000000000044ffc8	cmp	w0, #0x1
000000000044ffcc	b.ne	0x44ffd4
000000000044ffd0	strb	w24, [x19, #0x3c]
000000000044ffd4	ldr	x20, [x20, #0x378]
000000000044ffd8	cbz	x20, 0x450000
000000000044ffdc	ldr	x1, [x20, #0x370]
000000000044ffe0	mov	x0, x28
000000000044ffe4	mov	w2, #0x1
000000000044ffe8	bl	__ZN7Segment10DeleteNodeEP10LigandNodeb
000000000044ffec	ldr	x19, [x19, #0x370]
000000000044fff0	cbz	x19, 0x44ff38
000000000044fff4	ldr	x20, [x20, #0x370]
000000000044fff8	cbnz	x20, 0x44ffa0
000000000044fffc	b	0x44ff38
0000000000450000	mov	w24, #0x0
0000000000450004	mov	w26, #0x1
0000000000450008	sub	x27, x29, #0xd8
000000000045000c	ldp	w8, w9, [sp, #0x20]
0000000000450010	orr	w8, w8, w9
0000000000450014	str	x28, [sp, #0x28]
0000000000450018	cbz	w8, 0x450f40
000000000045001c	ldrb	w8, [x28, #0x31]
; ... (truncated 1332 instructions)
```

### `Segment::DoStereo(bool)`

- **符号原名**：`__ZN7Segment8DoStereoEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1549 行

```asm
000000000000a1d8	sub	sp, sp, #0x1e0
000000000000a1dc	stp	x28, x27, [sp, #0x180]
000000000000a1e0	stp	x26, x25, [sp, #0x190]
000000000000a1e4	stp	x24, x23, [sp, #0x1a0]
000000000000a1e8	stp	x22, x21, [sp, #0x1b0]
000000000000a1ec	stp	x20, x19, [sp, #0x1c0]
000000000000a1f0	stp	x29, x30, [sp, #0x1d0]
000000000000a1f4	add	x29, sp, #0x1d0
000000000000a1f8	mov	x20, x0
000000000000a1fc	ldr	x0, [x0, #0x8]
000000000000a200	cbz	x0, 0xb534
000000000000a204	mov	x21, x1
000000000000a208	bl	__ZN7Segment12FindLastRootEP10LigandNode
000000000000a20c	mov	x19, x0
000000000000a210	cbz	w21, 0xa218
000000000000a214	cbz	x19, 0xb534
000000000000a218	ldr	x8, [x20, #0x8]
000000000000a21c	str	x8, [sp, #0x38]
000000000000a220	cbz	x8, 0xa6e8
000000000000a224	add	x9, sp, #0xc0
000000000000a228	add	x10, x9, #0x30
000000000000a22c	str	x10, [sp, #0x18]
000000000000a230	add	x27, x9, #0x18
000000000000a234	add	x23, x20, #0x18
000000000000a238	mov	w28, #0x1
000000000000a23c	mov	w22, #0x3cc
000000000000a240	ldr	w9, [x8, #0x30]
000000000000a244	cmp	w9, #0x6
000000000000a248	b.le	0xa260
000000000000a24c	cmp	w9, #0x7
000000000000a250	b.eq	0xa268
000000000000a254	cmp	w9, #0x45
000000000000a258	b.eq	0xa268
000000000000a25c	b	0xa340
000000000000a260	cmp	w9, #0x1
000000000000a264	b.ne	0xa338
000000000000a268	ldrb	w9, [x8, #0x381]
000000000000a26c	cmp	w9, #0x61
000000000000a270	b.eq	0xa340
000000000000a274	add	x9, x8, #0x18
000000000000a278	ldrsb	w10, [x8, #0x2f]
000000000000a27c	tbnz	w10, #0x1f, 0xa28c
000000000000a280	cmp	w10, #0x1
000000000000a284	b.eq	0xa29c
000000000000a288	b	0xa2dc
000000000000a28c	ldr	x10, [x8, #0x20]
000000000000a290	cmp	x10, #0x1
000000000000a294	b.ne	0xa2dc
000000000000a298	ldr	x9, [x9]
000000000000a29c	ldrb	w9, [x9]
000000000000a2a0	cmp	w9, #0x64
000000000000a2a4	b.ne	0xa2dc
000000000000a2a8	ldr	x0, [x8, #0x370]
000000000000a2ac	cbz	x0, 0xa2dc
000000000000a2b0	bl	__ZNK8nomToken16IsNumericOrdinalEv
000000000000a2b4	ldr	x8, [sp, #0x38]
000000000000a2b8	cbz	w0, 0xa2dc
000000000000a2bc	ldr	x9, [x8, #0x370]
000000000000a2c0	ldrb	w10, [x9, #0x380]
000000000000a2c4	cmp	w10, #0x61
000000000000a2c8	b.ne	0xa2dc
000000000000a2cc	str	x9, [sp, #0x38]
000000000000a2d0	mov	x8, x9
000000000000a2d4	cbnz	x8, 0xa240
000000000000a2d8	b	0xa6e8
000000000000a2dc	ldr	x0, [x8, #0x378]
000000000000a2e0	cbz	x0, 0xa44c
000000000000a2e4	bl	__ZNK8nomToken16IsNumericOrdinalEv
000000000000a2e8	cbz	w0, 0xa44c
000000000000a2ec	ldr	x8, [sp, #0x38]
000000000000a2f0	add	x9, x8, #0x18
000000000000a2f4	ldrsb	w10, [x8, #0x2f]
000000000000a2f8	tbnz	w10, #0x1f, 0xa350
000000000000a2fc	and	w10, w10, #0xff
000000000000a300	cmp	w10, #0x4
000000000000a304	b.eq	0xa398
000000000000a308	cmp	w10, #0x5
000000000000a30c	b.ne	0xa3ac
000000000000a310	ldr	w10, [x9]
000000000000a314	mov	w11, #0x6c61
000000000000a318	movk	w11, #0x6870, lsl #16
000000000000a31c	eor	w10, w10, w11
000000000000a320	ldrb	w9, [x9, #0x4]
000000000000a324	mov	w11, #0x61
000000000000a328	eor	w9, w9, w11
000000000000a32c	orr	w9, w10, w9
000000000000a330	cbnz	w9, 0xa3ac
000000000000a334	b	0xa3fc
000000000000a338	cmp	w9, #0x2
000000000000a33c	b.eq	0xb534
000000000000a340	ldr	x8, [x8, #0x370]
000000000000a344	str	x8, [sp, #0x38]
000000000000a348	cbnz	x8, 0xa240
000000000000a34c	b	0xa6e8
000000000000a350	ldr	x10, [x8, #0x20]
000000000000a354	cmp	x10, #0x4
000000000000a358	b.eq	0xa394
000000000000a35c	cmp	x10, #0x5
000000000000a360	b.ne	0xa3ac
000000000000a364	ldr	x11, [x9]
000000000000a368	ldr	w12, [x11]
000000000000a36c	mov	w13, #0x6c61
000000000000a370	movk	w13, #0x6870, lsl #16
000000000000a374	eor	w12, w12, w13
000000000000a378	ldrb	w11, [x11, #0x4]
000000000000a37c	mov	w13, #0x61
000000000000a380	eor	w11, w11, w13
000000000000a384	orr	w11, w12, w11
000000000000a388	cbz	w11, 0xa3fc
000000000000a38c	cmp	x10, #0x4
000000000000a390	b.ne	0xa3ac
000000000000a394	ldr	x9, [x9]
000000000000a398	ldr	w9, [x9]
000000000000a39c	mov	w10, #0x6562
000000000000a3a0	movk	w10, #0x6174, lsl #16
000000000000a3a4	cmp	w9, w10
000000000000a3a8	b.eq	0xa3fc
000000000000a3ac	ldr	x0, [x20, #0x8]
000000000000a3b0	mov	w1, #0x0
000000000000a3b4	bl	__ZN7Segment18FindNextNonOrdinalEP10LigandNodeb
000000000000a3b8	cbz	x0, 0xa44c
000000000000a3bc	ldr	x8, [sp, #0x38]
000000000000a3c0	ldrsb	w9, [x8, #0x2f]
000000000000a3c4	tbnz	w9, #0x1f, 0xa3d8
000000000000a3c8	cmp	w9, #0x1
000000000000a3cc	b.ne	0xa44c
000000000000a3d0	ldrb	w9, [x8, #0x18]
000000000000a3d4	b	0xa3ec
000000000000a3d8	ldr	x9, [x8, #0x20]
000000000000a3dc	cmp	x9, #0x1
000000000000a3e0	b.ne	0xa44c
000000000000a3e4	ldr	x9, [x8, #0x18]
000000000000a3e8	ldrb	w9, [x9]
000000000000a3ec	cmp	w9, #0x61
000000000000a3f0	b.eq	0xa3fc
000000000000a3f4	cmp	w9, #0x62
000000000000a3f8	b.ne	0xa44c
000000000000a3fc	ldr	x9, [x8, #0x378]
000000000000a400	add	x0, x9, #0x18
000000000000a404	add	x1, x8, #0x18
000000000000a408	add	x8, sp, #0xc0
000000000000a40c	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
000000000000a410	ldr	x8, [sp, #0x38]
000000000000a414	add	x24, x8, #0x18
000000000000a418	ldrsb	w9, [x8, #0x2f]
000000000000a41c	tbz	w9, #0x1f, 0xa42c
000000000000a420	ldr	x0, [x24]
000000000000a424	bl	0x889280 ; symbol stub for: __ZdlPv
000000000000a428	ldr	x8, [sp, #0x38]
000000000000a42c	ldr	q0, [sp, #0xc0]
000000000000a430	str	q0, [x24]
000000000000a434	ldr	x9, [sp, #0xd0]
000000000000a438	str	x9, [x24, #0x10]
000000000000a43c	ldr	x1, [x8, #0x378]
000000000000a440	mov	x0, x20
000000000000a444	mov	w2, #0x1
000000000000a448	bl	__ZN7Segment10DeleteNodeEP10LigandNodeb
000000000000a44c	ldr	x8, [sp, #0x38]
000000000000a450	ldrsb	w9, [x8, #0x2f]
000000000000a454	tbnz	w9, #0x1f, 0xa46c
000000000000a458	ldr	q0, [x8, #0x18]!
000000000000a45c	str	q0, [sp, #0xa0]
000000000000a460	ldr	x8, [x8, #0x10]
000000000000a464	str	x8, [sp, #0xb0]
000000000000a468	b	0xa478
000000000000a46c	ldp	x1, x2, [x8, #0x18]
000000000000a470	add	x0, sp, #0xa0
000000000000a474	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000000a478	add	x0, sp, #0xc0
000000000000a47c	add	x1, sp, #0xa0
000000000000a480	mov	w2, #0x0
000000000000a484	bl	__ZN9StereoObjC2ENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
000000000000a488	ldrsb	w8, [sp, #0xb7]
000000000000a48c	tbz	w8, #0x1f, 0xa498
000000000000a490	ldr	x0, [sp, #0xa0]
000000000000a494	bl	0x889280 ; symbol stub for: __ZdlPv
000000000000a498	ldr	x8, [sp, #0x38]
000000000000a49c	ldr	x0, [x8, #0x378]
000000000000a4a0	cbnz	x0, 0xa4b0
000000000000a4a4	ldr	x8, [x8, #0x370]
000000000000a4a8	cbnz	x8, 0xa4b0
000000000000a4ac	strb	w28, [sp, #0x171]
000000000000a4b0	ldr	w8, [sp, #0x108]
000000000000a4b4	cmp	w8, #0x9
000000000000a4b8	b.hi	0xa530
000000000000a4bc	lsl	w8, w28, w8
000000000000a4c0	tst	w8, w22
000000000000a4c4	b.eq	0xa530
000000000000a4c8	cbz	x0, 0xa530
000000000000a4cc	bl	__ZNK8nomToken16IsNumericOrdinalEv
000000000000a4d0	cbz	w0, 0xa530
000000000000a4d4	cbz	w21, 0xa508
000000000000a4d8	cbz	x19, 0xa530
000000000000a4dc	ldr	x8, [sp, #0x38]
000000000000a4e0	ldr	x8, [x8, #0x378]
000000000000a4e4	cbz	x8, 0xa530
000000000000a4e8	add	x1, x8, #0x18
000000000000a4ec	mov	x0, x19
000000000000a4f0	mov	w2, #0x0
000000000000a4f4	mov	w3, #0x0
000000000000a4f8	mov	x4, #0x0
000000000000a4fc	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000000a500	cmn	w0, #0x1
000000000000a504	b.eq	0xa530
000000000000a508	ldr	x8, [sp, #0x38]
000000000000a50c	ldr	x8, [x8, #0x378]
000000000000a510	add	x1, x8, #0x18
000000000000a514	ldr	x0, [sp, #0x18]
000000000000a518	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000000a51c	ldr	x8, [sp, #0x38]
000000000000a520	ldr	x1, [x8, #0x378]
000000000000a524	mov	x0, x20
000000000000a528	mov	w2, #0x1
000000000000a52c	bl	__ZN7Segment10DeleteNodeEP10LigandNodeb
000000000000a530	ldrsb	w9, [sp, #0xef]
000000000000a534	tbnz	w9, #0x1f, 0xa548
000000000000a538	mov	x8, x27
000000000000a53c	cmp	w9, #0x2
000000000000a540	b.eq	0xa558
000000000000a544	b	0xa580
000000000000a548	ldr	x8, [sp, #0xe0]
000000000000a54c	cmp	x8, #0x2
000000000000a550	b.ne	0xa580
000000000000a554	ldr	x8, [sp, #0xd8]
000000000000a558	ldrh	w8, [x8]
000000000000a55c	mov	w9, #0x6978
000000000000a560	cmp	w8, w9
000000000000a564	b.ne	0xa580
000000000000a568	ldrb	w8, [sp, #0x107]
000000000000a56c	sxtb	w9, w8
000000000000a570	ldr	x10, [sp, #0xf8]
000000000000a574	cmp	w9, #0x0
000000000000a578	csel	x8, x10, x8, lt
000000000000a57c	cbz	x8, 0xa670
000000000000a580	ldr	w9, [sp, #0x108]
000000000000a584	ldr	x8, [sp, #0x38]
000000000000a588	cbz	w9, 0xa64c
000000000000a58c	ldr	x10, [x8, #0x378]
000000000000a590	cbz	x10, 0xa5b4
000000000000a594	ldr	w10, [x10, #0x30]
000000000000a598	cmp	w10, #0x7
000000000000a59c	b.eq	0xa5a8
000000000000a5a0	cmp	w10, #0x1
000000000000a5a4	b.ne	0xa5b4
000000000000a5a8	ldrb	w10, [x8, #0x380]
000000000000a5ac	cmp	w10, #0x61
000000000000a5b0	b.eq	0xa6a4
000000000000a5b4	cmp	w9, #0x1
000000000000a5b8	b.eq	0xa6b0
000000000000a5bc	cbz	x19, 0xa658
; ... (truncated 1299 instructions)
```

### `Segment::LinkSpiros()`

- **符号原名**：`__ZN7Segment10LinkSpirosEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1542 行

```asm
0000000000417520	stp	x28, x27, [sp, #-0x60]!
0000000000417524	stp	x26, x25, [sp, #0x10]
0000000000417528	stp	x24, x23, [sp, #0x20]
000000000041752c	stp	x22, x21, [sp, #0x30]
0000000000417530	stp	x20, x19, [sp, #0x40]
0000000000417534	stp	x29, x30, [sp, #0x50]
0000000000417538	add	x29, sp, #0x50
000000000041753c	sub	sp, sp, #0x500
0000000000417540	adrp	x8, 1421 ; 0x9a4000
0000000000417544	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000417548	ldr	x8, [x8]
000000000041754c	stur	x8, [x29, #-0x68]
0000000000417550	ldr	x24, [x0, #0x8]
0000000000417554	str	x24, [sp, #0x108]
0000000000417558	cbz	x24, 0x41894c
000000000041755c	mov	x19, x0
0000000000417560	add	x27, sp, #0x110
0000000000417564	add	x9, x27, #0x8
0000000000417568	add	x8, sp, #0xd0
000000000041756c	add	x8, x8, #0x8
0000000000417570	stp	x8, x9, [sp, #0x20]
0000000000417574	add	x8, sp, #0x90
0000000000417578	add	x8, x8, #0x8
000000000041757c	str	x8, [sp, #0x30]
0000000000417580	add	x8, sp, #0x50
0000000000417584	add	x28, x8, #0x18
0000000000417588	adrp	x8, 1456 ; 0x9c7000
000000000041758c	add	x8, x8, #0x8d8
0000000000417590	add	x8, x8, #0x10
0000000000417594	str	x8, [sp, #0x18]
0000000000417598	adrp	x8, 1452 ; 0x9c3000
000000000041759c	add	x8, x8, #0xe10
00000000004175a0	add	x8, x8, #0x10
00000000004175a4	str	x8, [sp, #0x10]
00000000004175a8	ldr	w8, [x24, #0x30]
00000000004175ac	cmp	w8, #0x29
00000000004175b0	b.ne	0x41892c
00000000004175b4	mov	x0, x24
00000000004175b8	mov	w1, #0x0
00000000004175bc	mov	w2, #0x0
00000000004175c0	bl	__ZN7Segment12FindNextRootEP10LigandNodebb
00000000004175c4	cbz	x0, 0x41892c
00000000004175c8	ldr	w8, [x24, #0x38]
00000000004175cc	cmp	w8, #0x1
00000000004175d0	b.lt	0x418908
00000000004175d4	mov	x20, #0x0
00000000004175d8	mov	w22, #0x1
00000000004175dc	mov	w8, #0x1
00000000004175e0	str	w8, [sp, #0xc]
00000000004175e4	mov	x0, x24
00000000004175e8	mov	w1, #0x0
00000000004175ec	mov	w2, #0x0
00000000004175f0	bl	__ZN7Segment12FindNextRootEP10LigandNodebb
00000000004175f4	ldr	x8, [x24, #0x370]
00000000004175f8	cbz	x8, 0x417614
00000000004175fc	ldr	w9, [x8, #0x30]
0000000000417600	cmp	w9, #0x6
0000000000417604	b.ne	0x417614
0000000000417608	ldr	w8, [x8, #0x34]
000000000041760c	cmp	w8, #0x3f
0000000000417610	b.eq	0x417620
0000000000417614	mov	w1, #0x0
0000000000417618	mov	w2, #0x0
000000000041761c	bl	__ZN7Segment12FindNextRootEP10LigandNodebb
0000000000417620	cbz	x0, 0x417650
0000000000417624	ldr	x8, [x0, #0x378]
0000000000417628	cbz	x8, 0x417650
000000000041762c	ldr	w9, [x8, #0x30]
0000000000417630	cmp	w9, #0x6
0000000000417634	b.ne	0x417650
0000000000417638	ldr	w8, [x8, #0x34]
000000000041763c	cmp	w8, #0x3f
0000000000417640	b.ne	0x417650
0000000000417644	ldr	w8, [x0, #0x34]
0000000000417648	cmp	w8, #0x2f
000000000041764c	b.eq	0x417818
0000000000417650	bl	__ZN7Segment19FindStartOfNextRootEP10LigandNode
0000000000417654	ldr	x8, [sp, #0x28]
0000000000417658	movi.2d	v0, #0000000000000000
000000000041765c	stur	q0, [x8, #0x1a]
0000000000417660	stp	q0, q0, [x8]
0000000000417664	ldp	x9, x8, [sp, #0x18]
0000000000417668	str	x9, [sp, #0x110]
000000000041766c	stur	q0, [x8, #0x1a]
0000000000417670	stp	q0, q0, [x8]
0000000000417674	str	x9, [sp, #0xd0]
0000000000417678	ldr	x8, [sp, #0x30]
000000000041767c	stur	q0, [x8, #0x1a]
0000000000417680	stp	q0, q0, [x8]
0000000000417684	str	x9, [sp, #0x90]
0000000000417688	cbz	x0, 0x4176ec
000000000041768c	ldr	x9, [x0, #0x378]
0000000000417690	cbz	x9, 0x4176b4
0000000000417694	ldr	w8, [x9, #0x30]
0000000000417698	cmp	w8, #0x29
000000000041769c	ccmp	x9, x24, #0x4, eq
00000000004176a0	b.eq	0x4176b4
00000000004176a4	ldrb	w8, [x9, #0x380]
00000000004176a8	cmp	w8, #0x28
00000000004176ac	csel	x8, x9, x0, eq
00000000004176b0	ldr	x9, [x8, #0x378]
00000000004176b4	add	x8, sp, #0x50
00000000004176b8	mov	x0, x19
00000000004176bc	mov	x1, x9
00000000004176c0	bl	__ZN7Segment12SplitSegmentEP10LigandNode
00000000004176c4	add	x0, sp, #0x110
00000000004176c8	add	x1, sp, #0x50
00000000004176cc	bl	__ZN7SegmentaSERKS_
00000000004176d0	adrp	x8, 1452 ; 0x9c3000
00000000004176d4	add	x8, x8, #0xe10
00000000004176d8	add	x8, x8, #0x10
00000000004176dc	str	x8, [sp, #0x50]
00000000004176e0	stur	x28, [x29, #-0x80]
00000000004176e4	sub	x0, x29, #0x80
00000000004176e8	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004176ec	ldr	x1, [x24, #0x370]
00000000004176f0	cbz	x1, 0x417734
00000000004176f4	ldr	w8, [x1, #0x30]
00000000004176f8	cmp	w8, #0x6
00000000004176fc	b.ne	0x417734
0000000000417700	ldr	w8, [x1, #0x34]
0000000000417704	cmp	w8, #0x3f
0000000000417708	b.ne	0x417734
000000000041770c	add	x8, sp, #0x50
0000000000417710	mov	x0, x19
0000000000417714	bl	__ZN7Segment12SplitSegmentEP10LigandNode
0000000000417718	add	x0, sp, #0xd0
000000000041771c	add	x1, sp, #0x50
0000000000417720	bl	__ZN7SegmentaSERKS_
0000000000417724	adrp	x8, 1452 ; 0x9c3000
0000000000417728	add	x8, x8, #0xe10
000000000041772c	add	x8, x8, #0x10
0000000000417730	b	0x417754
0000000000417734	add	x8, sp, #0x50
0000000000417738	mov	x0, x19
000000000041773c	mov	x1, x24
0000000000417740	bl	__ZN7Segment12SplitSegmentEP10LigandNode
0000000000417744	add	x0, sp, #0xd0
0000000000417748	add	x1, sp, #0x50
000000000041774c	bl	__ZN7SegmentaSERKS_
0000000000417750	ldr	x8, [sp, #0x10]
0000000000417754	str	x8, [sp, #0x50]
0000000000417758	stur	x28, [x29, #-0x80]
000000000041775c	sub	x0, x29, #0x80
0000000000417760	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000417764	ldr	x1, [x24, #0x378]
0000000000417768	cbz	x1, 0x4177b4
000000000041776c	ldr	w8, [x1, #0x30]
0000000000417770	cmp	w8, #0x1
0000000000417774	b.eq	0x4177b4
0000000000417778	cmp	w8, #0x7
000000000041777c	b.eq	0x4177b4
0000000000417780	add	x8, sp, #0x50
0000000000417784	mov	x0, x19
0000000000417788	bl	__ZN7Segment12SplitSegmentEP10LigandNode
000000000041778c	add	x0, sp, #0x90
0000000000417790	add	x1, sp, #0x50
0000000000417794	bl	__ZN7SegmentaSERKS_
0000000000417798	adrp	x8, 1452 ; 0x9c3000
000000000041779c	add	x8, x8, #0xe10
00000000004177a0	add	x8, x8, #0x10
00000000004177a4	str	x8, [sp, #0x50]
00000000004177a8	stur	x28, [x29, #-0x80]
00000000004177ac	sub	x0, x29, #0x80
00000000004177b0	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004177b4	ldr	x8, [sp, #0x98]
00000000004177b8	cbz	x8, 0x4177cc
00000000004177bc	mov	x0, x19
00000000004177c0	mov	w1, #0x1
00000000004177c4	mov	w2, #0x0
00000000004177c8	bl	__ZN7Segment17ConsolidateChunksEbb
00000000004177cc	add	x0, sp, #0xd0
00000000004177d0	mov	w1, #0x1
00000000004177d4	mov	w2, #0x0
00000000004177d8	bl	__ZN7Segment17ConsolidateChunksEbb
00000000004177dc	add	x1, sp, #0x90
00000000004177e0	mov	x0, x19
00000000004177e4	bl	__ZN7Segment13AppendSegmentERS_
00000000004177e8	add	x1, sp, #0xd0
00000000004177ec	mov	x0, x19
00000000004177f0	bl	__ZN7Segment13AppendSegmentERS_
00000000004177f4	add	x1, sp, #0x110
00000000004177f8	mov	x0, x19
00000000004177fc	bl	__ZN7Segment13AppendSegmentERS_
0000000000417800	add	x0, sp, #0x90
0000000000417804	bl	__ZN11TempSegmentD2Ev
0000000000417808	add	x0, sp, #0xd0
000000000041780c	bl	__ZN11TempSegmentD2Ev
0000000000417810	add	x0, sp, #0x110
0000000000417814	bl	__ZN11TempSegmentD2Ev
0000000000417818	mov	x0, x24
000000000041781c	mov	w1, #0x0
0000000000417820	mov	w2, #0x0
0000000000417824	bl	__ZN7Segment12FindNextRootEP10LigandNodebb
0000000000417828	mov	x23, x0
000000000041782c	str	xzr, [sp, #0x48]
0000000000417830	ldr	x8, [x24, #0x370]
0000000000417834	cbz	x8, 0x417860
0000000000417838	ldr	w9, [x8, #0x30]
000000000041783c	cmp	w9, #0x6
0000000000417840	b.ne	0x417860
0000000000417844	ldr	w8, [x8, #0x34]
0000000000417848	cmp	w8, #0x3f
000000000041784c	b.ne	0x417860
0000000000417850	str	x23, [sp, #0x48]
0000000000417854	mov	x0, x23
0000000000417858	cbnz	x0, 0x4178d0
000000000041785c	b	0x4178c0
0000000000417860	cbz	x23, 0x4178c0
0000000000417864	ldrb	w8, [x24, #0x380]
0000000000417868	cmp	w8, #0x28
000000000041786c	b.ne	0x4178a8
0000000000417870	ldr	x0, [x24, #0x378]
0000000000417874	cbz	x0, 0x4178a8
0000000000417878	ldr	w8, [x0, #0x30]
000000000041787c	cmp	w8, #0x28
0000000000417880	b.hi	0x418054
0000000000417884	mov	w9, #0x1
0000000000417888	lsl	x8, x9, x8
000000000041788c	mov	x9, #0x8
0000000000417890	movk	x9, #0x100, lsl #16
0000000000417894	movk	x9, #0x1a0, lsl #32
0000000000417898	tst	x8, x9
000000000041789c	b.eq	0x418054
00000000004178a0	bl	__ZNK10LigandNode12HasAttachOutEv
00000000004178a4	tbz	w0, #0x0, 0x417ad8
00000000004178a8	ldr	x0, [x23, #0x370]
00000000004178ac	mov	w1, #0x0
00000000004178b0	mov	w2, #0x0
00000000004178b4	bl	__ZN7Segment12FindNextRootEP10LigandNodebb
00000000004178b8	str	x0, [sp, #0x48]
00000000004178bc	cbnz	x0, 0x4178d0
00000000004178c0	mov	x0, x24
00000000004178c4	bl	__ZN7Segment19FindPrevRootOrInfixEP10LigandNode
00000000004178c8	str	x0, [sp, #0x48]
00000000004178cc	cbz	x0, 0x4178f4
00000000004178d0	ldr	x8, [x0, #0x370]
00000000004178d4	cmp	x8, x24
00000000004178d8	b.eq	0x4178e4
00000000004178dc	mov	x25, x0
00000000004178e0	b	0x4178f8
00000000004178e4	str	x23, [sp, #0x48]
00000000004178e8	mov	x25, x23
00000000004178ec	mov	x23, x0
00000000004178f0	b	0x4178f8
00000000004178f4	mov	x25, #0x0
00000000004178f8	stp	xzr, xzr, [sp, #0x38]
00000000004178fc	stp	xzr, xzr, [sp, #0xd0]
0000000000417900	str	xzr, [sp, #0xe0]
0000000000417904	stp	xzr, xzr, [sp, #0x90]
; ... (truncated 1292 instructions)
```

### `Segment::AttachChargegivers()`

- **符号原名**：`__ZN7Segment18AttachChargegiversEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1493 行

```asm
00000000004192c4	stp	d9, d8, [sp, #-0x70]!
00000000004192c8	stp	x28, x27, [sp, #0x10]
00000000004192cc	stp	x26, x25, [sp, #0x20]
00000000004192d0	stp	x24, x23, [sp, #0x30]
00000000004192d4	stp	x22, x21, [sp, #0x40]
00000000004192d8	stp	x20, x19, [sp, #0x50]
00000000004192dc	stp	x29, x30, [sp, #0x60]
00000000004192e0	add	x29, sp, #0x60
00000000004192e4	sub	sp, sp, #0x1c0
00000000004192e8	adrp	x8, 1419 ; 0x9a4000
00000000004192ec	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004192f0	ldr	x8, [x8]
00000000004192f4	stur	x8, [x29, #-0x78]
00000000004192f8	str	x0, [sp, #0x8]
00000000004192fc	ldr	x0, [x0, #0x8]
0000000000419300	stur	x0, [x29, #-0xd8]
0000000000419304	cbz	x0, 0x41a700
0000000000419308	add	x24, sp, #0xf0
000000000041930c	adrp	x8, 1356 ; 0x965000
0000000000419310	ldr	d8, [x8, #0xdb0]
0000000000419314	ldr	w8, [x0, #0x30]
0000000000419318	cmp	w8, #0x22
000000000041931c	b.ne	0x41a210
0000000000419320	ldr	w8, [x0, #0x34]
0000000000419324	cmp	w8, #0x45
0000000000419328	b.ne	0x4195ac
000000000041932c	ldr	x8, [x0, #0x378]
0000000000419330	cbz	x8, 0x4195ac
0000000000419334	ldr	w9, [x8, #0x30]
0000000000419338	cmp	w9, #0x28
000000000041933c	mov	w10, #0x1
0000000000419340	lsl	x9, x10, x9
0000000000419344	mov	x10, #0x8
0000000000419348	movk	x10, #0x100, lsl #16
000000000041934c	movk	x10, #0x1a0, lsl #32
0000000000419350	and	x9, x9, x10
0000000000419354	ccmp	x9, #0x0, #0x4, ls
0000000000419358	b.eq	0x4195a0
000000000041935c	mov	x0, x8
0000000000419360	bl	__ZNK8nomToken7IsMetalEv
0000000000419364	mov	x8, x0
0000000000419368	ldur	x0, [x29, #-0xd8]
000000000041936c	ldr	x19, [x0, #0x378]
0000000000419370	tbz	w8, #0x0, 0x4193a4
0000000000419374	mov	x0, x19
0000000000419378	ldr	x8, [x0, #0x48]!
000000000041937c	ldr	x8, [x8, #0x130]
0000000000419380	blr	x8
0000000000419384	cmp	w0, #0x1
0000000000419388	b.lt	0x4193c4
000000000041938c	ldr	x8, [x19, #0x128]
0000000000419390	ldr	x8, [x8]
0000000000419394	ldr	w8, [x8, #0x30]
0000000000419398	cbz	w8, 0x4193c4
000000000041939c	ldur	x0, [x29, #-0xd8]
00000000004193a0	b	0x4195ac
00000000004193a4	cbz	x19, 0x4195ac
00000000004193a8	ldr	w8, [x19, #0x30]
00000000004193ac	cmp	w8, #0x3
00000000004193b0	b.ne	0x4195ac
00000000004193b4	ldr	w8, [x19, #0x34]
00000000004193b8	cmp	w8, #0x43
00000000004193bc	b.eq	0x419374
00000000004193c0	b	0x4195ac
00000000004193c4	ldur	x8, [x29, #-0xd8]
00000000004193c8	ldr	x0, [x8, #0x378]
00000000004193cc	ldr	w9, [x0, #0x38]
00000000004193d0	cmp	w9, #0x1
00000000004193d4	b.gt	0x4193e4
00000000004193d8	ldrb	w9, [x0, #0x3c]
00000000004193dc	cbz	w9, 0x41a224
00000000004193e0	mov	w9, #0x1
00000000004193e4	ldr	w2, [x8, #0x40]
00000000004193e8	cmp	w2, w9
00000000004193ec	b.lt	0x419400
00000000004193f0	sdiv	w8, w2, w9
00000000004193f4	msub	w9, w8, w9, w2
00000000004193f8	cmp	w9, #0x0
00000000004193fc	csel	w2, w8, w2, eq
0000000000419400	mov	w1, #0x0
0000000000419404	mov	w3, #0x0
0000000000419408	bl	__ZN8nomToken13SetAtomChargeEiii
000000000041940c	ldur	x8, [x29, #-0xd8]
0000000000419410	ldr	x20, [x8, #0x378]
0000000000419414	mov	x0, x20
0000000000419418	mov	w1, #0x0
000000000041941c	bl	__ZNK8nomToken21SumOfBondOrdersToAtomEi
0000000000419420	mov	x23, x0
0000000000419424	mov	x22, x20
0000000000419428	ldr	x8, [x22, #0x48]!
000000000041942c	ldr	x8, [x8, #0x130]
0000000000419430	mov	x0, x22
0000000000419434	blr	x8
0000000000419438	cmp	w0, #0x1
000000000041943c	b.lt	0x419458
0000000000419440	add	w8, w23, #0x1
0000000000419444	ldr	x9, [x20, #0x128]
0000000000419448	ldr	x9, [x9]
000000000041944c	str	w8, [x9, #0x3c]
0000000000419450	mov	x0, x22
0000000000419454	bl	__ZN10ccMolecule8ModifiedEv
0000000000419458	ldur	x8, [x29, #-0xd8]
000000000041945c	ldr	x19, [x8, #0x378]
0000000000419460	ldrb	w8, [x19, #0x2f]
0000000000419464	sxtb	w9, w8
0000000000419468	ldr	x10, [x19, #0x20]
000000000041946c	cmp	w9, #0x0
0000000000419470	csel	x20, x10, x8, lt
0000000000419474	add	x1, x20, #0x1
0000000000419478	add	x0, sp, #0x90
000000000041947c	add	x2, sp, #0x30
0000000000419480	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000419484	ldrsb	w8, [sp, #0xa7]
0000000000419488	ldr	x9, [sp, #0x90]
000000000041948c	cmp	w8, #0x0
0000000000419490	add	x8, sp, #0x90
0000000000419494	csel	x22, x9, x8, lt
0000000000419498	cbz	x20, 0x4194b8
000000000041949c	ldr	x8, [x19, #0x18]!
00000000004194a0	ldrsb	w9, [x19, #0x17]
00000000004194a4	cmp	w9, #0x0
00000000004194a8	csel	x1, x8, x19, lt
00000000004194ac	mov	x0, x22
00000000004194b0	mov	x2, x20
00000000004194b4	bl	0x889694 ; symbol stub for: _memmove
00000000004194b8	mov	w8, #0x28
00000000004194bc	strh	w8, [x22, x20]
00000000004194c0	ldur	x8, [x29, #-0xd8]
00000000004194c4	ldr	x9, [x8, #0x18]!
00000000004194c8	ldrb	w10, [x8, #0x17]
00000000004194cc	sxtb	w11, w10
00000000004194d0	ldr	x12, [x8, #0x8]
00000000004194d4	cmp	w11, #0x0
00000000004194d8	csel	x1, x9, x8, lt
00000000004194dc	csel	x2, x12, x10, lt
00000000004194e0	add	x0, sp, #0x90
00000000004194e4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004194e8	add	x22, sp, #0xf0
00000000004194ec	ldr	q0, [x0]
00000000004194f0	ldr	x8, [x0, #0x10]
00000000004194f4	str	x8, [sp, #0x100]
00000000004194f8	str	q0, [x22]
00000000004194fc	stp	xzr, xzr, [x0, #0x8]
0000000000419500	str	xzr, [x0]
0000000000419504	add	x0, sp, #0xf0
0000000000419508	adrp	x1, 1277 ; 0x916000
000000000041950c	add	x1, x1, #0x395 ; literal pool for: ")"
0000000000419510	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000419514	ldp	x19, x8, [x0]
0000000000419518	stur	x8, [x29, #-0xd0]
000000000041951c	ldur	x8, [x0, #0xf]
0000000000419520	stur	x8, [x22, #0x67]
0000000000419524	ldrb	w20, [x0, #0x17]
0000000000419528	stp	xzr, xzr, [x0, #0x8]
000000000041952c	str	xzr, [x0]
0000000000419530	ldur	x8, [x29, #-0xd8]
0000000000419534	ldr	x21, [x8, #0x378]
0000000000419538	ldrsb	w8, [x21, #0x2f]
000000000041953c	tbz	w8, #0x1f, 0x419548
0000000000419540	ldr	x0, [x21, #0x18]
0000000000419544	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000419548	ldur	x8, [x29, #-0xd0]
000000000041954c	stp	x19, x8, [x21, #0x18]
0000000000419550	ldur	x8, [x22, #0x67]
0000000000419554	stur	x8, [x21, #0x27]
0000000000419558	strb	w20, [x21, #0x2f]
000000000041955c	ldrsb	w8, [sp, #0x107]
0000000000419560	tbz	w8, #0x1f, 0x41956c
0000000000419564	ldr	x0, [sp, #0xf0]
0000000000419568	bl	0x889280 ; symbol stub for: __ZdlPv
000000000041956c	add	x24, sp, #0xf0
0000000000419570	ldrsb	w8, [sp, #0xa7]
0000000000419574	tbz	w8, #0x1f, 0x419580
0000000000419578	ldr	x0, [sp, #0x90]
000000000041957c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000419580	ldur	x8, [x29, #-0xd8]
0000000000419584	ldr	x8, [x8, #0x378]
0000000000419588	stur	x8, [x29, #-0xd8]
000000000041958c	ldr	x1, [x8, #0x370]
0000000000419590	ldr	x0, [sp, #0x8]
0000000000419594	mov	w2, #0x1
0000000000419598	bl	__ZN7Segment10DeleteNodeEP10LigandNodeb
000000000041959c	b	0x41a210
00000000004195a0	ldr	w9, [x8, #0x34]
00000000004195a4	cmp	w9, #0x47
00000000004195a8	b.eq	0x41935c
00000000004195ac	ldr	w8, [x0, #0x34]
00000000004195b0	and	w8, w8, #0xfffffffe
00000000004195b4	cmp	w8, #0x94
00000000004195b8	b.ne	0x41a210
00000000004195bc	mov	w1, #0x1
00000000004195c0	mov	w2, #0x0
00000000004195c4	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
00000000004195c8	ldur	x1, [x29, #-0xd8]
00000000004195cc	ldr	x23, [x1, #0x378]
00000000004195d0	cmp	w0, #0x1
00000000004195d4	b.lt	0x419614
00000000004195d8	mov	x20, x0
00000000004195dc	ldr	w8, [x1, #0x38]
00000000004195e0	cmp	w0, w8
00000000004195e4	b.ne	0x419614
00000000004195e8	mov	x0, x20
00000000004195ec	mov	x2, x23
00000000004195f0	mov	w3, #0x0
00000000004195f4	bl	__ZN7Segment17CheckPrevOrdinalsEiP10LigandNodeR8nomTokeni
00000000004195f8	cbz	w0, 0x41a200
00000000004195fc	mov	w8, #0x1
0000000000419600	ldr	x23, [x23, #0x378]
0000000000419604	cmp	x23, #0x0
0000000000419608	ccmp	w8, w20, #0x0, ne
000000000041960c	add	w8, w8, #0x1
0000000000419610	b.lt	0x419600
0000000000419614	cbz	x23, 0x41a210
0000000000419618	ldp	x9, x8, [x23, #0x128]
000000000041961c	sub	x8, x8, x9
0000000000419620	lsr	x8, x8, #3
0000000000419624	cmp	w8, #0x1
0000000000419628	b.lt	0x41a210
000000000041962c	ldr	w8, [x23, #0x34]
0000000000419630	cmp	w8, #0xd
0000000000419634	b.eq	0x41a210
0000000000419638	ldr	w8, [x23, #0x30]
000000000041963c	cmp	w8, #0x10
0000000000419640	b.eq	0x41a210
0000000000419644	ldur	x8, [x29, #-0xd8]
0000000000419648	ldr	w8, [x8, #0x38]
000000000041964c	cmp	w8, #0x1
0000000000419650	b.lt	0x41a2c0
0000000000419654	mov	w21, #0x0
0000000000419658	str	wzr, [sp, #0x4]
000000000041965c	add	x25, x23, #0x2b8
0000000000419660	add	x26, x23, #0x260
0000000000419664	add	x27, x23, #0x310
0000000000419668	add	x28, x23, #0x48
000000000041966c	add	x8, x23, #0x18
0000000000419670	str	x8, [sp, #0x10]
0000000000419674	mov	w20, #-0x1
0000000000419678	add	x0, sp, #0xf0
000000000041967c	mov	w1, #-0x1
0000000000419680	bl	__ZN5ccSetC1Ei
0000000000419684	str	w20, [sp, #0xec]
0000000000419688	mov	x0, x23
000000000041968c	mov	w1, #0x7
0000000000419690	mov	w2, #0x0
0000000000419694	mov	x3, x20
0000000000419698	bl	__ZNK8nomToken12FindAtomTypeEiii
000000000041969c	mov	x1, x0
00000000004196a0	str	w1, [sp, #0xec]
00000000004196a4	cmn	w1, #0x1
00000000004196a8	b.eq	0x4196c4
; ... (truncated 1243 instructions)
```

### `Segment::RemoveDefiniteStereo()`

- **符号原名**：`__ZN7Segment20RemoveDefiniteStereoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1476 行

```asm
000000000000679c	stp	x28, x27, [sp, #-0x60]!
00000000000067a0	stp	x26, x25, [sp, #0x10]
00000000000067a4	stp	x24, x23, [sp, #0x20]
00000000000067a8	stp	x22, x21, [sp, #0x30]
00000000000067ac	stp	x20, x19, [sp, #0x40]
00000000000067b0	stp	x29, x30, [sp, #0x50]
00000000000067b4	add	x29, sp, #0x50
00000000000067b8	sub	sp, sp, #0x210
00000000000067bc	adrp	x8, 2462 ; 0x9a4000
00000000000067c0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000067c4	ldr	x8, [x8]
00000000000067c8	stur	x8, [x29, #-0x68]
00000000000067cc	ldr	x24, [x0, #0x8]
00000000000067d0	cbz	x24, 0x7cf4
00000000000067d4	mov	x19, x0
00000000000067d8	mov	w27, #0x0
00000000000067dc	mov	x8, x24
00000000000067e0	ldr	w9, [x8, #0x30]
00000000000067e4	cmp	w9, #0x1
00000000000067e8	ccmp	w9, #0x7, #0x4, ne
00000000000067ec	cset	w9, ne
00000000000067f0	orr	w27, w9, w27
00000000000067f4	tbnz	w27, #0x0, 0x6800
00000000000067f8	ldr	x8, [x8, #0x370]
00000000000067fc	cbnz	x8, 0x67e0
0000000000006800	str	x24, [sp, #0x130]
0000000000006804	cbz	x24, 0x7cf4
0000000000006808	mov	w23, #0x0
000000000000680c	add	x9, sp, #0x78
0000000000006810	add	x20, x9, #0x30
0000000000006814	add	x8, sp, #0x140
0000000000006818	add	x10, x8, #0x30
000000000000681c	add	x8, x19, #0x18
0000000000006820	stp	x10, x8, [sp, #0x8]
0000000000006824	add	x8, x9, #0x18
0000000000006828	str	x8, [sp, #0x18]
000000000000682c	mov	w21, #0x1
0000000000006830	ldr	w11, [x24, #0x30]
0000000000006834	cmp	w11, #0x2
0000000000006838	b.eq	0x7cf4
000000000000683c	ldr	x10, [x19, #0x8]
0000000000006840	cmp	x24, x10
0000000000006844	b.eq	0x685c
0000000000006848	ldrb	w8, [x24, #0x380]
000000000000684c	cmp	w8, #0x20
0000000000006850	b.ne	0x685c
0000000000006854	mov	w23, #0x1
0000000000006858	b	0x686c
000000000000685c	ldr	x8, [x24, #0x370]
0000000000006860	cmp	x8, #0x0
0000000000006864	cset	w8, ne
0000000000006868	and	w23, w23, w8
000000000000686c	cmp	w11, #0x7
0000000000006870	b.eq	0x687c
0000000000006874	cmp	w11, #0x1
0000000000006878	b.ne	0x6944
000000000000687c	ldrb	w8, [x24, #0x381]
0000000000006880	cmp	w8, #0x61
0000000000006884	b.eq	0x6944
0000000000006888	add	x22, x24, #0x18
000000000000688c	ldrsb	w8, [x24, #0x2f]
0000000000006890	and	w9, w8, #0xff
0000000000006894	tbnz	w8, #0x1f, 0x68a8
0000000000006898	mov	x11, x22
000000000000689c	cmp	w9, #0x1
00000000000068a0	b.eq	0x68b8
00000000000068a4	b	0x6900
00000000000068a8	ldr	x11, [x24, #0x20]
00000000000068ac	cmp	x11, #0x1
00000000000068b0	b.ne	0x6900
00000000000068b4	ldr	x11, [x22]
00000000000068b8	ldrb	w11, [x11]
00000000000068bc	cmp	w11, #0x64
00000000000068c0	b.ne	0x6900
00000000000068c4	ldr	x12, [x24, #0x370]
00000000000068c8	cbz	x12, 0x6900
00000000000068cc	ldr	w11, [x12, #0x30]
00000000000068d0	cmp	w11, #0x7
00000000000068d4	b.eq	0x68e0
00000000000068d8	cmp	w11, #0x1
00000000000068dc	b.ne	0x6900
00000000000068e0	ldrb	w13, [x12, #0x380]
00000000000068e4	cmp	w13, #0x61
00000000000068e8	b.ne	0x6900
00000000000068ec	str	x12, [sp, #0x130]
00000000000068f0	mov	x24, x12
00000000000068f4	cmp	w11, #0x2
00000000000068f8	b.ne	0x6840
00000000000068fc	b	0x7cf4
0000000000006900	ldr	x11, [x24, #0x370]
0000000000006904	cbz	x11, 0x6988
0000000000006908	ldr	w10, [x11, #0x30]
000000000000690c	cmp	w10, #0x7
0000000000006910	ccmp	w10, #0x1, #0x4, ne
0000000000006914	b.ne	0x6988
0000000000006918	ldr	x10, [x11, #0x370]
000000000000691c	cbz	x10, 0x6988
0000000000006920	ldr	w12, [x10, #0x30]
0000000000006924	cmp	w12, #0x7
0000000000006928	ccmp	w12, #0x1, #0x4, ne
000000000000692c	b.ne	0x6988
0000000000006930	tbnz	w9, #0x7, 0x6958
0000000000006934	mov	x12, x22
0000000000006938	cmp	w9, #0x3
000000000000693c	b.eq	0x6968
0000000000006940	b	0x6988
0000000000006944	ldr	x24, [x24, #0x370]
0000000000006948	str	x24, [sp, #0x130]
000000000000694c	mov	w21, #0x1
0000000000006950	cbnz	x24, 0x6830
0000000000006954	b	0x7cf4
0000000000006958	ldr	x12, [x24, #0x20]
000000000000695c	cmp	x12, #0x3
0000000000006960	b.ne	0x6988
0000000000006964	ldr	x12, [x22]
0000000000006968	ldrh	w13, [x12]
000000000000696c	mov	w14, #0x6963
0000000000006970	eor	w13, w13, w14
0000000000006974	ldrb	w12, [x12, #0x2]
0000000000006978	mov	w14, #0x73
000000000000697c	eor	w12, w12, w14
0000000000006980	orr	w12, w13, w12
0000000000006984	cbz	w12, 0x6a74
0000000000006988	tbnz	w27, #0x0, 0x6b0c
000000000000698c	ldr	x8, [sp, #0x130]
0000000000006990	ldr	x0, [x8, #0x378]
0000000000006994	cbz	x0, 0x6b0c
0000000000006998	bl	__ZNK8nomToken16IsNumericOrdinalEv
000000000000699c	cbz	w0, 0x6b0c
00000000000069a0	ldr	x8, [sp, #0x130]
00000000000069a4	add	x9, x8, #0x18
00000000000069a8	ldrsb	w10, [x8, #0x2f]
00000000000069ac	tbnz	w10, #0x1f, 0x69ec
00000000000069b0	and	w10, w10, #0xff
00000000000069b4	cmp	w10, #0x4
00000000000069b8	b.eq	0x6a34
00000000000069bc	cmp	w10, #0x5
00000000000069c0	b.ne	0x6a48
00000000000069c4	ldr	w10, [x9]
00000000000069c8	mov	w11, #0x6c61
00000000000069cc	movk	w11, #0x6870, lsl #16
00000000000069d0	eor	w10, w10, w11
00000000000069d4	ldrb	w9, [x9, #0x4]
00000000000069d8	mov	w11, #0x61
00000000000069dc	eor	w9, w9, w11
00000000000069e0	orr	w9, w10, w9
00000000000069e4	cbnz	w9, 0x6a48
00000000000069e8	b	0x6abc
00000000000069ec	ldr	x10, [x8, #0x20]
00000000000069f0	cmp	x10, #0x4
00000000000069f4	b.eq	0x6a30
00000000000069f8	cmp	x10, #0x5
00000000000069fc	b.ne	0x6a48
0000000000006a00	ldr	x11, [x9]
0000000000006a04	ldr	w12, [x11]
0000000000006a08	mov	w13, #0x6c61
0000000000006a0c	movk	w13, #0x6870, lsl #16
0000000000006a10	eor	w12, w12, w13
0000000000006a14	ldrb	w11, [x11, #0x4]
0000000000006a18	mov	w13, #0x61
0000000000006a1c	eor	w11, w11, w13
0000000000006a20	orr	w11, w12, w11
0000000000006a24	cbz	w11, 0x6abc
0000000000006a28	cmp	x10, #0x4
0000000000006a2c	b.ne	0x6a48
0000000000006a30	ldr	x9, [x9]
0000000000006a34	ldr	w9, [x9]
0000000000006a38	mov	w10, #0x6562
0000000000006a3c	movk	w10, #0x6174, lsl #16
0000000000006a40	cmp	w9, w10
0000000000006a44	b.eq	0x6abc
0000000000006a48	ldr	x0, [x19, #0x8]
0000000000006a4c	mov	w1, #0x0
0000000000006a50	bl	__ZN7Segment18FindNextNonOrdinalEP10LigandNodeb
0000000000006a54	cbz	x0, 0x6b0c
0000000000006a58	ldr	x8, [sp, #0x130]
0000000000006a5c	ldrsb	w9, [x8, #0x2f]
0000000000006a60	tbnz	w9, #0x1f, 0x6a98
0000000000006a64	cmp	w9, #0x1
0000000000006a68	b.ne	0x6b0c
0000000000006a6c	ldrb	w9, [x8, #0x18]
0000000000006a70	b	0x6aac
0000000000006a74	add	x12, x11, #0x18
0000000000006a78	ldrsb	w13, [x11, #0x2f]
0000000000006a7c	tbnz	w13, #0x1f, 0x787c
0000000000006a80	and	w11, w13, #0xff
0000000000006a84	cmp	w11, #0x1
0000000000006a88	b.eq	0x78b8
0000000000006a8c	cmp	w11, #0x3
0000000000006a90	b.eq	0x7894
0000000000006a94	b	0x6988
0000000000006a98	ldr	x9, [x8, #0x20]
0000000000006a9c	cmp	x9, #0x1
0000000000006aa0	b.ne	0x6b0c
0000000000006aa4	ldr	x9, [x8, #0x18]
0000000000006aa8	ldrb	w9, [x9]
0000000000006aac	cmp	w9, #0x61
0000000000006ab0	b.eq	0x6abc
0000000000006ab4	cmp	w9, #0x62
0000000000006ab8	b.ne	0x6b0c
0000000000006abc	ldr	x9, [x8, #0x378]
0000000000006ac0	add	x0, x9, #0x18
0000000000006ac4	add	x1, x8, #0x18
0000000000006ac8	add	x8, sp, #0x78
0000000000006acc	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
0000000000006ad0	ldr	x8, [sp, #0x130]
0000000000006ad4	add	x22, x8, #0x18
0000000000006ad8	ldrsb	w9, [x8, #0x2f]
0000000000006adc	tbz	w9, #0x1f, 0x6aec
0000000000006ae0	ldr	x0, [x22]
0000000000006ae4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000006ae8	ldr	x8, [sp, #0x130]
0000000000006aec	ldur	q0, [sp, #0x78]
0000000000006af0	str	q0, [x22]
0000000000006af4	ldr	x9, [sp, #0x88]
0000000000006af8	str	x9, [x22, #0x10]
0000000000006afc	ldr	x1, [x8, #0x378]
0000000000006b00	mov	x0, x19
0000000000006b04	mov	w2, #0x1
0000000000006b08	bl	__ZN7Segment10DeleteNodeEP10LigandNodeb
0000000000006b0c	ldr	x8, [sp, #0x130]
0000000000006b10	ldr	w9, [x8, #0x34]
0000000000006b14	cmp	w9, #0x2f
0000000000006b18	b.ne	0x6b6c
0000000000006b1c	cbz	w23, 0x6ba0
0000000000006b20	add	x9, x8, #0x18
0000000000006b24	ldrsb	w10, [x8, #0x2f]
0000000000006b28	tbnz	w10, #0x1f, 0x6b44
0000000000006b2c	and	w10, w10, #0xff
0000000000006b30	cmp	w10, #0x1
0000000000006b34	b.eq	0x6b74
0000000000006b38	cmp	w10, #0x2
0000000000006b3c	b.eq	0x6b5c
0000000000006b40	b	0x6b6c
0000000000006b44	ldr	x10, [x8, #0x20]
0000000000006b48	cmp	x10, #0x1
0000000000006b4c	b.eq	0x6b8c
0000000000006b50	cmp	x10, #0x2
0000000000006b54	b.ne	0x6b6c
0000000000006b58	ldr	x9, [x9]
0000000000006b5c	ldrh	w9, [x9]
0000000000006b60	mov	w10, #0x6c64
0000000000006b64	cmp	w9, w10
0000000000006b68	b.eq	0x6ba0
0000000000006b6c	mov	w25, #0x1
0000000000006b70	b	0x6ba4
0000000000006b74	ldrb	w9, [x9]
0000000000006b78	sub	w9, w9, #0x64
0000000000006b7c	mov	w10, #0xf7
0000000000006b80	tst	w9, w10
; ... (truncated 1226 instructions)
```

### `Segment::PrepSalts()`

- **符号原名**：`__ZN7Segment9PrepSaltsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1444 行

```asm
000000000044cb38	stp	x28, x27, [sp, #-0x60]!
000000000044cb3c	stp	x26, x25, [sp, #0x10]
000000000044cb40	stp	x24, x23, [sp, #0x20]
000000000044cb44	stp	x22, x21, [sp, #0x30]
000000000044cb48	stp	x20, x19, [sp, #0x40]
000000000044cb4c	stp	x29, x30, [sp, #0x50]
000000000044cb50	add	x29, sp, #0x50
000000000044cb54	sub	sp, sp, #0x280
000000000044cb58	ldr	x8, [x0, #0x8]
000000000044cb5c	cbz	x8, 0x44def8
000000000044cb60	ldr	x8, [x8, #0x370]
000000000044cb64	cbz	x8, 0x44def8
000000000044cb68	mov	x19, x0
000000000044cb6c	bl	__ZN7Segment11LastChunkOfEv
000000000044cb70	cbz	x0, 0x44ccb4
000000000044cb74	mov	x20, x0
000000000044cb78	mov	w8, #0x1
000000000044cb7c	mov	x9, #0x8
000000000044cb80	movk	x9, #0x100, lsl #16
000000000044cb84	movk	x9, #0x1a0, lsl #32
000000000044cb88	ldr	w10, [x20, #0x30]
000000000044cb8c	cmp	w10, #0x28
000000000044cb90	lsl	x10, x8, x10
000000000044cb94	and	x10, x10, x9
000000000044cb98	ccmp	x10, #0x0, #0x4, ls
000000000044cb9c	b.eq	0x44cbb8
000000000044cba0	ldr	w10, [x20, #0x34]
000000000044cba4	cmp	w10, #0x46
000000000044cba8	b.ne	0x44cbc4
000000000044cbac	ldr	x20, [x20, #0x378]
000000000044cbb0	cbnz	x20, 0x44cb88
000000000044cbb4	b	0x44ccb4
000000000044cbb8	ldr	w10, [x20, #0x34]
000000000044cbbc	cmp	w10, #0x47
000000000044cbc0	b.eq	0x44cba0
000000000044cbc4	stur	x20, [x29, #-0x60]
000000000044cbc8	mov	x0, x20
000000000044cbcc	bl	__ZNK8nomToken7IsMetalEv
000000000044cbd0	cbz	w0, 0x44ccb4
000000000044cbd4	ldr	x0, [x20, #0x378]
000000000044cbd8	cbz	x0, 0x44ccb4
000000000044cbdc	ldp	x8, x9, [x0, #0x180]
000000000044cbe0	cmp	x8, x9
000000000044cbe4	b.eq	0x44cbf4
000000000044cbe8	bl	__ZNK10LigandNode12HasAttachOutEv
000000000044cbec	cbz	w0, 0x44cc18
000000000044cbf0	ldr	x0, [x20, #0x378]
000000000044cbf4	ldp	x8, x9, [x0, #0x198]
000000000044cbf8	cmp	x8, x9
000000000044cbfc	b.ne	0x44ccb4
000000000044cc00	ldr	x8, [x0]
000000000044cc04	ldr	x8, [x8, #0x70]
000000000044cc08	mov	w1, #0x0
000000000044cc0c	blr	x8
000000000044cc10	cmp	w0, #0x1
000000000044cc14	b.lt	0x44ccb4
000000000044cc18	ldr	x8, [x20, #0x378]
000000000044cc1c	cbz	x8, 0x44cc48
000000000044cc20	ldr	w9, [x8, #0x30]
000000000044cc24	cmp	w9, #0x3
000000000044cc28	b.ne	0x44cc48
000000000044cc2c	ldr	w9, [x8, #0x34]
000000000044cc30	cmp	w9, #0x2e
000000000044cc34	b.eq	0x44ccb4
000000000044cc38	ldp	x8, x9, [x8, #0x198]
000000000044cc3c	sub	x8, x9, x8
000000000044cc40	cmp	x8, #0x8
000000000044cc44	b.hi	0x44ccb4
000000000044cc48	ldr	x20, [x19, #0x10]
000000000044cc4c	adrp	x1, 1236 ; 0x920000
000000000044cc50	add	x1, x1, #0xe20 ; literal pool for: "salt"
000000000044cc54	sub	x0, x29, #0xb8
000000000044cc58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000044cc5c	sub	x1, x29, #0xb8
000000000044cc60	mov	x0, x20
000000000044cc64	bl	__ZN7Lexicon18LookForFirstLigandERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000044cc68	mov	x21, x0
000000000044cc6c	ldursb	w8, [x29, #-0xa1]
000000000044cc70	tbz	w8, #0x1f, 0x44cc7c
000000000044cc74	ldur	x0, [x29, #-0xb8]
000000000044cc78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000044cc7c	cbz	x21, 0x44ccb4
000000000044cc80	mov	w0, #0x3a0
000000000044cc84	bl	0x889298 ; symbol stub for: __Znwm
000000000044cc88	mov	x20, x0
000000000044cc8c	mov	x1, x21
000000000044cc90	bl	__ZN10LigandNodeC1ERK8nomToken
000000000044cc94	mov	w8, #0x20
000000000044cc98	strb	w8, [x20, #0x380]
000000000044cc9c	ldur	x2, [x29, #-0x60]
000000000044cca0	mov	x0, x19
000000000044cca4	str	x20, [sp, #0x20]
000000000044cca8	mov	x1, x20
000000000044ccac	bl	__ZN7Segment15InsertNodeAfterEP10LigandNodeS1_
000000000044ccb0	b	0x44ccb8
000000000044ccb4	str	xzr, [sp, #0x20]
000000000044ccb8	ldr	x23, [x19, #0x8]
000000000044ccbc	stur	x23, [x29, #-0x60]
000000000044ccc0	cbz	x23, 0x44def8
000000000044ccc4	sub	x8, x29, #0xf0
000000000044ccc8	add	x10, x8, #0x8
000000000044cccc	sub	x9, x29, #0xb8
000000000044ccd0	add	x8, x9, #0x18
000000000044ccd4	stp	x10, x8, [sp, #0x38]
000000000044ccd8	add	x10, x9, #0x10
000000000044ccdc	add	x8, x9, #0x8
000000000044cce0	str	x8, [sp, #0x30]
000000000044cce4	add	x8, sp, #0xf8
000000000044cce8	add	x8, x8, #0x18
000000000044ccec	stp	x8, x10, [sp]
000000000044ccf0	add	x8, sp, #0x150
000000000044ccf4	add	x8, x8, #0x18
000000000044ccf8	str	x8, [sp, #0x10]
000000000044ccfc	mov	w20, #0x2
000000000044cd00	mov	w28, #0x1
000000000044cd04	mov	x22, #0x8
000000000044cd08	movk	x22, #0x100, lsl #16
000000000044cd0c	movk	x22, #0x1a0, lsl #32
000000000044cd10	adrp	x8, 1403 ; 0x9c7000
000000000044cd14	add	x8, x8, #0x8d8
000000000044cd18	add	x8, x8, #0x10
000000000044cd1c	str	x8, [sp, #0x18]
000000000044cd20	adrp	x8, 1399 ; 0x9c3000
000000000044cd24	add	x8, x8, #0xe10
000000000044cd28	add	x8, x8, #0x10
000000000044cd2c	str	x8, [sp, #0x28]
000000000044cd30	ldr	w8, [x23, #0x30]
000000000044cd34	cmp	w8, #0x23
000000000044cd38	b.ne	0x44dcc4
000000000044cd3c	ldr	x8, [x23, #0x378]
000000000044cd40	cbz	x8, 0x44dcc4
000000000044cd44	ldr	w8, [x23, #0x34]
000000000044cd48	cmp	w8, #0x44
000000000044cd4c	b.ne	0x44cd58
000000000044cd50	ldr	x8, [x23, #0x370]
000000000044cd54	cbz	x8, 0x44dcc4
000000000044cd58	mov	x0, x23
000000000044cd5c	bl	__ZNK8nomToken7IsMetalEv
000000000044cd60	cbz	w0, 0x44cd88
000000000044cd64	ldr	x8, [x23]
000000000044cd68	ldr	x8, [x8, #0x30]
000000000044cd6c	mov	x0, x23
000000000044cd70	blr	x8
000000000044cd74	cbnz	w0, 0x44cd88
000000000044cd78	mov	x0, x23
000000000044cd7c	mov	w1, #0x0
000000000044cd80	bl	__ZN8nomToken18SetPreferredChargeEi
000000000044cd84	str	w20, [x23, #0x34]
000000000044cd88	add	x24, x23, #0x378
000000000044cd8c	ldr	x0, [x24]
000000000044cd90	cbz	x0, 0x44ce64
000000000044cd94	ldr	w8, [x0, #0x30]
000000000044cd98	cmp	w8, #0x28
000000000044cd9c	lsl	x8, x28, x8
000000000044cda0	and	x8, x8, x22
000000000044cda4	ccmp	x8, #0x0, #0x4, ls
000000000044cda8	b.eq	0x44ce58
000000000044cdac	ldr	x8, [x0]
000000000044cdb0	ldr	x8, [x8, #0x30]
000000000044cdb4	blr	x8
000000000044cdb8	cmp	w0, #0x0
000000000044cdbc	b.gt	0x44cde0
000000000044cdc0	ldr	x0, [x24]
000000000044cdc4	bl	__ZNK8nomToken7IsMetalEv
000000000044cdc8	cbz	w0, 0x44ce64
000000000044cdcc	ldr	x0, [x24]
000000000044cdd0	ldr	x8, [x0]
000000000044cdd4	ldr	x8, [x8, #0x30]
000000000044cdd8	blr	x8
000000000044cddc	cbnz	w0, 0x44ce64
000000000044cde0	ldr	x23, [x24]
000000000044cde4	mov	x0, x23
000000000044cde8	bl	__ZNK8nomToken7IsMetalEv
000000000044cdec	cbz	w0, 0x44ce18
000000000044cdf0	mov	x0, x23
000000000044cdf4	bl	__ZNK10LigandNode12HasAttachOutEv
000000000044cdf8	cbz	w0, 0x44ce18
000000000044cdfc	ldr	x8, [x23]
000000000044ce00	ldr	x8, [x8, #0x30]
000000000044ce04	mov	x0, x23
000000000044ce08	blr	x8
000000000044ce0c	cbnz	w0, 0x44ce18
000000000044ce10	mov	x0, x23
000000000044ce14	bl	__ZN8nomToken17AttachOutToCationEv
000000000044ce18	mov	x0, x23
000000000044ce1c	bl	__ZNK8nomToken7IsMetalEv
000000000044ce20	cbz	w0, 0x44ce48
000000000044ce24	ldr	x8, [x23]
000000000044ce28	ldr	x8, [x8, #0x30]
000000000044ce2c	mov	x0, x23
000000000044ce30	blr	x8
000000000044ce34	cbnz	w0, 0x44ce48
000000000044ce38	mov	x0, x23
000000000044ce3c	mov	w1, #0x0
000000000044ce40	bl	__ZN8nomToken18SetPreferredChargeEi
000000000044ce44	str	w20, [x23, #0x34]
000000000044ce48	add	x24, x23, #0x378
000000000044ce4c	ldr	x0, [x23, #0x378]
000000000044ce50	cbnz	x0, 0x44cd94
000000000044ce54	b	0x44ce64
000000000044ce58	ldr	w8, [x0, #0x34]
000000000044ce5c	cmp	w8, #0x47
000000000044ce60	b.eq	0x44cdac
000000000044ce64	ldur	x8, [x29, #-0x60]
000000000044ce68	cmp	x23, x8
000000000044ce6c	b.eq	0x44ce80
000000000044ce70	cmp	x23, x8
000000000044ce74	b.eq	0x44cf70
000000000044ce78	mov	w25, #-0x1
000000000044ce7c	b	0x44d074
000000000044ce80	ldr	x9, [x23, #0x378]
000000000044ce84	mov	x8, x23
000000000044ce88	cbz	x9, 0x44ce70
000000000044ce8c	ldr	w8, [x9, #0x30]
000000000044ce90	cmp	w8, #0x28
000000000044ce94	lsl	x8, x28, x8
000000000044ce98	and	x8, x8, x22
000000000044ce9c	ccmp	x8, #0x0, #0x4, ls
000000000044cea0	b.eq	0x44d340
000000000044cea4	ldr	x0, [x9, #0x378]
000000000044cea8	mov	x8, x23
000000000044ceac	cbz	x0, 0x44ce70
000000000044ceb0	ldr	w8, [x0, #0x30]
000000000044ceb4	cmp	w8, #0x28
000000000044ceb8	lsl	x8, x28, x8
000000000044cebc	and	x8, x8, x22
000000000044cec0	ccmp	x8, #0x0, #0x4, ls
000000000044cec4	b.eq	0x44d364
000000000044cec8	ldr	x8, [x0]
000000000044cecc	ldr	x8, [x8, #0x30]
000000000044ced0	blr	x8
000000000044ced4	ldur	x8, [x29, #-0x60]
000000000044ced8	cmp	w0, #0x1
000000000044cedc	b.lt	0x44ce70
000000000044cee0	ldr	x0, [x8, #0x378]
000000000044cee4	ldr	x8, [x0]
000000000044cee8	ldr	x8, [x8, #0x30]
000000000044ceec	blr	x8
000000000044cef0	ldur	x8, [x29, #-0x60]
000000000044cef4	ldr	x9, [x8, #0x378]
000000000044cef8	tbnz	w0, #0x1f, 0x44cf08
000000000044cefc	ldp	x10, x11, [x9, #0x180]
000000000044cf00	cmp	x10, x11
000000000044cf04	b.eq	0x44ce70
000000000044cf08	stur	x9, [x29, #-0x60]
000000000044cf0c	add	x1, x23, #0x18
000000000044cf10	sub	x8, x29, #0xb8
000000000044cf14	adrp	x0, 1225 ; 0x915000
000000000044cf18	add	x0, x0, #0x6c1 ; literal pool for: " "
000000000044cf1c	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
; ... (truncated 1194 instructions)
```

### `Segment::DoYlenes()`

- **符号原名**：`__ZN7Segment8DoYlenesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1384 行

```asm
0000000000423814	sub	sp, sp, #0x130
0000000000423818	stp	x28, x27, [sp, #0xd0]
000000000042381c	stp	x26, x25, [sp, #0xe0]
0000000000423820	stp	x24, x23, [sp, #0xf0]
0000000000423824	stp	x22, x21, [sp, #0x100]
0000000000423828	stp	x20, x19, [sp, #0x110]
000000000042382c	stp	x29, x30, [sp, #0x120]
0000000000423830	add	x29, sp, #0x120
0000000000423834	adrp	x8, 1409 ; 0x9a4000
0000000000423838	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000042383c	ldr	x8, [x8]
0000000000423840	stur	x8, [x29, #-0x68]
0000000000423844	ldr	x1, [x0, #0x8]
0000000000423848	str	x1, [sp, #0x80]
000000000042384c	cbz	x1, 0x424c38
0000000000423850	mov	x19, x0
0000000000423854	add	x23, sp, #0x90
0000000000423858	mov	w22, #0x1
000000000042385c	mov	x20, #0x8
0000000000423860	movk	x20, #0x100, lsl #16
0000000000423864	movk	x20, #0x1a0, lsl #32
0000000000423868	mov	w28, #0x5
000000000042386c	mov	w27, #0x3
0000000000423870	ldr	w8, [x1, #0x30]
0000000000423874	cmp	w8, #0x1d
0000000000423878	b.ne	0x42499c
000000000042387c	ldr	x26, [x1, #0x378]
0000000000423880	cbz	x26, 0x42499c
0000000000423884	ldr	w8, [x26, #0x30]
0000000000423888	cmp	w8, #0x28
000000000042388c	lsl	x9, x22, x8
0000000000423890	and	x9, x9, x20
0000000000423894	ccmp	x9, #0x0, #0x4, ls
0000000000423898	b.eq	0x423934
000000000042389c	ldp	x10, x9, [x26, #0x128]
00000000004238a0	sub	x9, x9, x10
00000000004238a4	and	x9, x9, #0x7fffffff8
00000000004238a8	cmp	x9, #0x8
00000000004238ac	b.ne	0x423960
00000000004238b0	str	x26, [sp, #0x78]
00000000004238b4	ldr	x8, [x26, #0x378]
00000000004238b8	cbz	x8, 0x4248d4
00000000004238bc	ldr	w9, [x8, #0x30]
00000000004238c0	cmp	w9, #0x6
00000000004238c4	b.ne	0x4248d4
00000000004238c8	ldr	w10, [x8, #0x34]
00000000004238cc	sub	w9, w10, #0x40
00000000004238d0	cmn	w9, #0x3
00000000004238d4	b.hi	0x4248d4
00000000004238d8	ldr	w9, [x8, #0x40]
00000000004238dc	cmp	w9, #0x2
00000000004238e0	ccmp	w10, #0x13, #0x4, ge
00000000004238e4	b.eq	0x4248d4
00000000004238e8	ldr	x0, [x8, #0x378]
00000000004238ec	cbz	x0, 0x4248d4
00000000004238f0	ldr	w10, [x0, #0x30]
00000000004238f4	cmp	w10, #0x28
00000000004238f8	lsl	x11, x22, x10
00000000004238fc	and	x11, x11, x20
0000000000423900	ccmp	x11, #0x0, #0x4, ls
0000000000423904	b.eq	0x42442c
0000000000423908	ldr	x8, [x0]
000000000042390c	ldr	x8, [x8, #0x20]
0000000000423910	blr	x8
0000000000423914	ldr	x26, [sp, #0x78]
0000000000423918	ldr	x8, [x26, #0x378]
000000000042391c	ldr	w9, [x8, #0x40]
0000000000423920	cmp	w0, w9
0000000000423924	b.eq	0x4248d4
0000000000423928	ldr	x0, [x8, #0x378]
000000000042392c	cbnz	x0, 0x424444
0000000000423930	b	0x424474
0000000000423934	ldr	w9, [x26, #0x34]
0000000000423938	cmp	w9, #0x47
000000000042393c	b.ne	0x423ccc
0000000000423940	cmp	w8, #0x28
0000000000423944	lsl	x9, x22, x8
0000000000423948	and	x9, x9, x20
000000000042394c	ccmp	x9, #0x0, #0x4, ls
0000000000423950	b.ne	0x42389c
0000000000423954	ldr	w9, [x26, #0x34]
0000000000423958	cmp	w9, #0x47
000000000042395c	b.eq	0x42389c
0000000000423960	cmp	w8, #0x28
0000000000423964	lsl	x9, x22, x8
0000000000423968	and	x9, x9, x20
000000000042396c	ccmp	x9, #0x0, #0x4, ls
0000000000423970	b.eq	0x423d2c
0000000000423974	ldp	x10, x9, [x26, #0x128]
0000000000423978	sub	x9, x9, x10
000000000042397c	lsr	x9, x9, #3
0000000000423980	cmp	w9, #0x1
0000000000423984	b.le	0x423d38
0000000000423988	str	xzr, [sp, #0x78]
000000000042398c	str	xzr, [sp, #0x58]
0000000000423990	cmp	w8, #0x28
0000000000423994	b.hi	0x423ec8
0000000000423998	lsl	x8, x22, x8
000000000042399c	tst	x8, x20
00000000004239a0	b.eq	0x423ec8
00000000004239a4	mov	x0, x19
00000000004239a8	mov	x1, x26
00000000004239ac	mov	w2, #0x0
00000000004239b0	mov	w3, #0x1
00000000004239b4	bl	__ZN7Segment10MergeAmbigEP10LigandNodebb
00000000004239b8	ldr	w0, [x26, #0x2b4]
00000000004239bc	tbz	w0, #0x1f, 0x4239cc
00000000004239c0	add	x0, x26, #0x260
00000000004239c4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004239c8	str	w0, [x26, #0x2b4]
00000000004239cc	cmp	w0, #0x2
00000000004239d0	b.ne	0x423a04
00000000004239d4	ldr	x8, [sp, #0x80]
00000000004239d8	ldr	x8, [x8, #0x370]
00000000004239dc	cbz	x8, 0x423aec
00000000004239e0	ldr	w9, [x8, #0x30]
00000000004239e4	cmp	w9, #0xe
00000000004239e8	b.eq	0x4239f8
00000000004239ec	ldr	w9, [x8, #0x34]
00000000004239f0	cmp	w9, #0x11
00000000004239f4	b.ne	0x423a04
00000000004239f8	ldr	w8, [x8, #0x38]
00000000004239fc	cmp	w8, #0x2
0000000000423a00	b.ne	0x423aec
0000000000423a04	mov	x0, x26
0000000000423a08	mov	x1, x26
0000000000423a0c	mov	w2, #0x0
0000000000423a10	mov	w3, #0x0
0000000000423a14	bl	__ZN7Segment16CheckPrevOrdinalEP10LigandNodeR8nomTokenib
0000000000423a18	str	x0, [sp, #0x78]
0000000000423a1c	cbnz	x0, 0x423a68
0000000000423a20	ldr	x0, [sp, #0x80]
0000000000423a24	mov	x1, x26
0000000000423a28	bl	__ZN7Segment16CheckNextOrdinalEP10LigandNodeR8nomToken
0000000000423a2c	cbz	x0, 0x423a60
0000000000423a30	ldr	x0, [sp, #0x80]
0000000000423a34	mov	w1, #0x0
0000000000423a38	bl	__ZN7Segment18FindNextNonOrdinalEP10LigandNodeb
0000000000423a3c	cbz	x0, 0x423a60
0000000000423a40	ldr	w8, [x0, #0x30]
0000000000423a44	cmp	w8, #0xe
0000000000423a48	b.eq	0x423a60
0000000000423a4c	cmp	w8, #0x41
0000000000423a50	b.eq	0x423a60
0000000000423a54	ldr	w8, [x0, #0x34]
0000000000423a58	cmp	w8, #0x11
0000000000423a5c	b.ne	0x424410
0000000000423a60	ldr	x0, [sp, #0x78]
0000000000423a64	cbz	x0, 0x423aec
0000000000423a68	mov	x1, x26
0000000000423a6c	mov	w2, #0x0
0000000000423a70	mov	w3, #0x0
0000000000423a74	bl	__ZN7Segment16CheckPrevOrdinalEP10LigandNodeR8nomTokenib
0000000000423a78	str	x0, [sp, #0x58]
0000000000423a7c	cbnz	x0, 0x423aec
0000000000423a80	ldr	x0, [sp, #0x78]
0000000000423a84	bl	__ZNK8nomToken16IsNumericOrdinalEv
0000000000423a88	cbz	w0, 0x423aec
0000000000423a8c	ldr	w8, [x26, #0x30]
0000000000423a90	cmp	w8, #0x3
0000000000423a94	b.ne	0x423ae8
0000000000423a98	ldr	w8, [x26, #0x34]
0000000000423a9c	cmp	w8, #0x3
0000000000423aa0	b.eq	0x423ab4
0000000000423aa4	cmp	w8, #0x7d
0000000000423aa8	b.eq	0x423ab4
0000000000423aac	cmp	w8, #0x1b
0000000000423ab0	b.ne	0x423ae8
0000000000423ab4	ldr	x8, [sp, #0x78]
0000000000423ab8	add	x1, x8, #0x18
0000000000423abc	mov	x0, x26
0000000000423ac0	mov	w2, #0x0
0000000000423ac4	mov	w3, #0x0
0000000000423ac8	mov	x4, #0x0
0000000000423acc	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000423ad0	ldp	x9, x8, [x26, #0x128]
0000000000423ad4	sub	x8, x8, x9
0000000000423ad8	lsr	x8, x8, #3
0000000000423adc	sub	w8, w8, #0x1
0000000000423ae0	cmp	w0, w8
0000000000423ae4	b.lt	0x423aec
0000000000423ae8	str	xzr, [sp, #0x78]
0000000000423aec	ldr	x8, [x26, #0x378]
0000000000423af0	cbz	x8, 0x42499c
0000000000423af4	ldr	w9, [x8, #0x30]
0000000000423af8	cmp	w9, #0x6
0000000000423afc	b.ne	0x423b0c
0000000000423b00	ldr	w8, [x8, #0x34]
0000000000423b04	cmp	w8, #0x3f
0000000000423b08	b.eq	0x42499c
0000000000423b0c	ldr	x24, [sp, #0x78]
0000000000423b10	cbz	x24, 0x423d90
0000000000423b14	ldr	x21, [sp, #0x58]
0000000000423b18	cbz	x21, 0x423f50
0000000000423b1c	ldrb	w8, [x21, #0x2f]
0000000000423b20	sxtb	w9, w8
0000000000423b24	ldr	x10, [x21, #0x20]
0000000000423b28	cmp	w9, #0x0
0000000000423b2c	csel	x24, x10, x8, lt
0000000000423b30	add	x1, x24, #0x1
0000000000423b34	add	x0, sp, #0x60
0000000000423b38	add	x2, sp, #0x88
0000000000423b3c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000423b40	ldrsb	w8, [sp, #0x77]
0000000000423b44	ldr	x9, [sp, #0x60]
0000000000423b48	cmp	w8, #0x0
0000000000423b4c	add	x8, sp, #0x60
0000000000423b50	csel	x25, x9, x8, lt
0000000000423b54	cbz	x24, 0x423b74
0000000000423b58	ldr	x8, [x21, #0x18]!
0000000000423b5c	ldrsb	w9, [x21, #0x17]
0000000000423b60	cmp	w9, #0x0
0000000000423b64	csel	x1, x8, x21, lt
0000000000423b68	mov	x0, x25
0000000000423b6c	mov	x2, x24
0000000000423b70	bl	0x889694 ; symbol stub for: _memmove
0000000000423b74	mov	w8, #0x2c
0000000000423b78	strh	w8, [x25, x24]
0000000000423b7c	ldr	x8, [sp, #0x78]
0000000000423b80	ldr	x9, [x8, #0x18]!
0000000000423b84	ldrb	w10, [x8, #0x17]
0000000000423b88	sxtb	w11, w10
0000000000423b8c	ldr	x12, [x8, #0x8]
0000000000423b90	cmp	w11, #0x0
0000000000423b94	csel	x1, x9, x8, lt
0000000000423b98	csel	x2, x12, x10, lt
0000000000423b9c	add	x0, sp, #0x60
0000000000423ba0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000423ba4	ldr	q0, [x0]
0000000000423ba8	ldr	x8, [x0, #0x10]
0000000000423bac	str	x8, [sp, #0xa0]
0000000000423bb0	str	q0, [sp, #0x90]
0000000000423bb4	stp	xzr, xzr, [x0, #0x8]
0000000000423bb8	str	xzr, [x0]
0000000000423bbc	add	x0, sp, #0x90
0000000000423bc0	adrp	x1, 1269 ; 0x918000
0000000000423bc4	add	x1, x1, #0xe77 ; literal pool for: "-"
0000000000423bc8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000423bcc	ldr	q0, [x0]
0000000000423bd0	ldr	x8, [x0, #0x10]
0000000000423bd4	str	x8, [sp, #0x10]
0000000000423bd8	str	q0, [sp]
0000000000423bdc	stp	xzr, xzr, [x0, #0x8]
0000000000423be0	str	xzr, [x0]
0000000000423be4	mov	x21, x26
0000000000423be8	ldr	x8, [x21, #0x20]!
0000000000423bec	mov	x24, x21
0000000000423bf0	ldr	x9, [x24, #-0x8]!
0000000000423bf4	ldrb	w10, [x21, #0xf]
0000000000423bf8	sxtb	w11, w10
; ... (truncated 1134 instructions)
```

### `Segment::DoReplacements()`

- **符号原名**：`__ZN7Segment14DoReplacementsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1350 行

```asm
000000000041aba8	sub	sp, sp, #0x100
000000000041abac	stp	d9, d8, [sp, #0x90]
000000000041abb0	stp	x28, x27, [sp, #0xa0]
000000000041abb4	stp	x26, x25, [sp, #0xb0]
000000000041abb8	stp	x24, x23, [sp, #0xc0]
000000000041abbc	stp	x22, x21, [sp, #0xd0]
000000000041abc0	stp	x20, x19, [sp, #0xe0]
000000000041abc4	stp	x29, x30, [sp, #0xf0]
000000000041abc8	add	x29, sp, #0xf0
000000000041abcc	adrp	x8, 1418 ; 0x9a4000
000000000041abd0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000041abd4	ldr	x8, [x8]
000000000041abd8	stur	x8, [x29, #-0x70]
000000000041abdc	str	x0, [sp, #0x8]
000000000041abe0	ldr	x1, [x0, #0x8]
000000000041abe4	str	x1, [sp, #0x68]
000000000041abe8	cbz	x1, 0x41becc
000000000041abec	mov	w22, #0x8
000000000041abf0	movi.2s	v8, #0x3
000000000041abf4	ldr	w8, [x1, #0x30]
000000000041abf8	ldr	x20, [x1, #0x370]
000000000041abfc	cmp	w8, #0x8
000000000041ac00	b.ne	0x41ac3c
000000000041ac04	cbz	x20, 0x41ac9c
000000000041ac08	ldr	w8, [x20, #0x30]
000000000041ac0c	cmp	w8, #0x8
000000000041ac10	b.ne	0x41ac9c
000000000041ac14	mov	x0, x20
000000000041ac18	ldr	x8, [x0, #0x48]!
000000000041ac1c	ldr	x8, [x8, #0x130]
000000000041ac20	blr	x8
000000000041ac24	cmp	w0, #0x1
000000000041ac28	b.lt	0x41ac44
000000000041ac2c	ldr	x8, [x20, #0x128]
000000000041ac30	ldr	x8, [x8]
000000000041ac34	ldr	w20, [x8, #0x14]
000000000041ac38	b	0x41ac48
000000000041ac3c	str	x20, [sp, #0x68]
000000000041ac40	b	0x41bc18
000000000041ac44	mov	w20, #0x0
000000000041ac48	ldr	x19, [sp, #0x68]
000000000041ac4c	mov	x0, x19
000000000041ac50	ldr	x8, [x0, #0x48]!
000000000041ac54	ldr	x8, [x8, #0x130]
000000000041ac58	blr	x8
000000000041ac5c	cmp	w0, #0x1
000000000041ac60	b.lt	0x41ac74
000000000041ac64	ldr	x8, [x19, #0x128]
000000000041ac68	ldr	x8, [x8]
000000000041ac6c	ldr	w8, [x8, #0x14]
000000000041ac70	b	0x41ac78
000000000041ac74	mov	w8, #0x0
000000000041ac78	ldr	x1, [sp, #0x68]
000000000041ac7c	cmp	w20, w8
000000000041ac80	b.ne	0x41ac9c
000000000041ac84	ldr	x0, [sp, #0x8]
000000000041ac88	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
000000000041ac8c	mov	x1, x0
000000000041ac90	str	x0, [sp, #0x68]
000000000041ac94	cbnz	x1, 0x41abf4
000000000041ac98	b	0x41becc
000000000041ac9c	ldr	x8, [x1, #0x48]!
000000000041aca0	ldr	x8, [x8, #0x130]
000000000041aca4	mov	x0, x1
000000000041aca8	blr	x8
000000000041acac	ldr	x0, [sp, #0x68]
000000000041acb0	str	w22, [x0, #0x30]
000000000041acb4	mov	w1, #0x0
000000000041acb8	mov	w2, #0x0
000000000041acbc	bl	__ZN7Segment12FindNextRootEP10LigandNodebb
000000000041acc0	cbz	x0, 0x41ad0c
000000000041acc4	mov	x26, x0
000000000041acc8	ldr	x8, [x0, #0x378]
000000000041accc	cbz	x8, 0x41ace8
000000000041acd0	ldr	w9, [x8, #0x30]
000000000041acd4	cmp	w9, #0x6
000000000041acd8	b.ne	0x41ace8
000000000041acdc	ldr	w9, [x8, #0x34]
000000000041ace0	cmp	w9, #0x3f
000000000041ace4	b.eq	0x41acfc
000000000041ace8	ldr	x9, [x26, #0x370]
000000000041acec	cbz	x9, 0x41ad28
000000000041acf0	ldr	w9, [x9, #0x30]
000000000041acf4	cmp	w9, #0x1d
000000000041acf8	b.ne	0x41ad28
000000000041acfc	ldr	x8, [sp, #0x68]
000000000041ad00	ldr	x8, [x8, #0x370]
000000000041ad04	str	x8, [sp, #0x68]
000000000041ad08	b	0x41bc18
000000000041ad0c	ldr	x1, [sp, #0x68]
000000000041ad10	ldr	x8, [x1, #0x370]
000000000041ad14	cbz	x8, 0x41becc
000000000041ad18	ldr	x0, [sp, #0x8]
000000000041ad1c	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
000000000041ad20	str	x0, [sp, #0x68]
000000000041ad24	b	0x41bc18
000000000041ad28	ldr	w9, [x26, #0x38]
000000000041ad2c	cmp	w9, #0x1
000000000041ad30	b.gt	0x41bf08
000000000041ad34	cbz	x8, 0x41ad54
000000000041ad38	ldr	w9, [x8, #0x30]
000000000041ad3c	cmp	w9, #0x6
000000000041ad40	b.ne	0x41ad54
000000000041ad44	ldr	w9, [x8, #0x34]
000000000041ad48	sub	w9, w9, #0x40
000000000041ad4c	cmn	w9, #0x3
000000000041ad50	b.ls	0x41bf08
000000000041ad54	ldr	w9, [x26, #0x30]
000000000041ad58	cmp	w9, #0x1d
000000000041ad5c	ccmp	w9, #0x5, #0x4, ne
000000000041ad60	b.ne	0x41ad70
000000000041ad64	ldr	w9, [x26, #0x34]
000000000041ad68	cmp	w9, #0x3
000000000041ad6c	b.ne	0x41ad90
000000000041ad70	cbz	x8, 0x41adb4
000000000041ad74	ldr	w9, [x8, #0x30]
000000000041ad78	cmp	w9, #0x6
000000000041ad7c	b.ne	0x41adb4
000000000041ad80	ldr	w8, [x8, #0x34]
000000000041ad84	sub	w8, w8, #0x40
000000000041ad88	cmn	w8, #0x3
000000000041ad8c	b.hi	0x41adb4
000000000041ad90	ldr	x0, [sp, #0x68]
000000000041ad94	mov	w8, #0x3
000000000041ad98	str	w8, [x0, #0x30]
000000000041ad9c	mov	w1, #-0x1
000000000041ada0	bl	__ZN8nomToken18AssignOmegaLocantsEi
000000000041ada4	ldr	x8, [sp, #0x8]
000000000041ada8	mov	w9, #0x1
000000000041adac	strb	w9, [x8, #0x30]
000000000041adb0	b	0x41bc18
000000000041adb4	ldr	w8, [x26, #0x34]
000000000041adb8	cmp	w8, #0xd
000000000041adbc	b.eq	0x41ae50
000000000041adc0	ldr	x9, [sp, #0x68]
000000000041adc4	add	x8, x9, #0x18
000000000041adc8	ldrsb	w10, [x9, #0x2f]
000000000041adcc	tbnz	w10, #0x1f, 0x41addc
000000000041add0	and	x9, x10, #0xff
000000000041add4	cbnz	w9, 0x41ade8
000000000041add8	b	0x41ae50
000000000041addc	ldr	x9, [x9, #0x20]
000000000041ade0	cbz	x9, 0x41ae50
000000000041ade4	ldr	x8, [x8]
000000000041ade8	add	x8, x9, x8
000000000041adec	ldursb	w20, [x8, #-0x1]
000000000041adf0	tbnz	w20, #0x1f, 0x41ae10
000000000041adf4	adrp	x8, 1418 ; 0x9a4000
000000000041adf8	ldr	x8, [x8, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
000000000041adfc	add	x8, x8, w20, uxtw #2
000000000041ae00	ldr	w8, [x8, #0x3c]
000000000041ae04	and	w0, w8, #0x100
000000000041ae08	cbnz	w0, 0x41ae20
000000000041ae0c	b	0x41ae50
000000000041ae10	mov	x0, x20
000000000041ae14	mov	w1, #0x100
000000000041ae18	bl	0x889364 ; symbol stub for: ___maskrune
000000000041ae1c	cbz	w0, 0x41ae50
000000000041ae20	sub	w8, w20, #0x41
000000000041ae24	ubfx	w9, w8, #1, #7
000000000041ae28	bfi	w9, w8, #7, #25
000000000041ae2c	and	w8, w9, #0xff
000000000041ae30	cmp	w8, #0x1c
000000000041ae34	mov	w9, #0x1
000000000041ae38	lsl	w8, w9, w8
000000000041ae3c	mov	w9, #0x1495
000000000041ae40	movk	w9, #0x1495, lsl #16
000000000041ae44	and	w8, w8, w9
000000000041ae48	ccmp	w8, #0x0, #0x4, ls
000000000041ae4c	b.eq	0x41bd8c
000000000041ae50	ldr	x8, [x26, #0x378]
000000000041ae54	cbz	x8, 0x41af34
000000000041ae58	ldr	w9, [x8, #0x30]
000000000041ae5c	cmp	w9, #0x7
000000000041ae60	ccmp	w9, #0x1, #0x4, ne
000000000041ae64	b.ne	0x41af34
000000000041ae68	ldr	w9, [x26, #0x30]
000000000041ae6c	cmp	w9, #0x3
000000000041ae70	b.ne	0x41aec4
000000000041ae74	ldr	w9, [x26, #0x34]
000000000041ae78	cmp	w9, #0x3
000000000041ae7c	b.eq	0x41ae90
000000000041ae80	cmp	w9, #0x7d
000000000041ae84	b.eq	0x41ae90
000000000041ae88	cmp	w9, #0x1b
000000000041ae8c	b.ne	0x41aec4
000000000041ae90	add	x9, x8, #0x18
000000000041ae94	ldrsb	w10, [x8, #0x2f]
000000000041ae98	tbnz	w10, #0x1f, 0x41aea8
000000000041ae9c	cmp	w10, #0x1
000000000041aea0	b.eq	0x41aeb8
000000000041aea4	b	0x41aec4
000000000041aea8	ldr	x8, [x8, #0x20]
000000000041aeac	cmp	x8, #0x1
000000000041aeb0	b.ne	0x41aec4
000000000041aeb4	ldr	x9, [x9]
000000000041aeb8	ldrb	w8, [x9]
000000000041aebc	cmp	w8, #0x6e
000000000041aec0	b.eq	0x41af34
000000000041aec4	ldr	x0, [x26, #0x370]
000000000041aec8	cbz	x0, 0x41aeec
000000000041aecc	bl	__ZNK8nomToken12IsSuffixlikeEv
000000000041aed0	cbz	w0, 0x41aeec
000000000041aed4	mov	x0, x26
000000000041aed8	mov	x1, x26
000000000041aedc	mov	w2, #0x0
000000000041aee0	mov	w3, #0x0
000000000041aee4	bl	__ZN7Segment16CheckPrevOrdinalEP10LigandNodeR8nomTokenib
000000000041aee8	cbnz	x0, 0x41af34
000000000041aeec	mov	x0, x26
000000000041aef0	mov	w1, #0x0
000000000041aef4	bl	__ZN7Segment19FindPriorNonOrdinalEP10LigandNodeb
000000000041aef8	cbz	x0, 0x41af10
000000000041aefc	ldr	w8, [x0, #0x30]
000000000041af00	cmp	w8, #0xa
000000000041af04	b.eq	0x41af34
000000000041af08	cmp	w8, #0x29
000000000041af0c	b.eq	0x41af34
000000000041af10	ldr	x8, [x26, #0x370]
000000000041af14	cbz	x8, 0x41bf74
000000000041af18	ldr	w9, [x8, #0x30]
000000000041af1c	cmp	w9, #0x6
000000000041af20	b.ne	0x41bf74
000000000041af24	ldr	w8, [x8, #0x34]
000000000041af28	sub	w8, w8, #0x40
000000000041af2c	cmn	w8, #0x2
000000000041af30	b.hs	0x41bf74
000000000041af34	mov	x0, x26
000000000041af38	mov	w1, #0x6
000000000041af3c	bl	__ZNK8nomToken12FindAtomTypeEi
000000000041af40	cmn	w0, #0x1
000000000041af44	b.eq	0x41b104
000000000041af48	ldr	x1, [sp, #0x68]
000000000041af4c	ldr	w3, [x1, #0x38]
000000000041af50	cmp	w3, #0x1
000000000041af54	b.le	0x41af88
000000000041af58	ldr	x8, [x1, #0x378]
000000000041af5c	cbz	x8, 0x41af88
000000000041af60	ldr	w8, [x8, #0x30]
000000000041af64	cmp	w8, #0x7
000000000041af68	b.eq	0x41af74
000000000041af6c	cmp	w8, #0x1
000000000041af70	b.ne	0x41af88
000000000041af74	ldr	x0, [sp, #0x8]
000000000041af78	mov	x2, x26
000000000041af7c	mov	w4, #0x0
000000000041af80	bl	__ZN7Segment22ConfirmMinimumOrdinalsEP10LigandNodeRS0_ib
000000000041af84	ldr	x1, [sp, #0x68]
000000000041af88	mov	x0, x1
000000000041af8c	mov	x1, x26
; ... (truncated 1100 instructions)
```

### `Segment::AttachMethanos()`

- **符号原名**：`__ZN7Segment14AttachMethanosEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1302 行

```asm
0000000000415358	stp	d9, d8, [sp, #-0x70]!
000000000041535c	stp	x28, x27, [sp, #0x10]
0000000000415360	stp	x26, x25, [sp, #0x20]
0000000000415364	stp	x24, x23, [sp, #0x30]
0000000000415368	stp	x22, x21, [sp, #0x40]
000000000041536c	stp	x20, x19, [sp, #0x50]
0000000000415370	stp	x29, x30, [sp, #0x60]
0000000000415374	add	x29, sp, #0x60
0000000000415378	sub	sp, sp, #0x1c0
000000000041537c	mov	x20, x0
0000000000415380	adrp	x8, 1423 ; 0x9a4000
0000000000415384	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000415388	ldr	x8, [x8]
000000000041538c	stur	x8, [x29, #-0x78]
0000000000415390	bl	__ZN7Segment11LastChunkOfEv
0000000000415394	cbz	x0, 0x41642c
0000000000415398	mov	x19, x0
000000000041539c	mov	x23, #0x0
00000000004153a0	add	x26, sp, #0x100
00000000004153a4	add	x9, x26, #0x8
00000000004153a8	sub	x8, x29, #0xb0
00000000004153ac	add	x8, x8, #0x8
00000000004153b0	stp	x8, x9, [sp, #0x18]
00000000004153b4	add	x8, sp, #0xc0
00000000004153b8	add	x8, x8, #0x18
00000000004153bc	str	x8, [sp, #0x28]
00000000004153c0	adrp	x8, 1360 ; 0x965000
00000000004153c4	ldr	d8, [x8, #0xda0]
00000000004153c8	add	x22, sp, #0x88
00000000004153cc	add	x21, sp, #0x90
00000000004153d0	adrp	x8, 1458 ; 0x9c7000
00000000004153d4	add	x8, x8, #0x8d8
00000000004153d8	add	x8, x8, #0x10
00000000004153dc	str	x8, [sp, #0x10]
00000000004153e0	adrp	x8, 1454 ; 0x9c3000
00000000004153e4	add	x8, x8, #0xe10
00000000004153e8	add	x8, x8, #0x10
00000000004153ec	str	x8, [sp, #0x8]
00000000004153f0	str	x20, [sp, #0x48]
00000000004153f4	ldr	w8, [x19, #0x34]
00000000004153f8	and	w9, w8, #0xfffffffe
00000000004153fc	cmp	w9, #0x52
0000000000415400	b.ne	0x4156b8
0000000000415404	add	x25, x19, #0x18
0000000000415408	ldr	x0, [x19, #0x378]
000000000041540c	cbz	x0, 0x4155a0
0000000000415410	bl	__ZNK10LigandNode12HasAttachOutEv
0000000000415414	cbz	w0, 0x4155a0
0000000000415418	ldr	x0, [x19, #0x378]
000000000041541c	cbz	x0, 0x4155a0
0000000000415420	ldr	w8, [x0, #0x30]
0000000000415424	cmp	w8, #0x20
0000000000415428	b.eq	0x41544c
000000000041542c	cmp	w8, #0x5
0000000000415430	b.ne	0x41546c
0000000000415434	ldr	w8, [x0, #0x34]
0000000000415438	cmp	w8, #0x31
000000000041543c	b.eq	0x41547c
0000000000415440	cmp	w8, #0x5d
0000000000415444	b.eq	0x41547c
0000000000415448	b	0x415470
000000000041544c	ldr	w8, [x0, #0x34]
0000000000415450	cmp	w8, #0x5
0000000000415454	b.ne	0x415470
0000000000415458	mov	w1, #-0x1
000000000041545c	mov	w2, #0x1
0000000000415460	mov	w3, #0x0
0000000000415464	bl	__ZN8nomToken15CreateAttachOutEibb
0000000000415468	b	0x41547c
000000000041546c	ldr	w8, [x0, #0x34]
0000000000415470	and	w8, w8, #0xfffffffe
0000000000415474	cmp	w8, #0x52
0000000000415478	b.ne	0x4155a0
000000000041547c	ldr	x8, [x19, #0x198]
0000000000415480	str	x8, [x19, #0x1a0]
0000000000415484	ldp	x9, x8, [x19, #0x128]
0000000000415488	sub	x8, x8, x9
000000000041548c	lsr	x8, x8, #3
0000000000415490	sub	w1, w8, #0x1
0000000000415494	mov	x0, x19
0000000000415498	mov	w2, #0x1
000000000041549c	mov	w3, #0x0
00000000004154a0	bl	__ZN8nomToken15CreateAttachOutEibb
00000000004154a4	mov	x0, x19
00000000004154a8	mov	w1, #0x0
00000000004154ac	mov	w2, #0x1
00000000004154b0	mov	w3, #0x0
00000000004154b4	bl	__ZN8nomToken15CreateAttachOutEibb
00000000004154b8	ldr	x1, [x19, #0x378]
00000000004154bc	mov	x0, x20
00000000004154c0	mov	w2, #0x0
00000000004154c4	mov	w3, #0x1
00000000004154c8	bl	__ZN7Segment10MergeAmbigEP10LigandNodebb
00000000004154cc	ldr	x24, [x19, #0x378]
00000000004154d0	add	x0, sp, #0x100
00000000004154d4	adrp	x27, 1280 ; 0x915000
00000000004154d8	add	x27, x27, #0x2f9 ; literal pool for: ""
00000000004154dc	mov	x1, x27
00000000004154e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004154e4	sub	x0, x29, #0xb0
00000000004154e8	mov	x1, x27
00000000004154ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004154f0	add	x2, sp, #0x100
00000000004154f4	sub	x3, x29, #0xb0
00000000004154f8	mov	x0, x19
00000000004154fc	mov	x1, x24
0000000000415500	mov	w4, #0x0
0000000000415504	mov	w5, #0x0
0000000000415508	bl	__ZN8nomToken15MergeCounterionERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_bb
000000000041550c	ldursb	w8, [x29, #-0x99]
0000000000415510	tbz	w8, #0x1f, 0x41551c
0000000000415514	ldur	x0, [x29, #-0xb0]
0000000000415518	bl	0x889280 ; symbol stub for: __ZdlPv
000000000041551c	ldrsb	w8, [sp, #0x117]
0000000000415520	tbz	w8, #0x1f, 0x41552c
0000000000415524	ldr	x0, [sp, #0x100]
0000000000415528	bl	0x889280 ; symbol stub for: __ZdlPv
000000000041552c	ldr	x8, [x19, #0x378]
0000000000415530	add	x0, x8, #0x18
0000000000415534	add	x8, sp, #0x100
0000000000415538	mov	x1, x25
000000000041553c	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
0000000000415540	ldrsb	w8, [x19, #0x2f]
0000000000415544	tbz	w8, #0x1f, 0x415550
0000000000415548	ldr	x0, [x25]
000000000041554c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000415550	ldr	q0, [x26]
0000000000415554	str	q0, [x25]
0000000000415558	ldr	x8, [sp, #0x110]
000000000041555c	str	x8, [x25, #0x10]
0000000000415560	ldr	x1, [x19, #0x378]
0000000000415564	mov	x0, x20
0000000000415568	mov	w2, #0x1
000000000041556c	bl	__ZN7Segment10DeleteNodeEP10LigandNodeb
0000000000415570	mov	x0, x19
0000000000415574	bl	__ZNK10LigandNode12HasAttachOutEv
0000000000415578	tbnz	w0, #0x0, 0x4156b0
000000000041557c	ldp	x9, x8, [x19, #0x128]
0000000000415580	sub	x8, x8, x9
0000000000415584	lsr	x8, x8, #3
0000000000415588	sub	w1, w8, #0x1
000000000041558c	mov	x0, x19
0000000000415590	mov	w2, #0x1
0000000000415594	mov	w3, #0x0
0000000000415598	bl	__ZN8nomToken15CreateAttachOutEibb
000000000041559c	b	0x4156b0
00000000004155a0	ldr	x24, [x19, #0x370]
00000000004155a4	cbz	x24, 0x4156c0
00000000004155a8	ldr	w8, [x24, #0x30]
00000000004155ac	cmp	w8, #0x3
00000000004155b0	b.ne	0x4156c0
00000000004155b4	ldr	w8, [x24, #0x34]
00000000004155b8	cmp	w8, #0x2e
00000000004155bc	b.eq	0x4155d0
00000000004155c0	ldp	x9, x8, [x24, #0x198]
00000000004155c4	sub	x8, x8, x9
00000000004155c8	cmp	x8, #0x9
00000000004155cc	b.lo	0x4156c0
00000000004155d0	ldr	x8, [x19, #0x198]
00000000004155d4	str	x8, [x19, #0x1a0]
00000000004155d8	ldp	x9, x8, [x19, #0x128]
00000000004155dc	sub	x8, x8, x9
00000000004155e0	lsr	x8, x8, #3
00000000004155e4	sub	w1, w8, #0x1
00000000004155e8	mov	x0, x19
00000000004155ec	mov	w2, #0x1
00000000004155f0	mov	w3, #0x0
00000000004155f4	bl	__ZN8nomToken15CreateAttachOutEibb
00000000004155f8	ldr	x1, [x19, #0x370]
00000000004155fc	mov	x0, x20
0000000000415600	mov	w2, #0x0
0000000000415604	mov	w3, #0x1
0000000000415608	bl	__ZN7Segment10MergeAmbigEP10LigandNodebb
000000000041560c	ldr	x24, [x19, #0x370]
0000000000415610	add	x0, sp, #0x100
0000000000415614	adrp	x27, 1280 ; 0x915000
0000000000415618	add	x27, x27, #0x2f9 ; literal pool for: ""
000000000041561c	mov	x1, x27
0000000000415620	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000415624	sub	x0, x29, #0xb0
0000000000415628	mov	x1, x27
000000000041562c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000415630	add	x2, sp, #0x100
0000000000415634	sub	x3, x29, #0xb0
0000000000415638	mov	x0, x19
000000000041563c	mov	x1, x24
0000000000415640	mov	w4, #0x1
0000000000415644	mov	w5, #0x0
0000000000415648	bl	__ZN8nomToken15MergeCounterionERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_bb
000000000041564c	ldursb	w8, [x29, #-0x99]
0000000000415650	tbz	w8, #0x1f, 0x41565c
0000000000415654	ldur	x0, [x29, #-0xb0]
0000000000415658	bl	0x889280 ; symbol stub for: __ZdlPv
000000000041565c	ldrsb	w8, [sp, #0x117]
0000000000415660	tbz	w8, #0x1f, 0x41566c
0000000000415664	ldr	x0, [sp, #0x100]
0000000000415668	bl	0x889280 ; symbol stub for: __ZdlPv
000000000041566c	ldr	x8, [x19, #0x370]
0000000000415670	add	x1, x8, #0x18
0000000000415674	add	x8, sp, #0x100
0000000000415678	mov	x0, x25
000000000041567c	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
0000000000415680	ldrsb	w8, [x19, #0x2f]
0000000000415684	tbz	w8, #0x1f, 0x415690
0000000000415688	ldr	x0, [x25]
000000000041568c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000415690	ldr	q0, [x26]
0000000000415694	str	q0, [x25]
0000000000415698	ldr	x8, [sp, #0x110]
000000000041569c	str	x8, [x25, #0x10]
00000000004156a0	ldr	x1, [x19, #0x370]
00000000004156a4	mov	x0, x20
00000000004156a8	mov	w2, #0x1
00000000004156ac	bl	__ZN7Segment10DeleteNodeEP10LigandNodeb
00000000004156b0	str	d8, [x19, #0x30]
00000000004156b4	b	0x415408
00000000004156b8	ldr	x24, [x19, #0x370]
00000000004156bc	b	0x4156c4
00000000004156c0	ldr	w8, [x19, #0x34]
00000000004156c4	and	w8, w8, #0xfffffffe
00000000004156c8	cmp	w8, #0x52
00000000004156cc	ccmp	x24, #0x0, #0x4, eq
00000000004156d0	b.eq	0x4157bc
00000000004156d4	ldr	w8, [x24, #0x30]
00000000004156d8	cmp	w8, #0x2b
00000000004156dc	b.ne	0x4157bc
00000000004156e0	mov	x0, x24
00000000004156e4	mov	w1, #0x0
00000000004156e8	mov	w2, #0x0
00000000004156ec	bl	__ZN7Segment12FindNextRootEP10LigandNodebb
00000000004156f0	cbz	x0, 0x4157bc
00000000004156f4	mov	x1, x0
00000000004156f8	ldr	x8, [sp, #0x20]
00000000004156fc	movi.2d	v0, #0000000000000000
0000000000415700	stur	q0, [x8, #0x1a]
0000000000415704	stp	q0, q0, [x8]
0000000000415708	ldp	x9, x8, [sp, #0x10]
000000000041570c	str	x9, [sp, #0x100]
0000000000415710	stur	q0, [x8, #0x1a]
0000000000415714	stp	q0, q0, [x8]
0000000000415718	stur	x9, [x29, #-0xb0]
000000000041571c	add	x8, sp, #0xc0
0000000000415720	mov	x0, x20
0000000000415724	bl	__ZN7Segment12SplitSegmentEP10LigandNode
0000000000415728	add	x0, sp, #0x100
000000000041572c	add	x1, sp, #0xc0
0000000000415730	bl	__ZN7SegmentaSERKS_
0000000000415734	ldr	x8, [sp, #0x8]
0000000000415738	str	x8, [sp, #0xc0]
000000000041573c	ldr	x8, [sp, #0x28]
; ... (truncated 1052 instructions)
```

### `Segment::DoPoly(LigandNode*, Segment&, Segment*)`

- **符号原名**：`__ZN7Segment6DoPolyEP10LigandNodeRS_PS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1294 行

```asm
00000000003fb3d4	sub	sp, sp, #0x160
00000000003fb3d8	stp	x28, x27, [sp, #0x100]
00000000003fb3dc	stp	x26, x25, [sp, #0x110]
00000000003fb3e0	stp	x24, x23, [sp, #0x120]
00000000003fb3e4	stp	x22, x21, [sp, #0x130]
00000000003fb3e8	stp	x20, x19, [sp, #0x140]
00000000003fb3ec	stp	x29, x30, [sp, #0x150]
00000000003fb3f0	add	x29, sp, #0x150
00000000003fb3f4	adrp	x8, 1449 ; 0x9a4000
00000000003fb3f8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003fb3fc	ldr	x8, [x8]
00000000003fb400	stur	x8, [x29, #-0x68]
00000000003fb404	cbz	x1, 0x3fbe14
00000000003fb408	stp	x3, x0, [sp, #0x8]
00000000003fb40c	stp	x1, x2, [sp, #0x20]
00000000003fb410	mov	x19, #0x0
00000000003fb414	ldrb	w8, [x2, #0x31]
00000000003fb418	str	w8, [sp, #0x1c]
00000000003fb41c	mov	w25, #0x1
00000000003fb420	strb	w25, [x2, #0x31]
00000000003fb424	ldr	x23, [x2, #0x8]
00000000003fb428	add	x8, sp, #0x30
00000000003fb42c	adrp	x9, 1484 ; 0x9c7000
00000000003fb430	add	x9, x9, #0x8d8
00000000003fb434	add	x21, x8, #0x18
00000000003fb438	add	x28, x9, #0x10
00000000003fb43c	adrp	x8, 1480 ; 0x9c3000
00000000003fb440	add	x8, x8, #0xe10
00000000003fb444	add	x22, x8, #0x10
00000000003fb448	mov	x20, #0x8
00000000003fb44c	movk	x20, #0x100, lsl #16
00000000003fb450	movk	x20, #0x1a0, lsl #32
00000000003fb454	cbz	x23, 0x3fb47c
00000000003fb458	ldr	w8, [x23, #0x30]
00000000003fb45c	cmp	w8, #0x46
00000000003fb460	b.ne	0x3fb474
00000000003fb464	ldr	w8, [x23, #0x34]
00000000003fb468	sub	w8, w8, #0x8a
00000000003fb46c	cmp	w8, #0x5
00000000003fb470	b.lo	0x3fb488
00000000003fb474	ldr	x23, [x23, #0x370]
00000000003fb478	cbnz	x23, 0x3fb458
00000000003fb47c	mov	x26, #0x0
00000000003fb480	mov	w27, #0x1
00000000003fb484	b	0x3fb490
00000000003fb488	mov	w27, #0x0
00000000003fb48c	mov	x26, x23
00000000003fb490	add	x8, sp, #0x30
00000000003fb494	ldr	x0, [sp, #0x28]
00000000003fb498	mov	x1, x19
00000000003fb49c	bl	__ZN7Segment12SplitSegmentEP10LigandNode
00000000003fb4a0	add	x0, sp, #0x70
00000000003fb4a4	add	x1, sp, #0x30
00000000003fb4a8	bl	__ZN7SegmentC2ERKS_
00000000003fb4ac	str	x28, [sp, #0x70]
00000000003fb4b0	str	x22, [sp, #0x30]
00000000003fb4b4	stur	x21, [x29, #-0x80]
00000000003fb4b8	sub	x0, x29, #0x80
00000000003fb4bc	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003fb4c0	tbz	w27, #0x0, 0x3fb4cc
00000000003fb4c4	mov	x24, #0x0
00000000003fb4c8	b	0x3fb54c
00000000003fb4cc	mov	w0, #0x38
00000000003fb4d0	bl	0x889298 ; symbol stub for: __Znwm
00000000003fb4d4	mov	x24, x0
00000000003fb4d8	ldr	x1, [x26, #0x378]
00000000003fb4dc	add	x8, sp, #0x30
00000000003fb4e0	add	x0, sp, #0x70
00000000003fb4e4	bl	__ZN7Segment12SplitSegmentEP10LigandNode
00000000003fb4e8	add	x1, sp, #0x30
00000000003fb4ec	mov	x0, x24
00000000003fb4f0	bl	__ZN7SegmentC2ERKS_
00000000003fb4f4	adrp	x8, 1484 ; 0x9c7000
00000000003fb4f8	add	x8, x8, #0x8d8
00000000003fb4fc	add	x8, x8, #0x10
00000000003fb500	str	x8, [x24]
00000000003fb504	adrp	x8, 1480 ; 0x9c3000
00000000003fb508	add	x8, x8, #0xe10
00000000003fb50c	add	x8, x8, #0x10
00000000003fb510	str	x8, [sp, #0x30]
00000000003fb514	stur	x21, [x29, #-0x80]
00000000003fb518	sub	x0, x29, #0x80
00000000003fb51c	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003fb520	ldr	w8, [x26, #0x30]
00000000003fb524	cmp	w8, #0x46
00000000003fb528	b.ne	0x3fb544
00000000003fb52c	ldr	w8, [x26, #0x34]
00000000003fb530	sub	w8, w8, #0x8a
00000000003fb534	cmp	w8, #0x5
00000000003fb538	cset	w8, lo
00000000003fb53c	tbz	w8, #0x0, 0x3fb54c
00000000003fb540	b	0x3fb550
00000000003fb544	mov	w8, #0x0
00000000003fb548	tbnz	w8, #0x0, 0x3fb550
00000000003fb54c	cbz	x19, 0x3fb554
00000000003fb550	strb	wzr, [sp, #0xa1]
00000000003fb554	add	x0, sp, #0x70
00000000003fb558	bl	__ZN7Segment15FuseMultiChunksEv
00000000003fb55c	add	x0, sp, #0x70
00000000003fb560	bl	__ZN7Segment16FindLongUnknownsEv
00000000003fb564	add	x0, sp, #0x70
00000000003fb568	mov	w1, #0x0
00000000003fb56c	mov	w2, #0x0
00000000003fb570	bl	__ZN7Segment17ConsolidateChunksEbb
00000000003fb574	ldr	x8, [sp, #0x78]
00000000003fb578	cbz	x8, 0x3fb5ac
00000000003fb57c	ldr	w9, [x8, #0x30]
00000000003fb580	cmp	w9, #0x28
00000000003fb584	b.hi	0x3fb62c
00000000003fb588	lsl	x9, x25, x9
00000000003fb58c	tst	x9, x20
00000000003fb590	b.eq	0x3fb62c
00000000003fb594	ldr	x8, [sp, #0x28]
00000000003fb598	ldr	x1, [x8, #0x8]
00000000003fb59c	add	x0, sp, #0x70
00000000003fb5a0	mov	x2, #0x0
00000000003fb5a4	mov	w3, #0x1
00000000003fb5a8	bl	__ZN7Segment17MaybeMergeIsotopeEP10LigandNodeS1_b
00000000003fb5ac	add	x0, sp, #0x70
00000000003fb5b0	mov	w1, #0x0
00000000003fb5b4	bl	__ZN7Segment8DoStereoEb
00000000003fb5b8	add	x0, sp, #0x70
00000000003fb5bc	mov	w1, #0x0
00000000003fb5c0	bl	__ZN7Segment8DoStereoEb
00000000003fb5c4	add	x0, sp, #0x70
00000000003fb5c8	bl	__ZN7Segment11CheckExactsEv
00000000003fb5cc	add	x0, sp, #0x70
00000000003fb5d0	bl	__ZN7Segment15PurgeHeldStereoEv
00000000003fb5d4	cbz	x24, 0x3fb5e4
00000000003fb5d8	add	x0, sp, #0x70
00000000003fb5dc	mov	x1, x24
00000000003fb5e0	bl	__ZN7Segment13AppendSegmentERS_
00000000003fb5e4	add	x1, sp, #0x70
00000000003fb5e8	ldr	x0, [sp, #0x28]
00000000003fb5ec	bl	__ZN7Segment13AppendSegmentERS_
00000000003fb5f0	tbz	w27, #0x0, 0x3fb600
00000000003fb5f4	mov	x23, #0x0
00000000003fb5f8	cbnz	x24, 0x3fb60c
00000000003fb5fc	b	0x3fb61c
00000000003fb600	ldr	x23, [x26, #0x370]
00000000003fb604	mov	x19, x26
00000000003fb608	cbz	x24, 0x3fb61c
00000000003fb60c	ldr	x8, [x24]
00000000003fb610	ldr	x8, [x8, #0x8]
00000000003fb614	mov	x0, x24
00000000003fb618	blr	x8
00000000003fb61c	add	x0, sp, #0x70
00000000003fb620	bl	__ZN11TempSegmentD2Ev
00000000003fb624	cbnz	x23, 0x3fb454
00000000003fb628	b	0x3fb63c
00000000003fb62c	ldr	w8, [x8, #0x34]
00000000003fb630	cmp	w8, #0x47
00000000003fb634	b.eq	0x3fb594
00000000003fb638	b	0x3fb5ac
00000000003fb63c	ldr	x27, [sp, #0x28]
00000000003fb640	ldr	x23, [x27, #0x8]
00000000003fb644	cbz	x23, 0x3fb854
00000000003fb648	mov	w22, #0x0
00000000003fb64c	mov	w21, #0x0
00000000003fb650	mov	w20, #0x0
00000000003fb654	mov	w24, #0x1
00000000003fb658	mov	x25, #0x1a000000000
00000000003fb65c	mov	w26, #0xa001
00000000003fb660	movk	w26, #0x1, lsl #16
00000000003fb664	ldr	x19, [sp, #0x20]
00000000003fb668	ldr	w8, [x23, #0x30]
00000000003fb66c	cmp	w8, #0x47
00000000003fb670	b.ne	0x3fb684
00000000003fb674	ldr	x8, [x23, #0x378]
00000000003fb678	cbz	x8, 0x3fb684
00000000003fb67c	ldr	x8, [x23, #0x370]
00000000003fb680	cbnz	x8, 0x3fb7b0
00000000003fb684	ldr	x8, [x23]
00000000003fb688	ldr	x8, [x8, #0x20]
00000000003fb68c	mov	x0, x23
00000000003fb690	blr	x8
00000000003fb694	cmp	w0, #0x2
00000000003fb698	b.eq	0x3fc0a8
00000000003fb69c	ldr	w8, [x23, #0x30]
00000000003fb6a0	sub	w9, w8, #0x18
00000000003fb6a4	cmp	w9, #0x2e
00000000003fb6a8	b.hi	0x3fb6fc
00000000003fb6ac	lsl	x10, x24, x9
00000000003fb6b0	tst	x10, x26
00000000003fb6b4	b.ne	0x3fb710
00000000003fb6b8	cmp	x9, #0x2e
00000000003fb6bc	b.ne	0x3fb6fc
00000000003fb6c0	ldr	w8, [x23, #0x34]
00000000003fb6c4	sub	w9, w8, #0x8a
00000000003fb6c8	cmp	w9, #0x4
00000000003fb6cc	b.hi	0x3fb704
00000000003fb6d0	ldr	w9, [x19, #0x34]
00000000003fb6d4	cmp	w9, #0x26
00000000003fb6d8	b.eq	0x3fb6f4
00000000003fb6dc	cmp	w9, #0x6d
00000000003fb6e0	b.eq	0x3fb6f4
00000000003fb6e4	cmp	w9, #0x8c
00000000003fb6e8	b.eq	0x3fb6f4
00000000003fb6ec	cmp	w9, w8
00000000003fb6f0	b.ne	0x3fb704
00000000003fb6f4	str	w8, [x19, #0x34]
00000000003fb6f8	b	0x3fb7b0
00000000003fb6fc	cmp	w8, #0x3
00000000003fb700	b.eq	0x3fb710
00000000003fb704	ldr	w8, [x23, #0x34]
00000000003fb708	cmp	w8, #0x47
00000000003fb70c	b.ne	0x3fbef4
00000000003fb710	ldr	w8, [x23, #0x38]
00000000003fb714	cmp	w8, #0x2
00000000003fb718	b.ge	0x3fbef4
00000000003fb71c	mov	x0, x23
00000000003fb720	bl	__ZNK10LigandNode12HasAttachOutEv
00000000003fb724	cbnz	w0, 0x3fc0c0
00000000003fb728	ldr	w8, [x23, #0x30]
00000000003fb72c	cmp	w8, #0x28
00000000003fb730	b.hi	0x3fb7bc
00000000003fb734	lsl	x9, x24, x8
00000000003fb738	tst	x9, x25
00000000003fb73c	b.eq	0x3fb7bc
00000000003fb740	ldr	x8, [x23, #0x370]
00000000003fb744	cbz	x8, 0x3fb764
00000000003fb748	ldr	w9, [x8, #0x30]
00000000003fb74c	cmp	w9, #0x46
00000000003fb750	b.ne	0x3fb764
00000000003fb754	ldr	w8, [x8, #0x34]
00000000003fb758	sub	w8, w8, #0x8a
00000000003fb75c	cmp	w8, #0x5
00000000003fb760	b.lo	0x3fb788
00000000003fb764	ldr	x8, [x23, #0x378]
00000000003fb768	cbz	x8, 0x3fbe4c
00000000003fb76c	ldr	w9, [x8, #0x30]
00000000003fb770	cmp	w9, #0x46
00000000003fb774	b.ne	0x3fbe4c
00000000003fb778	ldr	w8, [x8, #0x34]
00000000003fb77c	sub	w8, w8, #0x8a
00000000003fb780	cmp	w8, #0x5
00000000003fb784	b.hs	0x3fbe4c
00000000003fb788	ldr	x8, [x23]
00000000003fb78c	ldr	x8, [x8, #0x30]
00000000003fb790	mov	x0, x23
00000000003fb794	blr	x8
00000000003fb798	add	w20, w20, #0x1
00000000003fb79c	tbnz	w0, #0x1f, 0x3fb7ac
00000000003fb7a0	cmp	w0, #0x0
00000000003fb7a4	cinc	w21, w21, ne
00000000003fb7a8	b	0x3fb7b0
00000000003fb7ac	add	w22, w22, #0x1
00000000003fb7b0	ldr	x23, [x23, #0x370]
00000000003fb7b4	cbnz	x23, 0x3fb668
00000000003fb7b8	b	0x3fb7e4
; ... (truncated 1044 instructions)
```

### `Segment::MakeCycles()`

- **符号原名**：`__ZN7Segment10MakeCyclesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1284 行

```asm
0000000000408e8c	sub	sp, sp, #0x1a0
0000000000408e90	stp	d9, d8, [sp, #0x130]
0000000000408e94	stp	x28, x27, [sp, #0x140]
0000000000408e98	stp	x26, x25, [sp, #0x150]
0000000000408e9c	stp	x24, x23, [sp, #0x160]
0000000000408ea0	stp	x22, x21, [sp, #0x170]
0000000000408ea4	stp	x20, x19, [sp, #0x180]
0000000000408ea8	stp	x29, x30, [sp, #0x190]
0000000000408eac	add	x29, sp, #0x190
0000000000408eb0	ldr	x23, [x0, #0x8]
0000000000408eb4	cbz	x23, 0x409c70
0000000000408eb8	mov	x22, x0
0000000000408ebc	sub	x8, x29, #0xb0
0000000000408ec0	add	x9, sp, #0xc0
0000000000408ec4	add	x21, x9, #0x8
0000000000408ec8	adrp	x25, 1293 ; 0x915000
0000000000408ecc	add	x25, x25, #0x4cc ; literal pool for: "omega"
0000000000408ed0	add	x26, x8, #0x8
0000000000408ed4	adrp	x8, 1373 ; 0x965000
0000000000408ed8	ldr	d8, [x8, #0xd80]
0000000000408edc	mov	w27, #0x6
0000000000408ee0	str	x0, [sp, #0x28]
0000000000408ee4	stp	x26, x21, [sp, #0x8]
0000000000408ee8	ldr	x8, [x23, #0x370]
0000000000408eec	cbz	x8, 0x409c70
0000000000408ef0	add	x28, x23, #0x370
0000000000408ef4	mov	x0, x23
0000000000408ef8	mov	w1, #0x0
0000000000408efc	mov	w2, #0x0
0000000000408f00	bl	__ZN7Segment12FindNextRootEP10LigandNodebb
0000000000408f04	ldr	w8, [x23, #0x30]
0000000000408f08	cmp	w8, #0xa
0000000000408f0c	ccmp	x0, #0x0, #0x4, eq
0000000000408f10	b.eq	0x4095e4
0000000000408f14	mov	x19, x0
0000000000408f18	sub	x0, x29, #0x90
0000000000408f1c	mov	x1, x25
0000000000408f20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000408f24	sub	x1, x29, #0x90
0000000000408f28	mov	x0, x19
0000000000408f2c	mov	w2, #0x0
0000000000408f30	mov	w3, #0x0
0000000000408f34	mov	x4, #0x0
0000000000408f38	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000408f3c	mov	x24, x0
0000000000408f40	ldursb	w8, [x29, #-0x79]
0000000000408f44	tbz	w8, #0x1f, 0x408f50
0000000000408f48	ldur	x0, [x29, #-0x90]
0000000000408f4c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000408f50	cmp	w24, #0x1
0000000000408f54	b.le	0x4095e4
0000000000408f58	ldr	w8, [x23, #0x40]
0000000000408f5c	str	w8, [sp, #0x24]
0000000000408f60	cmp	w8, #0x1
0000000000408f64	b.lt	0x4095e4
0000000000408f68	b.ne	0x409068
0000000000408f6c	ldr	x24, [x28]
0000000000408f70	cbz	x24, 0x409c70
0000000000408f74	sub	x0, x29, #0x90
0000000000408f78	mov	x1, x25
0000000000408f7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000408f80	sub	x1, x29, #0x90
0000000000408f84	mov	x0, x24
0000000000408f88	mov	w2, #0x0
0000000000408f8c	mov	w3, #0x0
0000000000408f90	mov	x4, #0x0
0000000000408f94	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000408f98	mov	x24, x0
0000000000408f9c	ldursb	w8, [x29, #-0x79]
0000000000408fa0	tbnz	w8, #0x1f, 0x4095d8
0000000000408fa4	cbz	w24, 0x4095e4
0000000000408fa8	sub	x0, x29, #0x90
0000000000408fac	adrp	x1, 1295 ; 0x917000
0000000000408fb0	add	x1, x1, #0x987 ; literal pool for: "1"
0000000000408fb4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000408fb8	sub	x0, x29, #0xb0
0000000000408fbc	mov	x1, x25
0000000000408fc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000408fc4	sub	x1, x29, #0x90
0000000000408fc8	sub	x2, x29, #0xb0
0000000000408fcc	mov	x0, x19
0000000000408fd0	mov	w3, #0x1
0000000000408fd4	bl	__ZN8nomToken10CreateBondERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_s
0000000000408fd8	ldursb	w8, [x29, #-0x99]
0000000000408fdc	tbz	w8, #0x1f, 0x408fe8
0000000000408fe0	ldur	x0, [x29, #-0xb0]
0000000000408fe4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000408fe8	ldursb	w8, [x29, #-0x79]
0000000000408fec	tbz	w8, #0x1f, 0x408ff8
0000000000408ff0	ldur	x0, [x29, #-0x90]
0000000000408ff4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000408ff8	add	x0, x23, #0x18
0000000000408ffc	add	x23, x19, #0x18
0000000000409000	sub	x8, x29, #0x90
0000000000409004	mov	x1, x23
0000000000409008	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
000000000040900c	ldrsb	w8, [x19, #0x2f]
0000000000409010	tbz	w8, #0x1f, 0x40901c
0000000000409014	ldr	x0, [x23]
0000000000409018	bl	0x889280 ; symbol stub for: __ZdlPv
000000000040901c	sub	x8, x29, #0xb0
0000000000409020	ldr	q0, [x8, #0x20]
0000000000409024	str	q0, [x23]
0000000000409028	ldur	x8, [x29, #-0x80]
000000000040902c	str	x8, [x23, #0x10]
0000000000409030	ldr	x0, [x19, #0x370]
0000000000409034	cbz	x0, 0x409c1c
0000000000409038	ldrb	w8, [x0, #0x380]
000000000040903c	cmp	w8, #0x28
0000000000409040	b.ne	0x409b3c
0000000000409044	ldr	x8, [x0, #0x370]
0000000000409048	cbz	x8, 0x409b54
000000000040904c	ldr	w9, [x8, #0x30]
0000000000409050	cmp	w9, #0x4
0000000000409054	b.eq	0x409b2c
0000000000409058	cmp	w9, #0x1d
000000000040905c	b.ne	0x409b54
0000000000409060	mov	w9, #0x2d
0000000000409064	b	0x409b30
0000000000409068	ldrsb	w8, [x23, #0x2f]
000000000040906c	tbnz	w8, #0x1f, 0x40908c
0000000000409070	add	x8, x23, #0x18
0000000000409074	ldr	q0, [x8]
0000000000409078	sub	x9, x29, #0xb0
000000000040907c	str	q0, [x9, #0x20]
0000000000409080	ldr	x8, [x8, #0x10]
0000000000409084	stur	x8, [x29, #-0x80]
0000000000409088	b	0x409098
000000000040908c	ldp	x1, x2, [x23, #0x18]
0000000000409090	sub	x0, x29, #0x90
0000000000409094	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000409098	ldr	w20, [sp, #0x24]
000000000040909c	sub	x0, x29, #0x90
00000000004090a0	mov	w1, #0x5b
00000000004090a4	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000004090a8	str	x28, [sp, #0x18]
00000000004090ac	add	w8, w20, w20, lsl #1
00000000004090b0	sub	w8, w8, #0x3
00000000004090b4	str	w8, [sp, #0x38]
00000000004090b8	cmp	w8, #0x1
00000000004090bc	b.lt	0x409484
00000000004090c0	mov	w27, #0x0
00000000004090c4	str	wzr, [sp, #0x34]
00000000004090c8	mov	w8, #0x2
00000000004090cc	str	w8, [sp, #0x44]
00000000004090d0	mov	w28, #0x1
00000000004090d4	mov	w26, #-0x1
00000000004090d8	ldr	x8, [sp, #0x18]
00000000004090dc	ldr	x24, [x8]
00000000004090e0	cbz	x24, 0x409d98
00000000004090e4	sub	x8, x29, #0xb0
00000000004090e8	mov	x0, x24
00000000004090ec	bl	__ZNK8nomToken7UnPrimeEv
00000000004090f0	sub	x0, x29, #0xb0
00000000004090f4	mov	x1, #0x0
00000000004090f8	bl	__ZN2cs9IsIntegerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPi
00000000004090fc	mov	x25, x0
0000000000409100	ldursb	w8, [x29, #-0x99]
0000000000409104	tbz	w8, #0x1f, 0x409110
0000000000409108	ldur	x0, [x29, #-0xb0]
000000000040910c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000409110	tbz	w25, #0x0, 0x409d98
0000000000409114	mov	w9, #0xaaab
0000000000409118	movk	w9, #0xaaaa, lsl #16
000000000040911c	umull	x8, w26, w9
0000000000409120	lsr	x8, x8, #33
0000000000409124	add	w8, w8, w8, lsl #1
0000000000409128	add	w21, w8, #0x1
000000000040912c	add	w23, w27, #0x1
0000000000409130	umull	x8, w28, w9
0000000000409134	lsr	x8, x8, #33
0000000000409138	add	w8, w8, w8, lsl #1
000000000040913c	sub	w20, w8, #0x1
0000000000409140	cmp	w23, #0x4
0000000000409144	b.lo	0x4091bc
0000000000409148	add	w8, w20, #0x1
000000000040914c	cmp	w8, w27
0000000000409150	b.ne	0x4091bc
0000000000409154	sub	x8, x29, #0xb0
0000000000409158	mov	x0, x24
000000000040915c	bl	__ZNK8nomToken7UnPrimeEv
0000000000409160	ldursb	w8, [x29, #-0x99]
0000000000409164	ldur	x9, [x29, #-0xb0]
0000000000409168	cmp	w8, #0x0
000000000040916c	sub	x8, x29, #0xb0
0000000000409170	csel	x0, x9, x8, lt
0000000000409174	bl	__ZN2cs10csStrToIntEPKc
0000000000409178	ldr	w8, [sp, #0x34]
000000000040917c	cmp	w0, w8
0000000000409180	b.le	0x409208
0000000000409184	add	x8, sp, #0xc0
0000000000409188	mov	x0, x24
000000000040918c	bl	__ZNK8nomToken7UnPrimeEv
0000000000409190	ldrsb	w8, [sp, #0xd7]
0000000000409194	ldr	x9, [sp, #0xc8]
0000000000409198	and	x10, x8, #0xff
000000000040919c	cmp	w8, #0x0
00000000004091a0	csel	x9, x9, x10, lt
00000000004091a4	cmp	x9, #0x1
00000000004091a8	cset	w22, hi
00000000004091ac	tbz	w8, #0x1f, 0x40920c
00000000004091b0	ldr	x0, [sp, #0xc0]
00000000004091b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004091b8	b	0x40920c
00000000004091bc	cbnz	w27, 0x409314
00000000004091c0	sub	x8, x29, #0xb0
00000000004091c4	mov	x0, x24
00000000004091c8	bl	__ZNK8nomToken7UnPrimeEv
00000000004091cc	ldursb	w8, [x29, #-0x99]
00000000004091d0	ldur	x9, [x29, #-0xb0]
00000000004091d4	cmp	w8, #0x0
00000000004091d8	sub	x8, x29, #0xb0
00000000004091dc	csel	x0, x9, x8, lt
00000000004091e0	bl	__ZN2cs10csStrToIntEPKc
00000000004091e4	mov	x25, x0
00000000004091e8	ldursb	w8, [x29, #-0x99]
00000000004091ec	tbz	w8, #0x1f, 0x4091f8
00000000004091f0	ldur	x0, [x29, #-0xb0]
00000000004091f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004091f8	ldr	w8, [sp, #0x44]
00000000004091fc	add	w8, w25, w8
0000000000409200	str	w8, [sp, #0x44]
0000000000409204	b	0x4093f4
0000000000409208	mov	w22, #0x0
000000000040920c	ldursb	w8, [x29, #-0x99]
0000000000409210	tbnz	w8, #0x1f, 0x40921c
0000000000409214	cbnz	w22, 0x409228
0000000000409218	b	0x409314
000000000040921c	ldur	x0, [x29, #-0xb0]
0000000000409220	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000409224	cbz	w22, 0x409314
0000000000409228	mov	w0, #0x3a0
000000000040922c	bl	0x889298 ; symbol stub for: __Znwm
0000000000409230	mov	x25, x0
0000000000409234	mov	x1, x24
0000000000409238	bl	__ZN10LigandNodeC1ERKS_
000000000040923c	add	x8, sp, #0xc0
0000000000409240	mov	x0, x24
0000000000409244	bl	__ZNK8nomToken7UnPrimeEv
0000000000409248	sub	x0, x29, #0xb0
000000000040924c	add	x1, sp, #0xc0
0000000000409250	add	x4, sp, #0xa0
0000000000409254	mov	x2, #0x0
0000000000409258	mov	w3, #0x1
000000000040925c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000409260	add	x22, x24, #0x18
0000000000409264	ldrsb	w8, [x24, #0x2f]
0000000000409268	tbz	w8, #0x1f, 0x409274
000000000040926c	ldr	x0, [x22]
0000000000409270	bl	0x889280 ; symbol stub for: __ZdlPv
; ... (truncated 1034 instructions)
```

### `Segment::MaybeMergeIsotope(LigandNode*, LigandNode*, bool)`

- **符号原名**：`__ZN7Segment17MaybeMergeIsotopeEP10LigandNodeS1_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1265 行

```asm
00000000003fc80c	stp	x28, x27, [sp, #-0x60]!
00000000003fc810	stp	x26, x25, [sp, #0x10]
00000000003fc814	stp	x24, x23, [sp, #0x20]
00000000003fc818	stp	x22, x21, [sp, #0x30]
00000000003fc81c	stp	x20, x19, [sp, #0x40]
00000000003fc820	stp	x29, x30, [sp, #0x50]
00000000003fc824	add	x29, sp, #0x50
00000000003fc828	sub	sp, sp, #0x1a0
00000000003fc82c	adrp	x8, 1448 ; 0x9a4000
00000000003fc830	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003fc834	ldr	x8, [x8]
00000000003fc838	stur	x8, [x29, #-0x68]
00000000003fc83c	cbz	x1, 0x3fd9e8
00000000003fc840	mov	x20, x1
00000000003fc844	ldp	x9, x8, [x1, #0x128]
00000000003fc848	sub	x8, x8, x9
00000000003fc84c	tst	x8, #0x7fffffff8
00000000003fc850	b.eq	0x3fd9e8
00000000003fc854	cmp	x2, #0x0
00000000003fc858	csel	x21, x20, x2, eq
00000000003fc85c	ldr	x23, [x21, #0x370]
00000000003fc860	stur	x23, [x29, #-0x98]
00000000003fc864	cbz	x23, 0x3fd9e8
00000000003fc868	mov	x22, x3
00000000003fc86c	mov	x19, x0
00000000003fc870	add	x27, sp, #0xf0
00000000003fc874	ldr	w8, [x23, #0x30]
00000000003fc878	cmp	w8, #0x1
00000000003fc87c	ccmp	w8, #0x7, #0x4, ne
00000000003fc880	b.ne	0x3fc8d0
00000000003fc884	ldrsb	w9, [x23, #0x2f]
00000000003fc888	tbnz	w9, #0x1f, 0x3fc89c
00000000003fc88c	cmp	w9, #0x1
00000000003fc890	b.ne	0x3fc8c0
00000000003fc894	ldrb	w9, [x23, #0x18]
00000000003fc898	b	0x3fc8b0
00000000003fc89c	ldr	x9, [x23, #0x20]
00000000003fc8a0	cmp	x9, #0x1
00000000003fc8a4	b.ne	0x3fc8c0
00000000003fc8a8	ldr	x9, [x23, #0x18]
00000000003fc8ac	ldrb	w9, [x9]
00000000003fc8b0	cmp	w9, #0x64
00000000003fc8b4	b.eq	0x3fc8d0
00000000003fc8b8	cmp	w9, #0x74
00000000003fc8bc	b.eq	0x3fc8d0
00000000003fc8c0	ldr	x23, [x23, #0x370]
00000000003fc8c4	stur	x23, [x29, #-0x98]
00000000003fc8c8	cbnz	x23, 0x3fc874
00000000003fc8cc	b	0x3fd9e8
00000000003fc8d0	cmp	w8, #0x4
00000000003fc8d4	b.ne	0x3fc900
00000000003fc8d8	ldr	w8, [x23, #0x34]
00000000003fc8dc	sub	w8, w8, #0x17
00000000003fc8e0	cmp	w8, #0x1
00000000003fc8e4	b.hi	0x3fc900
00000000003fc8e8	mov	x0, x23
00000000003fc8ec	mov	w1, #0x0
00000000003fc8f0	bl	__ZN7Segment18FindNextNonOrdinalEP10LigandNodeb
00000000003fc8f4	mov	x23, x0
00000000003fc8f8	stur	x0, [x29, #-0x98]
00000000003fc8fc	cbz	x0, 0x3fd9e8
00000000003fc900	ldr	w8, [x23, #0x30]
00000000003fc904	cmp	w8, #0x11
00000000003fc908	b.ne	0x3fc960
00000000003fc90c	ldr	w8, [x23, #0x34]
00000000003fc910	and	w8, w8, #0xfffffffe
00000000003fc914	cmp	w8, #0x1e
00000000003fc918	b.ne	0x3fc960
00000000003fc91c	ldr	x8, [x23]
00000000003fc920	ldr	x8, [x8, #0x20]
00000000003fc924	mov	x0, x23
00000000003fc928	blr	x8
00000000003fc92c	cmp	w0, #0x3
00000000003fc930	b.ne	0x3fc960
00000000003fc934	mov	x0, x23
00000000003fc938	mov	w1, #0x1
00000000003fc93c	bl	__ZNK8nomToken12FindAtomTypeEi
00000000003fc940	cmn	w0, #0x1
00000000003fc944	b.ne	0x3fc960
00000000003fc948	mov	x0, x23
00000000003fc94c	mov	w1, #0x0
00000000003fc950	bl	__ZN7Segment18FindNextNonOrdinalEP10LigandNodeb
00000000003fc954	mov	x23, x0
00000000003fc958	stur	x0, [x29, #-0x98]
00000000003fc95c	cbz	x0, 0x3fd9e8
00000000003fc960	ldr	w8, [x23, #0x30]
00000000003fc964	cmp	w8, #0x7
00000000003fc968	b.eq	0x3fc974
00000000003fc96c	cmp	w8, #0x1
00000000003fc970	b.ne	0x3fc9e8
00000000003fc974	ldr	x0, [x23, #0x378]
00000000003fc978	cbz	x0, 0x3fc9e8
00000000003fc97c	bl	__ZNK8nomToken16IsNumericOrdinalEv
00000000003fc980	cbz	w0, 0x3fc9e8
00000000003fc984	add	x0, x23, #0x18
00000000003fc988	ldrsb	w9, [x23, #0x2f]
00000000003fc98c	tbnz	w9, #0x1f, 0x3fc9a0
00000000003fc990	mov	x8, x0
00000000003fc994	cmp	w9, #0x1
00000000003fc998	b.eq	0x3fc9b0
00000000003fc99c	b	0x3fc9c4
00000000003fc9a0	ldr	x8, [x23, #0x20]
00000000003fc9a4	cmp	x8, #0x1
00000000003fc9a8	b.ne	0x3fc9c4
00000000003fc9ac	ldr	x8, [x0]
00000000003fc9b0	ldrb	w8, [x8]
00000000003fc9b4	cmp	w8, #0x64
00000000003fc9b8	b.ne	0x3fc9c4
00000000003fc9bc	mov	w8, #0x7e
00000000003fc9c0	b	0x3fc9d8
00000000003fc9c4	adrp	x1, 1315 ; 0x91f000
00000000003fc9c8	add	x1, x1, #0x9f1 ; literal pool for: "t"
00000000003fc9cc	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000003fc9d0	cbz	w0, 0x3fc9e8
00000000003fc9d4	mov	w8, #0x7f
00000000003fc9d8	mov	w9, #0x41
00000000003fc9dc	stp	w9, w8, [x23, #0x30]
00000000003fc9e0	mov	w8, #0x1
00000000003fc9e4	strb	w8, [x19, #0x30]
00000000003fc9e8	ldr	w8, [x23, #0x30]
00000000003fc9ec	cmp	w8, #0x41
00000000003fc9f0	b.ne	0x3fd9e8
00000000003fc9f4	ldr	x8, [x23, #0x378]
00000000003fc9f8	cbz	x8, 0x3fca28
00000000003fc9fc	ldr	w8, [x8, #0x30]
00000000003fca00	cmp	w8, #0x7
00000000003fca04	b.eq	0x3fca10
00000000003fca08	cmp	w8, #0x1
00000000003fca0c	b.ne	0x3fca28
00000000003fca10	ldr	w0, [x23, #0x38]
00000000003fca14	mov	x1, x23
00000000003fca18	mov	x2, x20
00000000003fca1c	mov	w3, #0x0
00000000003fca20	bl	__ZN7Segment17CheckPrevOrdinalsEiP10LigandNodeR8nomTokeni
00000000003fca24	cbz	w0, 0x3fd9e8
00000000003fca28	ldr	w8, [x23, #0x34]
00000000003fca2c	and	w8, w8, #0xfffffffe
00000000003fca30	cmp	w8, #0x7e
00000000003fca34	cset	w8, ne
00000000003fca38	orr	w22, w8, w22
00000000003fca3c	ldr	w8, [x20, #0x30]
00000000003fca40	cmp	w8, #0x28
00000000003fca44	b.hi	0x3fcac8
00000000003fca48	mov	w9, #0x1
00000000003fca4c	lsl	x8, x9, x8
00000000003fca50	mov	x9, #0x8
00000000003fca54	movk	x9, #0x100, lsl #16
00000000003fca58	movk	x9, #0x1a0, lsl #32
00000000003fca5c	tst	x8, x9
00000000003fca60	b.eq	0x3fcac8
00000000003fca64	mov	x0, x20
00000000003fca68	bl	__ZNK10LigandNode12HasAttachOutEv
00000000003fca6c	tbnz	w0, #0x0, 0x3fcadc
00000000003fca70	ldr	w8, [x20, #0x308]
00000000003fca74	cmn	w8, #0x1
00000000003fca78	b.ne	0x3fcadc
00000000003fca7c	ldr	x8, [x23, #0x378]
00000000003fca80	cbz	x8, 0x3fca98
00000000003fca84	ldr	w8, [x8, #0x30]
00000000003fca88	cmp	w8, #0x1
00000000003fca8c	b.eq	0x3fcadc
00000000003fca90	cmp	w8, #0x7
00000000003fca94	b.eq	0x3fcadc
00000000003fca98	sub	x2, x29, #0x98
00000000003fca9c	mov	x0, x19
00000000003fcaa0	mov	x1, x20
00000000003fcaa4	mov	w3, #0x0
00000000003fcaa8	bl	__ZN7Segment14StashAmbigPostEP10LigandNodePS1_i
00000000003fcaac	tbz	w0, #0x0, 0x3fcad8
00000000003fcab0	mov	x0, x19
00000000003fcab4	mov	x1, x20
00000000003fcab8	mov	x2, x21
00000000003fcabc	mov	x3, x22
00000000003fcac0	bl	__ZN7Segment17MaybeMergeIsotopeEP10LigandNodeS1_b
00000000003fcac4	b	0x3fd9e8
00000000003fcac8	ldr	w8, [x20, #0x34]
00000000003fcacc	cmp	w8, #0x47
00000000003fcad0	b.eq	0x3fca64
00000000003fcad4	b	0x3fcadc
00000000003fcad8	ldur	x23, [x29, #-0x98]
00000000003fcadc	ldr	x8, [x23, #0x378]
00000000003fcae0	cbz	x8, 0x3fcb50
00000000003fcae4	tbnz	w22, #0x0, 0x3fcafc
00000000003fcae8	ldr	w9, [x8, #0x30]
00000000003fcaec	cmp	w9, #0x1
00000000003fcaf0	b.eq	0x3fcafc
00000000003fcaf4	cmp	w9, #0x7
00000000003fcaf8	b.ne	0x3fcc20
00000000003fcafc	add	x9, x20, #0x1d1
00000000003fcb00	str	x9, [sp, #0x18]
00000000003fcb04	ldrb	w9, [x20, #0x1d1]
00000000003fcb08	str	w9, [sp, #0x14]
00000000003fcb0c	strb	wzr, [x20, #0x1d1]
00000000003fcb10	ldr	w9, [x23, #0x34]
00000000003fcb14	and	w9, w9, #0xfffffffe
00000000003fcb18	cmp	w9, #0x7e
00000000003fcb1c	b.eq	0x3fcc4c
00000000003fcb20	ldr	w8, [x8, #0x30]
00000000003fcb24	cmp	w8, #0x7
00000000003fcb28	b.eq	0x3fcb34
00000000003fcb2c	cmp	w8, #0x1
00000000003fcb30	b.ne	0x3fcb78
00000000003fcb34	ldr	w8, [x20, #0x30]
00000000003fcb38	cmp	w8, #0xe
00000000003fcb3c	b.eq	0x3fd9dc
00000000003fcb40	ldr	w8, [x20, #0x34]
00000000003fcb44	cmp	w8, #0x11
00000000003fcb48	b.ne	0x3fcb78
00000000003fcb4c	b	0x3fd9dc
00000000003fcb50	tbz	w22, #0x0, 0x3fcc20
00000000003fcb54	add	x8, x20, #0x1d1
00000000003fcb58	str	x8, [sp, #0x18]
00000000003fcb5c	ldrb	w8, [x20, #0x1d1]
00000000003fcb60	str	w8, [sp, #0x14]
00000000003fcb64	strb	wzr, [x20, #0x1d1]
00000000003fcb68	ldr	w8, [x23, #0x34]
00000000003fcb6c	and	w8, w8, #0xfffffffe
00000000003fcb70	cmp	w8, #0x7e
00000000003fcb74	b.eq	0x3fcc4c
00000000003fcb78	str	w22, [sp, #0x4]
00000000003fcb7c	ldp	x9, x8, [x20, #0x128]
00000000003fcb80	sub	x8, x8, x9
00000000003fcb84	lsr	x8, x8, #3
00000000003fcb88	cmp	w8, #0x1
00000000003fcb8c	b.lt	0x3fceb0
00000000003fcb90	mov	x24, #0x0
00000000003fcb94	mov	w22, #0x0
00000000003fcb98	add	x23, x20, #0x48
00000000003fcb9c	ldr	x8, [x23]
00000000003fcba0	ldr	x8, [x8, #0x130]
00000000003fcba4	mov	x0, x23
00000000003fcba8	blr	x8
00000000003fcbac	cmp	x24, w0, sxtw
00000000003fcbb0	b.ge	0x3fcbc4
00000000003fcbb4	ldr	x8, [x20, #0x128]
00000000003fcbb8	ldr	x8, [x8, x24, lsl #3]
00000000003fcbbc	ldr	w25, [x8, #0x14]
00000000003fcbc0	b	0x3fcbc8
00000000003fcbc4	mov	w25, #0x0
00000000003fcbc8	ldur	x26, [x29, #-0x98]
00000000003fcbcc	mov	x0, x26
00000000003fcbd0	ldr	x8, [x0, #0x48]!
00000000003fcbd4	ldr	x8, [x8, #0x130]
00000000003fcbd8	blr	x8
00000000003fcbdc	cmp	w0, #0x1
00000000003fcbe0	b.lt	0x3fcbf4
00000000003fcbe4	ldr	x8, [x26, #0x128]
00000000003fcbe8	ldr	x8, [x8]
00000000003fcbec	ldr	w8, [x8, #0x14]
00000000003fcbf0	b	0x3fcbf8
; ... (truncated 1015 instructions)
```

### `Segment::MakeBenzos()`

- **符号原名**：`__ZN7Segment10MakeBenzosEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1225 行

```asm
000000000040b520	sub	sp, sp, #0x1d0
000000000040b524	stp	x28, x27, [sp, #0x170]
000000000040b528	stp	x26, x25, [sp, #0x180]
000000000040b52c	stp	x24, x23, [sp, #0x190]
000000000040b530	stp	x22, x21, [sp, #0x1a0]
000000000040b534	stp	x20, x19, [sp, #0x1b0]
000000000040b538	stp	x29, x30, [sp, #0x1c0]
000000000040b53c	add	x29, sp, #0x1c0
000000000040b540	adrp	x8, 1433 ; 0x9a4000
000000000040b544	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000040b548	ldr	x8, [x8]
000000000040b54c	stur	x8, [x29, #-0x60]
000000000040b550	ldr	x20, [x0, #0x8]
000000000040b554	cbz	x20, 0x40c648
000000000040b558	sub	x8, x29, #0xb0
000000000040b55c	add	x9, x8, #0x18
000000000040b560	str	x9, [sp, #0x30]
000000000040b564	add	x9, sp, #0xd8
000000000040b568	add	x11, x9, #0x18
000000000040b56c	add	x10, sp, #0x58
000000000040b570	add	x10, x10, #0x10
000000000040b574	stp	x10, x11, [sp, #0x10]
000000000040b578	add	x10, x8, #0x10
000000000040b57c	add	x8, x9, #0x10
000000000040b580	stp	x10, x8, [sp]
000000000040b584	mov	w19, #0x1
000000000040b588	adrp	x8, 1468 ; 0x9c7000
000000000040b58c	add	x8, x8, #0x8d8
000000000040b590	add	x8, x8, #0x10
000000000040b594	str	x8, [sp, #0x28]
000000000040b598	adrp	x8, 1464 ; 0x9c3000
000000000040b59c	add	x8, x8, #0xe10
000000000040b5a0	add	x8, x8, #0x10
000000000040b5a4	str	x8, [sp, #0x20]
000000000040b5a8	adrp	x26, 1370 ; 0x965000
000000000040b5ac	add	x26, x26, #0xe1b
000000000040b5b0	str	x0, [sp, #0x38]
000000000040b5b4	ldr	x27, [x20, #0x370]
000000000040b5b8	cbz	x27, 0x40c648
000000000040b5bc	ldr	w8, [x20, #0x30]
000000000040b5c0	cmp	w8, #0x2d
000000000040b5c4	b.ne	0x40bb2c
000000000040b5c8	mov	w21, #0x0
000000000040b5cc	mov	w25, #0x1
000000000040b5d0	ldr	w8, [x27, #0x30]
000000000040b5d4	mov	w24, #0x1
000000000040b5d8	sub	w9, w8, #0x1
000000000040b5dc	cmp	w9, #0x7
000000000040b5e0	b.hi	0x40b60c
000000000040b5e4	adr	x10, #16
000000000040b5e8	ldrb	w11, [x26, x9]
000000000040b5ec	add	x10, x10, x11, lsl #2
000000000040b5f0	br	x10
000000000040b5f4	add	x0, x27, #0x18
000000000040b5f8	mov	x1, #0x0
000000000040b5fc	bl	__ZN2cs9IsIntegerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPi
000000000040b600	and	w25, w0, w25
000000000040b604	ldr	w8, [x27, #0x30]
000000000040b608	b	0x40b62c
000000000040b60c	cmp	w8, #0x2b
000000000040b610	b.eq	0x40b62c
000000000040b614	b	0x40b644
000000000040b618	ldr	w8, [x27, #0x34]
000000000040b61c	sub	w8, w8, #0x40
000000000040b620	cmn	w8, #0x2
000000000040b624	b.hs	0x40b82c
000000000040b628	mov	w8, #0x6
000000000040b62c	cmp	w8, #0x8
000000000040b630	cset	w8, eq
000000000040b634	orr	w21, w8, w21
000000000040b638	ldr	x27, [x27, #0x370]
000000000040b63c	cbnz	x27, 0x40b5d0
000000000040b640	mov	w24, #0x0
000000000040b644	mov	x8, x27
000000000040b648	mov	x23, x8
000000000040b64c	cbz	x8, 0x40b674
000000000040b650	ldr	x8, [x23, #0x370]
000000000040b654	cbz	x8, 0x40b674
000000000040b658	ldr	w9, [x8, #0x30]
000000000040b65c	cmp	w9, #0x4
000000000040b660	b.ne	0x40b674
000000000040b664	ldr	w9, [x8, #0x34]
000000000040b668	sub	w9, w9, #0x17
000000000040b66c	cmp	w9, #0x2
000000000040b670	b.lo	0x40b648
000000000040b674	cbz	x27, 0x40b724
000000000040b678	ldr	x10, [x27, #0x378]
000000000040b67c	cbz	x10, 0x40b6e8
000000000040b680	mov	w8, #0x0
000000000040b684	mov	x9, x27
000000000040b688	ldr	w11, [x10, #0x30]
000000000040b68c	cmp	w11, #0x8
000000000040b690	b.ne	0x40b6f0
000000000040b694	ldr	w11, [x10, #0x38]
000000000040b698	add	w8, w11, w8
000000000040b69c	ldr	x12, [x10, #0x378]
000000000040b6a0	cbz	x12, 0x40b6d8
000000000040b6a4	ldr	w9, [x12, #0x30]
000000000040b6a8	cmp	w9, #0x6
000000000040b6ac	b.ne	0x40b6d8
000000000040b6b0	ldr	w9, [x12, #0x34]
000000000040b6b4	sub	w13, w9, #0x40
000000000040b6b8	mov	x9, x10
000000000040b6bc	cmn	w13, #0x3
000000000040b6c0	b.hi	0x40b6dc
000000000040b6c4	ldr	w9, [x12, #0x40]
000000000040b6c8	sub	w9, w9, #0x1
000000000040b6cc	madd	w8, w9, w11, w8
000000000040b6d0	mov	x9, x12
000000000040b6d4	b	0x40b6dc
000000000040b6d8	mov	x9, x10
000000000040b6dc	ldr	x10, [x9, #0x378]
000000000040b6e0	cbnz	x10, 0x40b688
000000000040b6e4	b	0x40b6f0
000000000040b6e8	mov	w8, #0x0
000000000040b6ec	mov	x9, x27
000000000040b6f0	ldr	x10, [x9, #0x378]
000000000040b6f4	cbz	x10, 0x40b7c0
000000000040b6f8	mov	x22, x10
000000000040b6fc	ldr	w10, [x10, #0x30]
000000000040b700	cmp	w10, #0x7
000000000040b704	ccmp	w10, #0x1, #0x4, ne
000000000040b708	ccmp	w8, #0x0, #0x4, eq
000000000040b70c	b.eq	0x40b7c0
000000000040b710	sub	w8, w8, #0x1
000000000040b714	ldr	x10, [x22, #0x378]
000000000040b718	mov	x9, x22
000000000040b71c	cbnz	x10, 0x40b6f8
000000000040b720	cbz	w8, 0x40b728
000000000040b724	mov	x22, #0x0
000000000040b728	cbz	x23, 0x40b738
000000000040b72c	ldr	x8, [x20, #0x370]
000000000040b730	cmp	x22, x8
000000000040b734	b.eq	0x40b7cc
000000000040b738	and	w8, w25, w24
000000000040b73c	tbz	w8, #0x0, 0x40b7b8
000000000040b740	cmp	x27, x23
000000000040b744	sub	x24, x29, #0x70
000000000040b748	b.ne	0x40b918
000000000040b74c	cbz	x22, 0x40b918
000000000040b750	ldr	x0, [x22, #0x378]
000000000040b754	cbz	x0, 0x40b918
000000000040b758	ldr	x8, [x0, #0x378]
000000000040b75c	cbz	x8, 0x40b918
000000000040b760	ldr	x8, [x8, #0x378]
000000000040b764	cmp	x8, x20
000000000040b768	b.ne	0x40b918
000000000040b76c	add	x8, sp, #0x70
000000000040b770	bl	__ZNK8nomToken7UnPrimeEv
000000000040b774	add	x0, sp, #0x70
000000000040b778	mov	x1, #0x0
000000000040b77c	bl	__ZN2cs9IsIntegerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPi
000000000040b780	cbz	w0, 0x40b8f4
000000000040b784	ldr	x8, [x22, #0x378]
000000000040b788	ldr	x0, [x8, #0x378]
000000000040b78c	sub	x8, x29, #0xb0
000000000040b790	bl	__ZNK8nomToken7UnPrimeEv
000000000040b794	sub	x0, x29, #0xb0
000000000040b798	mov	x1, #0x0
000000000040b79c	bl	__ZN2cs9IsIntegerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPi
000000000040b7a0	mov	x25, x0
000000000040b7a4	ldursb	w8, [x29, #-0x99]
000000000040b7a8	tbz	w8, #0x1f, 0x40b8f8
000000000040b7ac	ldur	x0, [x29, #-0xb0]
000000000040b7b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000040b7b4	b	0x40b8f8
000000000040b7b8	sub	x24, x29, #0x70
000000000040b7bc	b	0x40b994
000000000040b7c0	mov	x22, x9
000000000040b7c4	cbnz	w8, 0x40b724
000000000040b7c8	b	0x40b728
000000000040b7cc	ldr	x8, [x23, #0x370]
000000000040b7d0	cbz	x8, 0x40b844
000000000040b7d4	ldr	w9, [x8, #0x30]
000000000040b7d8	cmp	w9, #0x28
000000000040b7dc	b.hi	0x40b8e4
000000000040b7e0	lsl	x10, x19, x9
000000000040b7e4	mov	x11, #0x8
000000000040b7e8	movk	x11, #0x100, lsl #16
000000000040b7ec	movk	x11, #0x1a0, lsl #32
000000000040b7f0	tst	x10, x11
000000000040b7f4	b.eq	0x40b834
000000000040b7f8	ldr	w8, [x8, #0x34]
000000000040b7fc	cmp	w8, #0x46
000000000040b800	b.eq	0x40b844
000000000040b804	mov	x0, x27
000000000040b808	bl	__ZNK8nomToken8NumRingsEv
000000000040b80c	cmp	w0, #0x2
000000000040b810	b.lt	0x40b738
000000000040b814	ldr	x8, [x23, #0x370]
000000000040b818	cbz	x8, 0x40b738
000000000040b81c	ldr	w8, [x8, #0x30]
000000000040b820	cmp	w8, #0x4
000000000040b824	b.ne	0x40b738
000000000040b828	b	0x40b844
000000000040b82c	mov	w24, #0x1
000000000040b830	b	0x40b644
000000000040b834	lsl	x9, x19, x9
000000000040b838	mov	w10, #0x82
000000000040b83c	tst	x9, x10
000000000040b840	b.eq	0x40b8e4
000000000040b844	ldr	x0, [x20, #0x378]
000000000040b848	cbz	x0, 0x40b738
000000000040b84c	ldr	w8, [x0, #0x30]
000000000040b850	cmp	w8, #0x7
000000000040b854	ccmp	w8, #0x1, #0x4, ne
000000000040b858	b.ne	0x40b738
000000000040b85c	add	x8, sp, #0x70
000000000040b860	bl	__ZNK8nomToken7UnPrimeEv
000000000040b864	add	x0, sp, #0x70
000000000040b868	mov	x1, #0x0
000000000040b86c	bl	__ZN2cs9IsIntegerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPi
000000000040b870	cbz	w0, 0x40b8bc
000000000040b874	ldr	x8, [x20, #0x378]
000000000040b878	ldr	x0, [x8, #0x378]
000000000040b87c	cbz	x0, 0x40b8bc
000000000040b880	ldr	w8, [x0, #0x30]
000000000040b884	cmp	w8, #0x7
000000000040b888	ccmp	w8, #0x1, #0x4, ne
000000000040b88c	b.ne	0x40b8bc
000000000040b890	sub	x8, x29, #0xb0
000000000040b894	bl	__ZNK8nomToken7UnPrimeEv
000000000040b898	sub	x0, x29, #0xb0
000000000040b89c	mov	x1, #0x0
000000000040b8a0	bl	__ZN2cs9IsIntegerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPi
000000000040b8a4	mov	x28, x0
000000000040b8a8	ldursb	w8, [x29, #-0x99]
000000000040b8ac	tbz	w8, #0x1f, 0x40b8c0
000000000040b8b0	ldur	x0, [x29, #-0xb0]
000000000040b8b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000040b8b8	b	0x40b8c0
000000000040b8bc	mov	w28, #0x0
000000000040b8c0	ldrsb	w8, [sp, #0x87]
000000000040b8c4	tbnz	w8, #0x1f, 0x40b8d0
000000000040b8c8	cbz	w28, 0x40b738
000000000040b8cc	b	0x40b8dc
000000000040b8d0	ldr	x0, [sp, #0x70]
000000000040b8d4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000040b8d8	cbz	w28, 0x40b738
000000000040b8dc	ldr	x22, [sp, #0x38]
000000000040b8e0	b	0x40ba38
000000000040b8e4	ldr	w9, [x8, #0x34]
000000000040b8e8	cmp	w9, #0x47
000000000040b8ec	b.eq	0x40b7f8
000000000040b8f0	b	0x40b804
000000000040b8f4	mov	w25, #0x0
000000000040b8f8	ldrsb	w8, [sp, #0x87]
000000000040b8fc	tbnz	w8, #0x1f, 0x40b90c
000000000040b900	tbz	w25, #0x0, 0x40b918
000000000040b904	ldr	x22, [sp, #0x38]
; ... (truncated 975 instructions)
```

### `Segment::ExpandPrefixes()`

- **符号原名**：`__ZN7Segment14ExpandPrefixesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1180 行

```asm
00000000004273a0	sub	sp, sp, #0x190
00000000004273a4	stp	x28, x27, [sp, #0x130]
00000000004273a8	stp	x26, x25, [sp, #0x140]
00000000004273ac	stp	x24, x23, [sp, #0x150]
00000000004273b0	stp	x22, x21, [sp, #0x160]
00000000004273b4	stp	x20, x19, [sp, #0x170]
00000000004273b8	stp	x29, x30, [sp, #0x180]
00000000004273bc	add	x29, sp, #0x180
00000000004273c0	ldr	x20, [x0, #0x8]
00000000004273c4	cbz	x20, 0x4282bc
00000000004273c8	mov	x19, x0
00000000004273cc	ldr	w8, [x20, #0x30]
00000000004273d0	cmp	w8, #0x3
00000000004273d4	b.ne	0x427468
00000000004273d8	ldr	w8, [x20, #0x34]
00000000004273dc	cmp	w8, #0x49
00000000004273e0	b.ne	0x427468
00000000004273e4	ldr	x1, [x20, #0x378]
00000000004273e8	cbz	x1, 0x427468
00000000004273ec	ldr	w8, [x1, #0x30]
00000000004273f0	cmp	w8, #0x6
00000000004273f4	b.ne	0x427468
00000000004273f8	ldr	w8, [x1, #0x34]
00000000004273fc	sub	w8, w8, #0x40
0000000000427400	cmn	w8, #0x3
0000000000427404	b.hi	0x427468
0000000000427408	ldr	w8, [x20, #0x38]
000000000042740c	cmp	w8, #0x1
0000000000427410	b.ne	0x427468
0000000000427414	ldrb	w8, [x20, #0x3c]
0000000000427418	cbnz	w8, 0x427468
000000000042741c	ldr	x8, [x1, #0x378]
0000000000427420	cbz	x8, 0x427454
0000000000427424	ldr	w8, [x8, #0x30]
0000000000427428	cmp	w8, #0x7
000000000042742c	ccmp	w8, #0x1, #0x4, ne
0000000000427430	b.ne	0x427454
0000000000427434	mov	x0, x1
0000000000427438	mov	w1, #0x1
000000000042743c	mov	w2, #0x0
0000000000427440	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
0000000000427444	ldr	x1, [x20, #0x378]
0000000000427448	ldr	w8, [x1, #0x40]
000000000042744c	cmp	w0, w8
0000000000427450	b.lt	0x427468
0000000000427454	ldr	w8, [x1, #0x40]
0000000000427458	str	w8, [x20, #0x38]
000000000042745c	mov	x0, x19
0000000000427460	mov	w2, #0x1
0000000000427464	bl	__ZN7Segment10DeleteNodeEP10LigandNodeb
0000000000427468	ldr	x20, [x20, #0x370]
000000000042746c	cbnz	x20, 0x4273cc
0000000000427470	ldr	x1, [x19, #0x8]
0000000000427474	stur	x1, [x29, #-0x60]
0000000000427478	cbz	x1, 0x4282bc
000000000042747c	add	x8, sp, #0x88
0000000000427480	add	x9, x8, #0x18
0000000000427484	add	x8, sp, #0x50
0000000000427488	add	x20, x8, #0x18
000000000042748c	add	x8, sp, #0xc0
0000000000427490	add	x8, x8, #0x8
0000000000427494	stp	x9, x8, [sp, #0x20]
0000000000427498	mov	w23, #0x1
000000000042749c	adrp	x8, 1440 ; 0x9c7000
00000000004274a0	add	x8, x8, #0x8d8
00000000004274a4	add	x8, x8, #0x10
00000000004274a8	str	x8, [sp, #0x10]
00000000004274ac	adrp	x28, 1436 ; 0x9c3000
00000000004274b0	add	x28, x28, #0xe10
00000000004274b4	add	x8, x28, #0x10
00000000004274b8	str	x8, [sp, #0x18]
00000000004274bc	ldr	x21, [x1, #0x370]
00000000004274c0	cbz	x21, 0x4282bc
00000000004274c4	ldr	w8, [x21, #0x30]
00000000004274c8	cmp	w8, #0x6
00000000004274cc	cset	w24, eq
00000000004274d0	b.ne	0x4274f4
00000000004274d4	mov	x1, x21
00000000004274d8	ldr	x21, [x21, #0x370]
00000000004274dc	cbz	x21, 0x4274f0
00000000004274e0	ldr	w8, [x21, #0x30]
00000000004274e4	cmp	w8, #0x6
00000000004274e8	cset	w24, eq
00000000004274ec	b.eq	0x4274d4
00000000004274f0	stur	x1, [x29, #-0x60]
00000000004274f4	ldr	w8, [x1, #0x30]
00000000004274f8	cmp	w8, #0x6
00000000004274fc	b.ne	0x42755c
0000000000427500	ldr	w8, [x1, #0x34]
0000000000427504	cmp	w8, #0x3f
0000000000427508	b.eq	0x42755c
000000000042750c	cmp	w8, #0x13
0000000000427510	b.ne	0x427564
0000000000427514	ldr	w8, [x1, #0x40]
0000000000427518	cmp	w8, #0x1
000000000042751c	mov	x25, #0x8
0000000000427520	movk	x25, #0x100, lsl #16
0000000000427524	movk	x25, #0x1a0, lsl #32
0000000000427528	b.gt	0x427550
000000000042752c	ldr	x8, [x1, #0x378]
0000000000427530	cbz	x8, 0x427550
0000000000427534	ldr	w9, [x8, #0x30]
0000000000427538	cmp	w9, #0x6
000000000042753c	b.ne	0x427630
0000000000427540	ldr	w8, [x8, #0x34]
0000000000427544	sub	w8, w8, #0x40
0000000000427548	cmn	w8, #0x2
000000000042754c	b.hs	0x427630
0000000000427550	cmp	x21, #0x0
0000000000427554	cset	w22, ne
0000000000427558	b	0x427620
000000000042755c	stur	x21, [x29, #-0x60]
0000000000427560	b	0x4281fc
0000000000427564	cmp	x21, #0x0
0000000000427568	cset	w22, ne
000000000042756c	cmp	w8, #0x3e
0000000000427570	mov	x25, #0x8
0000000000427574	movk	x25, #0x100, lsl #16
0000000000427578	movk	x25, #0x1a0, lsl #32
000000000042757c	b.ne	0x427620
0000000000427580	cbz	x21, 0x427620
0000000000427584	ldr	w8, [x21, #0x30]
0000000000427588	cmp	w8, #0x28
000000000042758c	lsl	x8, x23, x8
0000000000427590	and	x8, x8, x25
0000000000427594	ccmp	x8, #0x0, #0x4, ls
0000000000427598	b.eq	0x427610
000000000042759c	ldr	x8, [x21]
00000000004275a0	ldr	x8, [x8, #0x20]
00000000004275a4	mov	x0, x21
00000000004275a8	blr	x8
00000000004275ac	cmp	w0, #0x1
00000000004275b0	b.ne	0x42761c
00000000004275b4	mov	w22, #0x1
00000000004275b8	mov	x0, x21
00000000004275bc	mov	w1, #0x0
00000000004275c0	mov	x2, #0x0
00000000004275c4	mov	w3, #0x1
00000000004275c8	bl	__ZNK8nomToken17TotalFreeValencesEbP5ccSeti
00000000004275cc	cbnz	w0, 0x427620
00000000004275d0	mov	w8, #0xd
00000000004275d4	str	w8, [x21, #0x30]
00000000004275d8	stur	x21, [x29, #-0x60]
00000000004275dc	ldr	x1, [x21, #0x378]
00000000004275e0	mov	x0, x19
00000000004275e4	mov	w2, #0x1
00000000004275e8	bl	__ZN7Segment10DeleteNodeEP10LigandNodeb
00000000004275ec	ldur	x21, [x29, #-0x60]
00000000004275f0	ldr	x8, [x21, #0x378]
00000000004275f4	cbz	x8, 0x4281fc
00000000004275f8	ldr	w9, [x8, #0x30]
00000000004275fc	cmp	w9, #0x6
0000000000427600	b.ne	0x4281fc
0000000000427604	ldr	w9, [x8, #0x34]
0000000000427608	sub	w9, w9, #0x40
000000000042760c	b	0x428298
0000000000427610	ldr	w8, [x21, #0x34]
0000000000427614	cmp	w8, #0x47
0000000000427618	b.eq	0x42759c
000000000042761c	mov	w22, #0x1
0000000000427620	ldur	x1, [x29, #-0x60]
0000000000427624	ldr	w8, [x1, #0x34]
0000000000427628	cmp	w8, #0x3e
000000000042762c	b.ne	0x427644
0000000000427630	mov	x0, x19
0000000000427634	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
0000000000427638	mov	x21, x0
000000000042763c	stur	x0, [x29, #-0x60]
0000000000427640	b	0x4281fc
0000000000427644	cbz	w22, 0x427684
0000000000427648	ldr	w8, [x21, #0x30]
000000000042764c	cmp	w8, #0x3b
0000000000427650	b.hi	0x427684
0000000000427654	lsl	x8, x23, x8
0000000000427658	mov	x9, #0x110
000000000042765c	movk	x9, #0x2, lsl #16
0000000000427660	movk	x9, #0x800, lsl #48
0000000000427664	tst	x8, x9
0000000000427668	b.eq	0x427684
000000000042766c	mov	x25, #0x8
0000000000427670	movk	x25, #0x100, lsl #16
0000000000427674	movk	x25, #0x1a0, lsl #32
0000000000427678	str	xzr, [sp, #0x8]
000000000042767c	ldr	x22, [x21, #0x370]
0000000000427680	b	0x427810
0000000000427684	mov	x0, x21
0000000000427688	bl	__ZN7Segment19FindStartOfNextRootEP10LigandNode
000000000042768c	mov	x8, x0
0000000000427690	cbz	x0, 0x4276e4
0000000000427694	mov	x22, x8
0000000000427698	ldr	x8, [x8, #0x378]
000000000042769c	cbz	x8, 0x427778
00000000004276a0	ldr	w9, [x8, #0x30]
00000000004276a4	cmp	w9, #0x15
00000000004276a8	b.ne	0x4276bc
00000000004276ac	ldr	w10, [x8, #0x34]
00000000004276b0	cmp	w10, #0xc
00000000004276b4	b.eq	0x427694
00000000004276b8	b	0x42774c
00000000004276bc	cmp	w9, #0x28
00000000004276c0	b.hi	0x42774c
00000000004276c4	lsl	x10, x23, x9
00000000004276c8	tst	x10, x25
00000000004276cc	b.eq	0x427744
00000000004276d0	ldr	w8, [x8, #0x34]
00000000004276d4	cmp	w8, #0x24
00000000004276d8	ccmp	w9, #0x18, #0x4, ne
00000000004276dc	b.eq	0x427764
00000000004276e0	b	0x427778
00000000004276e4	mov	x0, x21
00000000004276e8	mov	w1, #0x15
00000000004276ec	mov	w2, #0xc
00000000004276f0	bl	__ZN7Segment18FindNextTypedChunkEP10LigandNodeii
00000000004276f4	cbz	x0, 0x427774
00000000004276f8	mov	x0, x21
00000000004276fc	mov	w1, #0x15
0000000000427700	mov	w2, #0xc
0000000000427704	bl	__ZN7Segment18FindNextTypedChunkEP10LigandNodeii
0000000000427708	mov	x22, x0
000000000042770c	ldr	x9, [x0, #0x378]
0000000000427710	cbz	x9, 0x427778
0000000000427714	ldr	w8, [x9, #0x30]
0000000000427718	cmp	w8, #0x28
000000000042771c	b.hi	0x4279c0
0000000000427720	lsl	x10, x23, x8
0000000000427724	tst	x10, x25
0000000000427728	b.eq	0x42776c
000000000042772c	ldr	w9, [x9, #0x34]
0000000000427730	cmp	w9, #0x24
0000000000427734	b.eq	0x427774
0000000000427738	cmp	w8, #0x18
000000000042773c	b.ne	0x427778
0000000000427740	b	0x427774
0000000000427744	cmp	x9, #0x11
0000000000427748	b.eq	0x427764
000000000042774c	ldr	w10, [x8, #0x34]
0000000000427750	cmp	w10, #0x47
0000000000427754	ccmp	w9, #0x5, #0x4, ne
0000000000427758	b.eq	0x4276d0
000000000042775c	cmp	w9, #0x18
0000000000427760	b.ne	0x427778
0000000000427764	mov	x22, x0
0000000000427768	b	0x427778
000000000042776c	cmp	x8, #0x11
0000000000427770	b.ne	0x4279c0
0000000000427774	mov	x22, #0x0
0000000000427778	mov	x25, #0x8
000000000042777c	movk	x25, #0x100, lsl #16
0000000000427780	movk	x25, #0x1a0, lsl #32
0000000000427784	mov	x0, x21
; ... (truncated 930 instructions)
```

### `Segment::FixPrimes()`

- **符号原名**：`__ZN7Segment9FixPrimesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1155 行

```asm
00000000003ffa90	sub	sp, sp, #0xe0
00000000003ffa94	stp	x28, x27, [sp, #0x80]
00000000003ffa98	stp	x26, x25, [sp, #0x90]
00000000003ffa9c	stp	x24, x23, [sp, #0xa0]
00000000003ffaa0	stp	x22, x21, [sp, #0xb0]
00000000003ffaa4	stp	x20, x19, [sp, #0xc0]
00000000003ffaa8	stp	x29, x30, [sp, #0xd0]
00000000003ffaac	add	x29, sp, #0xd0
00000000003ffab0	mov	x19, x0
00000000003ffab4	adrp	x1, 1302 ; 0x915000
00000000003ffab8	add	x1, x1, #0x4b1 ; literal pool for: "'"
00000000003ffabc	add	x0, sp, #0x68
00000000003ffac0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ffac4	str	x19, [sp, #0x8]
00000000003ffac8	ldr	x8, [x19, #0x8]
00000000003ffacc	cbz	x8, 0x400b5c
00000000003ffad0	mov	w20, #0x0
00000000003ffad4	mov	x23, #0x0
00000000003ffad8	ldrb	w9, [sp, #0x7f]
00000000003ffadc	sxtb	w10, w9
00000000003ffae0	cmp	w10, #0x0
00000000003ffae4	ldp	x11, x10, [sp, #0x68]
00000000003ffae8	csel	x22, x10, x9, lt
00000000003ffaec	add	x9, sp, #0x68
00000000003ffaf0	csel	x25, x11, x9, lt
00000000003ffaf4	mov	x24, x8
00000000003ffaf8	ldr	w28, [x8, #0x30]
00000000003ffafc	cmp	w28, #0x2b
00000000003ffb00	mov	w8, #0x1
00000000003ffb04	lsl	x8, x8, x28
00000000003ffb08	mov	x9, #0x82
00000000003ffb0c	movk	x9, #0x800, lsl #32
00000000003ffb10	and	x8, x8, x9
00000000003ffb14	ccmp	x8, #0x0, #0x4, ls
00000000003ffb18	b.eq	0x3ffbcc
00000000003ffb1c	add	x19, x24, #0x18
00000000003ffb20	ldrsb	w8, [x24, #0x2f]
00000000003ffb24	tbnz	w8, #0x1f, 0x3ffb3c
00000000003ffb28	and	x8, x8, #0xff
00000000003ffb2c	cmp	x22, x8
00000000003ffb30	b.hs	0x3ffbcc
00000000003ffb34	cbnz	x22, 0x3ffb50
00000000003ffb38	b	0x3ffbb8
00000000003ffb3c	ldr	x8, [x24, #0x20]
00000000003ffb40	cmp	x8, x22
00000000003ffb44	b.ls	0x3ffbcc
00000000003ffb48	ldr	x19, [x19]
00000000003ffb4c	cbz	x22, 0x3ffbb8
00000000003ffb50	cmp	x8, x22
00000000003ffb54	b.lt	0x3ffbcc
00000000003ffb58	add	x21, x19, x8
00000000003ffb5c	ldrsb	w26, [x25]
00000000003ffb60	mov	x0, x19
00000000003ffb64	sub	x8, x8, x22
00000000003ffb68	adds	x2, x8, #0x1
00000000003ffb6c	b.hs	0x3ffbcc
00000000003ffb70	mov	x1, x26
00000000003ffb74	bl	0x889670 ; symbol stub for: _memchr
00000000003ffb78	cbz	x0, 0x3ffbcc
00000000003ffb7c	mov	x27, x0
00000000003ffb80	mov	x1, x25
00000000003ffb84	mov	x2, x22
00000000003ffb88	bl	0x88967c ; symbol stub for: _memcmp
00000000003ffb8c	cbz	w0, 0x3ffba4
00000000003ffb90	add	x0, x27, #0x1
00000000003ffb94	sub	x8, x21, x0
00000000003ffb98	cmp	x8, x22
00000000003ffb9c	b.ge	0x3ffb64
00000000003ffba0	b	0x3ffbcc
00000000003ffba4	cmp	x27, x21
00000000003ffba8	b.eq	0x3ffbcc
00000000003ffbac	sub	x8, x27, x19
00000000003ffbb0	cmn	x8, #0x1
00000000003ffbb4	b.eq	0x3ffbcc
00000000003ffbb8	add	w20, w20, #0x1
00000000003ffbbc	ldr	x8, [x24, #0x370]
00000000003ffbc0	mov	x23, x24
00000000003ffbc4	cbnz	x8, 0x3ffaf4
00000000003ffbc8	b	0x400b5c
00000000003ffbcc	cbz	w20, 0x400b54
00000000003ffbd0	ldr	x22, [x24, #0x378]
00000000003ffbd4	cmp	w20, #0x1
00000000003ffbd8	b.ne	0x3ffc18
00000000003ffbdc	cmp	w28, #0x8
00000000003ffbe0	b.ne	0x3ffc6c
00000000003ffbe4	ldr	w8, [x24, #0x38]
00000000003ffbe8	cmp	w8, #0x1
00000000003ffbec	b.ne	0x3ffc10
00000000003ffbf0	ldr	x8, [x24, #0x370]
00000000003ffbf4	cbz	x8, 0x3ffc4c
00000000003ffbf8	ldr	w9, [x8, #0x30]
00000000003ffbfc	cmp	w9, #0x8
00000000003ffc00	b.eq	0x3ffc10
00000000003ffc04	ldr	w8, [x8, #0x34]
00000000003ffc08	cmp	w8, #0xd
00000000003ffc0c	b.ne	0x3ffc4c
00000000003ffc10	mov	w27, #0x0
00000000003ffc14	b	0x3ffd9c
00000000003ffc18	cmp	w28, #0x8
00000000003ffc1c	b.eq	0x3ffc4c
00000000003ffc20	cmp	w28, #0x6
00000000003ffc24	b.ne	0x3ffc6c
00000000003ffc28	ldr	w8, [x24, #0x34]
00000000003ffc2c	sub	w8, w8, #0x40
00000000003ffc30	cmn	w8, #0x3
00000000003ffc34	b.hi	0x3ffcf4
00000000003ffc38	ldr	x24, [x24, #0x370]
00000000003ffc3c	cbz	x24, 0x3ffcfc
00000000003ffc40	ldr	w28, [x24, #0x30]
00000000003ffc44	cmp	w28, #0x8
00000000003ffc48	b.ne	0x3ffc6c
00000000003ffc4c	ldr	w28, [x24, #0x30]
00000000003ffc50	cmp	w28, #0x8
00000000003ffc54	b.ne	0x3ffc74
00000000003ffc58	ldr	x24, [x24, #0x370]
00000000003ffc5c	cbnz	x24, 0x3ffc4c
00000000003ffc60	mov	x25, #0x0
00000000003ffc64	mov	w27, #0x1
00000000003ffc68	b	0x3ffdf4
00000000003ffc6c	mov	w27, #0x0
00000000003ffc70	b	0x3ffc78
00000000003ffc74	mov	w27, #0x1
00000000003ffc78	cmp	w28, #0x7
00000000003ffc7c	ccmp	w28, #0x1, #0x4, ne
00000000003ffc80	b.ne	0x3ffd1c
00000000003ffc84	add	x8, x24, #0x18
00000000003ffc88	ldrsb	w9, [x24, #0x2f]
00000000003ffc8c	tbnz	w9, #0x1f, 0x3ffc9c
00000000003ffc90	cmp	w9, #0x1
00000000003ffc94	b.eq	0x3ffcac
00000000003ffc98	b	0x3ffd1c
00000000003ffc9c	ldr	x9, [x24, #0x20]
00000000003ffca0	cmp	x9, #0x1
00000000003ffca4	b.ne	0x3ffd1c
00000000003ffca8	ldr	x8, [x8]
00000000003ffcac	ldrb	w8, [x8]
00000000003ffcb0	cmp	w8, #0x6e
00000000003ffcb4	b.ne	0x3ffd1c
00000000003ffcb8	ldr	x8, [x24, #0x370]
00000000003ffcbc	cbz	x8, 0x3ffd1c
00000000003ffcc0	ldr	w9, [x8, #0x30]
00000000003ffcc4	cmp	w9, #0x6
00000000003ffcc8	b.eq	0x3ffd04
00000000003ffccc	cmp	w9, #0x3
00000000003ffcd0	b.ne	0x3ffd1c
00000000003ffcd4	ldr	w10, [x8, #0x34]
00000000003ffcd8	cmp	w10, #0x3
00000000003ffcdc	b.eq	0x3ffd14
00000000003ffce0	cmp	w10, #0x1b
00000000003ffce4	b.eq	0x3ffd14
00000000003ffce8	cmp	w10, #0x7d
00000000003ffcec	b.eq	0x3ffd14
00000000003ffcf0	b	0x3ffd1c
00000000003ffcf4	mov	w27, #0x0
00000000003ffcf8	b	0x3ffd24
00000000003ffcfc	mov	w27, #0x0
00000000003ffd00	b	0x3ffdf0
00000000003ffd04	ldr	w10, [x8, #0x34]
00000000003ffd08	sub	w10, w10, #0x40
00000000003ffd0c	cmn	w10, #0x3
00000000003ffd10	b.hi	0x3ffd1c
00000000003ffd14	mov	x28, x9
00000000003ffd18	mov	x24, x8
00000000003ffd1c	cmp	w28, #0x6
00000000003ffd20	b.ne	0x3ffd9c
00000000003ffd24	ldr	w8, [x24, #0x34]
00000000003ffd28	sub	w8, w8, #0x40
00000000003ffd2c	cmn	w8, #0x3
00000000003ffd30	b.hi	0x3ffd9c
00000000003ffd34	mov	x8, x24
00000000003ffd38	ldr	w9, [x8, #0x30]
00000000003ffd3c	cmp	w9, #0x6
00000000003ffd40	b.ne	0x3ffd60
00000000003ffd44	ldr	w9, [x8, #0x34]
00000000003ffd48	sub	w9, w9, #0x40
00000000003ffd4c	cmn	w9, #0x3
00000000003ffd50	b.hi	0x3ffd60
00000000003ffd54	ldr	x8, [x8, #0x370]
00000000003ffd58	cbnz	x8, 0x3ffd38
00000000003ffd5c	b	0x3ffd98
00000000003ffd60	ldr	x9, [x8, #0x370]
00000000003ffd64	cbz	x9, 0x3ffd98
00000000003ffd68	ldr	w10, [x9, #0x30]
00000000003ffd6c	sub	w10, w10, #0x1
00000000003ffd70	cmp	w10, #0x6
00000000003ffd74	b.hi	0x3ffd98
00000000003ffd78	adrp	x13, 1382 ; 0x965000
00000000003ffd7c	add	x13, x13, #0xdf0
00000000003ffd80	adr	x11, #16
00000000003ffd84	ldrb	w12, [x13, x10]
00000000003ffd88	add	x11, x11, x12, lsl #2
00000000003ffd8c	br	x11
00000000003ffd90	ldr	x9, [x9, #0x370]
00000000003ffd94	cbnz	x9, 0x3ffd68
00000000003ffd98	cbz	x24, 0x3ffdf0
00000000003ffd9c	mov	x25, x24
00000000003ffda0	ldr	w8, [x25, #0x30]
00000000003ffda4	cmp	w8, #0x2b
00000000003ffda8	b.ne	0x3ffdc0
00000000003ffdac	mov	x0, x25
00000000003ffdb0	bl	__ZNK8nomToken9NumPrimesEv
00000000003ffdb4	cmp	w0, #0x0
00000000003ffdb8	b.gt	0x3ffdd4
00000000003ffdbc	ldr	w8, [x25, #0x30]
00000000003ffdc0	cmp	w8, #0x3
00000000003ffdc4	b.ne	0x3ffde0
00000000003ffdc8	ldr	w8, [x25, #0x34]
00000000003ffdcc	cmp	w8, #0x49
00000000003ffdd0	b.ne	0x3ffde0
00000000003ffdd4	ldr	x25, [x25, #0x370]
00000000003ffdd8	cbnz	x25, 0x3ffda0
00000000003ffddc	b	0x3ffdf4
00000000003ffde0	mov	w28, #0x0
00000000003ffde4	b	0x3ffdf8
00000000003ffde8	mov	x24, x8
00000000003ffdec	cbnz	x24, 0x3ffd9c
00000000003ffdf0	mov	x25, #0x0
00000000003ffdf4	mov	w28, #0x1
00000000003ffdf8	ldr	x24, [x22, #0x378]
00000000003ffdfc	cbz	x24, 0x3ffe2c
00000000003ffe00	ldr	w8, [x24, #0x30]
00000000003ffe04	cmp	w8, #0x1
00000000003ffe08	ccmp	w8, #0x7, #0x4, ne
00000000003ffe0c	b.eq	0x3ffe24
00000000003ffe10	cmp	w8, #0x4
00000000003ffe14	b.ne	0x3ffe38
00000000003ffe18	ldr	w8, [x24, #0x34]
00000000003ffe1c	cmp	w8, #0x10
00000000003ffe20	b.eq	0x3ffe38
00000000003ffe24	ldr	x24, [x24, #0x378]
00000000003ffe28	cbnz	x24, 0x3ffe00
00000000003ffe2c	mov	w8, #0x0
00000000003ffe30	tbz	w28, #0x0, 0x3ffe40
00000000003ffe34	b	0x3fff54
00000000003ffe38	mov	w8, #0x1
00000000003ffe3c	tbnz	w28, #0x0, 0x3fff54
00000000003ffe40	ldr	w9, [x25, #0x30]
00000000003ffe44	cmp	w9, #0x4
00000000003ffe48	b.ne	0x3ffe54
00000000003ffe4c	cbnz	w8, 0x3ffe64
00000000003ffe50	b	0x3fff54
00000000003ffe54	cmp	w9, #0x5
00000000003ffe58	cset	w10, eq
00000000003ffe5c	and	w8, w10, w8
00000000003ffe60	tbz	w8, #0x0, 0x3ffecc
00000000003ffe64	ldr	w8, [x24, #0x30]
00000000003ffe68	cmp	w8, #0x28
00000000003ffe6c	b.hi	0x3fff38
00000000003ffe70	mov	w9, #0x1
00000000003ffe74	lsl	x8, x9, x8
; ... (truncated 905 instructions)
```

### `Segment::BuildOrganometallicAnions()`

- **符号原名**：`__ZN7Segment25BuildOrganometallicAnionsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1107 行

```asm
000000000041c0c0	sub	sp, sp, #0xd0
000000000041c0c4	stp	x28, x27, [sp, #0x70]
000000000041c0c8	stp	x26, x25, [sp, #0x80]
000000000041c0cc	stp	x24, x23, [sp, #0x90]
000000000041c0d0	stp	x22, x21, [sp, #0xa0]
000000000041c0d4	stp	x20, x19, [sp, #0xb0]
000000000041c0d8	stp	x29, x30, [sp, #0xc0]
000000000041c0dc	add	x29, sp, #0xc0
000000000041c0e0	adrp	x8, 1416 ; 0x9a4000
000000000041c0e4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000041c0e8	ldr	x8, [x8]
000000000041c0ec	stur	x8, [x29, #-0x58]
000000000041c0f0	ldr	x21, [x0, #0x8]
000000000041c0f4	cbz	x21, 0x41d0c0
000000000041c0f8	mov	x19, x0
000000000041c0fc	mov	w27, #0x1
000000000041c100	mov	x28, #0x8
000000000041c104	movk	x28, #0x100, lsl #16
000000000041c108	movk	x28, #0x1a0, lsl #32
000000000041c10c	mov	w23, #0x3
000000000041c110	mov	x22, sp
000000000041c114	ldr	x8, [x21, #0x370]
000000000041c118	str	x8, [sp, #0x30]
000000000041c11c	ldr	w9, [x21, #0x30]
000000000041c120	cmp	w9, #0x8
000000000041c124	b.eq	0x41c15c
000000000041c128	mov	x0, x21
000000000041c12c	bl	__ZNK8nomToken7IsMetalEv
000000000041c130	tbnz	w0, #0x0, 0x41c158
000000000041c134	ldr	w8, [x21, #0x30]
000000000041c138	cmp	w8, #0x3
000000000041c13c	b.ne	0x41c150
000000000041c140	ldr	w8, [x21, #0x34]
000000000041c144	cmp	w8, #0x43
000000000041c148	b.eq	0x41c158
000000000041c14c	b	0x41c204
000000000041c150	cmp	w8, #0x18
000000000041c154	b.ne	0x41c204
000000000041c158	ldr	x8, [sp, #0x30]
000000000041c15c	cbz	x8, 0x41c204
000000000041c160	ldr	w9, [x8, #0x30]
000000000041c164	cmp	w9, #0x24
000000000041c168	b.eq	0x41c314
000000000041c16c	cmp	w9, #0x11
000000000041c170	b.ne	0x41c204
000000000041c174	ldr	w9, [x8, #0x34]
000000000041c178	and	w9, w9, #0xfffffffe
000000000041c17c	cmp	w9, #0x1e
000000000041c180	b.ne	0x41c204
000000000041c184	ldr	w8, [x8, #0x34]
000000000041c188	and	w8, w8, #0xfffffffe
000000000041c18c	cmp	w8, #0x1e
000000000041c190	b.ne	0x41c314
000000000041c194	ldr	x0, [x21, #0x378]
000000000041c198	cbz	x0, 0x41c2dc
000000000041c19c	ldr	w8, [x0, #0x30]
000000000041c1a0	cmp	w8, #0x28
000000000041c1a4	lsl	x8, x27, x8
000000000041c1a8	and	x8, x8, x28
000000000041c1ac	ccmp	x8, #0x0, #0x4, ls
000000000041c1b0	b.eq	0x41c278
000000000041c1b4	ldr	x8, [x0]
000000000041c1b8	ldr	x8, [x8, #0x20]
000000000041c1bc	blr	x8
000000000041c1c0	cmp	w0, #0x1
000000000041c1c4	b.le	0x41c2dc
000000000041c1c8	ldr	x8, [x21, #0x378]
000000000041c1cc	ldr	x8, [x8, #0x378]
000000000041c1d0	cbz	x8, 0x41c2dc
000000000041c1d4	ldr	w8, [x8, #0x30]
000000000041c1d8	cmp	w8, #0x1
000000000041c1dc	ccmp	w8, #0x7, #0x4, ne
000000000041c1e0	b.eq	0x41c2dc
000000000041c1e4	bl	__Z11csGetPTablev
000000000041c1e8	ldr	x20, [x21, #0x378]
000000000041c1ec	ldp	x8, x9, [x20, #0x198]
000000000041c1f0	cmp	x8, x9
000000000041c1f4	b.eq	0x41c288
000000000041c1f8	ldr	w24, [x8]
000000000041c1fc	tbz	w24, #0x1f, 0x41c28c
000000000041c200	b	0x41c2dc
000000000041c204	mov	x0, x21
000000000041c208	bl	__ZNK8nomToken7IsMetalEv
000000000041c20c	ldr	w8, [x21, #0x30]
000000000041c210	tbz	w0, #0x0, 0x41c22c
000000000041c214	cmp	w8, #0x28
000000000041c218	lsl	x9, x27, x8
000000000041c21c	and	x9, x9, x28
000000000041c220	ccmp	x9, #0x0, #0x4, ls
000000000041c224	b.ne	0x41d088
000000000041c228	b	0x41c23c
000000000041c22c	cmp	w8, #0xb
000000000041c230	b.eq	0x41c250
000000000041c234	cmp	w8, #0x24
000000000041c238	b.ne	0x41d088
000000000041c23c	ldr	w9, [x21, #0x34]
000000000041c240	cmp	w9, #0x47
000000000041c244	b.ne	0x41c264
000000000041c248	cmp	w8, #0xb
000000000041c24c	b.ne	0x41d088
000000000041c250	mov	x0, x21
000000000041c254	mov	w1, #0x0
000000000041c258	mov	w2, #0x0
000000000041c25c	bl	__ZN7Segment12FindNextRootEP10LigandNodebb
000000000041c260	cbz	x0, 0x41d088
000000000041c264	mov	x0, x19
000000000041c268	mov	x1, x21
000000000041c26c	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
000000000041c270	mov	x21, x0
000000000041c274	b	0x41d088
000000000041c278	ldr	w8, [x0, #0x34]
000000000041c27c	cmp	w8, #0x47
000000000041c280	b.eq	0x41c1b4
000000000041c284	b	0x41c2dc
000000000041c288	mov	x24, #0x0
000000000041c28c	mov	x0, x20
000000000041c290	ldr	x8, [x0, #0x48]!
000000000041c294	ldr	x8, [x8, #0x130]
000000000041c298	blr	x8
000000000041c29c	cmp	w0, w24
000000000041c2a0	b.le	0x41c2dc
000000000041c2a4	ldr	x8, [x20, #0x128]
000000000041c2a8	ldr	x8, [x8, x24, lsl #3]
000000000041c2ac	ldr	w8, [x8, #0x14]
000000000041c2b0	cmp	w8, #0x34
000000000041c2b4	lsl	x9, x27, x8
000000000041c2b8	mov	x10, #0x100
000000000041c2bc	movk	x10, #0x1, lsl #16
000000000041c2c0	movk	x10, #0x4, lsl #32
000000000041c2c4	movk	x10, #0x10, lsl #48
000000000041c2c8	and	x9, x9, x10
000000000041c2cc	ccmp	x9, #0x0, #0x4, ls
000000000041c2d0	b.ne	0x41c314
000000000041c2d4	cmp	w8, #0x54
000000000041c2d8	b.eq	0x41c314
000000000041c2dc	mov	x0, x21
000000000041c2e0	mov	w1, #0x0
000000000041c2e4	bl	__ZN8nomToken9IcValenceEi
000000000041c2e8	cmp	w0, #0x1
000000000041c2ec	b.lt	0x41d088
000000000041c2f0	ldr	x8, [sp, #0x30]
000000000041c2f4	ldr	x8, [x8, #0x370]
000000000041c2f8	cbz	x8, 0x41d088
000000000041c2fc	ldr	w9, [x8, #0x30]
000000000041c300	cmp	w9, #0x15
000000000041c304	b.eq	0x41d088
000000000041c308	ldr	w8, [x8, #0x34]
000000000041c30c	cmp	w8, #0x2c
000000000041c310	b.eq	0x41d088
000000000041c314	ldr	w8, [x21, #0x30]
000000000041c318	cmp	w8, #0x18
000000000041c31c	b.ne	0x41c39c
000000000041c320	ldr	x0, [x19, #0x10]
000000000041c324	mov	x1, x21
000000000041c328	bl	__ZN7Lexicon17LookForNextLigandEPK8nomToken
000000000041c32c	cbz	x0, 0x41d088
000000000041c330	mov	x24, x0
000000000041c334	ldr	w8, [x24, #0x30]
000000000041c338	cmp	w8, #0x16
000000000041c33c	b.ne	0x41c358
000000000041c340	ldr	x0, [x19, #0x10]
000000000041c344	mov	x1, x24
000000000041c348	bl	__ZN7Lexicon17LookForNextLigandEPK8nomToken
000000000041c34c	mov	x24, x0
000000000041c350	cbnz	x0, 0x41c334
000000000041c354	b	0x41d088
000000000041c358	mov	x0, x24
000000000041c35c	ldr	x8, [x0, #0x48]!
000000000041c360	ldr	x8, [x8, #0x130]
000000000041c364	blr	x8
000000000041c368	cmp	w0, #0x1
000000000041c36c	b.lt	0x41c384
000000000041c370	ldr	x8, [x24, #0x128]
000000000041c374	ldr	x8, [x8]
000000000041c378	ldr	w8, [x8, #0x14]
000000000041c37c	cmp	w8, #0x6
000000000041c380	b.eq	0x41cd40
000000000041c384	ldr	w8, [x24, #0x30]
000000000041c388	cmp	w8, #0x8
000000000041c38c	b.eq	0x41c39c
000000000041c390	mov	x0, x24
000000000041c394	bl	__ZNK8nomToken7IsMetalEv
000000000041c398	tbz	w0, #0x0, 0x41cd28
000000000041c39c	str	xzr, [sp, #0x28]
000000000041c3a0	str	wzr, [sp, #0x24]
000000000041c3a4	add	x2, sp, #0x2c
000000000041c3a8	add	x3, sp, #0x28
000000000041c3ac	add	x4, sp, #0x24
000000000041c3b0	mov	x0, x19
000000000041c3b4	mov	x1, x21
000000000041c3b8	mov	w5, #0x0
000000000041c3bc	mov	x6, #0x0
000000000041c3c0	mov	w7, #0x1
000000000041c3c4	bl	__ZN7Segment14CountPrevRootsEP10LigandNodeRiS2_PibS1_b
000000000041c3c8	mov	x0, x21
000000000041c3cc	bl	__ZN7Segment19FindPrevRootOrInfixEP10LigandNode
000000000041c3d0	mov	x24, x0
000000000041c3d4	cbz	x0, 0x41c444
000000000041c3d8	mov	x0, x24
000000000041c3dc	bl	__ZNK10LigandNode12HasAttachOutEv
000000000041c3e0	tbnz	w0, #0x0, 0x41c444
000000000041c3e4	ldr	x8, [x24, #0x370]
000000000041c3e8	cmp	x8, x21
000000000041c3ec	cset	w9, eq
000000000041c3f0	cbz	x8, 0x41c43c
000000000041c3f4	b.eq	0x41c43c
000000000041c3f8	ldr	w9, [x8, #0x30]
000000000041c3fc	cmp	w9, #0x4
000000000041c400	b.eq	0x41c414
000000000041c404	cmp	w9, #0x1d
000000000041c408	b.ne	0x41c424
000000000041c40c	mov	w9, #0x2d
000000000041c410	b	0x41c418
000000000041c414	mov	w9, #0x10
000000000041c418	ldr	w10, [x8, #0x34]
000000000041c41c	cmp	w10, w9
000000000041c420	b.eq	0x41c444
000000000041c424	ldr	x8, [x8, #0x370]
000000000041c428	cmp	x8, x21
000000000041c42c	cset	w9, eq
000000000041c430	cmp	x8, #0x0
000000000041c434	ccmp	x8, x21, #0x4, ne
000000000041c438	b.ne	0x41c3f8
000000000041c43c	cmp	w9, #0x0
000000000041c440	csel	x24, xzr, x24, ne
000000000041c444	ldr	w8, [sp, #0x2c]
000000000041c448	cmp	w8, #0x5
000000000041c44c	ccmp	x24, #0x0, #0x4, ge
000000000041c450	b.eq	0x41c534
000000000041c454	mov	w26, #0x0
000000000041c458	ldp	x9, x8, [x24, #0x128]
000000000041c45c	sub	x8, x8, x9
000000000041c460	and	x8, x8, #0x7fffffff8
000000000041c464	cmp	x8, #0x8
000000000041c468	b.ne	0x41c4dc
000000000041c46c	mov	x25, x24
000000000041c470	ldr	x8, [x25, #0x48]!
000000000041c474	ldr	x8, [x8, #0x130]
000000000041c478	mov	x0, x25
000000000041c47c	blr	x8
000000000041c480	cmp	w0, #0x1
000000000041c484	b.lt	0x41c4dc
000000000041c488	ldr	x8, [x24, #0x128]
000000000041c48c	ldr	x8, [x8]
000000000041c490	ldr	w8, [x8, #0x14]
000000000041c494	cmp	w8, #0x1
000000000041c498	b.ne	0x41c4dc
000000000041c49c	ldr	x8, [x25]
000000000041c4a0	ldr	x8, [x8, #0x130]
000000000041c4a4	mov	x0, x25
; ... (truncated 857 instructions)
```

### `Segment::BuildNucleotides()`

- **符号原名**：`__ZN7Segment16BuildNucleotidesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1064 行

```asm
00000000003f4ad4	sub	sp, sp, #0xc0
00000000003f4ad8	stp	x28, x27, [sp, #0x60]
00000000003f4adc	stp	x26, x25, [sp, #0x70]
00000000003f4ae0	stp	x24, x23, [sp, #0x80]
00000000003f4ae4	stp	x22, x21, [sp, #0x90]
00000000003f4ae8	stp	x20, x19, [sp, #0xa0]
00000000003f4aec	stp	x29, x30, [sp, #0xb0]
00000000003f4af0	add	x29, sp, #0xb0
00000000003f4af4	adrp	x8, 1456 ; 0x9a4000
00000000003f4af8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003f4afc	ldr	x8, [x8]
00000000003f4b00	str	x8, [sp, #0x58]
00000000003f4b04	ldr	x24, [x0, #0x8]
00000000003f4b08	cbz	x24, 0x3f58fc
00000000003f4b0c	mov	x20, x0
00000000003f4b10	mov	w22, #0x1
00000000003f4b14	add	x26, sp, #0x10
00000000003f4b18	mov	w28, #0x3
00000000003f4b1c	str	x0, [sp, #0x8]
00000000003f4b20	ldr	w8, [x24, #0x30]
00000000003f4b24	cmp	w8, #0x3c
00000000003f4b28	b.ne	0x3f58f4
00000000003f4b2c	ldr	w8, [x24, #0x34]
00000000003f4b30	cmp	w8, #0x2f
00000000003f4b34	b.eq	0x3f58f4
00000000003f4b38	ldr	x8, [x24, #0x370]
00000000003f4b3c	cbz	x8, 0x3f5384
00000000003f4b40	ldr	w9, [x8, #0x34]
00000000003f4b44	cmp	w9, #0x10
00000000003f4b48	b.eq	0x3f4cd4
00000000003f4b4c	cmp	w9, #0x59
00000000003f4b50	b.eq	0x3f4c50
00000000003f4b54	cmp	w9, #0x18
00000000003f4b58	b.ne	0x3f4b9c
00000000003f4b5c	ldrb	w9, [x24, #0x36b]
00000000003f4b60	cbz	w9, 0x3f4b9c
00000000003f4b64	add	x0, x24, #0x18
00000000003f4b68	ldr	x9, [x8, #0x18]!
00000000003f4b6c	ldrb	w10, [x8, #0x17]
00000000003f4b70	sxtb	w11, w10
00000000003f4b74	ldr	x12, [x8, #0x8]
00000000003f4b78	cmp	w11, #0x0
00000000003f4b7c	csel	x1, x9, x8, lt
00000000003f4b80	csel	x2, x12, x10, lt
00000000003f4b84	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003f4b88	ldr	x1, [x24, #0x370]
00000000003f4b8c	mov	x0, x20
00000000003f4b90	mov	w2, #0x1
00000000003f4b94	bl	__ZN7Segment10DeleteNodeEP10LigandNodeb
00000000003f4b98	b	0x3f4d30
00000000003f4b9c	mov	x0, x20
00000000003f4ba0	mov	x1, x24
00000000003f4ba4	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
00000000003f4ba8	mov	x24, x0
00000000003f4bac	cbz	x0, 0x3f4bec
00000000003f4bb0	ldr	w8, [x24, #0x30]
00000000003f4bb4	cmp	w8, #0x18
00000000003f4bb8	b.ne	0x3f4bec
00000000003f4bbc	ldr	x8, [x24, #0x370]
00000000003f4bc0	cbz	x8, 0x3f4bec
00000000003f4bc4	ldr	w9, [x8, #0x30]
00000000003f4bc8	cmp	w9, #0x15
00000000003f4bcc	b.ne	0x3f4bec
00000000003f4bd0	ldr	w8, [x8, #0x34]
00000000003f4bd4	cmp	w8, #0x57
00000000003f4bd8	b.ne	0x3f4bec
00000000003f4bdc	mov	x0, x20
00000000003f4be0	mov	x1, x24
00000000003f4be4	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
00000000003f4be8	mov	x24, x0
00000000003f4bec	ldr	x8, [x24, #0x370]
00000000003f4bf0	cbz	x8, 0x3f536c
00000000003f4bf4	ldr	w8, [x8, #0x30]
00000000003f4bf8	cmp	w8, #0x11
00000000003f4bfc	b.ne	0x3f536c
00000000003f4c00	ldr	x23, [x24, #0x378]
00000000003f4c04	cbz	x23, 0x3f536c
00000000003f4c08	ldr	w8, [x23, #0x30]
00000000003f4c0c	cmp	w8, #0x7
00000000003f4c10	b.eq	0x3f4c1c
00000000003f4c14	cmp	w8, #0x1
00000000003f4c18	b.ne	0x3f536c
00000000003f4c1c	ldr	x8, [x23, #0x378]
00000000003f4c20	cbz	x8, 0x3f4c30
00000000003f4c24	ldr	w8, [x8, #0x34]
00000000003f4c28	cmp	w8, #0x7b
00000000003f4c2c	b.eq	0x3f536c
00000000003f4c30	add	x19, x23, #0x18
00000000003f4c34	ldrsb	w9, [x23, #0x2f]
00000000003f4c38	and	x8, x9, #0xff
00000000003f4c3c	tbnz	w9, #0x1f, 0x3f5198
00000000003f4c40	mov	x9, x19
00000000003f4c44	cmp	w8, #0x2
00000000003f4c48	b.eq	0x3f51a8
00000000003f4c4c	b	0x3f51b8
00000000003f4c50	ldr	x19, [x8, #0x370]
00000000003f4c54	cbz	x19, 0x3f4db4
00000000003f4c58	ldr	w8, [x19, #0x30]
00000000003f4c5c	cmp	w8, #0x18
00000000003f4c60	b.ne	0x3f4d40
00000000003f4c64	mov	x0, x19
00000000003f4c68	ldr	x8, [x0, #0x48]!
00000000003f4c6c	ldr	x8, [x8, #0x130]
00000000003f4c70	blr	x8
00000000003f4c74	cmp	w0, #0x1
00000000003f4c78	b.lt	0x3f4d40
00000000003f4c7c	ldr	x8, [x19, #0x128]
00000000003f4c80	ldr	x8, [x8]
00000000003f4c84	ldr	w8, [x8, #0x14]
00000000003f4c88	cmp	w8, #0xf
00000000003f4c8c	b.ne	0x3f4d40
00000000003f4c90	ldr	x8, [x24, #0x370]
00000000003f4c94	add	x0, x24, #0x18
00000000003f4c98	ldr	x9, [x8, #0x18]!
00000000003f4c9c	ldrb	w10, [x8, #0x17]
00000000003f4ca0	sxtb	w11, w10
00000000003f4ca4	ldr	x12, [x8, #0x8]
00000000003f4ca8	cmp	w11, #0x0
00000000003f4cac	csel	x1, x9, x8, lt
00000000003f4cb0	csel	x2, x12, x10, lt
00000000003f4cb4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003f4cb8	ldr	x1, [x24, #0x370]
00000000003f4cbc	mov	w21, #0x1
00000000003f4cc0	mov	x0, x20
00000000003f4cc4	mov	w2, #0x1
00000000003f4cc8	bl	__ZN7Segment10DeleteNodeEP10LigandNodeb
00000000003f4ccc	str	w28, [x24, #0x30]
00000000003f4cd0	b	0x3f5388
00000000003f4cd4	ldrb	w9, [x24, #0x36b]
00000000003f4cd8	cbz	w9, 0x3f4dc8
00000000003f4cdc	add	x0, sp, #0x10
00000000003f4ce0	adrp	x1, 1333 ; 0x929000
00000000003f4ce4	add	x1, x1, #0x38f ; literal pool for: "o5'"
00000000003f4ce8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003f4cec	add	x1, sp, #0x10
00000000003f4cf0	mov	x0, x24
00000000003f4cf4	mov	w2, #0x0
00000000003f4cf8	mov	w3, #0x0
00000000003f4cfc	mov	x4, #0x0
00000000003f4d00	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000003f4d04	mov	x23, x0
00000000003f4d08	ldrsb	w8, [sp, #0x27]
00000000003f4d0c	tbz	w8, #0x1f, 0x3f4d18
00000000003f4d10	ldr	x0, [sp, #0x10]
00000000003f4d14	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003f4d18	cmn	w23, #0x1
00000000003f4d1c	b.eq	0x3f4d30
00000000003f4d20	mov	x0, x24
00000000003f4d24	mov	x1, x23
00000000003f4d28	mov	w2, #0x0
00000000003f4d2c	bl	__ZN8nomToken10DeleteAtomEib
00000000003f4d30	mov	w21, #0x0
00000000003f4d34	str	w28, [x24, #0x30]
00000000003f4d38	strb	wzr, [x24, #0x36b]
00000000003f4d3c	b	0x3f5388
00000000003f4d40	ldr	x8, [x24, #0x370]
00000000003f4d44	ldr	x8, [x8, #0x370]
00000000003f4d48	cbz	x8, 0x3f4db4
00000000003f4d4c	ldr	w9, [x8, #0x30]
00000000003f4d50	cmp	w9, #0x6
00000000003f4d54	b.ne	0x3f4db4
00000000003f4d58	ldr	w9, [x8, #0x34]
00000000003f4d5c	sub	w9, w9, #0x40
00000000003f4d60	cmn	w9, #0x3
00000000003f4d64	b.hi	0x3f4db4
00000000003f4d68	ldr	w9, [x8, #0x40]
00000000003f4d6c	cmp	w9, #0x1
00000000003f4d70	b.ne	0x3f4db4
00000000003f4d74	ldr	x19, [x8, #0x370]
00000000003f4d78	cbz	x19, 0x3f4db4
00000000003f4d7c	ldr	w8, [x19, #0x30]
00000000003f4d80	cmp	w8, #0x18
00000000003f4d84	b.ne	0x3f4db4
00000000003f4d88	mov	x0, x19
00000000003f4d8c	ldr	x8, [x0, #0x48]!
00000000003f4d90	ldr	x8, [x8, #0x130]
00000000003f4d94	blr	x8
00000000003f4d98	cmp	w0, #0x1
00000000003f4d9c	b.lt	0x3f4db4
00000000003f4da0	ldr	x8, [x19, #0x128]
00000000003f4da4	ldr	x8, [x8]
00000000003f4da8	ldr	w8, [x8, #0x14]
00000000003f4dac	cmp	w8, #0xf
00000000003f4db0	b.eq	0x3f4c90
00000000003f4db4	mov	x0, x20
00000000003f4db8	mov	x1, x24
00000000003f4dbc	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
00000000003f4dc0	mov	x24, x0
00000000003f4dc4	b	0x3f5384
00000000003f4dc8	str	xzr, [sp, #0x48]
00000000003f4dcc	ldr	x0, [x8, #0x370]
00000000003f4dd0	cbz	x0, 0x3f4e50
00000000003f4dd4	bl	__ZNK8nomToken16IsNumericOrdinalEv
00000000003f4dd8	cbz	w0, 0x3f4e50
00000000003f4ddc	ldr	x8, [x24, #0x370]
00000000003f4de0	ldr	x8, [x8, #0x370]
00000000003f4de4	ldr	x9, [x8, #0x370]
00000000003f4de8	cbz	x9, 0x3f4e50
00000000003f4dec	ldr	w10, [x9, #0x30]
00000000003f4df0	cmp	w10, #0x7
00000000003f4df4	ccmp	w10, #0x1, #0x4, ne
00000000003f4df8	b.ne	0x3f4e50
00000000003f4dfc	ldr	w9, [x9, #0x34]
00000000003f4e00	cmp	w9, #0x7b
00000000003f4e04	b.ne	0x3f4e50
00000000003f4e08	add	x1, x8, #0x18
00000000003f4e0c	mov	x0, x24
00000000003f4e10	mov	w2, #0x0
00000000003f4e14	mov	w3, #0x0
00000000003f4e18	mov	x4, #0x0
00000000003f4e1c	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000003f4e20	mov	x1, x0
00000000003f4e24	mov	x0, x24
00000000003f4e28	mov	w2, #0x8
00000000003f4e2c	mov	w3, #0x1
00000000003f4e30	mov	w4, #0x1
00000000003f4e34	mov	w5, #-0x1
00000000003f4e38	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
00000000003f4e3c	cmn	w0, #0x1
00000000003f4e40	b.eq	0x3f4e50
00000000003f4e44	ldr	x8, [x24, #0x370]
00000000003f4e48	ldr	x8, [x8, #0x370]
00000000003f4e4c	b	0x3f4ecc
00000000003f4e50	ldr	x8, [x24, #0x378]
00000000003f4e54	cbz	x8, 0x3f4f00
00000000003f4e58	ldr	w9, [x8, #0x30]
00000000003f4e5c	cmp	w9, #0x7
00000000003f4e60	ccmp	w9, #0x1, #0x4, ne
00000000003f4e64	b.ne	0x3f4f00
00000000003f4e68	add	x1, x8, #0x18
00000000003f4e6c	mov	x0, x24
00000000003f4e70	mov	w2, #0x0
00000000003f4e74	mov	w3, #0x0
00000000003f4e78	mov	x4, #0x0
00000000003f4e7c	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000003f4e80	cmn	w0, #0x1
00000000003f4e84	b.eq	0x3f4f00
00000000003f4e88	ldr	x8, [x24, #0x378]
00000000003f4e8c	add	x1, x8, #0x18
00000000003f4e90	mov	x0, x24
00000000003f4e94	mov	w2, #0x0
00000000003f4e98	mov	w3, #0x0
00000000003f4e9c	mov	x4, #0x0
00000000003f4ea0	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000003f4ea4	mov	x1, x0
00000000003f4ea8	mov	x0, x24
00000000003f4eac	mov	w2, #0x8
00000000003f4eb0	mov	w3, #0x1
00000000003f4eb4	mov	w4, #0x1
00000000003f4eb8	mov	w5, #-0x1
; ... (truncated 814 instructions)
```

### `Segment::MergeSemiambigousGroups()`

- **符号原名**：`__ZN7Segment23MergeSemiambigousGroupsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1036 行

```asm
0000000000449cd8	sub	sp, sp, #0x140
0000000000449cdc	stp	x28, x27, [sp, #0xe0]
0000000000449ce0	stp	x26, x25, [sp, #0xf0]
0000000000449ce4	stp	x24, x23, [sp, #0x100]
0000000000449ce8	stp	x22, x21, [sp, #0x110]
0000000000449cec	stp	x20, x19, [sp, #0x120]
0000000000449cf0	stp	x29, x30, [sp, #0x130]
0000000000449cf4	add	x29, sp, #0x130
0000000000449cf8	ldr	x23, [x0, #0x8]
0000000000449cfc	cbz	x23, 0x44ac58
0000000000449d00	mov	x27, x0
0000000000449d04	add	x8, sp, #0x60
0000000000449d08	add	x8, x8, #0x18
0000000000449d0c	str	x8, [sp, #0x18]
0000000000449d10	add	x8, sp, #0x28
0000000000449d14	add	x8, x8, #0x18
0000000000449d18	str	x8, [sp]
0000000000449d1c	mov	w20, #0x1
0000000000449d20	adrp	x8, 1406 ; 0x9c7000
0000000000449d24	add	x8, x8, #0x8d8
0000000000449d28	add	x8, x8, #0x10
0000000000449d2c	str	x8, [sp, #0x10]
0000000000449d30	adrp	x8, 1402 ; 0x9c3000
0000000000449d34	add	x8, x8, #0xe10
0000000000449d38	add	x8, x8, #0x10
0000000000449d3c	str	x8, [sp, #0x8]
0000000000449d40	mov	x0, x23
0000000000449d44	mov	w1, #0x0
0000000000449d48	mov	w2, #0x0
0000000000449d4c	bl	__ZN7Segment12FindNextRootEP10LigandNodebb
0000000000449d50	cbz	x0, 0x44ac58
0000000000449d54	mov	x21, x0
0000000000449d58	ldr	x8, [x0, #0x378]
0000000000449d5c	cbz	x8, 0x44ac50
0000000000449d60	mov	w25, #0x0
0000000000449d64	add	x26, x21, #0x378
0000000000449d68	ldr	x0, [x21, #0x370]
0000000000449d6c	bl	__ZN7Segment12FindLastRootEP10LigandNode
0000000000449d70	mov	x22, x0
0000000000449d74	ldr	w9, [x21, #0x30]
0000000000449d78	cmp	w9, #0x28
0000000000449d7c	lsl	x8, x20, x9
0000000000449d80	mov	x10, #0x8
0000000000449d84	movk	x10, #0x100, lsl #16
0000000000449d88	movk	x10, #0x1a0, lsl #32
0000000000449d8c	and	x8, x8, x10
0000000000449d90	ccmp	x8, #0x0, #0x4, ls
0000000000449d94	b.eq	0x449fdc
0000000000449d98	ldr	w8, [x21, #0x34]
0000000000449d9c	cmp	w8, #0x24
0000000000449da0	b.eq	0x44ac50
0000000000449da4	cmp	w8, #0x2f
0000000000449da8	b.eq	0x44ac50
0000000000449dac	ldrb	w8, [x21, #0x380]
0000000000449db0	cmp	w8, #0x20
0000000000449db4	b.eq	0x44ac50
0000000000449db8	mov	x0, x21
0000000000449dbc	bl	__ZNK10LigandNode12HasAttachOutEv
0000000000449dc0	cbz	w0, 0x44ac50
0000000000449dc4	cbz	x22, 0x44ac50
0000000000449dc8	ldr	x8, [x21, #0x370]
0000000000449dcc	cbz	x8, 0x44ac50
0000000000449dd0	ldr	w8, [x8, #0x34]
0000000000449dd4	cmp	w8, #0x4
0000000000449dd8	b.eq	0x44ac50
0000000000449ddc	mov	x0, x21
0000000000449de0	mov	w1, #0x0
0000000000449de4	mov	x2, #0x0
0000000000449de8	mov	w3, #0x1
0000000000449dec	bl	__ZNK8nomToken17TotalFreeValencesEbP5ccSeti
0000000000449df0	mov	x24, x0
0000000000449df4	ldr	x0, [x26]
0000000000449df8	ldr	w19, [x0, #0x38]
0000000000449dfc	ldr	x8, [x0]
0000000000449e00	ldr	x8, [x8, #0x20]
0000000000449e04	blr	x8
0000000000449e08	mul	w8, w0, w19
0000000000449e0c	cmp	w24, w8
0000000000449e10	b.lt	0x44ac50
0000000000449e14	mov	x0, x27
0000000000449e18	mov	x1, x21
0000000000449e1c	mov	w2, #0x0
0000000000449e20	bl	__ZN7Segment8DoLambdaEP10LigandNodeb
0000000000449e24	ldr	x0, [x26]
0000000000449e28	cbz	x0, 0x44ac50
0000000000449e2c	mov	x8, x0
0000000000449e30	ldr	w9, [x8, #0x30]
0000000000449e34	cmp	w9, #0x2b
0000000000449e38	b.ne	0x449e48
0000000000449e3c	ldr	x8, [x8, #0x378]
0000000000449e40	cbnz	x8, 0x449e30
0000000000449e44	b	0x44ac50
0000000000449e48	cmp	w9, #0x28
0000000000449e4c	lsl	x9, x20, x9
0000000000449e50	mov	x10, #0x8
0000000000449e54	movk	x10, #0x100, lsl #16
0000000000449e58	movk	x10, #0x1a0, lsl #32
0000000000449e5c	and	x9, x9, x10
0000000000449e60	ccmp	x9, #0x0, #0x4, ls
0000000000449e64	b.eq	0x449ff0
0000000000449e68	ldr	w8, [x21, #0x30]
0000000000449e6c	cmp	w8, #0x3
0000000000449e70	b.ne	0x449f24
0000000000449e74	ldr	w8, [x21, #0x34]
0000000000449e78	cmp	w8, #0x3
0000000000449e7c	b.eq	0x449e90
0000000000449e80	cmp	w8, #0x7d
0000000000449e84	b.eq	0x449e90
0000000000449e88	cmp	w8, #0x1b
0000000000449e8c	b.ne	0x449f24
0000000000449e90	ldr	w8, [x0, #0x34]
0000000000449e94	cmp	w8, #0x2f
0000000000449e98	b.eq	0x449f24
0000000000449e9c	ldr	w8, [x22, #0x30]
0000000000449ea0	cmp	w8, #0x28
0000000000449ea4	b.hi	0x44ab34
0000000000449ea8	lsl	x8, x20, x8
0000000000449eac	mov	x9, #0x8
0000000000449eb0	movk	x9, #0x100, lsl #16
0000000000449eb4	movk	x9, #0x1a0, lsl #32
0000000000449eb8	tst	x8, x9
0000000000449ebc	b.eq	0x44ab34
0000000000449ec0	ldp	x9, x8, [x22, #0x128]
0000000000449ec4	sub	x8, x8, x9
0000000000449ec8	and	x8, x8, #0x7fffffff8
0000000000449ecc	cmp	x8, #0x8
0000000000449ed0	b.ne	0x449f24
0000000000449ed4	str	wzr, [sp, #0x98]
0000000000449ed8	str	wzr, [sp, #0x60]
0000000000449edc	add	x2, sp, #0x98
0000000000449ee0	add	x3, sp, #0x60
0000000000449ee4	mov	x0, x27
0000000000449ee8	mov	x1, x22
0000000000449eec	mov	x4, #0x0
0000000000449ef0	mov	w5, #0x1
0000000000449ef4	mov	x6, x22
0000000000449ef8	mov	w7, #0x0
0000000000449efc	bl	__ZN7Segment14CountPrevRootsEP10LigandNodeRiS2_PibS1_b
0000000000449f00	ldr	w19, [sp, #0x60]
0000000000449f04	mov	x0, x22
0000000000449f08	mov	w1, #0x0
0000000000449f0c	mov	x2, #0x0
0000000000449f10	mov	w3, #0x1
0000000000449f14	bl	__ZNK8nomToken17TotalFreeValencesEbP5ccSeti
0000000000449f18	cmp	w19, w0
0000000000449f1c	b.le	0x44ac50
0000000000449f20	ldr	x0, [x26]
0000000000449f24	str	w25, [sp, #0x24]
0000000000449f28	ldr	w8, [x0, #0x38]
0000000000449f2c	cmp	w8, #0x1
0000000000449f30	b.eq	0x44a034
0000000000449f34	mov	w1, #0x1
0000000000449f38	mov	w2, #0x0
0000000000449f3c	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
0000000000449f40	ldr	x8, [x26]
0000000000449f44	ldr	w9, [x8, #0x38]
0000000000449f48	cmp	w0, w9
0000000000449f4c	b.lt	0x44a034
0000000000449f50	ldr	x0, [x8, #0x378]
0000000000449f54	cbz	x0, 0x44ac50
0000000000449f58	add	x8, sp, #0x98
0000000000449f5c	bl	__ZNK8nomToken7UnPrimeEv
0000000000449f60	ldr	x8, [x26]
0000000000449f64	ldr	x9, [x8, #0x378]
0000000000449f68	ldrb	w8, [sp, #0xaf]
0000000000449f6c	sxtb	w10, w8
0000000000449f70	ldr	x11, [sp, #0xa0]
0000000000449f74	cmp	w10, #0x0
0000000000449f78	csel	x2, x11, x8, lt
0000000000449f7c	ldrb	w11, [x9, #0x2f]
0000000000449f80	sxtb	w10, w11
0000000000449f84	ldr	x12, [x9, #0x20]
0000000000449f88	cmp	w10, #0x0
0000000000449f8c	csel	x11, x12, x11, lt
0000000000449f90	cmp	x2, x11
0000000000449f94	b.ne	0x44a000
0000000000449f98	ldr	x11, [x9, #0x18]!
0000000000449f9c	cmp	w10, #0x0
0000000000449fa0	csel	x1, x11, x9, lt
0000000000449fa4	tbnz	w8, #0x7, 0x44a018
0000000000449fa8	cbz	x2, 0x44a034
0000000000449fac	sub	x9, x8, #0x1
0000000000449fb0	add	x10, sp, #0x98
0000000000449fb4	ldrb	w11, [x10], #0x1
0000000000449fb8	ldrb	w12, [x1], #0x1
0000000000449fbc	cmp	w11, w12
0000000000449fc0	cset	w19, eq
0000000000449fc4	ccmp	x9, #0x0, #0x4, eq
0000000000449fc8	sub	x9, x9, #0x1
0000000000449fcc	b.ne	0x449fb4
0000000000449fd0	tbnz	w8, #0x7, 0x44a008
0000000000449fd4	cbnz	w19, 0x44a034
0000000000449fd8	b	0x44ac50
0000000000449fdc	ldr	w8, [x21, #0x34]
0000000000449fe0	cmp	w8, #0x47
0000000000449fe4	ccmp	w9, #0x5, #0x4, ne
0000000000449fe8	b.eq	0x449d98
0000000000449fec	b	0x449da4
0000000000449ff0	ldr	w8, [x8, #0x34]
0000000000449ff4	cmp	w8, #0x47
0000000000449ff8	b.eq	0x449e68
0000000000449ffc	b	0x44ac50
000000000044a000	mov	w19, #0x0
000000000044a004	tbz	w8, #0x7, 0x449fd4
000000000044a008	ldr	x0, [sp, #0x98]
000000000044a00c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000044a010	tbnz	w19, #0x0, 0x44a034
000000000044a014	b	0x44ac50
000000000044a018	ldr	x24, [sp, #0x98]
000000000044a01c	mov	x0, x24
000000000044a020	bl	0x88967c ; symbol stub for: _memcmp
000000000044a024	mov	x25, x0
000000000044a028	mov	x0, x24
000000000044a02c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000044a030	cbnz	w25, 0x44ac50
000000000044a034	ldp	x9, x8, [x21, #0x128]
000000000044a038	sub	x8, x8, x9
000000000044a03c	and	x8, x8, #0x7fffffff8
000000000044a040	cmp	x8, #0x8
000000000044a044	b.ne	0x44a064
000000000044a048	mov	x0, x21
000000000044a04c	mov	w1, #0x0
000000000044a050	mov	x2, #0x0
000000000044a054	mov	w3, #0x1
000000000044a058	bl	__ZNK8nomToken17TotalFreeValencesEbP5ccSeti
000000000044a05c	cmp	w0, #0x1
000000000044a060	b.eq	0x44ac50
000000000044a064	ldr	x0, [x26]
000000000044a068	mov	x1, x21
000000000044a06c	mov	w2, #0x0
000000000044a070	bl	__ZL30TwoRootsWillProduceCH2CH2ChainP10LigandNodeS0_b
000000000044a074	cbz	w0, 0x44a0f4
000000000044a078	ldr	x8, [x26]
000000000044a07c	ldr	x8, [x8, #0x378]
000000000044a080	cbz	x8, 0x44a0f4
000000000044a084	ldr	w9, [x8, #0x30]
000000000044a088	cmp	w9, #0x7
000000000044a08c	ccmp	w9, #0x1, #0x4, ne
000000000044a090	b.ne	0x44a0f4
000000000044a094	add	x1, x8, #0x18
000000000044a098	mov	x0, x21
000000000044a09c	mov	w2, #0x0
000000000044a0a0	mov	w3, #0x0
000000000044a0a4	mov	x4, #0x0
000000000044a0a8	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000044a0ac	mov	x24, x0
000000000044a0b0	add	x0, sp, #0x98
000000000044a0b4	adrp	x1, 1227 ; 0x915000
000000000044a0b8	add	x1, x1, #0x4cc ; literal pool for: "omega"
000000000044a0bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
; ... (truncated 786 instructions)
```

### `Segment::ExpandRingmults()`

- **符号原名**：`__ZN7Segment15ExpandRingmultsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1018 行

```asm
000000000043d060	stp	x28, x27, [sp, #-0x60]!
000000000043d064	stp	x26, x25, [sp, #0x10]
000000000043d068	stp	x24, x23, [sp, #0x20]
000000000043d06c	stp	x22, x21, [sp, #0x30]
000000000043d070	stp	x20, x19, [sp, #0x40]
000000000043d074	stp	x29, x30, [sp, #0x50]
000000000043d078	add	x29, sp, #0x50
000000000043d07c	sub	sp, sp, #0x460
000000000043d080	mov	x20, x0
000000000043d084	adrp	x8, 1383 ; 0x9a4000
000000000043d088	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000043d08c	ldr	x8, [x8]
000000000043d090	stur	x8, [x29, #-0x68]
000000000043d094	ldr	x19, [x0, #0x8]
000000000043d098	cbz	x19, 0x43dd6c
000000000043d09c	sub	x27, x29, #0xa0
000000000043d0a0	add	x21, x27, #0x8
000000000043d0a4	adrp	x24, 1240 ; 0x915000
000000000043d0a8	add	x24, x24, #0x2f9 ; literal pool for: ""
000000000043d0ac	mov	w28, #0x1
000000000043d0b0	ldr	w8, [x19, #0x30]
000000000043d0b4	cmp	w8, #0x6
000000000043d0b8	b.ne	0x43d21c
000000000043d0bc	ldr	x26, [x19, #0x370]
000000000043d0c0	ldr	w8, [x19, #0x34]
000000000043d0c4	cmp	w8, #0x3f
000000000043d0c8	b.ne	0x43d200
000000000043d0cc	cbz	x26, 0x43d200
000000000043d0d0	ldr	w8, [x26, #0x30]
000000000043d0d4	cmp	w8, #0x7
000000000043d0d8	ccmp	w8, #0x1, #0x4, ne
000000000043d0dc	b.ne	0x43d200
000000000043d0e0	ldr	x0, [x26, #0x370]
000000000043d0e4	cbz	x0, 0x43d200
000000000043d0e8	ldr	w8, [x0, #0x34]
000000000043d0ec	cmp	w8, #0x29
000000000043d0f0	b.ne	0x43d200
000000000043d0f4	mov	x1, x0
000000000043d0f8	mov	w2, #0x0
000000000043d0fc	mov	w3, #0x0
000000000043d100	bl	__ZN7Segment16CheckPrevOrdinalEP10LigandNodeR8nomTokenib
000000000043d104	cbz	x0, 0x43d200
000000000043d108	ldr	x8, [x19, #0x370]
000000000043d10c	ldr	x22, [x8, #0x370]
000000000043d110	add	x23, x8, #0x18
000000000043d114	add	x0, sp, #0x70
000000000043d118	mov	x1, x24
000000000043d11c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000043d120	add	x3, sp, #0x70
000000000043d124	mov	x0, x22
000000000043d128	mov	x1, x22
000000000043d12c	mov	x2, x23
000000000043d130	bl	__ZN8nomToken15ChangeBondOrderERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_
000000000043d134	ldrsb	w8, [sp, #0x87]
000000000043d138	tbz	w8, #0x1f, 0x43d144
000000000043d13c	ldr	x0, [sp, #0x70]
000000000043d140	bl	0x889280 ; symbol stub for: __ZdlPv
000000000043d144	strb	w28, [x20, #0x30]
000000000043d148	ldr	x8, [x19, #0x370]
000000000043d14c	add	x0, x8, #0x18
000000000043d150	add	x8, sp, #0x70
000000000043d154	mov	w1, #0x2d
000000000043d158	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_S6_
000000000043d15c	mov	x24, x22
000000000043d160	ldr	x8, [x24, #0x18]!
000000000043d164	ldrb	w9, [x24, #0x17]
000000000043d168	sxtb	w10, w9
000000000043d16c	mov	x23, x24
000000000043d170	ldr	x11, [x23, #0x8]!
000000000043d174	cmp	w10, #0x0
000000000043d178	csel	x1, x8, x24, lt
000000000043d17c	csel	x2, x11, x9, lt
000000000043d180	add	x0, sp, #0x70
000000000043d184	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000043d188	ldp	x25, x8, [x0]
000000000043d18c	stur	x8, [x29, #-0x80]
000000000043d190	ldur	x8, [x0, #0xf]
000000000043d194	stur	x8, [x27, #0x27]
000000000043d198	ldrb	w26, [x0, #0x17]
000000000043d19c	stp	xzr, xzr, [x0, #0x8]
000000000043d1a0	str	xzr, [x0]
000000000043d1a4	ldrsb	w8, [x22, #0x2f]
000000000043d1a8	tbz	w8, #0x1f, 0x43d1b4
000000000043d1ac	ldr	x0, [x24]
000000000043d1b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000043d1b4	str	x25, [x22, #0x18]
000000000043d1b8	ldur	x8, [x29, #-0x80]
000000000043d1bc	str	x8, [x23]
000000000043d1c0	ldur	x8, [x27, #0x27]
000000000043d1c4	stur	x8, [x23, #0x7]
000000000043d1c8	strb	w26, [x22, #0x2f]
000000000043d1cc	ldrsb	w8, [sp, #0x87]
000000000043d1d0	tbz	w8, #0x1f, 0x43d1dc
000000000043d1d4	ldr	x0, [sp, #0x70]
000000000043d1d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000043d1dc	ldr	x1, [x19, #0x370]
000000000043d1e0	mov	x0, x20
000000000043d1e4	mov	w2, #0x1
000000000043d1e8	bl	__ZN7Segment10DeleteNodeEP10LigandNodeb
000000000043d1ec	mov	w8, #0x2
000000000043d1f0	str	w8, [x22, #0x34]
000000000043d1f4	ldr	x26, [x19, #0x370]
000000000043d1f8	adrp	x24, 1240 ; 0x915000
000000000043d1fc	add	x24, x24, #0x2f9 ; literal pool for: ""
000000000043d200	ldr	w8, [x19, #0x30]
000000000043d204	cmp	w8, #0x6
000000000043d208	b.ne	0x43d21c
000000000043d20c	ldr	w8, [x19, #0x34]
000000000043d210	cmp	w8, #0x3f
000000000043d214	ccmp	x26, #0x0, #0x4, eq
000000000043d218	b.ne	0x43d228
000000000043d21c	ldr	x19, [x19, #0x370]
000000000043d220	cbnz	x19, 0x43d0b0
000000000043d224	b	0x43dd6c
000000000043d228	ldr	w8, [x26, #0x30]
000000000043d22c	cmp	w8, #0x28
000000000043d230	lsl	x8, x28, x8
000000000043d234	mov	x9, #0x8
000000000043d238	movk	x9, #0x100, lsl #16
000000000043d23c	movk	x9, #0x1a0, lsl #32
000000000043d240	and	x8, x8, x9
000000000043d244	ccmp	x8, #0x0, #0x4, ls
000000000043d248	b.eq	0x43d380
000000000043d24c	mov	x0, x26
000000000043d250	bl	__ZNK8nomToken8HasRingsEv
000000000043d254	tbz	w0, #0x0, 0x43d270
000000000043d258	mov	x0, x20
000000000043d25c	mov	x1, x26
000000000043d260	mov	w2, #0x1
000000000043d264	mov	w3, #0x1
000000000043d268	bl	__ZN7Segment10MergeAmbigEP10LigandNodebb
000000000043d26c	b	0x43d41c
000000000043d270	mov	x0, x26
000000000043d274	bl	__ZNK10LigandNode12HasAttachOutEv
000000000043d278	tbnz	w0, #0x0, 0x43d2e0
000000000043d27c	ldp	x9, x8, [x26, #0x128]
000000000043d280	sub	x8, x8, x9
000000000043d284	lsr	x8, x8, #3
000000000043d288	cmp	w8, #0x2
000000000043d28c	b.lt	0x43d2e0
000000000043d290	mov	x0, x20
000000000043d294	mov	x1, x19
000000000043d298	mov	x2, x19
000000000043d29c	mov	w3, #0x2
000000000043d2a0	mov	w4, #0x0
000000000043d2a4	bl	__ZN7Segment22ConfirmMinimumOrdinalsEP10LigandNodeRS0_ib
000000000043d2a8	tbnz	w0, #0x0, 0x43d2e0
000000000043d2ac	mov	x0, x19
000000000043d2b0	mov	w1, #0x1
000000000043d2b4	mov	w2, #0x0
000000000043d2b8	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
000000000043d2bc	cmp	w0, #0x2
000000000043d2c0	b.eq	0x43d2e0
000000000043d2c4	ldr	w8, [x19, #0x40]
000000000043d2c8	cmp	w8, #0x2
000000000043d2cc	b.ne	0x43d2e0
000000000043d2d0	mov	w8, #0x6
000000000043d2d4	str	w8, [x19, #0x34]
000000000043d2d8	strb	w28, [x20, #0x30]
000000000043d2dc	b	0x43d21c
000000000043d2e0	mov	x0, x20
000000000043d2e4	mov	x1, x26
000000000043d2e8	mov	w2, #0x1
000000000043d2ec	mov	w3, #0x1
000000000043d2f0	bl	__ZN7Segment10MergeAmbigEP10LigandNodebb
000000000043d2f4	ldp	x9, x8, [x26, #0x140]
000000000043d2f8	sub	x8, x8, x9
000000000043d2fc	mov	x9, #0x100000000
000000000043d300	cmp	x9, x8, lsl #29
000000000043d304	b.gt	0x43d354
000000000043d308	mov	x23, #0x0
000000000043d30c	add	x22, x26, #0x48
000000000043d310	ldr	x8, [x22]
000000000043d314	ldr	x8, [x8, #0x138]
000000000043d318	mov	x0, x22
000000000043d31c	blr	x8
000000000043d320	cmp	x23, w0, sxtw
000000000043d324	b.ge	0x43d33c
000000000043d328	ldr	x8, [x26, #0x140]
000000000043d32c	ldr	x8, [x8, x23, lsl #3]
000000000043d330	ldr	w8, [x8, #0x1c]
000000000043d334	cmp	w8, #0x1
000000000043d338	b.ne	0x43d41c
000000000043d33c	add	x23, x23, #0x1
000000000043d340	ldp	x9, x8, [x26, #0x140]
000000000043d344	sub	x8, x8, x9
000000000043d348	lsr	x8, x8, #3
000000000043d34c	cmp	x23, w8, sxtw
000000000043d350	b.lt	0x43d310
000000000043d354	mov	x0, x26
000000000043d358	bl	__ZNK10LigandNode12HasAttachOutEv
000000000043d35c	cbz	w0, 0x43d378
000000000043d360	ldp	x8, x9, [x26, #0x198]
000000000043d364	cmp	x8, x9
000000000043d368	b.eq	0x43d390
000000000043d36c	ldr	w1, [x8]
000000000043d370	cmn	w1, #0x1
000000000043d374	b.ne	0x43d394
000000000043d378	mov	w23, #0x0
000000000043d37c	b	0x43d3a4
000000000043d380	ldr	w8, [x26, #0x34]
000000000043d384	cmp	w8, #0x47
000000000043d388	b.ne	0x43d21c
000000000043d38c	b	0x43d24c
000000000043d390	mov	w1, #0x0
000000000043d394	mov	x0, x26
000000000043d398	bl	__ZNK8nomToken5NatchEi
000000000043d39c	cmp	w0, #0x1
000000000043d3a0	cset	w23, gt
000000000043d3a4	ldp	x9, x8, [x26, #0x128]
000000000043d3a8	sub	x8, x8, x9
000000000043d3ac	lsr	x8, x8, #3
000000000043d3b0	cmp	w8, #0x1
000000000043d3b4	b.lt	0x43d41c
000000000043d3b8	mov	w22, #0x0
000000000043d3bc	mov	w24, #0x0
000000000043d3c0	mov	x0, x26
000000000043d3c4	mov	x1, x22
000000000043d3c8	bl	__ZNK8nomToken5NatchEi
000000000043d3cc	cmp	w0, #0x2
000000000043d3d0	b.ge	0x43d3dc
000000000043d3d4	mov	w24, #0x1
000000000043d3d8	b	0x43d3f4
000000000043d3dc	mov	x0, x26
000000000043d3e0	mov	x1, x22
000000000043d3e4	bl	__ZNK8nomToken5NatchEi
000000000043d3e8	cmp	w0, #0x2
000000000043d3ec	cset	w8, gt
000000000043d3f0	orr	w23, w8, w23
000000000043d3f4	add	w22, w22, #0x1
000000000043d3f8	ldp	x9, x8, [x26, #0x128]
000000000043d3fc	sub	x8, x8, x9
000000000043d400	lsr	x8, x8, #3
000000000043d404	cmp	w22, w8
000000000043d408	b.lt	0x43d3c0
000000000043d40c	orn	w8, w23, w24
000000000043d410	adrp	x24, 1240 ; 0x915000
000000000043d414	add	x24, x24, #0x2f9 ; literal pool for: ""
000000000043d418	tbz	w8, #0x0, 0x43d58c
000000000043d41c	sub	x22, x29, #0xa0
000000000043d420	ldp	x9, x8, [x26, #0x198]
000000000043d424	sub	x8, x8, x9
000000000043d428	cmp	x8, #0x8
000000000043d42c	b.ne	0x43d458
000000000043d430	ldr	x8, [x26]
000000000043d434	ldr	x8, [x8, #0x60]
000000000043d438	mov	x0, x26
000000000043d43c	blr	x8
000000000043d440	mov	x27, x0
000000000043d444	ldp	x8, x9, [x26, #0x198]
; ... (truncated 768 instructions)
```

### `Segment::BuildAmines()`

- **符号原名**：`__ZN7Segment11BuildAminesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1010 行

```asm
0000000000425e08	sub	sp, sp, #0x110
0000000000425e0c	stp	d9, d8, [sp, #0xa0]
0000000000425e10	stp	x28, x27, [sp, #0xb0]
0000000000425e14	stp	x26, x25, [sp, #0xc0]
0000000000425e18	stp	x24, x23, [sp, #0xd0]
0000000000425e1c	stp	x22, x21, [sp, #0xe0]
0000000000425e20	stp	x20, x19, [sp, #0xf0]
0000000000425e24	stp	x29, x30, [sp, #0x100]
0000000000425e28	add	x29, sp, #0x100
0000000000425e2c	mov	x19, x0
0000000000425e30	bl	__ZN7Segment11LastChunkOfEv
0000000000425e34	cbz	x0, 0x426d54
0000000000425e38	mov	x23, x0
0000000000425e3c	add	x8, sp, #0x20
0000000000425e40	add	x27, x8, #0x18
0000000000425e44	mov	w28, #0x1
0000000000425e48	mov	x26, #0x8
0000000000425e4c	movk	x26, #0x100, lsl #16
0000000000425e50	movk	x26, #0x1a0, lsl #32
0000000000425e54	adrp	x8, 1442 ; 0x9c7000
0000000000425e58	add	x8, x8, #0x8d8
0000000000425e5c	adrp	x9, 1344 ; 0x965000
0000000000425e60	ldr	d8, [x9, #0xdb0]
0000000000425e64	add	x22, x8, #0x10
0000000000425e68	adrp	x21, 1438 ; 0x9c3000
0000000000425e6c	add	x21, x21, #0xe10
0000000000425e70	add	x20, x21, #0x10
0000000000425e74	ldr	x8, [x23, #0x378]
0000000000425e78	cbz	x8, 0x426d54
0000000000425e7c	ldr	w8, [x23, #0x30]
0000000000425e80	cmp	w8, #0x28
0000000000425e84	lsl	x9, x28, x8
0000000000425e88	and	x9, x9, x26
0000000000425e8c	ccmp	x9, #0x0, #0x4, ls
0000000000425e90	b.eq	0x426108
0000000000425e94	ldp	x10, x9, [x23, #0x128]
0000000000425e98	sub	x9, x9, x10
0000000000425e9c	and	x9, x9, #0x7fffffff8
0000000000425ea0	cmp	x9, #0x8
0000000000425ea4	b.ne	0x426114
0000000000425ea8	cmp	w8, #0x3
0000000000425eac	b.ne	0x425ebc
0000000000425eb0	ldr	w8, [x23, #0x34]
0000000000425eb4	cmp	w8, #0x43
0000000000425eb8	b.eq	0x426114
0000000000425ebc	mov	x24, x23
0000000000425ec0	ldr	x8, [x24, #0x48]!
0000000000425ec4	ldr	x8, [x8, #0x130]
0000000000425ec8	mov	x0, x24
0000000000425ecc	blr	x8
0000000000425ed0	cmp	w0, #0x1
0000000000425ed4	b.lt	0x426114
0000000000425ed8	ldr	x8, [x23, #0x128]
0000000000425edc	ldr	x8, [x8]
0000000000425ee0	ldr	w8, [x8, #0x14]
0000000000425ee4	cmp	w8, #0x7
0000000000425ee8	b.ne	0x426114
0000000000425eec	ldr	w8, [x23, #0x34]
0000000000425ef0	sub	w9, w8, #0x3a
0000000000425ef4	cmp	w9, #0x2
0000000000425ef8	b.lo	0x426114
0000000000425efc	cmp	w8, #0x46
0000000000425f00	b.eq	0x426114
0000000000425f04	cmp	w8, #0x80
0000000000425f08	b.eq	0x426114
0000000000425f0c	mov	x0, x23
0000000000425f10	bl	__ZNK10LigandNode12HasAttachOutEv
0000000000425f14	tbnz	w0, #0x0, 0x426114
0000000000425f18	mov	x0, x23
0000000000425f1c	bl	__ZNK8nomToken17IsMetallicElementEv
0000000000425f20	tbnz	w0, #0x0, 0x426114
0000000000425f24	mov	x0, x23
0000000000425f28	mov	w1, #0x0
0000000000425f2c	mov	x2, #0x0
0000000000425f30	mov	w3, #0x1
0000000000425f34	bl	__ZNK8nomToken17TotalFreeValencesEbP5ccSeti
0000000000425f38	cmp	w0, #0x1
0000000000425f3c	b.lt	0x426114
0000000000425f40	add	x8, x23, #0x378
0000000000425f44	str	x8, [sp, #0x18]
0000000000425f48	ldr	x0, [x8]
0000000000425f4c	ldp	x9, x8, [x0, #0x180]
0000000000425f50	cmp	x8, x9
0000000000425f54	b.eq	0x425f7c
0000000000425f58	ldr	x8, [x23]
0000000000425f5c	ldr	x8, [x8, #0x30]
0000000000425f60	mov	x0, x23
0000000000425f64	blr	x8
0000000000425f68	cmp	w0, #0x0
0000000000425f6c	b.gt	0x426114
0000000000425f70	ldr	x8, [sp, #0x18]
0000000000425f74	ldr	x0, [x8]
0000000000425f78	cbz	x0, 0x425fa4
0000000000425f7c	ldr	w8, [x0, #0x30]
0000000000425f80	cmp	w8, #0x3
0000000000425f84	b.ne	0x425fa4
0000000000425f88	ldr	w8, [x0, #0x34]
0000000000425f8c	cmp	w8, #0x3
0000000000425f90	b.eq	0x425fe8
0000000000425f94	cmp	w8, #0x7d
0000000000425f98	b.eq	0x425fe8
0000000000425f9c	cmp	w8, #0x1b
0000000000425fa0	b.eq	0x425fe8
0000000000425fa4	bl	__ZNK8nomToken8HasRingsEv
0000000000425fa8	cbz	w0, 0x426190
0000000000425fac	ldr	x8, [sp, #0x18]
0000000000425fb0	ldr	x25, [x8]
0000000000425fb4	str	w28, [sp, #0x58]
0000000000425fb8	add	x1, sp, #0x58
0000000000425fbc	mov	x0, x25
0000000000425fc0	mov	w2, #0x0
0000000000425fc4	mov	w3, #-0x1
0000000000425fc8	mov	x4, #0x0
0000000000425fcc	bl	__ZN8nomToken23FindAttachmentCandidateERKiiiPS_
0000000000425fd0	mov	x1, x0
0000000000425fd4	mov	x0, x25
0000000000425fd8	bl	__ZNK8nomToken8IsInRingEi
0000000000425fdc	cbz	w0, 0x426190
0000000000425fe0	ldr	x8, [sp, #0x18]
0000000000425fe4	ldr	x0, [x8]
0000000000425fe8	ldr	x8, [x0, #0x378]
0000000000425fec	cbz	x8, 0x426190
0000000000425ff0	bl	__ZNK10LigandNode12HasAttachOutEv
0000000000425ff4	mov	x9, x0
0000000000425ff8	ldr	x8, [sp, #0x18]
0000000000425ffc	ldr	x8, [x8]
0000000000426000	ldr	x0, [x8, #0x378]
0000000000426004	cbz	w9, 0x426120
0000000000426008	cbz	x0, 0x426190
000000000042600c	ldr	w9, [x0, #0x30]
0000000000426010	cmp	w9, #0x6
0000000000426014	b.ne	0x426190
0000000000426018	ldr	w9, [x0, #0x34]
000000000042601c	sub	w9, w9, #0x40
0000000000426020	cmn	w9, #0x3
0000000000426024	b.hi	0x426190
0000000000426028	ldr	w25, [x0, #0x40]
000000000042602c	cmp	w25, #0x2
0000000000426030	b.lt	0x426190
0000000000426034	ldr	x9, [x0, #0x378]
0000000000426038	cbz	x9, 0x426190
000000000042603c	ldr	w10, [x9, #0x30]
0000000000426040	cmp	w10, #0x28
0000000000426044	b.hi	0x426944
0000000000426048	lsl	x11, x28, x10
000000000042604c	tst	x11, x26
0000000000426050	b.eq	0x426944
0000000000426054	ldr	x9, [x8]
0000000000426058	ldr	x9, [x9, #0x20]
000000000042605c	mov	x0, x8
0000000000426060	blr	x9
0000000000426064	str	w0, [sp, #0x8]
0000000000426068	ldr	x8, [x23, #0x378]
000000000042606c	ldr	x8, [x8, #0x378]
0000000000426070	ldr	x0, [x8, #0x378]
0000000000426074	ldr	x8, [x0]
0000000000426078	ldr	x8, [x8, #0x20]
000000000042607c	blr	x8
0000000000426080	str	w0, [sp, #0x4]
0000000000426084	ldr	w8, [sp, #0x8]
0000000000426088	madd	w25, w8, w25, w0
000000000042608c	mov	x0, x23
0000000000426090	mov	w1, #0x0
0000000000426094	mov	x2, #0x0
0000000000426098	mov	w3, #0x1
000000000042609c	bl	__ZNK8nomToken17TotalFreeValencesEbP5ccSeti
00000000004260a0	cmp	w25, w0
00000000004260a4	b.le	0x426190
00000000004260a8	ldr	x8, [sp, #0x18]
00000000004260ac	ldr	x8, [x8]
00000000004260b0	ldr	x8, [x8, #0x378]
00000000004260b4	ldr	x0, [x8, #0x378]
00000000004260b8	ldr	w9, [x0, #0x34]
00000000004260bc	cmp	w9, #0x2f
00000000004260c0	b.ne	0x4260d4
00000000004260c4	ldr	w8, [x8, #0x40]
00000000004260c8	ldr	w9, [sp, #0x4]
00000000004260cc	cmp	w9, w8
00000000004260d0	b.ne	0x426190
00000000004260d4	mov	w1, #0x1
00000000004260d8	mov	w2, #0x0
00000000004260dc	bl	__ZN7Segment17CountPrevOrdinalsEP10LigandNodebb
00000000004260e0	cmp	w0, #0x1
00000000004260e4	b.eq	0x426190
00000000004260e8	ldr	x8, [sp, #0x18]
00000000004260ec	ldr	x8, [x8]
00000000004260f0	ldr	x0, [x8, #0x378]
00000000004260f4	ldr	w8, [x0, #0x40]
00000000004260f8	ldr	w9, [sp, #0x4]
00000000004260fc	cmp	w9, w8
0000000000426100	b.ge	0x426124
0000000000426104	b	0x426190
0000000000426108	ldr	w9, [x23, #0x34]
000000000042610c	cmp	w9, #0x47
0000000000426110	b.eq	0x425e94
0000000000426114	ldr	x23, [x23, #0x378]
0000000000426118	cbnz	x23, 0x425e74
000000000042611c	b	0x426d54
0000000000426120	cbz	x0, 0x426190
0000000000426124	ldr	w8, [x0, #0x30]
0000000000426128	sub	w9, w8, #0x1
000000000042612c	cmp	w9, #0x6
0000000000426130	b.ls	0x426154
0000000000426134	cmp	w8, #0x28
0000000000426138	b.hi	0x42617c
000000000042613c	lsl	x8, x28, x8
0000000000426140	mov	x9, #0x1000000
0000000000426144	movk	x9, #0x1a0, lsl #32
0000000000426148	tst	x8, x9
000000000042614c	b.ne	0x426188
0000000000426150	b	0x42617c
0000000000426154	adrp	x11, 1343 ; 0x965000
0000000000426158	add	x11, x11, #0xe23
000000000042615c	adr	x8, #16
0000000000426160	ldrb	w10, [x11, x9]
0000000000426164	add	x8, x8, x10, lsl #2
0000000000426168	br	x8
000000000042616c	ldr	w8, [x0, #0x34]
0000000000426170	sub	w8, w8, #0x40
0000000000426174	cmn	w8, #0x2
0000000000426178	b.lo	0x426408
000000000042617c	ldr	w8, [x0, #0x34]
0000000000426180	cmp	w8, #0x47
0000000000426184	b.ne	0x426190
0000000000426188	bl	__ZNK8nomToken8HasRingsEv
000000000042618c	tbnz	w0, #0x0, 0x426408
0000000000426190	ldr	x8, [sp, #0x18]
0000000000426194	ldr	x0, [x8]
0000000000426198	str	x27, [sp, #0x10]
000000000042619c	cbz	x0, 0x4266a4
00000000004261a0	ldr	w8, [x0, #0x30]
00000000004261a4	cmp	w8, #0x28
00000000004261a8	b.hi	0x4261e0
00000000004261ac	lsl	x8, x28, x8
00000000004261b0	tst	x8, x26
00000000004261b4	b.eq	0x4261e0
00000000004261b8	bl	__ZNK10LigandNode12HasAttachOutEv
00000000004261bc	tbnz	w0, #0x0, 0x4261ec
00000000004261c0	ldr	x8, [sp, #0x18]
00000000004261c4	ldr	x0, [x8]
00000000004261c8	bl	__ZNK8nomToken7IsMetalEv
00000000004261cc	tbnz	w0, #0x0, 0x4261ec
00000000004261d0	ldrb	w8, [x23, #0x380]
00000000004261d4	cmp	w8, #0x61
00000000004261d8	b.ne	0x4261ec
00000000004261dc	b	0x4263c8
00000000004261e0	ldr	w8, [x0, #0x34]
00000000004261e4	cmp	w8, #0x47
00000000004261e8	b.eq	0x4261b8
00000000004261ec	ldr	x8, [sp, #0x18]
; ... (truncated 760 instructions)
```

### `Segment::FixAlkPrefixes()`

- **符号原名**：`__ZN7Segment14FixAlkPrefixesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：944 行

```asm
00000000004078ec	sub	sp, sp, #0xc0
00000000004078f0	stp	d9, d8, [sp, #0x50]
00000000004078f4	stp	x28, x27, [sp, #0x60]
00000000004078f8	stp	x26, x25, [sp, #0x70]
00000000004078fc	stp	x24, x23, [sp, #0x80]
0000000000407900	stp	x22, x21, [sp, #0x90]
0000000000407904	stp	x20, x19, [sp, #0xa0]
0000000000407908	stp	x29, x30, [sp, #0xb0]
000000000040790c	add	x29, sp, #0xb0
0000000000407910	stp	xzr, xzr, [sp, #0x40]
0000000000407914	ldr	x1, [x0, #0x8]
0000000000407918	str	x1, [sp, #0x38]
000000000040791c	cbz	x1, 0x4085f0
0000000000407920	mov	x19, x0
0000000000407924	mov	w27, #0x1
0000000000407928	movi.2s	v8, #0x3
000000000040792c	mov	x21, #0x8
0000000000407930	movk	x21, #0x100, lsl #16
0000000000407934	movk	x21, #0x1a0, lsl #32
0000000000407938	ldr	x10, [x1, #0x370]
000000000040793c	ldr	w9, [x1, #0x30]
0000000000407940	cbz	x10, 0x4085d8
0000000000407944	mov	x8, x9
0000000000407948	mov	x23, x1
000000000040794c	cmp	w9, #0x6
0000000000407950	b.ne	0x407968
0000000000407954	ldr	w8, [x1, #0x34]
0000000000407958	sub	w8, w8, #0x40
000000000040795c	cmn	w8, #0x2
0000000000407960	csel	x23, x10, x1, lo
0000000000407964	ldr	w8, [x23, #0x30]
0000000000407968	stp	xzr, xzr, [sp, #0x40]
000000000040796c	cmp	w8, #0x8
0000000000407970	b.ne	0x4079b8
0000000000407974	str	x23, [sp, #0x48]
0000000000407978	ldr	x23, [x23, #0x370]
000000000040797c	cbz	x23, 0x407b84
0000000000407980	ldr	w8, [x23, #0x30]
0000000000407984	cmp	w8, #0x8
0000000000407988	b.eq	0x4079a8
000000000040798c	cmp	w8, #0x3
0000000000407990	b.ne	0x407b84
0000000000407994	ldr	w8, [x23, #0x34]
0000000000407998	cmp	w8, #0x43
000000000040799c	b.ne	0x407b84
00000000004079a0	ldrb	w8, [x23, #0x369]
00000000004079a4	cbz	w8, 0x407b84
00000000004079a8	mov	w20, #0x0
00000000004079ac	str	x23, [sp, #0x40]
00000000004079b0	ldr	x23, [x23, #0x370]
00000000004079b4	b	0x407b88
00000000004079b8	cmp	w8, #0x3
00000000004079bc	b.ne	0x4079d4
00000000004079c0	ldr	w10, [x23, #0x34]
00000000004079c4	cmp	w10, #0x43
00000000004079c8	b.ne	0x4079d4
00000000004079cc	ldrb	w10, [x23, #0x369]
00000000004079d0	cbnz	w10, 0x407974
00000000004079d4	ldp	x11, x10, [x23, #0x128]
00000000004079d8	sub	x10, x10, x11
00000000004079dc	and	x10, x10, #0x7fffffff8
00000000004079e0	cmp	x10, #0x8
00000000004079e4	ccmp	w9, #0x6, #0x0, eq
00000000004079e8	b.ne	0x407b84
00000000004079ec	ldr	w9, [x1, #0x34]
00000000004079f0	sub	w9, w9, #0x40
00000000004079f4	cmn	w9, #0x3
00000000004079f8	b.hi	0x407b84
00000000004079fc	cmp	w8, #0x3
0000000000407a00	b.ne	0x407ab4
0000000000407a04	ldr	w8, [x23, #0x34]
0000000000407a08	cmp	w8, #0x43
0000000000407a0c	b.ne	0x407adc
0000000000407a10	ldr	w8, [x1, #0x40]
0000000000407a14	cmp	w8, #0x2
0000000000407a18	b.ne	0x407adc
0000000000407a1c	mov	x0, x23
0000000000407a20	mov	w1, #0x0
0000000000407a24	mov	w2, #0x0
0000000000407a28	mov	w3, #0x0
0000000000407a2c	bl	__ZNK8nomToken12FreeValencesEibb
0000000000407a30	sub	w8, w0, #0x1
0000000000407a34	cmp	w8, #0x3
0000000000407a38	b.lo	0x407a8c
0000000000407a3c	bl	__Z11csGetPTablev
0000000000407a40	mov	x0, x23
0000000000407a44	ldr	x8, [x0, #0x48]!
0000000000407a48	ldr	x8, [x8, #0x130]
0000000000407a4c	blr	x8
0000000000407a50	cmp	w0, #0x1
0000000000407a54	b.lt	0x407b84
0000000000407a58	ldr	x8, [x23, #0x128]
0000000000407a5c	ldr	x8, [x8]
0000000000407a60	ldr	w8, [x8, #0x14]
0000000000407a64	sub	w9, w8, #0x22
0000000000407a68	cmp	w9, #0x32
0000000000407a6c	b.hi	0x407a84
0000000000407a70	lsl	x9, x27, x9
0000000000407a74	mov	x10, #0x4000000040000
0000000000407a78	movk	x10, #0x1
0000000000407a7c	tst	x9, x10
0000000000407a80	b.ne	0x407a8c
0000000000407a84	cmp	w8, #0x10
0000000000407a88	b.ne	0x407b84
0000000000407a8c	mov	x0, x23
0000000000407a90	mov	w1, #0xe
0000000000407a94	bl	__ZN7Segment18FindNextTypedChunkEP10LigandNodei
0000000000407a98	cbz	x0, 0x407f1c
0000000000407a9c	ldr	x8, [x23, #0x370]
0000000000407aa0	cbz	x8, 0x407b84
0000000000407aa4	mov	w9, #0x2d
0000000000407aa8	strb	w9, [x8, #0x380]
0000000000407aac	mov	w20, #0x1
0000000000407ab0	b	0x407b88
0000000000407ab4	cmp	w8, #0x28
0000000000407ab8	b.hi	0x407acc
0000000000407abc	mov	w8, w8
0000000000407ac0	lsl	x8, x27, x8
0000000000407ac4	tst	x8, x21
0000000000407ac8	b.ne	0x407ae8
0000000000407acc	ldr	w8, [x23, #0x34]
0000000000407ad0	cmp	w8, #0x47
0000000000407ad4	b.eq	0x407ae8
0000000000407ad8	b	0x407b84
0000000000407adc	ldr	w8, [x23, #0x34]
0000000000407ae0	cmp	w8, #0x43
0000000000407ae4	b.eq	0x407b84
0000000000407ae8	ldr	w8, [x23, #0x34]
0000000000407aec	cmp	w8, #0x46
0000000000407af0	b.eq	0x407b84
0000000000407af4	mov	x22, x23
0000000000407af8	ldr	x8, [x22, #0x48]!
0000000000407afc	ldr	x8, [x8, #0x130]
0000000000407b00	mov	x0, x22
0000000000407b04	blr	x8
0000000000407b08	cmp	w0, #0x1
0000000000407b0c	b.lt	0x407b84
0000000000407b10	ldr	x8, [x23, #0x128]
0000000000407b14	ldr	x8, [x8]
0000000000407b18	ldr	w8, [x8, #0x14]
0000000000407b1c	cmp	w8, #0xf
0000000000407b20	b.lt	0x407b84
0000000000407b24	bl	__Z11csGetPTablev
0000000000407b28	ldr	x8, [x22]
0000000000407b2c	ldr	x8, [x8, #0x130]
0000000000407b30	mov	x0, x22
0000000000407b34	blr	x8
0000000000407b38	cmp	w0, #0x1
0000000000407b3c	b.lt	0x407b84
0000000000407b40	ldr	x8, [x23, #0x128]
0000000000407b44	ldr	x8, [x8]
0000000000407b48	ldr	w8, [x8, #0x14]
0000000000407b4c	cmp	w8, #0x33
0000000000407b50	b.hi	0x407b6c
0000000000407b54	lsl	x9, x27, x8
0000000000407b58	mov	x10, #0x8080
0000000000407b5c	movk	x10, #0x2, lsl #32
0000000000407b60	movk	x10, #0x8, lsl #48
0000000000407b64	tst	x9, x10
0000000000407b68	b.ne	0x407b74
0000000000407b6c	cmp	w8, #0x53
0000000000407b70	b.ne	0x407b84
0000000000407b74	ldr	x8, [sp, #0x38]
0000000000407b78	ldr	w8, [x8, #0x40]
0000000000407b7c	cmp	w8, #0x2
0000000000407b80	b.ge	0x407a1c
0000000000407b84	mov	w20, #0x0
0000000000407b88	mov	w22, #0x1
0000000000407b8c	ldr	x0, [sp, #0x48]
0000000000407b90	cbz	x0, 0x407bbc
0000000000407b94	ldr	x8, [sp, #0x40]
0000000000407b98	cbz	x8, 0x407bbc
0000000000407b9c	mov	w1, #0x0
0000000000407ba0	mov	w2, #0x0
0000000000407ba4	mov	w3, #0x0
0000000000407ba8	bl	__ZNK8nomToken12FreeValencesEibb
0000000000407bac	cmp	w0, #0x1
0000000000407bb0	b.gt	0x407bbc
0000000000407bb4	ldr	x8, [sp, #0x38]
0000000000407bb8	b	0x407c4c
0000000000407bbc	ldr	x8, [sp, #0x38]
0000000000407bc0	ldr	x10, [x8, #0x378]
0000000000407bc4	cbz	x10, 0x407c2c
0000000000407bc8	ldr	w9, [x10, #0x30]
0000000000407bcc	cmp	w9, #0xa
0000000000407bd0	b.ne	0x407c2c
0000000000407bd4	ldr	x1, [x8, #0x370]
0000000000407bd8	cbz	x1, 0x407c2c
0000000000407bdc	ldr	w9, [x1, #0x30]
0000000000407be0	cmp	w9, #0x28
0000000000407be4	lsl	x9, x27, x9
0000000000407be8	and	x9, x9, x21
0000000000407bec	ccmp	x9, #0x0, #0x4, ls
0000000000407bf0	b.eq	0x407c20
0000000000407bf4	ldr	x9, [x1, #0x370]
0000000000407bf8	cbz	x9, 0x407c2c
0000000000407bfc	ldr	w9, [x9, #0x30]
0000000000407c00	cmp	w9, #0x1d
0000000000407c04	b.ne	0x407c2c
0000000000407c08	ldp	x11, x9, [x1, #0x128]
0000000000407c0c	sub	x9, x9, x11
0000000000407c10	and	x9, x9, #0x7fffffff8
0000000000407c14	cmp	x9, #0x8
0000000000407c18	b.ne	0x407c2c
0000000000407c1c	b	0x407c50
0000000000407c20	ldr	w9, [x1, #0x34]
0000000000407c24	cmp	w9, #0x47
0000000000407c28	b.eq	0x407bf4
0000000000407c2c	ldr	w9, [x8, #0x34]
0000000000407c30	cmp	w9, #0x13
0000000000407c34	b.eq	0x407c4c
0000000000407c38	ldr	w11, [x8, #0x30]
0000000000407c3c	cmp	w9, #0x3f
0000000000407c40	ccmp	w11, #0x6, #0x0, eq
0000000000407c44	ccmp	w11, #0xb, #0x4, ne
0000000000407c48	b.ne	0x407c5c
0000000000407c4c	ldr	x1, [x8, #0x370]
0000000000407c50	str	x1, [sp, #0x38]
0000000000407c54	cbnz	x1, 0x407938
0000000000407c58	b	0x4085f0
0000000000407c5c	ldr	x9, [sp, #0x48]
0000000000407c60	cbnz	x9, 0x407c70
0000000000407c64	ldr	w11, [x8, #0x40]
0000000000407c68	cmp	w11, #0x4
0000000000407c6c	b.le	0x407c4c
0000000000407c70	cbz	x10, 0x407c98
0000000000407c74	cmp	x9, #0x0
0000000000407c78	cset	w11, eq
0000000000407c7c	ldr	w10, [x10, #0x30]
0000000000407c80	cmp	w10, #0xa
0000000000407c84	b.eq	0x407ca4
0000000000407c88	eor	w10, w20, #0x1
0000000000407c8c	orr	w10, w11, w10
0000000000407c90	tbnz	w10, #0x0, 0x407d08
0000000000407c94	b	0x407ca4
0000000000407c98	cbz	x9, 0x407d08
0000000000407c9c	eor	w10, w20, #0x1
0000000000407ca0	cbnz	w10, 0x407d08
0000000000407ca4	cbz	x23, 0x407d2c
0000000000407ca8	ldr	w10, [x23, #0x30]
0000000000407cac	mov	x1, x23
0000000000407cb0	cmp	w10, #0x6
0000000000407cb4	b.ne	0x407d24
0000000000407cb8	ldr	w8, [x1, #0x34]
0000000000407cbc	and	w8, w8, #0xfffffffe
0000000000407cc0	mov	w11, #0x1
0000000000407cc4	cmp	w8, #0x3e
0000000000407cc8	b.eq	0x407d34
0000000000407ccc	cbnz	x9, 0x407d34
0000000000407cd0	ldr	x8, [sp, #0x38]
; ... (truncated 694 instructions)
```

### `Segment::BuildGlycols()`

- **符号原名**：`__ZN7Segment12BuildGlycolsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：853 行

```asm
000000000042e184	stp	x28, x27, [sp, #-0x60]!
000000000042e188	stp	x26, x25, [sp, #0x10]
000000000042e18c	stp	x24, x23, [sp, #0x20]
000000000042e190	stp	x22, x21, [sp, #0x30]
000000000042e194	stp	x20, x19, [sp, #0x40]
000000000042e198	stp	x29, x30, [sp, #0x50]
000000000042e19c	add	x29, sp, #0x50
000000000042e1a0	sub	sp, sp, #0x3f0
000000000042e1a4	adrp	x8, 1398 ; 0x9a4000
000000000042e1a8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000042e1ac	ldr	x8, [x8]
000000000042e1b0	stur	x8, [x29, #-0x60]
000000000042e1b4	ldr	x1, [x0, #0x8]
000000000042e1b8	str	x1, [sp, #0x20]
000000000042e1bc	cbz	x1, 0x42ed38
000000000042e1c0	mov	x19, x0
000000000042e1c4	sub	x25, x29, #0x78
000000000042e1c8	mov	w27, #0x1
000000000042e1cc	adrp	x20, 1255 ; 0x915000
000000000042e1d0	add	x20, x20, #0x2f9 ; literal pool for: ""
000000000042e1d4	adrp	x28, 1255 ; 0x915000
000000000042e1d8	add	x28, x28, #0x6c1 ; literal pool for: " "
000000000042e1dc	ldr	w8, [x1, #0x30]
000000000042e1e0	add	x9, x1, #0x378
000000000042e1e4	cmp	w8, #0x10
000000000042e1e8	add	x10, sp, #0x20
000000000042e1ec	csel	x9, x9, x10, eq
000000000042e1f0	ldr	x22, [x9]
000000000042e1f4	b.eq	0x42e204
000000000042e1f8	ldr	w9, [x1, #0x34]
000000000042e1fc	cmp	w9, #0x40
000000000042e200	b.ne	0x42e2a4
000000000042e204	cbz	x22, 0x42e27c
000000000042e208	ldr	w8, [x22, #0x30]
000000000042e20c	cmp	w8, #0x28
000000000042e210	lsl	x8, x27, x8
000000000042e214	mov	x9, #0x8
000000000042e218	movk	x9, #0x100, lsl #16
000000000042e21c	movk	x9, #0x1a0, lsl #32
000000000042e220	and	x8, x8, x9
000000000042e224	ccmp	x8, #0x0, #0x4, ls
000000000042e228	b.eq	0x42e2ec
000000000042e22c	ldr	x8, [x22]
000000000042e230	ldr	x8, [x8, #0x20]
000000000042e234	mov	x0, x22
000000000042e238	blr	x8
000000000042e23c	cmp	w0, #0x1
000000000042e240	b.ne	0x42e2f8
000000000042e244	ldr	w8, [x22, #0x38]
000000000042e248	cmp	w8, #0x0
000000000042e24c	b.le	0x42e2c4
000000000042e250	ldr	x1, [sp, #0x20]
000000000042e254	cbz	x1, 0x42e3fc
000000000042e258	ldr	w8, [x1, #0x30]
000000000042e25c	cmp	w8, #0x10
000000000042e260	b.ne	0x42e2f8
000000000042e264	mov	x0, x19
000000000042e268	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
000000000042e26c	mov	x1, x0
000000000042e270	str	x0, [sp, #0x20]
000000000042e274	cbnz	x1, 0x42e1dc
000000000042e278	b	0x42ed38
000000000042e27c	ldr	x9, [x1, #0x370]
000000000042e280	cbz	x9, 0x42e2ac
000000000042e284	cmp	w8, #0x10
000000000042e288	b.ne	0x42e2bc
000000000042e28c	mov	x0, x19
000000000042e290	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
000000000042e294	mov	x22, x0
000000000042e298	str	x0, [sp, #0x20]
000000000042e29c	cbnz	x22, 0x42e3fc
000000000042e2a0	b	0x42e5cc
000000000042e2a4	ldr	x1, [x1, #0x370]
000000000042e2a8	b	0x42e2b0
000000000042e2ac	mov	x1, #0x0
000000000042e2b0	str	x1, [sp, #0x20]
000000000042e2b4	cbnz	x1, 0x42e1dc
000000000042e2b8	b	0x42ed38
000000000042e2bc	mov	x22, x1
000000000042e2c0	b	0x42e3fc
000000000042e2c4	ldr	x8, [x22, #0x378]
000000000042e2c8	cbz	x8, 0x42e2f8
000000000042e2cc	ldr	w9, [x8, #0x30]
000000000042e2d0	cmp	w9, #0x6
000000000042e2d4	b.ne	0x42e2f8
000000000042e2d8	ldr	w8, [x8, #0x34]
000000000042e2dc	sub	w8, w8, #0x40
000000000042e2e0	cmn	w8, #0x3
000000000042e2e4	b.ls	0x42e250
000000000042e2e8	b	0x42e2f8
000000000042e2ec	ldr	w8, [x22, #0x34]
000000000042e2f0	cmp	w8, #0x47
000000000042e2f4	b.eq	0x42e22c
000000000042e2f8	ldr	x1, [sp, #0x20]
000000000042e2fc	cbz	x1, 0x42e3fc
000000000042e300	ldr	w8, [x1, #0x30]
000000000042e304	cmp	w8, #0x10
000000000042e308	b.ne	0x42e3fc
000000000042e30c	ldr	w8, [x22, #0x30]
000000000042e310	cmp	w8, #0x28
000000000042e314	lsl	x8, x27, x8
000000000042e318	mov	x9, #0x8
000000000042e31c	movk	x9, #0x100, lsl #16
000000000042e320	movk	x9, #0x1a0, lsl #32
000000000042e324	and	x8, x8, x9
000000000042e328	ccmp	x8, #0x0, #0x4, ls
000000000042e32c	b.eq	0x42e4a4
000000000042e330	add	x0, x22, #0x48
000000000042e334	bl	__ZNK10ccMolecule35HasNonStoichiometryMoleculePropertyEv
000000000042e338	cbnz	w0, 0x42ed70
000000000042e33c	mov	x0, x22
000000000042e340	bl	__ZNK10LigandNode12HasAttachOutEv
000000000042e344	tbnz	w0, #0x0, 0x42e3fc
000000000042e348	add	x8, sp, #0x28
000000000042e34c	mov	x0, x22
000000000042e350	mov	w1, #0x0
000000000042e354	bl	__ZN8nomToken31DoubleBondToAttachOutCandidatesEb
000000000042e358	ldr	w8, [sp, #0x78]
000000000042e35c	ldr	x1, [sp, #0x20]
000000000042e360	cmn	w8, #0x1
000000000042e364	b.eq	0x42e3e0
000000000042e368	ldr	w2, [x1, #0x38]
000000000042e36c	add	x1, sp, #0x28
000000000042e370	mov	x0, x22
000000000042e374	bl	__ZN8nomToken18BondsAreEquivalentERK5ccSeti
000000000042e378	tbnz	w0, #0x0, 0x42e380
000000000042e37c	strb	w27, [x22, #0x1d2]
000000000042e380	ldr	x8, [sp, #0x20]
000000000042e384	ldr	w8, [x8, #0x38]
000000000042e388	cmp	w8, #0x1
000000000042e38c	b.lt	0x42e3f0
000000000042e390	mov	w23, #0x0
000000000042e394	add	x0, sp, #0x28
000000000042e398	mov	w1, #-0x1
000000000042e39c	bl	__ZNK5ccSet7NextMemEi
000000000042e3a0	mov	x1, x0
000000000042e3a4	mov	x0, x22
000000000042e3a8	bl	__ZN8nomToken22DoubleBondToAttachOutsEi
000000000042e3ac	add	x0, sp, #0x28
000000000042e3b0	mov	w1, #-0x1
000000000042e3b4	bl	__ZNK5ccSet7NextMemEi
000000000042e3b8	mov	x1, x0
000000000042e3bc	add	x0, sp, #0x28
000000000042e3c0	mov	w2, #0x0
000000000042e3c4	bl	__ZN5ccSet6SetMemEib
000000000042e3c8	add	w23, w23, #0x1
000000000042e3cc	ldr	x8, [sp, #0x20]
000000000042e3d0	ldr	w8, [x8, #0x38]
000000000042e3d4	cmp	w23, w8
000000000042e3d8	b.lt	0x42e394
000000000042e3dc	b	0x42e3f0
000000000042e3e0	mov	x0, x19
000000000042e3e4	bl	__ZN7Segment22ReplaceWithNextLexNameEP10LigandNode
000000000042e3e8	mov	x22, x0
000000000042e3ec	str	x0, [sp, #0x20]
000000000042e3f0	add	x0, sp, #0x28
000000000042e3f4	bl	__ZN5ccSetD1Ev
000000000042e3f8	cbz	x22, 0x42e5cc
000000000042e3fc	ldr	w8, [x22, #0x30]
000000000042e400	cmp	w8, #0x28
000000000042e404	lsl	x8, x27, x8
000000000042e408	mov	x9, #0x8
000000000042e40c	movk	x9, #0x100, lsl #16
000000000042e410	movk	x9, #0x1a0, lsl #32
000000000042e414	and	x8, x8, x9
000000000042e418	ccmp	x8, #0x0, #0x4, ls
000000000042e41c	b.eq	0x42e494
000000000042e420	ldr	x8, [sp, #0x20]
000000000042e424	cbz	x8, 0x42e5cc
000000000042e428	ldr	w8, [x8, #0x30]
000000000042e42c	cmp	w8, #0x10
000000000042e430	b.ne	0x42e5cc
000000000042e434	ldr	x8, [x22]
000000000042e438	ldr	x8, [x8, #0x20]
000000000042e43c	mov	x0, x22
000000000042e440	blr	x8
000000000042e444	cmp	w0, #0x2
000000000042e448	b.lt	0x42e4d8
000000000042e44c	mov	x0, x19
000000000042e450	mov	x1, x22
000000000042e454	mov	w2, #0x0
000000000042e458	mov	w3, #0x1
000000000042e45c	bl	__ZN7Segment10MergeAmbigEP10LigandNodebb
000000000042e460	cbz	w0, 0x42e4d8
000000000042e464	ldr	x8, [x22]
000000000042e468	ldr	x8, [x8, #0x60]
000000000042e46c	mov	x0, x22
000000000042e470	blr	x8
000000000042e474	cmp	w0, #0x2
000000000042e478	b.lt	0x42e4d8
000000000042e47c	mov	x23, x0
000000000042e480	ldp	x8, x9, [x22, #0x198]
000000000042e484	cmp	x8, x9
000000000042e488	b.eq	0x42e4b4
000000000042e48c	ldr	w24, [x8]
000000000042e490	b	0x42e4b8
000000000042e494	ldr	w8, [x22, #0x34]
000000000042e498	cmp	w8, #0x47
000000000042e49c	b.eq	0x42e420
000000000042e4a0	b	0x42e5cc
000000000042e4a4	ldr	w8, [x22, #0x34]
000000000042e4a8	cmp	w8, #0x47
000000000042e4ac	b.ne	0x42e28c
000000000042e4b0	b	0x42e330
000000000042e4b4	mov	w24, #0x0
000000000042e4b8	str	x8, [x22, #0x1a0]
000000000042e4bc	mov	x0, x22
000000000042e4c0	mov	x1, x24
000000000042e4c4	mov	w2, #0x1
000000000042e4c8	mov	w3, #0x0
000000000042e4cc	bl	__ZN8nomToken15CreateAttachOutEibb
000000000042e4d0	subs	w23, w23, #0x1
000000000042e4d4	b.ne	0x42e4bc
000000000042e4d8	ldr	x8, [sp, #0x20]
000000000042e4dc	mov	x1, x22
000000000042e4e0	cmp	x8, x22
000000000042e4e4	b.eq	0x42e500
000000000042e4e8	mov	x0, x19
000000000042e4ec	mov	x1, x8
000000000042e4f0	mov	w2, #0x0
000000000042e4f4	mov	w3, #0x1
000000000042e4f8	bl	__ZN7Segment10MergeAmbigEP10LigandNodebb
000000000042e4fc	ldr	x1, [sp, #0x20]
000000000042e500	mov	x0, x19
000000000042e504	mov	x2, #0x0
000000000042e508	mov	w3, #0x1
000000000042e50c	bl	__ZN7Segment17MaybeMergeIsotopeEP10LigandNodeS1_b
000000000042e510	ldr	x23, [sp, #0x20]
000000000042e514	add	x0, sp, #0x28
000000000042e518	mov	x1, x20
000000000042e51c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000042e520	sub	x0, x29, #0x78
000000000042e524	mov	x1, x20
000000000042e528	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000042e52c	add	x2, sp, #0x28
000000000042e530	sub	x3, x29, #0x78
000000000042e534	mov	x0, x22
000000000042e538	mov	x1, x23
000000000042e53c	mov	w4, #0x0
000000000042e540	mov	w5, #0x0
000000000042e544	bl	__ZN8nomToken15MergeCounterionERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_bb
000000000042e548	ldursb	w8, [x29, #-0x61]
000000000042e54c	tbz	w8, #0x1f, 0x42e558
000000000042e550	ldur	x0, [x29, #-0x78]
000000000042e554	bl	0x889280 ; symbol stub for: __ZdlPv
000000000042e558	ldrsb	w8, [sp, #0x3f]
000000000042e55c	tbz	w8, #0x1f, 0x42e568
000000000042e560	ldr	x0, [sp, #0x28]
000000000042e564	bl	0x889280 ; symbol stub for: __ZdlPv
000000000042e568	ldr	x8, [sp, #0x20]
; ... (truncated 603 instructions)
```

