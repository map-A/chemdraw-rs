# 类反汇编规范：`ccScreen_ReactionImpl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccScreen_ReactionImpl::ccScreen_ReactionImpl(ccReaction const&, ccScreen::QueryFlag, ScreenParameters const&, ccSearchOptions const&, ccScreen::ScreenFlags, ScreenStat*, csTimeout*)` | 1 | Trivial/Inline |
| `ccScreen_ReactionImpl::NeedToAdjustForQueryBonds() const` | 31 | Medium |
| `ccScreen_ReactionImpl::ccScreen_ReactionImpl(ccReaction const&, ccScreen::QueryFlag, ScreenParameters const&, ccSearchOptions const&, ccScreen::ScreenFlags, ScreenStat*, csTimeout*)` | 136 | Complex |
| `ccScreen_ReactionImpl::~ccScreen_ReactionImpl()` | 16 | Medium |
| `ccScreen_ReactionImpl::~ccScreen_ReactionImpl()` | 16 | Medium |
| `ccScreen_ReactionImpl::~ccScreen_ReactionImpl()` | 17 | Medium |
| `ccScreen_ReactionImpl::ccScreen_ReactionImpl(ccScreen_ReactionImpl const&)` | 22 | Medium |
| `ccScreen_ReactionImpl::ccScreen_ReactionImpl(ccScreen_ReactionImpl const&)` | 1 | Trivial/Inline |
| `ccScreen_ReactionImpl::IsOpenValence() const` | 44 | Complex |
| `ccScreen_ReactionImpl::MakeMeAScreen_core()` | 86 | Complex |
| `ccScreen_ReactionImpl::Make_Reaction_Screen()` | 644 | Complex |
| `ccScreen_ReactionImpl::GetStructure() const` | 2 | Trivial/Inline |
| `ccScreen_ReactionImpl::DumpScreenInfo(bool) const` | 1 | Trivial/Inline |
| `ccScreen_ReactionImpl::Clone() const` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccScreen_ReactionImpl::Make_Reaction_Screen()`

- **符号原名**：`__ZN21ccScreen_ReactionImpl20Make_Reaction_ScreenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：644 行

```asm
000000000035132c	stp	x28, x27, [sp, #-0x60]!
0000000000351330	stp	x26, x25, [sp, #0x10]
0000000000351334	stp	x24, x23, [sp, #0x20]
0000000000351338	stp	x22, x21, [sp, #0x30]
000000000035133c	stp	x20, x19, [sp, #0x40]
0000000000351340	stp	x29, x30, [sp, #0x50]
0000000000351344	add	x29, sp, #0x50
0000000000351348	sub	sp, sp, #0x450
000000000035134c	ldrh	w8, [x0, #0x5c]
0000000000351350	cmp	w8, #0x18
0000000000351354	b.lo	0x351bd8
0000000000351358	mov	x19, x0
000000000035135c	cmp	w8, #0x22
0000000000351360	b.lo	0x35136c
0000000000351364	ldrb	w8, [x19, #0x60]
0000000000351368	tbz	w8, #0x0, 0x351bd8
000000000035136c	ldrb	w8, [x19, #0x30]
0000000000351370	mov	w9, #0x41
0000000000351374	tst	w8, w9
0000000000351378	b.eq	0x351bd8
000000000035137c	sub	x8, x29, #0x80
0000000000351380	add	x22, x8, #0x8
0000000000351384	stp	xzr, xzr, [x29, #-0x78]
0000000000351388	stp	xzr, x22, [x29, #-0x88]
000000000035138c	sub	x8, x29, #0x98
0000000000351390	add	x24, x8, #0x8
0000000000351394	stp	x24, xzr, [x29, #-0x98]
0000000000351398	sub	x8, x29, #0xb0
000000000035139c	add	x23, x8, #0x8
00000000003513a0	stp	xzr, xzr, [x29, #-0xa8]
00000000003513a4	stp	xzr, x23, [x29, #-0xb8]
00000000003513a8	sub	x8, x29, #0xc8
00000000003513ac	add	x8, x8, #0x8
00000000003513b0	stp	x8, xzr, [x29, #-0xc8]
00000000003513b4	ldr	x20, [x19, #0x188]
00000000003513b8	ldrb	w8, [x20, #0xa8]
00000000003513bc	cbnz	w8, 0x3513d4
00000000003513c0	mov	x0, x20
00000000003513c4	mov	w1, #0x0
00000000003513c8	mov	w2, #0x0
00000000003513cc	mov	x3, #0x0
00000000003513d0	bl	__ZN10ccReaction31PerceiveReactionCentersAsNeededENS_21GenerateCtrInfo_FlagsEtP9csTimeout
00000000003513d4	ldr	x26, [x20, #0x90]
00000000003513d8	add	x25, sp, #0x1a8
00000000003513dc	adrp	x20, 1619 ; 0x9a4000
00000000003513e0	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003513e4	ldr	x21, [x19, #0x188]
00000000003513e8	ldrb	w8, [x21, #0xa8]
00000000003513ec	cbnz	w8, 0x351404
00000000003513f0	mov	x0, x21
00000000003513f4	mov	w1, #0x0
00000000003513f8	mov	w2, #0x0
00000000003513fc	mov	x3, #0x0
0000000000351400	bl	__ZN10ccReaction31PerceiveReactionCentersAsNeededENS_21GenerateCtrInfo_FlagsEtP9csTimeout
0000000000351404	ldr	x8, [x21, #0x98]
0000000000351408	cmp	x26, x8
000000000035140c	b.eq	0x3514e8
0000000000351410	ldr	x8, [x26]
0000000000351414	str	x8, [sp, #0x1a8]
0000000000351418	str	x25, [sp, #0x2c0]
000000000035141c	sub	x0, x29, #0x80
0000000000351420	add	x1, sp, #0x1a8
0000000000351424	add	x3, sp, #0x2c0
0000000000351428	add	x4, sp, #0x70
000000000035142c	mov	x2, x20
0000000000351430	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000351434	add	x0, x0, #0x28
0000000000351438	add	x21, x26, #0x8
000000000035143c	mov	x1, x21
0000000000351440	bl	__ZN5ccSetpLERKS_
0000000000351444	ldr	x8, [x21, #0xc8]
0000000000351448	str	x8, [sp, #0x1a8]
000000000035144c	str	x25, [sp, #0x2c0]
0000000000351450	sub	x0, x29, #0xb0
0000000000351454	add	x1, sp, #0x1a8
0000000000351458	add	x3, sp, #0x2c0
000000000035145c	add	x4, sp, #0x70
0000000000351460	mov	x2, x20
0000000000351464	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000351468	add	x0, x0, #0x28
000000000035146c	add	x21, x21, #0xd0
0000000000351470	mov	x1, x21
0000000000351474	bl	__ZN5ccSetpLERKS_
0000000000351478	ldur	x8, [x21, #-0xd8]
000000000035147c	str	x8, [sp, #0x1a8]
0000000000351480	str	x25, [sp, #0x2c0]
0000000000351484	sub	x0, x29, #0x98
0000000000351488	add	x1, sp, #0x1a8
000000000035148c	add	x3, sp, #0x2c0
0000000000351490	add	x4, sp, #0x70
0000000000351494	mov	x2, x20
0000000000351498	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000035149c	add	x0, x0, #0x28
00000000003514a0	sub	x21, x21, #0x78
00000000003514a4	mov	x1, x21
00000000003514a8	bl	__ZN5ccSetpLERKS_
00000000003514ac	ldr	x8, [x21, #0x70]
00000000003514b0	str	x8, [sp, #0x1a8]
00000000003514b4	str	x25, [sp, #0x2c0]
00000000003514b8	sub	x0, x29, #0xc8
00000000003514bc	add	x1, sp, #0x1a8
00000000003514c0	add	x3, sp, #0x2c0
00000000003514c4	add	x4, sp, #0x70
00000000003514c8	mov	x2, x20
00000000003514cc	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003514d0	add	x0, x0, #0x28
00000000003514d4	add	x21, x21, #0xd0
00000000003514d8	mov	x1, x21
00000000003514dc	bl	__ZN5ccSetpLERKS_
00000000003514e0	add	x26, x21, #0x78
00000000003514e4	b	0x3513e4
00000000003514e8	ldrh	w8, [x19, #0x5c]
00000000003514ec	cmp	w8, #0x1e
00000000003514f0	b.lo	0x3515d4
00000000003514f4	ldur	x21, [x29, #-0x80]
00000000003514f8	cmp	x21, x22
00000000003514fc	b.eq	0x351564
0000000000351500	ldr	x0, [x21, #0x20]
0000000000351504	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000351508	add	x20, x21, #0x28
000000000035150c	add	x8, sp, #0x2c0
0000000000351510	mov	x1, x20
0000000000351514	bl	__ZNK5ccAlf8Alpha_AAERK5ccSet
0000000000351518	add	x1, sp, #0x2c0
000000000035151c	mov	x0, x20
0000000000351520	bl	__ZN5ccSetpLERKS_
0000000000351524	add	x0, sp, #0x2c0
0000000000351528	bl	__ZN5ccSetD1Ev
000000000035152c	ldr	x9, [x21, #0x8]
0000000000351530	cbz	x9, 0x351544
0000000000351534	mov	x8, x9
0000000000351538	ldr	x9, [x9]
000000000035153c	cbnz	x9, 0x351534
0000000000351540	b	0x351558
0000000000351544	ldr	x8, [x21, #0x10]
0000000000351548	ldr	x9, [x8]
000000000035154c	cmp	x9, x21
0000000000351550	mov	x21, x8
0000000000351554	b.ne	0x351544
0000000000351558	mov	x21, x8
000000000035155c	cmp	x8, x22
0000000000351560	b.ne	0x351500
0000000000351564	ldur	x21, [x29, #-0x98]
0000000000351568	cmp	x21, x24
000000000035156c	b.eq	0x3515d4
0000000000351570	ldr	x0, [x21, #0x20]
0000000000351574	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000351578	add	x20, x21, #0x28
000000000035157c	add	x8, sp, #0x2c0
0000000000351580	mov	x1, x20
0000000000351584	bl	__ZNK5ccAlf8Alpha_BBERK5ccSet
0000000000351588	add	x1, sp, #0x2c0
000000000035158c	mov	x0, x20
0000000000351590	bl	__ZN5ccSetpLERKS_
0000000000351594	add	x0, sp, #0x2c0
0000000000351598	bl	__ZN5ccSetD1Ev
000000000035159c	ldr	x9, [x21, #0x8]
00000000003515a0	cbz	x9, 0x3515b4
00000000003515a4	mov	x8, x9
00000000003515a8	ldr	x9, [x9]
00000000003515ac	cbnz	x9, 0x3515a4
00000000003515b0	b	0x3515c8
00000000003515b4	ldr	x8, [x21, #0x10]
00000000003515b8	ldr	x9, [x8]
00000000003515bc	cmp	x9, x21
00000000003515c0	mov	x21, x8
00000000003515c4	b.ne	0x3515b4
00000000003515c8	mov	x21, x8
00000000003515cc	cmp	x8, x24
00000000003515d0	b.ne	0x351570
00000000003515d4	add	x0, sp, #0x2c0
00000000003515d8	bl	__ZN10ccMoleculeC1Ev
00000000003515dc	ldur	x26, [x29, #-0x80]
00000000003515e0	cmp	x26, x22
00000000003515e4	b.eq	0x351754
00000000003515e8	add	x24, sp, #0x188
00000000003515ec	adrp	x20, 1619 ; 0x9a4000
00000000003515f0	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003515f4	sub	x25, x29, #0x58
00000000003515f8	mov	w27, #0x6
00000000003515fc	stp	xzr, xzr, [sp, #0x18]
0000000000351600	str	xzr, [sp, #0x28]
0000000000351604	ldr	x21, [x26, #0x20]
0000000000351608	str	x21, [sp, #0x188]
000000000035160c	str	x24, [sp, #0x70]
0000000000351610	sub	x0, x29, #0x98
0000000000351614	add	x1, sp, #0x188
0000000000351618	add	x3, sp, #0x70
000000000035161c	sub	x4, x29, #0x58
0000000000351620	mov	x2, x20
0000000000351624	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000351628	add	x2, x26, #0x28
000000000035162c	add	x3, x0, #0x28
0000000000351630	strb	wzr, [sp]
0000000000351634	add	x0, sp, #0x1a8
0000000000351638	add	x5, sp, #0x18
000000000035163c	mov	x1, x21
0000000000351640	mov	x4, #0x0
0000000000351644	mov	x6, #0x0
0000000000351648	mov	x7, #0x0
000000000035164c	bl	__ZN10ccMoleculeC1ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b
0000000000351650	ldr	x21, [x26, #0x20]
0000000000351654	stur	x21, [x29, #-0x58]
0000000000351658	str	x25, [sp, #0x188]
000000000035165c	sub	x0, x29, #0x98
0000000000351660	sub	x1, x29, #0x58
0000000000351664	add	x3, sp, #0x188
0000000000351668	sub	x4, x29, #0x68
000000000035166c	mov	x2, x20
0000000000351670	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000351674	add	x1, x0, #0x28
0000000000351678	ldrh	w8, [x19, #0x5c]
000000000035167c	cmp	w8, #0x2f
0000000000351680	cset	w2, hi
0000000000351684	add	x8, sp, #0x70
0000000000351688	mov	x0, x21
000000000035168c	bl	__Z16BondsToMakeDelocPK10ccMoleculeRK5ccSetb
0000000000351690	add	x0, sp, #0x70
0000000000351694	mov	w1, #-0x1
0000000000351698	bl	__ZNK5ccSet7NextMemEi
000000000035169c	mov	x8, x0
00000000003516a0	cmn	w8, #0x1
00000000003516a4	b.eq	0x3516d8
00000000003516a8	ldr	x9, [sp, #0x18]
00000000003516ac	ldrsw	x9, [x9, w8, sxtw #2]
00000000003516b0	cmn	w9, #0x1
00000000003516b4	b.eq	0x3516c4
00000000003516b8	ldr	x10, [sp, #0x2a0]
00000000003516bc	ldr	x9, [x10, x9, lsl #3]
00000000003516c0	str	w27, [x9, #0x1c]
00000000003516c4	add	x0, sp, #0x70
00000000003516c8	mov	x1, x8
00000000003516cc	bl	__ZNK5ccSet7NextMemEi
00000000003516d0	mov	x8, x0
00000000003516d4	b	0x3516a0
00000000003516d8	add	x0, sp, #0x2c0
00000000003516dc	add	x1, sp, #0x1a8
00000000003516e0	mov	w2, #0x1
00000000003516e4	mov	x3, #0x0
00000000003516e8	mov	x4, #0x0
00000000003516ec	mov	x5, #0x0
00000000003516f0	mov	w6, #0x0
00000000003516f4	mov	w7, #-0x1
00000000003516f8	bl	__ZN10ccMolecule5MergeERKS_NS_13MoveDirectiveEPNSt3__16vectorIiNS3_9allocatorIiEEEES8_PK5ccSetNS_12MergeOptionsEi
00000000003516fc	add	x0, sp, #0x70
0000000000351700	bl	__ZN5ccSetD1Ev
0000000000351704	add	x0, sp, #0x1a8
0000000000351708	bl	__ZN10ccMoleculeD1Ev
000000000035170c	ldr	x0, [sp, #0x18]
0000000000351710	cbz	x0, 0x35171c
; ... (truncated 394 instructions)
```

### `ccScreen_ReactionImpl::ccScreen_ReactionImpl(ccReaction const&, ccScreen::QueryFlag, ScreenParameters const&, ccSearchOptions const&, ccScreen::ScreenFlags, ScreenStat*, csTimeout*)`

- **符号原名**：`__ZN21ccScreen_ReactionImplC2ERK10ccReactionN8ccScreen9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS3_11ScreenFlagsEP10ScreenStatP9csTimeout`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：136 行

```asm
000000000034da98	sub	sp, sp, #0x50
000000000034da9c	stp	x22, x21, [sp, #0x20]
000000000034daa0	stp	x20, x19, [sp, #0x30]
000000000034daa4	stp	x29, x30, [sp, #0x40]
000000000034daa8	add	x29, sp, #0x40
000000000034daac	mov	x20, x7
000000000034dab0	mov	x21, x1
000000000034dab4	mov	x19, x0
000000000034dab8	bl	__ZN13ccScreen_ImplC2ERK20ccMoleculeOrReactionN8ccScreen9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS3_11ScreenFlagsEP10ScreenStat
000000000034dabc	adrp	x8, 1657 ; 0x9c6000
000000000034dac0	add	x8, x8, #0x7c8
000000000034dac4	str	x8, [x0]
000000000034dac8	mov	x0, x21
000000000034dacc	mov	w1, #0x0
000000000034dad0	bl	__ZNK10ccReaction5CloneEj
000000000034dad4	str	x0, [x19, #0x188]
000000000034dad8	stp	xzr, xzr, [sp, #0x8]
000000000034dadc	strb	wzr, [sp, #0x18]
000000000034dae0	add	x0, sp, #0x8
000000000034dae4	mov	x1, x21
000000000034dae8	mov	x2, x20
000000000034daec	mov	w3, #0x0
000000000034daf0	bl	__ZN20ccMoleculeOrReaction14InstallTimeout7InstallERKS_P14csTimeout_Baseb
000000000034daf4	ldr	w8, [x19, #0x30]
000000000034daf8	mov	w9, #0x11
000000000034dafc	tst	w8, w9
000000000034db00	b.eq	0x34db0c
000000000034db04	mov	w9, #0x0
000000000034db08	b	0x34db88
000000000034db0c	ldr	x0, [x19, #0x188]
000000000034db10	ldr	x8, [x0]
000000000034db14	ldr	x8, [x8, #0xc8]
000000000034db18	mov	x1, #0x0
000000000034db1c	blr	x8
000000000034db20	mov	x20, x0
000000000034db24	cbz	x20, 0x34db7c
000000000034db28	mov	x0, x20
000000000034db2c	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000034db30	bl	__ZNK5ccVal21GetIndeterminateAtomsEv
000000000034db34	ldr	w8, [x0, #0x50]
000000000034db38	cmn	w8, #0x1
000000000034db3c	b.ne	0x34db7c
000000000034db40	mov	x0, x20
000000000034db44	bl	__ZNK10ccMolecule5GetPDEv
000000000034db48	ldr	w8, [x0, #0x650]
000000000034db4c	cmn	w8, #0x1
000000000034db50	b.ne	0x34db7c
000000000034db54	ldr	w8, [x0, #0xbd0]
000000000034db58	cmn	w8, #0x1
000000000034db5c	b.ne	0x34db7c
000000000034db60	ldr	x0, [x19, #0x188]
000000000034db64	ldr	x8, [x0]
000000000034db68	ldr	x8, [x8, #0xd0]
000000000034db6c	mov	x1, x20
000000000034db70	blr	x8
000000000034db74	mov	x20, x0
000000000034db78	b	0x34db24
000000000034db7c	cmp	x20, #0x0
000000000034db80	cset	w9, ne
000000000034db84	ldr	w8, [x19, #0x30]
000000000034db88	mov	w10, #0x9
000000000034db8c	tst	w8, w10
000000000034db90	cset	w10, ne
000000000034db94	eor	w9, w9, #0x1
000000000034db98	dup.4s	v0, w8
000000000034db9c	adrp	x8, 1558 ; 0x963000
000000000034dba0	ldr	q1, [x8, #0xe0]
000000000034dba4	and.16b	v0, v0, v1
000000000034dba8	and	w8, w10, w9
000000000034dbac	adrp	x9, 1558 ; 0x963000
000000000034dbb0	ldr	q1, [x9, #0xf0]
000000000034dbb4	cmeq.4s	v0, v0, v1
000000000034dbb8	xtn.4h	v0, v0
000000000034dbbc	umaxv.4h	h0, v0
000000000034dbc0	fmov	w9, s0
000000000034dbc4	bic	w8, w8, w9
000000000034dbc8	strb	w8, [x19, #0x174]
000000000034dbcc	add	x20, x19, #0x58
000000000034dbd0	mov	x0, x20
000000000034dbd4	mov	w1, #0x29
000000000034dbd8	bl	__ZNK16ScreenParameters4KtoBE12DedicatedKey
000000000034dbdc	mov	x2, x0
000000000034dbe0	mov	x0, x20
000000000034dbe4	mov	w1, #0x0
000000000034dbe8	mov	x3, #0x0
000000000034dbec	bl	__ZNK16ScreenParameters27ConvertSegmentIndexToBitnumENS_11SegmentTypeEiPi
000000000034dbf0	str	w0, [x19, #0x170]
000000000034dbf4	ldr	x0, [x19, #0x188]
000000000034dbf8	ldr	x8, [x0]
000000000034dbfc	ldr	x8, [x8, #0x50]
000000000034dc00	mov	w1, #0x0
000000000034dc04	mov	x2, #0x0
000000000034dc08	mov	w3, #0x10
000000000034dc0c	mov	x4, #0x0
000000000034dc10	blr	x8
000000000034dc14	cbz	w0, 0x34dc60
000000000034dc18	ldr	x8, [x19]
000000000034dc1c	ldr	x8, [x8, #0x38]
000000000034dc20	mov	x0, x19
000000000034dc24	blr	x8
000000000034dc28	tbnz	w0, #0x0, 0x34dc38
000000000034dc2c	ldrh	w8, [x19, #0x5c]
000000000034dc30	cmp	w8, #0x42
000000000034dc34	b.hs	0x34dc58
000000000034dc38	ldr	x8, [x19]
000000000034dc3c	ldr	x8, [x8, #0x48]
000000000034dc40	mov	x0, x19
000000000034dc44	blr	x8
000000000034dc48	cbz	w0, 0x34dc60
000000000034dc4c	mov	x0, x19
000000000034dc50	bl	__ZN13ccScreen_Impl38RemoveFalsePositiveBitsDueToQueryBondsEv
000000000034dc54	b	0x34dc60
000000000034dc58	mov	x0, x19
000000000034dc5c	bl	__ZN13ccScreen_Impl13FailBitscreenEv
000000000034dc60	add	x0, sp, #0x8
000000000034dc64	bl	__ZN20ccMoleculeOrReaction14InstallTimeout20RestorePreviousStateEv
000000000034dc68	mov	x0, x19
000000000034dc6c	ldp	x29, x30, [sp, #0x40]
000000000034dc70	ldp	x20, x19, [sp, #0x30]
000000000034dc74	ldp	x22, x21, [sp, #0x20]
000000000034dc78	add	sp, sp, #0x50
000000000034dc7c	ret
000000000034dc80	b	0x34dc98
000000000034dc84	bl	___clang_call_terminate
000000000034dc88	b	0x34dc8c
000000000034dc8c	mov	x20, x0
000000000034dc90	b	0x34dca4
000000000034dc94	b	0x34dc98
000000000034dc98	mov	x20, x0
000000000034dc9c	add	x0, sp, #0x8
000000000034dca0	bl	__ZN20ccMoleculeOrReaction14InstallTimeout20RestorePreviousStateEv
000000000034dca4	mov	x0, x19
000000000034dca8	bl	__ZN13ccScreen_ImplD2Ev
000000000034dcac	mov	x0, x20
000000000034dcb0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000034dcb4	bl	___clang_call_terminate
```

### `ccScreen_ReactionImpl::MakeMeAScreen_core()`

- **符号原名**：`__ZN21ccScreen_ReactionImpl18MakeMeAScreen_coreEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
0000000000351074	stp	x26, x25, [sp, #-0x50]!
0000000000351078	stp	x24, x23, [sp, #0x10]
000000000035107c	stp	x22, x21, [sp, #0x20]
0000000000351080	stp	x20, x19, [sp, #0x30]
0000000000351084	stp	x29, x30, [sp, #0x40]
0000000000351088	add	x29, sp, #0x40
000000000035108c	sub	sp, sp, #0x290
0000000000351090	mov	x19, x0
0000000000351094	ldrb	w8, [x0, #0x180]
0000000000351098	cbz	w8, 0x3510c4
000000000035109c	ldrb	w8, [x19, #0xb8]
00000000003510a0	cbz	w8, 0x3510c4
00000000003510a4	mov	w0, #0x2e0
00000000003510a8	bl	0x889298 ; symbol stub for: __Znwm
00000000003510ac	mov	x20, x0
00000000003510b0	add	x1, x19, #0x58
00000000003510b4	ldrb	w2, [x19, #0xac]
00000000003510b8	ldrb	w3, [x19, #0xad]
00000000003510bc	bl	__ZN10ScreenStatC2ERK16ScreenParametersbb
00000000003510c0	str	x20, [x19, #0x178]
00000000003510c4	ldr	x1, [x19, #0x188]
00000000003510c8	ldp	x24, x8, [x1, #0xb8]
00000000003510cc	cmp	x24, x8
00000000003510d0	b.eq	0x351148
00000000003510d4	mov	w25, #0x0
00000000003510d8	add	x20, x19, #0x58
00000000003510dc	add	x21, x19, #0x30
00000000003510e0	add	x8, sp, #0x8
00000000003510e4	add	x22, x8, #0xc0
00000000003510e8	add	x23, x19, #0xc0
00000000003510ec	ldrb	w2, [x19, #0xac]
00000000003510f0	ldr	x1, [x24]
00000000003510f4	ldr	w5, [x19, #0x50]
00000000003510f8	ldr	x6, [x19, #0x178]
00000000003510fc	str	w25, [sp]
0000000000351100	add	x0, sp, #0x8
0000000000351104	mov	x3, x20
0000000000351108	mov	x4, x21
000000000035110c	mov	x7, #0x0
0000000000351110	bl	__ZN21ccScreen_MoleculeImplC2ERK10ccMoleculeN8ccScreen9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS3_11ScreenFlagsEP10ScreenStatP9csTimeouti
0000000000351114	ldrb	w8, [sp, #0x17d]
0000000000351118	cbnz	w8, 0x351174
000000000035111c	mov	x0, x23
0000000000351120	mov	x1, x22
0000000000351124	bl	__ZN5ccSetpLERKS_
0000000000351128	add	x0, sp, #0x8
000000000035112c	bl	__ZN21ccScreen_MoleculeImplD2Ev
0000000000351130	add	x24, x24, #0x8
0000000000351134	add	w25, w25, #0x1
0000000000351138	ldr	x1, [x19, #0x188]
000000000035113c	ldr	x8, [x1, #0xc0]
0000000000351140	cmp	x24, x8
0000000000351144	b.ne	0x3510ec
0000000000351148	add	x2, sp, #0x8
000000000035114c	add	x3, sp, #0x7
0000000000351150	mov	x0, x19
0000000000351154	bl	__ZN13ccScreen_Impl15Make_ARI_ScreenERK20ccMoleculeOrReactionRbS3_
0000000000351158	ldr	x1, [x19, #0x188]
000000000035115c	mov	x0, x19
0000000000351160	bl	__ZN13ccScreen_Impl23Make_HalideCount_ScreenERK20ccMoleculeOrReaction
0000000000351164	mov	x0, x19
0000000000351168	bl	__ZN21ccScreen_ReactionImpl20Make_Reaction_ScreenEv
000000000035116c	mov	w0, #0x1
0000000000351170	b	0x351188
0000000000351174	mov	x0, x19
0000000000351178	bl	__ZN13ccScreen_Impl13FailBitscreenEv
000000000035117c	add	x0, sp, #0x8
0000000000351180	bl	__ZN21ccScreen_MoleculeImplD2Ev
0000000000351184	mov	w0, #0x0
0000000000351188	add	sp, sp, #0x290
000000000035118c	ldp	x29, x30, [sp, #0x40]
0000000000351190	ldp	x20, x19, [sp, #0x30]
0000000000351194	ldp	x22, x21, [sp, #0x20]
0000000000351198	ldp	x24, x23, [sp, #0x10]
000000000035119c	ldp	x26, x25, [sp], #0x50
00000000003511a0	ret
00000000003511a4	b	0x3511b8
00000000003511a8	mov	x19, x0
00000000003511ac	mov	x0, x20
00000000003511b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003511b4	b	0x3511c4
00000000003511b8	mov	x19, x0
00000000003511bc	add	x0, sp, #0x8
00000000003511c0	bl	__ZN21ccScreen_MoleculeImplD2Ev
00000000003511c4	mov	x0, x19
00000000003511c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_ReactionImpl::IsOpenValence() const`

- **符号原名**：`__ZNK21ccScreen_ReactionImpl13IsOpenValenceEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
000000000034e234	stp	x20, x19, [sp, #-0x20]!
000000000034e238	stp	x29, x30, [sp, #0x10]
000000000034e23c	add	x29, sp, #0x10
000000000034e240	ldr	w8, [x0, #0x30]
000000000034e244	mov	w9, #0x9
000000000034e248	tst	w8, w9
000000000034e24c	b.eq	0x34e2d4
000000000034e250	mov	x19, x0
000000000034e254	ldrb	w9, [x0, #0xae]
000000000034e258	mov	w0, #0x1
000000000034e25c	cbnz	w9, 0x34e2d8
000000000034e260	mov	w9, #0x201
000000000034e264	and	w9, w8, w9
000000000034e268	cmp	w9, #0x200
000000000034e26c	b.eq	0x34e2d8
000000000034e270	mov	w9, #0x101
000000000034e274	and	w9, w8, w9
000000000034e278	cmp	w9, #0x100
000000000034e27c	b.eq	0x34e2d8
000000000034e280	mov	w9, #0x401
000000000034e284	and	w8, w8, w9
000000000034e288	cmp	w8, #0x400
000000000034e28c	b.eq	0x34e2d8
000000000034e290	ldr	x0, [x19, #0x188]
000000000034e294	ldr	x8, [x0]
000000000034e298	ldr	x8, [x8, #0xc8]
000000000034e29c	mov	x1, #0x0
000000000034e2a0	blr	x8
000000000034e2a4	cbz	x0, 0x34e2d8
000000000034e2a8	mov	x1, x0
000000000034e2ac	ldr	w20, [x1, #0x30]
000000000034e2b0	tbnz	w20, #0x2, 0x34e2cc
000000000034e2b4	ldr	x0, [x19, #0x188]
000000000034e2b8	ldr	x8, [x0]
000000000034e2bc	ldr	x8, [x8, #0xd0]
000000000034e2c0	blr	x8
000000000034e2c4	mov	x1, x0
000000000034e2c8	cbnz	x0, 0x34e2ac
000000000034e2cc	ubfx	w0, w20, #2, #1
000000000034e2d0	b	0x34e2d8
000000000034e2d4	mov	w0, #0x1
000000000034e2d8	ldp	x29, x30, [sp, #0x10]
000000000034e2dc	ldp	x20, x19, [sp], #0x20
000000000034e2e0	ret
```

### `ccScreen_ReactionImpl::NeedToAdjustForQueryBonds() const`

- **符号原名**：`__ZNK21ccScreen_ReactionImpl25NeedToAdjustForQueryBondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
000000000034da1c	stp	x22, x21, [sp, #-0x30]!
000000000034da20	stp	x20, x19, [sp, #0x10]
000000000034da24	stp	x29, x30, [sp, #0x20]
000000000034da28	add	x29, sp, #0x20
000000000034da2c	mov	x19, x0
000000000034da30	ldr	x0, [x0, #0x188]
000000000034da34	ldr	x8, [x0]
000000000034da38	ldr	x8, [x8, #0xc8]
000000000034da3c	mov	x1, #0x0
000000000034da40	blr	x8
000000000034da44	cbz	x0, 0x34da80
000000000034da48	mov	x20, x0
000000000034da4c	mov	x0, x19
000000000034da50	mov	x1, x20
000000000034da54	bl	__ZNK13ccScreen_Impl33NeedToAdjustMoleculeForQueryBondsERK10ccMolecule
000000000034da58	mov	x21, x0
000000000034da5c	tbnz	w0, #0x0, 0x34da84
000000000034da60	ldr	x0, [x19, #0x188]
000000000034da64	ldr	x8, [x0]
000000000034da68	ldr	x8, [x8, #0xd0]
000000000034da6c	mov	x1, x20
000000000034da70	blr	x8
000000000034da74	mov	x20, x0
000000000034da78	cbnz	x0, 0x34da4c
000000000034da7c	b	0x34da84
000000000034da80	mov	w21, #0x0
000000000034da84	mov	x0, x21
000000000034da88	ldp	x29, x30, [sp, #0x20]
000000000034da8c	ldp	x20, x19, [sp, #0x10]
000000000034da90	ldp	x22, x21, [sp], #0x30
000000000034da94	ret
```

### `ccScreen_ReactionImpl::ccScreen_ReactionImpl(ccScreen_ReactionImpl const&)`

- **符号原名**：`__ZN21ccScreen_ReactionImplC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000034de1c	stp	x20, x19, [sp, #-0x20]!
000000000034de20	stp	x29, x30, [sp, #0x10]
000000000034de24	add	x29, sp, #0x10
000000000034de28	mov	x20, x1
000000000034de2c	mov	x19, x0
000000000034de30	bl	__ZN13ccScreen_ImplC2ERKS_
000000000034de34	adrp	x8, 1657 ; 0x9c6000
000000000034de38	add	x8, x8, #0x7c8
000000000034de3c	str	x8, [x0]
000000000034de40	ldr	x0, [x20, #0x188]
000000000034de44	mov	w1, #0x0
000000000034de48	bl	__ZNK10ccReaction5CloneEj
000000000034de4c	str	x0, [x19, #0x188]
000000000034de50	mov	x0, x19
000000000034de54	ldp	x29, x30, [sp, #0x10]
000000000034de58	ldp	x20, x19, [sp], #0x20
000000000034de5c	ret
000000000034de60	mov	x20, x0
000000000034de64	mov	x0, x19
000000000034de68	bl	__ZN13ccScreen_ImplD2Ev
000000000034de6c	mov	x0, x20
000000000034de70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_ReactionImpl::Clone() const`

- **符号原名**：`__ZNK21ccScreen_ReactionImpl5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000356680	stp	x20, x19, [sp, #-0x20]!
0000000000356684	stp	x29, x30, [sp, #0x10]
0000000000356688	add	x29, sp, #0x10
000000000035668c	mov	x20, x0
0000000000356690	mov	w0, #0x190
0000000000356694	bl	0x889298 ; symbol stub for: __Znwm
0000000000356698	mov	x19, x0
000000000035669c	mov	x1, x20
00000000003566a0	bl	__ZN21ccScreen_ReactionImplC2ERKS_
00000000003566a4	mov	x0, x19
00000000003566a8	ldp	x29, x30, [sp, #0x10]
00000000003566ac	ldp	x20, x19, [sp], #0x20
00000000003566b0	ret
00000000003566b4	mov	x20, x0
00000000003566b8	mov	x0, x19
00000000003566bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003566c0	mov	x0, x20
00000000003566c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_ReactionImpl::~ccScreen_ReactionImpl()`

- **符号原名**：`__ZN21ccScreen_ReactionImplD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000034ddd0	stp	x20, x19, [sp, #-0x20]!
000000000034ddd4	stp	x29, x30, [sp, #0x10]
000000000034ddd8	add	x29, sp, #0x10
000000000034dddc	mov	x19, x0
000000000034dde0	adrp	x8, 1657 ; 0x9c6000
000000000034dde4	add	x8, x8, #0x7c8
000000000034dde8	str	x8, [x0]
000000000034ddec	ldr	x0, [x0, #0x188]
000000000034ddf0	cbz	x0, 0x34de00
000000000034ddf4	ldr	x8, [x0]
000000000034ddf8	ldr	x8, [x8, #0x8]
000000000034ddfc	blr	x8
000000000034de00	mov	x0, x19
000000000034de04	bl	__ZN13ccScreen_ImplD2Ev
000000000034de08	ldp	x29, x30, [sp, #0x10]
000000000034de0c	ldp	x20, x19, [sp], #0x20
000000000034de10	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccScreen_ReactionImpl::~ccScreen_ReactionImpl()`

- **符号原名**：`__ZN21ccScreen_ReactionImplD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000034dd50	stp	x20, x19, [sp, #-0x20]!
000000000034dd54	stp	x29, x30, [sp, #0x10]
000000000034dd58	add	x29, sp, #0x10
000000000034dd5c	mov	x19, x0
000000000034dd60	adrp	x8, 1657 ; 0x9c6000
000000000034dd64	add	x8, x8, #0x7c8
000000000034dd68	str	x8, [x0]
000000000034dd6c	ldr	x0, [x0, #0x188]
000000000034dd70	cbz	x0, 0x34dd80
000000000034dd74	ldr	x8, [x0]
000000000034dd78	ldr	x8, [x8, #0x8]
000000000034dd7c	blr	x8
000000000034dd80	mov	x0, x19
000000000034dd84	ldp	x29, x30, [sp, #0x10]
000000000034dd88	ldp	x20, x19, [sp], #0x20
000000000034dd8c	b	__ZN13ccScreen_ImplD2Ev
```

### `ccScreen_ReactionImpl::~ccScreen_ReactionImpl()`

- **符号原名**：`__ZN21ccScreen_ReactionImplD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000034dd90	stp	x20, x19, [sp, #-0x20]!
000000000034dd94	stp	x29, x30, [sp, #0x10]
000000000034dd98	add	x29, sp, #0x10
000000000034dd9c	mov	x19, x0
000000000034dda0	adrp	x8, 1657 ; 0x9c6000
000000000034dda4	add	x8, x8, #0x7c8
000000000034dda8	str	x8, [x0]
000000000034ddac	ldr	x0, [x0, #0x188]
000000000034ddb0	cbz	x0, 0x34ddc0
000000000034ddb4	ldr	x8, [x0]
000000000034ddb8	ldr	x8, [x8, #0x8]
000000000034ddbc	blr	x8
000000000034ddc0	mov	x0, x19
000000000034ddc4	ldp	x29, x30, [sp, #0x10]
000000000034ddc8	ldp	x20, x19, [sp], #0x20
000000000034ddcc	b	__ZN13ccScreen_ImplD2Ev
```

