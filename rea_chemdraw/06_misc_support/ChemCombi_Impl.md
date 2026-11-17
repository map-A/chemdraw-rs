# 类反汇编规范：`ChemCombi_Impl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：50

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemCombi_Impl::ChemCombi_Impl(ccChemCombi_Reactions*)` | 235 | Complex |
| `ChemCombi_Impl::ChemCombi_Impl(ccChemCombi_Reactions*)` | 1 | Trivial/Inline |
| `ChemCombi_Impl::~ChemCombi_Impl()` | 59 | Complex |
| `ChemCombi_Impl::ClearTargets()` | 43 | Complex |
| `ChemCombi_Impl::~ChemCombi_Impl()` | 1 | Trivial/Inline |
| `ChemCombi_Impl::ccTargetsOfComponent::Clear()` | 37 | Complex |
| `ChemCombi_Impl::ccTargetOfComponent::Clear()` | 20 | Medium |
| `ChemCombi_Impl::SetTraceOutput(Tristate)` | 4 | Trivial/Inline |
| `ChemCombi_Impl::SetReaction(ccReaction const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, bool)` | 397 | Complex |
| `ChemCombi_Impl::ClearClipsAndReagents()` | 19 | Medium |
| `ChemCombi_Impl::GetGenericReaction()` | 2 | Trivial/Inline |
| `ChemCombi_Impl::GetListOfTags(ccMolecule*, bool) const` | 112 | Complex |
| `ChemCombi_Impl::GetHitlist(ccMolecule*) const` | 35 | Complex |
| `ChemCombi_Impl::NumSubstituentsForComponent(ccMolecule*) const` | 19 | Medium |
| `ChemCombi_Impl::ccTargetsOfComponent::NumSubstituents() const` | 34 | Complex |
| `ChemCombi_Impl::RetrieveTarget(ccMolecule*, unsigned int) const` | 34 | Complex |
| `ChemCombi_Impl::RetrieveTargetHitMaps(ccMolecule*, unsigned int) const` | 34 | Complex |
| `ChemCombi_Impl::GetQueryRxnComponent(ccMolecule*) const` | 36 | Complex |
| `ChemCombi_Impl::SetSearchParameters(ccSearchOptions const&)` | 72 | Complex |
| `ChemCombi_Impl::CumulativeNumPermutations(ccMolecule*) const` | 32 | Medium |
| `ChemCombi_Impl::PrepareToClip(int, int, unsigned int, csTimeout_Base*)` | 402 | Complex |
| `ChemCombi_Impl::MakeQueryMolecules()` | 202 | Complex |
| `ChemCombi_Impl::SearchHit_callback(AbasHitMapPerComponent const&, void*)` | 4 | Trivial/Inline |
| `ChemCombi_Impl::ClipOneTarget(ccMolecule*, ccMolecule const&, unsigned int)` | 88 | Complex |
| `ChemCombi_Impl::NumPermutations(int) const` | 33 | Complex |
| `ChemCombi_Impl::CheckIfReactionIsDuplicate(ccReaction&, bool*)` | 135 | Complex |
| `ChemCombi_Impl::GetTagNumbersUsed(std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>&) const` | 74 | Complex |
| `ChemCombi_Impl::ConditionallyCopyEnhancedStereo(ccMolecule const&, ChemCombi_Impl::ccTargetOfComponent&)` | 47 | Complex |
| `ChemCombi_Impl::SynthesizeRxn(ccReaction&)` | 2539 | Complex |
| `ChemCombi_Impl::HandleSuppressionOfBystanderProducts(ccMolecule&)` | 105 | Complex |
| `ChemCombi_Impl::IncrementOneTarget(ChemCombi_Impl::ccTargetsOfComponent&)` | 33 | Complex |
| `ChemCombi_Impl::ccTargetsOfComponent::NextPermutation()` | 34 | Complex |
| `ChemCombi_Impl::ccTargetsOfComponent::ResetPermutation()` | 30 | Medium |
| `ChemCombi_Impl::NextPermutation_Priv()` | 136 | Complex |
| `ChemCombi_Impl::FindOrAddTargetsOfComponent(ccMolecule*)` | 78 | Complex |
| `ChemCombi_Impl::ResetPermutations()` | 20 | Medium |
| `ChemCombi_Impl::NextPermutation()` | 1 | Trivial/Inline |
| `ChemCombi_Impl::SetToEOF()` | 17 | Medium |
| `ChemCombi_Impl::SetOffset(unsigned long)` | 48 | Complex |
| `ChemCombi_Impl::NextPermutation(ccReaction&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, bool*)` | 302 | Complex |
| `ChemCombi_Impl::GetCurrentConstituents() const` | 83 | Complex |
| `ChemCombi_Impl::RunSearch_Callback(AbasHitMapPerComponent const&)` | 1212 | Complex |
| `ChemCombi_Impl::GetTags(ccMolecule*) const` | 101 | Complex |
| `ChemCombi_Impl::NumClipsForTarget(ccMolecule*, unsigned int) const` | 39 | Complex |
| `ChemCombi_Impl::GetHighlightedClip(ccMolecule*, unsigned int, int, ccMolecule&) const` | 239 | Complex |
| `ChemCombi_Impl::DeleteClip(ccMolecule*, unsigned int, int)` | 65 | Complex |
| `ChemCombi_Impl::GetMapping(ccMolecule*, unsigned int, int) const` | 47 | Complex |
| `ChemCombi_Impl::ClearTargetsForComponent(ccMolecule*)` | 18 | Medium |
| `ChemCombi_Impl::ccTargetsOfComponent::~ccTargetsOfComponent()` | 15 | Medium |
| `ChemCombi_Impl::ccTargetsOfComponent::ccTargetsOfComponent(ChemCombi_Impl::ccTargetsOfComponent::EnumerationMode)` | 24 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemCombi_Impl::SynthesizeRxn(ccReaction&)`

- **符号原名**：`__ZN14ChemCombi_Impl13SynthesizeRxnER10ccReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2539 行

```asm
0000000000297c9c	stp	d9, d8, [sp, #-0x70]!
0000000000297ca0	stp	x28, x27, [sp, #0x10]
0000000000297ca4	stp	x26, x25, [sp, #0x20]
0000000000297ca8	stp	x24, x23, [sp, #0x30]
0000000000297cac	stp	x22, x21, [sp, #0x40]
0000000000297cb0	stp	x20, x19, [sp, #0x50]
0000000000297cb4	stp	x29, x30, [sp, #0x60]
0000000000297cb8	add	x29, sp, #0x60
0000000000297cbc	sub	sp, sp, #0x520
0000000000297cc0	mov	x19, x1
0000000000297cc4	mov	x20, x0
0000000000297cc8	ldr	x1, [x0, #0x8]
0000000000297ccc	mov	x0, x19
0000000000297cd0	mov	w2, #0x0
0000000000297cd4	bl	__ZN10ccReaction5SetToERKS_j
0000000000297cd8	mov	x0, x19
0000000000297cdc	bl	__ZN10ccReaction10ClearAaMapEv
0000000000297ce0	ldr	x8, [x19]
0000000000297ce4	ldr	x8, [x8, #0xb8]
0000000000297ce8	str	x19, [sp, #0x28]
0000000000297cec	mov	x0, x19
0000000000297cf0	mov	x1, #0x0
0000000000297cf4	mov	w2, #0x0
0000000000297cf8	blr	x8
0000000000297cfc	sub	x8, x29, #0x90
0000000000297d00	add	x26, x8, #0x8
0000000000297d04	stp	xzr, xzr, [x29, #-0x88]
0000000000297d08	stur	x26, [x29, #-0x90]
0000000000297d0c	str	x20, [sp, #0xc8]
0000000000297d10	ldr	x8, [x20, #0x8]
0000000000297d14	ldp	x28, x9, [x8, #0xb8]
0000000000297d18	cmp	x28, x9
0000000000297d1c	b.eq	0x299fac
0000000000297d20	fmov	d8, d0
0000000000297d24	add	x12, sp, #0x1c8
0000000000297d28	ldr	x9, [sp, #0x28]
0000000000297d2c	ldr	x27, [x9, #0xb8]
0000000000297d30	ldr	x9, [sp, #0xc8]
0000000000297d34	add	x11, x9, #0x98
0000000000297d38	add	x9, x12, #0x18
0000000000297d3c	str	x9, [sp, #0x10]
0000000000297d40	add	x9, x12, #0x20
0000000000297d44	str	x9, [sp, #0x80]
0000000000297d48	sub	x9, x29, #0xf8
0000000000297d4c	add	x10, x9, #0x8
0000000000297d50	str	x10, [sp, #0x8]
0000000000297d54	add	x10, x9, #0x20
0000000000297d58	str	x10, [sp, #0x48]
0000000000297d5c	add	x10, x9, #0x28
0000000000297d60	str	x10, [sp]
0000000000297d64	add	x10, sp, #0x3b8
0000000000297d68	add	x10, x10, #0x8
0000000000297d6c	str	x10, [sp, #0x18]
0000000000297d70	add	x10, sp, #0x3a0
0000000000297d74	add	x10, x10, #0x8
0000000000297d78	stp	x10, x11, [sp, #0x50]
0000000000297d7c	add	x10, sp, #0x220
0000000000297d80	add	x11, x10, #0x18
0000000000297d84	str	x11, [sp, #0xa0]
0000000000297d88	add	x11, x10, #0x20
0000000000297d8c	add	x10, sp, #0x118
0000000000297d90	add	x10, x10, #0x8
0000000000297d94	stp	x10, x11, [sp, #0xb0]
0000000000297d98	add	x10, sp, #0x170
0000000000297d9c	add	x11, x10, #0x18
0000000000297da0	add	x10, x10, #0x20
0000000000297da4	stp	x11, x10, [sp, #0x60]
0000000000297da8	add	x11, x12, #0x8
0000000000297dac	add	x10, x12, #0x28
0000000000297db0	stp	x10, x11, [sp, #0x70]
0000000000297db4	add	x11, x9, #0x18
0000000000297db8	add	x9, sp, #0x250
0000000000297dbc	add	x10, x9, #0x8
0000000000297dc0	stp	x10, x11, [sp, #0x38]
0000000000297dc4	add	x10, x9, #0x20
0000000000297dc8	str	x10, [sp, #0x30]
0000000000297dcc	add	x9, x9, #0x28
0000000000297dd0	str	x9, [sp, #0x20]
0000000000297dd4	str	x26, [sp, #0x88]
0000000000297dd8	ldr	x0, [x28]
0000000000297ddc	stur	x0, [x29, #-0x98]
0000000000297de0	ldr	x1, [x27]
0000000000297de4	stur	x1, [x29, #-0xa0]
0000000000297de8	ldr	x10, [x8, #0x198]
0000000000297dec	cbz	x10, 0x297e28
0000000000297df0	add	x11, x8, #0x198
0000000000297df4	mov	x9, x11
0000000000297df8	ldr	x12, [x10, #0x20]
0000000000297dfc	add	x13, x10, #0x8
0000000000297e00	cmp	x12, x0
0000000000297e04	csel	x12, x13, x10, lo
0000000000297e08	csel	x9, x9, x10, lo
0000000000297e0c	ldr	x10, [x12]
0000000000297e10	cbnz	x10, 0x297df8
0000000000297e14	cmp	x9, x11
0000000000297e18	b.eq	0x297e28
0000000000297e1c	ldr	x9, [x9, #0x20]
0000000000297e20	cmp	x9, x0
0000000000297e24	b.ls	0x297f70
0000000000297e28	ldr	x9, [x8, #0x1b0]
0000000000297e2c	cbz	x9, 0x297e68
0000000000297e30	add	x10, x8, #0x1b0
0000000000297e34	mov	x8, x10
0000000000297e38	ldr	x11, [x9, #0x20]
0000000000297e3c	add	x12, x9, #0x8
0000000000297e40	cmp	x11, x0
0000000000297e44	csel	x11, x12, x9, lo
0000000000297e48	csel	x8, x8, x9, lo
0000000000297e4c	ldr	x9, [x11]
0000000000297e50	cbnz	x9, 0x297e38
0000000000297e54	cmp	x8, x10
0000000000297e58	b.eq	0x297e68
0000000000297e5c	ldr	x8, [x8, #0x20]
0000000000297e60	cmp	x8, x0
0000000000297e64	b.ls	0x297f70
0000000000297e68	ldr	x8, [x0]
0000000000297e6c	ldr	x8, [x8, #0x130]
0000000000297e70	blr	x8
0000000000297e74	str	wzr, [sp, #0x250]
0000000000297e78	sxtw	x1, w0
0000000000297e7c	sub	x0, x29, #0xf8
0000000000297e80	add	x2, sp, #0x250
0000000000297e84	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
0000000000297e88	ldr	x8, [sp, #0x48]
0000000000297e8c	stp	xzr, xzr, [x8]
0000000000297e90	stur	x8, [x29, #-0xe0]
0000000000297e94	ldp	x8, x9, [x29, #-0xf8]
0000000000297e98	cmp	x8, x9
0000000000297e9c	b.eq	0x297eb4
0000000000297ea0	mov	w10, #0x0
0000000000297ea4	str	w10, [x8], #0x4
0000000000297ea8	add	w10, w10, #0x1
0000000000297eac	cmp	x8, x9
0000000000297eb0	b.ne	0x297ea4
0000000000297eb4	add	x0, sp, #0x250
0000000000297eb8	sub	x1, x29, #0xa0
0000000000297ebc	sub	x2, x29, #0xf8
0000000000297ec0	bl	__ZNSt3__14pairIP10ccMoleculeN10AbasHitMap3MapEEC2B8ue170006IRS2_RS4_LPv0EEEOT_OT0_
0000000000297ec4	sub	x8, x29, #0x98
0000000000297ec8	str	x8, [sp, #0x430]
0000000000297ecc	sub	x0, x29, #0x90
0000000000297ed0	sub	x1, x29, #0x98
0000000000297ed4	add	x3, sp, #0x430
0000000000297ed8	add	x4, sp, #0x3d8
0000000000297edc	adrp	x2, 1805 ; 0x9a4000
0000000000297ee0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000297ee4	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeNS_4pairIS3_N10AbasHitMap3MapEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSK_IJEEEEEENS4_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000297ee8	mov	x20, x0
0000000000297eec	ldr	x8, [sp, #0x250]
0000000000297ef0	str	x8, [x0, #0x28]
0000000000297ef4	mov	x19, x0
0000000000297ef8	ldr	x0, [x19, #0x30]!
0000000000297efc	cbz	x0, 0x297f10
0000000000297f00	str	x0, [x20, #0x38]
0000000000297f04	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000297f08	stp	xzr, xzr, [x19]
0000000000297f0c	str	xzr, [x19, #0x10]
0000000000297f10	add	x8, sp, #0x1c8
0000000000297f14	ldur	q0, [x8, #0x90]
0000000000297f18	ldr	x1, [x20, #0x50]!
0000000000297f1c	stur	q0, [x20, #-0x20]
0000000000297f20	ldr	x8, [sp, #0x268]
0000000000297f24	stur	x8, [x20, #-0x10]
0000000000297f28	ldr	x8, [sp, #0x38]
0000000000297f2c	stp	xzr, xzr, [x8]
0000000000297f30	str	xzr, [x8, #0x10]
0000000000297f34	sub	x22, x20, #0x8
0000000000297f38	mov	x0, x22
0000000000297f3c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000297f40	ldr	x8, [sp, #0x270]
0000000000297f44	ldr	x1, [sp, #0x278]
0000000000297f48	stp	x8, x1, [x20, #-0x8]
0000000000297f4c	ldr	x8, [sp, #0x280]
0000000000297f50	str	x8, [x20, #0x8]
0000000000297f54	cbz	x8, 0x2991dc
0000000000297f58	str	x20, [x1, #0x10]
0000000000297f5c	mov	x1, #0x0
0000000000297f60	ldr	x8, [sp, #0x20]
0000000000297f64	str	x8, [sp, #0x270]
0000000000297f68	stp	xzr, xzr, [x8]
0000000000297f6c	b	0x2991e0
0000000000297f70	ldr	x8, [sp, #0x58]
0000000000297f74	ldr	x9, [x8]
0000000000297f78	cbz	x9, 0x297fb4
0000000000297f7c	ldr	x8, [sp, #0x58]
0000000000297f80	ldr	x10, [x9, #0x20]
0000000000297f84	add	x11, x9, #0x8
0000000000297f88	cmp	x10, x0
0000000000297f8c	csel	x10, x11, x9, lo
0000000000297f90	csel	x8, x8, x9, lo
0000000000297f94	ldr	x9, [x10]
0000000000297f98	cbnz	x9, 0x297f80
0000000000297f9c	ldr	x9, [sp, #0x58]
0000000000297fa0	cmp	x8, x9
0000000000297fa4	b.eq	0x297fb4
0000000000297fa8	ldr	x9, [x8, #0x20]
0000000000297fac	cmp	x0, x9
0000000000297fb0	b.hs	0x299454
0000000000297fb4	str	x0, [sp, #0x3d0]
0000000000297fb8	fmov	d0, d8
0000000000297fbc	bl	__ZN12_GLOBAL__N_14TidyER10ccMoleculed
0000000000297fc0	ldur	x0, [x29, #-0xa0]
0000000000297fc4	ldr	x8, [x0]
0000000000297fc8	ldr	x8, [x8, #0x140]
0000000000297fcc	blr	x8
0000000000297fd0	mov	w24, #0x0
0000000000297fd4	ldr	x8, [sp, #0x18]
0000000000297fd8	stp	xzr, xzr, [x8]
0000000000297fdc	str	x8, [sp, #0x3b8]
0000000000297fe0	ldr	x8, [sp, #0xc8]
0000000000297fe4	ldr	x8, [x8, #0x8]
0000000000297fe8	add	x23, x8, #0x58
0000000000297fec	add	x25, x8, #0x60
0000000000297ff0	str	x28, [sp, #0x90]
0000000000297ff4	str	x27, [sp, #0xa8]
0000000000297ff8	ldur	x0, [x29, #-0x98]
0000000000297ffc	ldr	x8, [x0]
0000000000298000	ldr	x8, [x8, #0x130]
0000000000298004	blr	x8
0000000000298008	cmp	w24, w0
000000000029800c	b.ge	0x29831c
0000000000298010	ldur	x8, [x29, #-0x98]
0000000000298014	str	x8, [sp, #0x430]
0000000000298018	str	w24, [sp, #0x438]
000000000029801c	add	x1, sp, #0x430
0000000000298020	mov	x0, x23
0000000000298024	bl	__ZNKSt3__16__treeINS_12__value_typeI15ccComponentAtomNS_3setIS2_NS_4lessIS2_EENS_9allocatorIS2_EEEEEENS_19__map_value_compareIS2_S9_S5_Lb1EEENS6_IS9_EEE4findIS2_EENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
0000000000298028	cmp	x25, x0
000000000029802c	b.eq	0x298310
0000000000298030	ldr	x27, [x0, #0x30]
0000000000298034	add	x19, x0, #0x38
0000000000298038	cmp	x27, x19
000000000029803c	b.eq	0x298310
0000000000298040	ldur	x12, [x29, #-0x88]
0000000000298044	cbz	x12, 0x2982d8
0000000000298048	add	x20, x27, #0x20
000000000029804c	ldr	x8, [x20]
0000000000298050	mov	x13, x26
0000000000298054	mov	x9, x12
0000000000298058	mov	x10, x13
000000000029805c	ldr	x11, [x12, #0x20]
0000000000298060	add	x12, x12, #0x8
0000000000298064	cmp	x11, x8
0000000000298068	csel	x12, x12, x9, lo
000000000029806c	csel	x13, x13, x9, lo
0000000000298070	ldr	x12, [x12]
0000000000298074	cbnz	x12, 0x298054
0000000000298078	cmp	x13, x26
000000000029807c	b.eq	0x2982d8
0000000000298080	cmp	x11, x8
; ... (truncated 2289 instructions)
```

### `ChemCombi_Impl::RunSearch_Callback(AbasHitMapPerComponent const&)`

- **符号原名**：`__ZN14ChemCombi_Impl18RunSearch_CallbackERK22AbasHitMapPerComponent`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1212 行

```asm
000000000029b410	stp	x28, x27, [sp, #-0x60]!
000000000029b414	stp	x26, x25, [sp, #0x10]
000000000029b418	stp	x24, x23, [sp, #0x20]
000000000029b41c	stp	x22, x21, [sp, #0x30]
000000000029b420	stp	x20, x19, [sp, #0x40]
000000000029b424	stp	x29, x30, [sp, #0x50]
000000000029b428	add	x29, sp, #0x50
000000000029b42c	sub	sp, sp, #0x270
000000000029b430	str	x1, [sp, #0x30]
000000000029b434	mov	x21, x0
000000000029b438	ldr	x1, [x0, #0x70]
000000000029b43c	bl	__ZNK14ChemCombi_Impl27NumSubstituentsForComponentEP10ccMolecule
000000000029b440	ldr	w8, [x21, #0xc4]
000000000029b444	cmp	w0, w8
000000000029b448	ccmp	w8, #0x0, #0x4, ge
000000000029b44c	str	x21, [sp, #0x48]
000000000029b450	b.ne	0x29c234
000000000029b454	ldr	w8, [x21, #0xc0]
000000000029b458	cmp	w8, #0x0
000000000029b45c	ccmp	w0, #0x0, #0x4, ne
000000000029b460	b.eq	0x29b488
000000000029b464	add	w8, w0, #0x1
000000000029b468	sxtw	x19, w8
000000000029b46c	ldr	x1, [x21, #0x70]
000000000029b470	mov	x0, x21
000000000029b474	bl	__ZNK14ChemCombi_Impl25CumulativeNumPermutationsEP10ccMolecule
000000000029b478	mul	x8, x0, x19
000000000029b47c	ldrsw	x9, [x21, #0xc0]
000000000029b480	cmp	x8, x9
000000000029b484	b.hi	0x29c320
000000000029b488	ldr	x0, [x21, #0x68]
000000000029b48c	cbz	x0, 0x29b49c
000000000029b490	mov	w1, #0x0
000000000029b494	bl	__ZN14csTimeout_Base9KeepGoingEb
000000000029b498	tbz	w0, #0x0, 0x29c2c0
000000000029b49c	ldr	x19, [sp, #0x48]
000000000029b4a0	ldr	x0, [x19]
000000000029b4a4	ldr	x8, [x0]
000000000029b4a8	ldr	x8, [x8, #0x20]
000000000029b4ac	blr	x8
000000000029b4b0	tbz	w0, #0x0, 0x29b4d0
000000000029b4b4	ldr	x0, [x19]
000000000029b4b8	ldr	x8, [x0]
000000000029b4bc	ldr	x8, [x8, #0x28]
000000000029b4c0	blr	x8
000000000029b4c4	mov	x20, x0
000000000029b4c8	str	w0, [x19, #0x78]
000000000029b4cc	b	0x29b4d4
000000000029b4d0	ldr	w20, [x19, #0x78]
000000000029b4d4	ldr	w21, [x19, #0x7c]
000000000029b4d8	str	w20, [x19, #0x7c]
000000000029b4dc	ldr	x0, [x19]
000000000029b4e0	ldr	x8, [x0]
000000000029b4e4	ldr	x8, [x8, #0x20]
000000000029b4e8	blr	x8
000000000029b4ec	str	w20, [sp, #0x3c]
000000000029b4f0	tbz	w0, #0x0, 0x29b508
000000000029b4f4	ldr	x0, [x19, #0x88]
000000000029b4f8	cmp	w20, w21
000000000029b4fc	b.ne	0x29b510
000000000029b500	str	x0, [x19, #0x80]
000000000029b504	b	0x29b548
000000000029b508	ldr	x0, [x19, #0x80]
000000000029b50c	b	0x29b548
000000000029b510	mov	x20, x21
000000000029b514	cbz	x0, 0x29b524
000000000029b518	ldr	x8, [x0]
000000000029b51c	ldr	x8, [x8, #0x8]
000000000029b520	blr	x8
000000000029b524	ldr	x19, [sp, #0x48]
000000000029b528	str	xzr, [x19, #0x88]
000000000029b52c	ldr	w1, [x19, #0x78]
000000000029b530	ldr	x0, [x19]
000000000029b534	ldr	x8, [x0]
000000000029b538	ldr	x8, [x8, #0x30]
000000000029b53c	blr	x8
000000000029b540	stp	x0, x0, [x19, #0x80]
000000000029b544	mov	x21, x20
000000000029b548	str	x0, [sp, #0x40]
000000000029b54c	cbz	x0, 0x29b7d0
000000000029b550	str	w21, [sp, #0x38]
000000000029b554	ldr	x8, [sp, #0x48]
000000000029b558	add	x19, x8, #0x78
000000000029b55c	ldrb	w8, [x8, #0x101]
000000000029b560	cbz	w8, 0x29b5c8
000000000029b564	adrp	x0, 1882 ; 0x9f5000
000000000029b568	add	x0, x0, #0x968
000000000029b56c	adrp	x1, 1668 ; 0x91f000
000000000029b570	add	x1, x1, #0xf52 ; literal pool for: "Reagent tag "
000000000029b574	bl	__ZN8ccOutputlsEPKc
000000000029b578	ldr	w1, [x19]
000000000029b57c	bl	__ZN8ccOutputlsEj
000000000029b580	adrp	x1, 1660 ; 0x917000
000000000029b584	add	x1, x1, #0x12b ; literal pool for: " ("
000000000029b588	bl	__ZN8ccOutputlsEPKc
000000000029b58c	mov	x20, x0
000000000029b590	ldr	x0, [sp, #0x40]
000000000029b594	ldr	x8, [x0]
000000000029b598	ldr	x8, [x8, #0x110]
000000000029b59c	mov	x1, #0x0
000000000029b5a0	blr	x8
000000000029b5a4	ldrsb	w8, [x0, #0x17]
000000000029b5a8	ldr	x9, [x0]
000000000029b5ac	cmp	w8, #0x0
000000000029b5b0	csel	x1, x9, x0, lt
000000000029b5b4	mov	x0, x20
000000000029b5b8	bl	__ZN8ccOutputlsEPKc
000000000029b5bc	adrp	x1, 1659 ; 0x916000
000000000029b5c0	add	x1, x1, #0x395 ; literal pool for: ")"
000000000029b5c4	bl	__ZN8ccOutputlsEPKc
000000000029b5c8	str	x19, [sp, #0x28]
000000000029b5cc	ldp	w9, w8, [sp, #0x38]
000000000029b5d0	cmp	w8, w9
000000000029b5d4	b.eq	0x29b5f0
000000000029b5d8	ldr	x19, [sp, #0x48]
000000000029b5dc	ldr	x1, [x19, #0xf0]!
000000000029b5e0	sub	x0, x19, #0x8
000000000029b5e4	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairINS_6vectorIiNS_9allocatorIiEEEENS3_IhNS4_IhEEEEEEiEENS_19__map_value_compareIS9_SA_NS_4lessIS9_EELb1EEENS4_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000029b5e8	stp	x19, xzr, [x19, #-0x8]
000000000029b5ec	str	xzr, [x19, #0x8]
000000000029b5f0	ldr	x8, [sp, #0x48]
000000000029b5f4	ldrb	w8, [x8, #0xca]
000000000029b5f8	cbz	w8, 0x29b698
000000000029b5fc	bl	__Z6ccGlobv
000000000029b600	add	x1, x0, #0x170
000000000029b604	ldr	x0, [sp, #0x40]
000000000029b608	mov	w2, #0x0
000000000029b60c	bl	__ZNK20ccMoleculeOrReaction19ContainsAtomsOfTypeERK5ccSetb
000000000029b610	cbz	w0, 0x29b698
000000000029b614	ldr	x8, [sp, #0x48]
000000000029b618	ldrb	w8, [x8, #0x101]
000000000029b61c	cbz	w8, 0x29b7d0
000000000029b620	adrp	x0, 1882 ; 0x9f5000
000000000029b624	add	x0, x0, #0x968
000000000029b628	adrp	x1, 1668 ; 0x91f000
000000000029b62c	add	x1, x1, #0xf5f ; literal pool for: "...Mapping rejected due to presence of R's"
000000000029b630	bl	__ZN8ccOutputlsEPKc
000000000029b634	ldr	w8, [x0, #0x74]
000000000029b638	cbnz	w8, 0x29b7d0
000000000029b63c	mov	x19, x0
000000000029b640	ldr	x8, [x19, #0x78]!
000000000029b644	ldur	x8, [x8, #-0x18]
000000000029b648	add	x0, x19, x8
000000000029b64c	sub	x8, x29, #0xb0
000000000029b650	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000029b654	adrp	x1, 1801 ; 0x9a4000
000000000029b658	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000029b65c	sub	x0, x29, #0xb0
000000000029b660	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000029b664	ldr	x8, [x0]
000000000029b668	ldr	x8, [x8, #0x38]
000000000029b66c	mov	w1, #0xa
000000000029b670	blr	x8
000000000029b674	mov	x20, x0
000000000029b678	sub	x0, x29, #0xb0
000000000029b67c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000029b680	mov	x0, x19
000000000029b684	mov	x1, x20
000000000029b688	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000029b68c	mov	x0, x19
000000000029b690	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000029b694	b	0x29b7d0
000000000029b698	ldr	x8, [sp, #0x30]
000000000029b69c	ldp	x23, x8, [x8]
000000000029b6a0	cmp	x23, x8
000000000029b6a4	b.eq	0x29b7d0
000000000029b6a8	ldr	x19, [sp, #0x48]
000000000029b6ac	ldr	x1, [x19, #0x70]
000000000029b6b0	mov	x0, x19
000000000029b6b4	str	x1, [sp, #0x50]
000000000029b6b8	bl	__ZNK14ChemCombi_Impl20GetQueryRxnComponentEP10ccMolecule
000000000029b6bc	cbz	x0, 0x29b7d0
000000000029b6c0	mov	x28, x0
000000000029b6c4	movi.2d	v0, #0000000000000000
000000000029b6c8	stp	q0, q0, [sp, #0x70]
000000000029b6cc	str	q0, [sp, #0x60]
000000000029b6d0	ldr	x8, [x19, #0x8]
000000000029b6d4	str	x8, [sp, #0x58]
000000000029b6d8	sub	x0, x29, #0xb0
000000000029b6dc	ldr	x1, [sp, #0x40]
000000000029b6e0	mov	w2, #0x0
000000000029b6e4	mov	x3, #0x0
000000000029b6e8	mov	x4, #0x0
000000000029b6ec	mov	w5, #0x0
000000000029b6f0	mov	x6, #0x0
000000000029b6f4	mov	w7, #0x1
000000000029b6f8	bl	__ZN15ccCanonicalCodeC1ERK10ccMoleculejPK5ccSetS5_tPK10ccSetArrayb
000000000029b6fc	sub	x0, x29, #0xb0
000000000029b700	bl	__ZNK10ccSerCtOut20BinaryRepresentationEv
000000000029b704	add	x8, sp, #0x60
000000000029b708	add	x20, x8, #0x18
000000000029b70c	cmp	x20, x0
000000000029b710	b.eq	0x29b724
000000000029b714	ldp	x1, x2, [x0]
000000000029b718	sub	x3, x2, x1
000000000029b71c	mov	x0, x20
000000000029b720	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE18__assign_with_sizeB8ue170006IPhS5_EEvT_T0_l
000000000029b724	sub	x0, x29, #0xb0
000000000029b728	bl	__ZN10ccSerCtOutD2Ev
000000000029b72c	sub	x0, x29, #0xb0
000000000029b730	mov	w1, #-0x1
000000000029b734	bl	__ZN5ccSetC1Ei
000000000029b738	ldp	x1, x0, [sp, #0x50]
000000000029b73c	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
000000000029b740	mov	x26, x0
000000000029b744	ldr	x0, [sp, #0x40]
000000000029b748	mov	w1, #0x0
000000000029b74c	mov	w2, #0x0
000000000029b750	bl	__ZNK10ccMolecule11GetSymmetryEjt
000000000029b754	mov	x27, x0
000000000029b758	ldr	x19, [sp, #0x58]
000000000029b75c	ldrb	w8, [x19, #0xa8]
000000000029b760	cbnz	w8, 0x29b778
000000000029b764	mov	x0, x19
000000000029b768	mov	w1, #0x0
000000000029b76c	mov	w2, #0x0
000000000029b770	mov	x3, #0x0
000000000029b774	bl	__ZN10ccReaction31PerceiveReactionCentersAsNeededENS_21GenerateCtrInfo_FlagsEtP9csTimeout
000000000029b778	str	x20, [sp, #0x8]
000000000029b77c	ldr	x19, [x19, #0x90]
000000000029b780	ldr	x20, [sp, #0x58]
000000000029b784	ldrb	w8, [x20, #0xa8]
000000000029b788	cbnz	w8, 0x29b7a0
000000000029b78c	mov	x0, x20
000000000029b790	mov	w1, #0x0
000000000029b794	mov	w2, #0x0
000000000029b798	mov	x3, #0x0
000000000029b79c	bl	__ZN10ccReaction31PerceiveReactionCentersAsNeededENS_21GenerateCtrInfo_FlagsEtP9csTimeout
000000000029b7a0	ldr	x8, [x20, #0x98]
000000000029b7a4	cmp	x19, x8
000000000029b7a8	b.eq	0x29b7f8
000000000029b7ac	ldr	x8, [x19]
000000000029b7b0	ldr	x9, [sp, #0x50]
000000000029b7b4	cmp	x8, x9
000000000029b7b8	b.ne	0x29b7c8
000000000029b7bc	add	x1, x19, #0x8
000000000029b7c0	sub	x0, x29, #0xb0
000000000029b7c4	bl	__ZN5ccSetpLERKS_
000000000029b7c8	add	x19, x19, #0x1a8
000000000029b7cc	b	0x29b784
000000000029b7d0	mov	w19, #0x0
000000000029b7d4	mov	x0, x19
000000000029b7d8	add	sp, sp, #0x270
000000000029b7dc	ldp	x29, x30, [sp, #0x50]
000000000029b7e0	ldp	x20, x19, [sp, #0x40]
000000000029b7e4	ldp	x22, x21, [sp, #0x30]
000000000029b7e8	ldp	x24, x23, [sp, #0x20]
000000000029b7ec	ldp	x26, x25, [sp, #0x10]
000000000029b7f0	ldp	x28, x27, [sp], #0x60
000000000029b7f4	ret
; ... (truncated 962 instructions)
```

### `ChemCombi_Impl::PrepareToClip(int, int, unsigned int, csTimeout_Base*)`

- **符号原名**：`__ZN14ChemCombi_Impl13PrepareToClipEiijP14csTimeout_Base`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：402 行

```asm
0000000000296d38	sub	sp, sp, #0x90
0000000000296d3c	stp	x26, x25, [sp, #0x40]
0000000000296d40	stp	x24, x23, [sp, #0x50]
0000000000296d44	stp	x22, x21, [sp, #0x60]
0000000000296d48	stp	x20, x19, [sp, #0x70]
0000000000296d4c	stp	x29, x30, [sp, #0x80]
0000000000296d50	add	x29, sp, #0x80
0000000000296d54	mov	x19, x0
0000000000296d58	fmov	s0, w2
0000000000296d5c	mov.s	v0[1], w1
0000000000296d60	movi.2d	v1, #0000000000000000
0000000000296d64	smax.2s	v0, v0, v1
0000000000296d68	str	d0, [x0, #0xc0]
0000000000296d6c	ubfx	w8, w3, #1, #1
0000000000296d70	strb	w8, [x0, #0xc8]
0000000000296d74	ubfx	w8, w3, #3, #1
0000000000296d78	strb	w8, [x0, #0xc9]
0000000000296d7c	ubfx	w8, w3, #2, #1
0000000000296d80	strb	w8, [x0, #0xca]
0000000000296d84	str	x4, [x0, #0x68]
0000000000296d88	bl	__ZN14ChemCombi_Impl18MakeQueryMoleculesEv
0000000000296d8c	add	x20, x19, #0x50
0000000000296d90	mov	x0, x20
0000000000296d94	bl	__Z20csEraseMapOfPointersINSt3__13mapIPK10ccMoleculeP11ccAbasQueryNS0_4lessIS4_EENS0_9allocatorINS0_4pairIKS4_S6_EEEEEEEvRT_
0000000000296d98	mov	x0, x19
0000000000296d9c	bl	__ZN14ChemCombi_Impl12ClearTargetsEv
0000000000296da0	ldr	x8, [x19, #0x8]
0000000000296da4	ldp	x25, x8, [x8, #0xb8]
0000000000296da8	cmp	x25, x8
0000000000296dac	b.eq	0x296e44
0000000000296db0	add	x21, x19, #0x14
0000000000296db4	mov	x26, sp
0000000000296db8	adrp	x22, 1806 ; 0x9a4000
0000000000296dbc	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000296dc0	adrp	x23, 1 ; 0x297000
0000000000296dc4	add	x23, x23, #0x6a8
0000000000296dc8	ldr	x1, [x25]
0000000000296dcc	mov	x0, x19
0000000000296dd0	bl	__ZNK14ChemCombi_Impl20GetQueryRxnComponentEP10ccMolecule
0000000000296dd4	str	x0, [sp]
0000000000296dd8	cbz	x0, 0x296e30
0000000000296ddc	ldr	x8, [x0]
0000000000296de0	ldr	x8, [x8, #0x128]
0000000000296de4	blr	x8
0000000000296de8	tbnz	w0, #0x0, 0x296e30
0000000000296dec	mov	w0, #0x1c0
0000000000296df0	bl	0x889298 ; symbol stub for: __Znwm
0000000000296df4	mov	x24, x0
0000000000296df8	ldr	x1, [sp]
0000000000296dfc	mov	x2, x21
0000000000296e00	mov	x3, #0x0
0000000000296e04	mov	x4, x23
0000000000296e08	mov	x5, x19
0000000000296e0c	bl	__ZN11ccAbasQueryC1ERK20ccMoleculeOrReactionRK15ccSearchOptionsP9csTimeoutPFbRK22AbasHitMapPerComponentPvESB_
0000000000296e10	str	x26, [sp, #0x18]
0000000000296e14	mov	x1, sp
0000000000296e18	add	x3, sp, #0x18
0000000000296e1c	add	x4, sp, #0x38
0000000000296e20	mov	x0, x20
0000000000296e24	mov	x2, x22
0000000000296e28	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeP11ccAbasQueryEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000296e2c	str	x24, [x0, #0x28]
0000000000296e30	add	x25, x25, #0x8
0000000000296e34	ldr	x8, [x19, #0x8]
0000000000296e38	ldr	x8, [x8, #0xc0]
0000000000296e3c	cmp	x25, x8
0000000000296e40	b.ne	0x296dc8
0000000000296e44	ldrb	w8, [x19, #0x101]
0000000000296e48	cbz	w8, 0x297294
0000000000296e4c	adrp	x21, 1887 ; 0x9f5000
0000000000296e50	add	x21, x21, #0x968
0000000000296e54	ldr	w8, [x21, #0x74]
0000000000296e58	cbnz	w8, 0x296eb8
0000000000296e5c	mov	x8, x21
0000000000296e60	ldr	x9, [x8, #0x78]!
0000000000296e64	ldur	x9, [x9, #-0x18]
0000000000296e68	add	x0, x8, x9
0000000000296e6c	add	x8, sp, #0x18
0000000000296e70	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000296e74	adrp	x1, 1806 ; 0x9a4000
0000000000296e78	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000296e7c	add	x0, sp, #0x18
0000000000296e80	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000296e84	ldr	x8, [x0]
0000000000296e88	ldr	x8, [x8, #0x38]
0000000000296e8c	mov	w1, #0xa
0000000000296e90	blr	x8
0000000000296e94	mov	x20, x0
0000000000296e98	add	x0, sp, #0x18
0000000000296e9c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000296ea0	add	x21, x21, #0x78
0000000000296ea4	mov	x0, x21
0000000000296ea8	mov	x1, x20
0000000000296eac	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000296eb0	mov	x0, x21
0000000000296eb4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000296eb8	mov	w0, #0x20
0000000000296ebc	bl	0x889298 ; symbol stub for: __Znwm
0000000000296ec0	mov	x20, x0
0000000000296ec4	mov	x8, #0x2d2d
0000000000296ec8	movk	x8, #0x2d2d, lsl #16
0000000000296ecc	movk	x8, #0x2d2d, lsl #32
0000000000296ed0	movk	x8, #0x2d2d, lsl #48
0000000000296ed4	stp	x8, x8, [x0]
0000000000296ed8	str	x8, [x0, #0x10]
0000000000296edc	mov	w8, #0x2d
0000000000296ee0	strh	w8, [x0, #0x18]
0000000000296ee4	adrp	x0, 1887 ; 0x9f5000
0000000000296ee8	add	x0, x0, #0x968
0000000000296eec	mov	x1, x20
0000000000296ef0	bl	__ZN8ccOutputlsEPKc
0000000000296ef4	adrp	x1, 1673 ; 0x91f000
0000000000296ef8	add	x1, x1, #0xda7 ; literal pool for: "PrepareToClip:"
0000000000296efc	bl	__ZN8ccOutputlsEPKc
0000000000296f00	mov	x21, x0
0000000000296f04	ldr	w8, [x0, #0x74]
0000000000296f08	cbnz	w8, 0x296f60
0000000000296f0c	ldr	x8, [x21, #0x78]!
0000000000296f10	ldur	x8, [x8, #-0x18]
0000000000296f14	add	x0, x21, x8
0000000000296f18	add	x8, sp, #0x18
0000000000296f1c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000296f20	adrp	x1, 1806 ; 0x9a4000
0000000000296f24	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000296f28	add	x0, sp, #0x18
0000000000296f2c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000296f30	ldr	x8, [x0]
0000000000296f34	ldr	x8, [x8, #0x38]
0000000000296f38	mov	w1, #0xa
0000000000296f3c	blr	x8
0000000000296f40	mov	x22, x0
0000000000296f44	add	x0, sp, #0x18
0000000000296f48	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000296f4c	mov	x0, x21
0000000000296f50	mov	x1, x22
0000000000296f54	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000296f58	mov	x0, x21
0000000000296f5c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000296f60	mov	x0, x20
0000000000296f64	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000296f68	adrp	x20, 1887 ; 0x9f5000
0000000000296f6c	add	x20, x20, #0x968
0000000000296f70	add	x0, sp, #0x18
0000000000296f74	mov	w1, #0x3
0000000000296f78	mov	x2, x20
0000000000296f7c	bl	__ZN10ccIndenterC1EiR8ccOutput
0000000000296f80	adrp	x1, 1673 ; 0x91f000
0000000000296f84	add	x1, x1, #0xdb6 ; literal pool for: "max Substituents Per R-Group = "
0000000000296f88	mov	x0, x20
0000000000296f8c	bl	__ZN8ccOutputlsEPKc
0000000000296f90	ldr	w1, [x19, #0xc4]
0000000000296f94	bl	__ZN8ccOutputlsEi
0000000000296f98	mov	x20, x0
0000000000296f9c	ldr	w8, [x0, #0x74]
0000000000296fa0	cbnz	w8, 0x296ffc
0000000000296fa4	mov	x21, x20
0000000000296fa8	ldr	x8, [x21, #0x78]!
0000000000296fac	ldur	x8, [x8, #-0x18]
0000000000296fb0	add	x0, x21, x8
0000000000296fb4	mov	x8, sp
0000000000296fb8	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000296fbc	adrp	x1, 1806 ; 0x9a4000
0000000000296fc0	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000296fc4	mov	x0, sp
0000000000296fc8	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000296fcc	ldr	x8, [x0]
0000000000296fd0	ldr	x8, [x8, #0x38]
0000000000296fd4	mov	w1, #0xa
0000000000296fd8	blr	x8
0000000000296fdc	mov	x22, x0
0000000000296fe0	mov	x0, sp
0000000000296fe4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000296fe8	mov	x0, x21
0000000000296fec	mov	x1, x22
0000000000296ff0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000296ff4	mov	x0, x21
0000000000296ff8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000296ffc	adrp	x1, 1673 ; 0x91f000
0000000000297000	add	x1, x1, #0xdd6 ; literal pool for: "maxPermutations = "
0000000000297004	mov	x0, x20
0000000000297008	bl	__ZN8ccOutputlsEPKc
000000000029700c	ldr	w1, [x19, #0xc0]
0000000000297010	bl	__ZN8ccOutputlsEi
0000000000297014	mov	x20, x0
0000000000297018	ldr	w8, [x0, #0x74]
000000000029701c	cbnz	w8, 0x297078
0000000000297020	mov	x21, x20
0000000000297024	ldr	x8, [x21, #0x78]!
0000000000297028	ldur	x8, [x8, #-0x18]
000000000029702c	add	x0, x21, x8
0000000000297030	mov	x8, sp
0000000000297034	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000297038	adrp	x1, 1805 ; 0x9a4000
000000000029703c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000297040	mov	x0, sp
0000000000297044	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000297048	ldr	x8, [x0]
000000000029704c	ldr	x8, [x8, #0x38]
0000000000297050	mov	w1, #0xa
0000000000297054	blr	x8
0000000000297058	mov	x22, x0
000000000029705c	mov	x0, sp
0000000000297060	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000297064	mov	x0, x21
0000000000297068	mov	x1, x22
000000000029706c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000297070	mov	x0, x21
0000000000297074	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000297078	adrp	x1, 1672 ; 0x91f000
000000000029707c	add	x1, x1, #0xde9 ; literal pool for: "SuppresDuplicateReagents = "
0000000000297080	mov	x0, x20
0000000000297084	bl	__ZN8ccOutputlsEPKc
0000000000297088	ldrb	w8, [x19, #0xc8]
000000000029708c	mov	w9, #0x54
0000000000297090	mov	w10, #0x46
0000000000297094	cmp	w8, #0x0
0000000000297098	csel	w1, w10, w9, eq
000000000029709c	bl	__ZN8ccOutputlsEc
00000000002970a0	mov	x20, x0
00000000002970a4	ldr	w8, [x0, #0x74]
00000000002970a8	cbnz	w8, 0x297104
00000000002970ac	mov	x21, x20
00000000002970b0	ldr	x8, [x21, #0x78]!
00000000002970b4	ldur	x8, [x8, #-0x18]
00000000002970b8	add	x0, x21, x8
00000000002970bc	mov	x8, sp
00000000002970c0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000002970c4	adrp	x1, 1805 ; 0x9a4000
00000000002970c8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000002970cc	mov	x0, sp
00000000002970d0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000002970d4	ldr	x8, [x0]
00000000002970d8	ldr	x8, [x8, #0x38]
00000000002970dc	mov	w1, #0xa
00000000002970e0	blr	x8
00000000002970e4	mov	x22, x0
00000000002970e8	mov	x0, sp
00000000002970ec	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002970f0	mov	x0, x21
00000000002970f4	mov	x1, x22
00000000002970f8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000002970fc	mov	x0, x21
0000000000297100	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000297104	adrp	x1, 1672 ; 0x91f000
0000000000297108	add	x1, x1, #0xe05 ; literal pool for: "Timeout = "
000000000029710c	mov	x0, x20
0000000000297110	bl	__ZN8ccOutputlsEPKc
0000000000297114	mov	x20, x0
0000000000297118	ldr	x8, [x19, #0x68]
000000000029711c	cbz	x8, 0x297138
; ... (truncated 152 instructions)
```

### `ChemCombi_Impl::SetReaction(ccReaction const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, bool)`

- **符号原名**：`__ZN14ChemCombi_Impl11SetReactionERK10ccReactionRNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：397 行

```asm
0000000000296004	sub	sp, sp, #0x140
0000000000296008	stp	x28, x27, [sp, #0xe0]
000000000029600c	stp	x26, x25, [sp, #0xf0]
0000000000296010	stp	x24, x23, [sp, #0x100]
0000000000296014	stp	x22, x21, [sp, #0x110]
0000000000296018	stp	x20, x19, [sp, #0x120]
000000000029601c	stp	x29, x30, [sp, #0x130]
0000000000296020	add	x29, sp, #0x130
0000000000296024	mov	x23, x3
0000000000296028	mov	x21, x2
000000000029602c	mov	x19, x1
0000000000296030	mov	x20, x0
0000000000296034	ldr	x8, [x1]
0000000000296038	ldr	x8, [x8, #0x60]
000000000029603c	mov	x0, x1
0000000000296040	mov	w1, #0x2
0000000000296044	mov	x2, #0x0
0000000000296048	blr	x8
000000000029604c	tbz	w0, #0x0, 0x296080
0000000000296050	adrp	x1, 1838 ; 0x9c4000
0000000000296054	add	x1, x1, #0x78
0000000000296058	adrp	x2, 1837 ; 0x9c3000
000000000029605c	add	x2, x2, #0x808
0000000000296060	mov	x0, x19
0000000000296064	mov	x3, #0x0
0000000000296068	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000029606c	mov	x22, x0
0000000000296070	cbz	w23, 0x296098
0000000000296074	cbz	x22, 0x296098
0000000000296078	strb	wzr, [x20, #0x10]
000000000029607c	b	0x2960d0
0000000000296080	adrp	x1, 1673 ; 0x91f000
0000000000296084	add	x1, x1, #0xd0f ; literal pool for: "A reaction was not provided or was nonsensical."
0000000000296088	mov	x0, x21
000000000029608c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000296090	mov	w19, #0x0
0000000000296094	b	0x29656c
0000000000296098	mov	w8, #0x1
000000000029609c	strb	w8, [x20, #0x10]
00000000002960a0	mov	w0, #0x268
00000000002960a4	bl	0x889298 ; symbol stub for: __Znwm
00000000002960a8	mov	x23, x0
00000000002960ac	cbz	x22, 0x2960c0
00000000002960b0	mov	x0, x23
00000000002960b4	mov	x1, x22
00000000002960b8	bl	__ZN17ccGenericReactionC1ERKS_
00000000002960bc	b	0x2960cc
00000000002960c0	mov	x0, x23
00000000002960c4	mov	x1, x19
00000000002960c8	bl	__ZN17ccGenericReactionC1ERK10ccReaction
00000000002960cc	mov	x22, x23
00000000002960d0	str	x22, [x20, #0x8]
00000000002960d4	stur	xzr, [x29, #-0x60]
00000000002960d8	sub	x1, x29, #0x60
00000000002960dc	mov	x0, x22
00000000002960e0	bl	__ZN17ccGenericReaction12Analyze_PrivEPP5ccErr
00000000002960e4	mov	x19, x0
00000000002960e8	tbz	w0, #0x0, 0x296148
00000000002960ec	add	x21, x20, #0x140
00000000002960f0	add	x22, x20, #0x148
00000000002960f4	ldr	x1, [x20, #0x148]
00000000002960f8	mov	x0, x21
00000000002960fc	bl	__ZNSt3__16__treeI5ccSetNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
0000000000296100	stp	xzr, xzr, [x20, #0x148]
0000000000296104	str	x22, [x20, #0x140]
0000000000296108	add	x0, sp, #0x78
000000000029610c	mov	w1, #-0x1
0000000000296110	bl	__ZN5ccSetC1Ei
0000000000296114	ldr	x0, [x20, #0x8]
0000000000296118	ldr	x22, [x0, #0xb8]
000000000029611c	ldr	x8, [x0, #0xc0]
0000000000296120	cmp	x22, x8
0000000000296124	b.eq	0x296198
0000000000296128	ldr	x1, [x22]
000000000029612c	bl	__ZNK17ccGenericReaction17RNodesInComponentEPK10ccMolecule
0000000000296130	mov	x1, x0
0000000000296134	add	x0, sp, #0x78
0000000000296138	bl	__ZN5ccSetpLERKS_
000000000029613c	add	x22, x22, #0x8
0000000000296140	ldr	x0, [x20, #0x8]
0000000000296144	b	0x29611c
0000000000296148	adrp	x1, 1673 ; 0x91f000
000000000029614c	add	x1, x1, #0xd3f ; literal pool for: "Reaction is not properly generic:\n\t"
0000000000296150	mov	x0, x21
0000000000296154	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000296158	ldur	x8, [x29, #-0x60]
000000000029615c	ldr	x9, [x8, #0x18]!
0000000000296160	ldrb	w10, [x8, #0x17]
0000000000296164	sxtb	w11, w10
0000000000296168	ldr	x12, [x8, #0x8]
000000000029616c	cmp	w11, #0x0
0000000000296170	csel	x1, x9, x8, lt
0000000000296174	csel	x2, x12, x10, lt
0000000000296178	mov	x0, x21
000000000029617c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000296180	ldur	x0, [x29, #-0x60]
0000000000296184	cbz	x0, 0x29656c
0000000000296188	ldr	x8, [x0]
000000000029618c	ldr	x8, [x8, #0x8]
0000000000296190	blr	x8
0000000000296194	b	0x29656c
0000000000296198	ldr	w0, [sp, #0xcc]
000000000029619c	tbz	w0, #0x1f, 0x2961ac
00000000002961a0	add	x0, sp, #0x78
00000000002961a4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002961a8	str	w0, [sp, #0xcc]
00000000002961ac	cmp	w0, #0x2
00000000002961b0	b.lt	0x29639c
00000000002961b4	ldr	x0, [x20, #0x8]
00000000002961b8	ldr	x26, [x0, #0x1a8]
00000000002961bc	add	x8, x0, #0x1b0
00000000002961c0	cmp	x26, x8
00000000002961c4	b.eq	0x29639c
00000000002961c8	add	x8, sp, #0x60
00000000002961cc	add	x24, x8, #0x8
00000000002961d0	add	x25, sp, #0x5c
00000000002961d4	adrp	x22, 1806 ; 0x9a4000
00000000002961d8	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002961dc	add	x27, sp, #0x58
00000000002961e0	stp	xzr, xzr, [x24]
00000000002961e4	str	x24, [sp, #0x60]
00000000002961e8	ldr	x1, [x26, #0x20]
00000000002961ec	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
00000000002961f0	mov	x23, x0
00000000002961f4	ldr	x0, [x20, #0x8]
00000000002961f8	ldr	x1, [x26, #0x20]
00000000002961fc	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
0000000000296200	mov	x0, x23
0000000000296204	mov	w1, #-0x1
0000000000296208	bl	__ZNK5ccSet7NextMemEi
000000000029620c	mov	x23, x0
0000000000296210	cmn	w23, #0x1
0000000000296214	b.eq	0x296270
0000000000296218	ldr	x0, [x20, #0x8]
000000000029621c	ldr	x1, [x26, #0x20]
0000000000296220	mov	x2, x23
0000000000296224	bl	__ZNK17ccGenericReaction10AtomsRNodeEP10ccMoleculei
0000000000296228	str	w0, [sp, #0x5c]
000000000029622c	str	x25, [sp]
0000000000296230	add	x0, sp, #0x60
0000000000296234	add	x1, sp, #0x5c
0000000000296238	mov	x3, sp
000000000029623c	add	x4, sp, #0x58
0000000000296240	mov	x2, x22
0000000000296244	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000296248	ldr	w8, [x0, #0x20]
000000000029624c	add	w8, w8, #0x1
0000000000296250	str	w8, [x0, #0x20]
0000000000296254	ldr	x0, [x20, #0x8]
0000000000296258	ldr	x1, [x26, #0x20]
000000000029625c	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
0000000000296260	mov	x1, x23
0000000000296264	bl	__ZNK5ccSet7NextMemEi
0000000000296268	mov	x23, x0
000000000029626c	b	0x296210
0000000000296270	add	x0, sp, #0x78
0000000000296274	mov	w1, #-0x1
0000000000296278	bl	__ZNK5ccSet7NextMemEi
000000000029627c	mov	x1, x0
0000000000296280	str	w1, [sp, #0x5c]
0000000000296284	cmn	w1, #0x1
0000000000296288	b.eq	0x296350
000000000029628c	add	x0, sp, #0x78
0000000000296290	bl	__ZNK5ccSet7NextMemEi
0000000000296294	str	w0, [sp, #0x58]
0000000000296298	cmn	w0, #0x1
000000000029629c	b.eq	0x29633c
00000000002962a0	str	x25, [sp]
00000000002962a4	add	x0, sp, #0x60
00000000002962a8	add	x1, sp, #0x5c
00000000002962ac	mov	x3, sp
00000000002962b0	sub	x4, x29, #0x58
00000000002962b4	mov	x2, x22
00000000002962b8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002962bc	ldr	w23, [x0, #0x20]
00000000002962c0	str	x27, [sp]
00000000002962c4	add	x0, sp, #0x60
00000000002962c8	add	x1, sp, #0x58
00000000002962cc	mov	x3, sp
00000000002962d0	sub	x4, x29, #0x58
00000000002962d4	mov	x2, x22
00000000002962d8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002962dc	ldr	w8, [x0, #0x20]
00000000002962e0	cmp	w23, w8
00000000002962e4	b.eq	0x29632c
00000000002962e8	mov	x0, sp
00000000002962ec	mov	w1, #-0x1
00000000002962f0	bl	__ZN5ccSetC1Ei
00000000002962f4	ldr	w1, [sp, #0x5c]
00000000002962f8	mov	x0, sp
00000000002962fc	mov	w2, #0x1
0000000000296300	bl	__ZN5ccSet6SetMemEib
0000000000296304	ldr	w1, [sp, #0x58]
0000000000296308	mov	x0, sp
000000000029630c	mov	w2, #0x1
0000000000296310	bl	__ZN5ccSet6SetMemEib
0000000000296314	mov	x1, sp
0000000000296318	mov	x2, sp
000000000029631c	mov	x0, x21
0000000000296320	bl	__ZNSt3__16__treeI5ccSetNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
0000000000296324	mov	x0, sp
0000000000296328	bl	__ZN5ccSetD1Ev
000000000029632c	ldr	w1, [sp, #0x58]
0000000000296330	add	x0, sp, #0x78
0000000000296334	bl	__ZNK5ccSet7NextMemEi
0000000000296338	b	0x296294
000000000029633c	ldr	w1, [sp, #0x5c]
0000000000296340	add	x0, sp, #0x78
0000000000296344	bl	__ZNK5ccSet7NextMemEi
0000000000296348	mov	x1, x0
000000000029634c	b	0x296280
0000000000296350	ldr	x1, [sp, #0x68]
0000000000296354	add	x0, sp, #0x60
0000000000296358	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000029635c	ldr	x9, [x26, #0x8]
0000000000296360	cbz	x9, 0x296374
0000000000296364	mov	x8, x9
0000000000296368	ldr	x9, [x9]
000000000029636c	cbnz	x9, 0x296364
0000000000296370	b	0x296388
0000000000296374	ldr	x8, [x26, #0x10]
0000000000296378	ldr	x9, [x8]
000000000029637c	cmp	x9, x26
0000000000296380	mov	x26, x8
0000000000296384	b.ne	0x296374
0000000000296388	ldr	x0, [x20, #0x8]
000000000029638c	add	x9, x0, #0x1b0
0000000000296390	mov	x26, x8
0000000000296394	cmp	x8, x9
0000000000296398	b.ne	0x2961e0
000000000029639c	ldr	x0, [x20, #0x80]
00000000002963a0	cbz	x0, 0x2963b0
00000000002963a4	ldr	x8, [x0]
00000000002963a8	ldr	x8, [x8, #0x8]
00000000002963ac	blr	x8
00000000002963b0	str	xzr, [x20, #0x80]
00000000002963b4	mov	x0, x20
00000000002963b8	bl	__ZN14ChemCombi_Impl12ClearTargetsEv
00000000002963bc	mov	x0, x20
00000000002963c0	bl	__ZN14ChemCombi_Impl21ClearClipsAndReagentsEv
00000000002963c4	ldrb	w8, [x20, #0x101]
00000000002963c8	cbz	w8, 0x296564
00000000002963cc	adrp	x22, 1887 ; 0x9f5000
00000000002963d0	add	x22, x22, #0x968
00000000002963d4	ldr	w8, [x22, #0x74]
00000000002963d8	cbnz	w8, 0x296438
00000000002963dc	mov	x8, x22
00000000002963e0	ldr	x9, [x8, #0x78]!
00000000002963e4	ldur	x9, [x9, #-0x18]
00000000002963e8	add	x0, x8, x9
; ... (truncated 147 instructions)
```

### `ChemCombi_Impl::NextPermutation(ccReaction&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, bool*)`

- **符号原名**：`__ZN14ChemCombi_Impl15NextPermutationER10ccReactionPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：302 行

```asm
000000000029ae0c	sub	sp, sp, #0x1c0
000000000029ae10	stp	x28, x27, [sp, #0x160]
000000000029ae14	stp	x26, x25, [sp, #0x170]
000000000029ae18	stp	x24, x23, [sp, #0x180]
000000000029ae1c	stp	x22, x21, [sp, #0x190]
000000000029ae20	stp	x20, x19, [sp, #0x1a0]
000000000029ae24	stp	x29, x30, [sp, #0x1b0]
000000000029ae28	add	x29, sp, #0x1b0
000000000029ae2c	mov	x21, x3
000000000029ae30	mov	x19, x2
000000000029ae34	mov	x22, x1
000000000029ae38	mov	x20, x0
000000000029ae3c	adrp	x8, 1802 ; 0x9a4000
000000000029ae40	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000029ae44	ldr	x8, [x8]
000000000029ae48	stur	x8, [x29, #-0x60]
000000000029ae4c	bl	__ZN14ChemCombi_Impl20NextPermutation_PrivEv
000000000029ae50	cbz	w0, 0x29b248
000000000029ae54	ldp	x8, x9, [x20, #0xa8]
000000000029ae58	cmp	x8, x9
000000000029ae5c	b.eq	0x29aeb8
000000000029ae60	mov	w24, #0x1
000000000029ae64	mov	x10, #0x46cf
000000000029ae68	movk	x10, #0x677d, lsl #16
000000000029ae6c	movk	x10, #0xbea3, lsl #32
000000000029ae70	movk	x10, #0x51b3, lsl #48
000000000029ae74	ldr	x11, [x8]
000000000029ae78	add	x12, x11, #0x8
000000000029ae7c	ldr	x11, [x11, #0x48]
000000000029ae80	cmp	x11, x12
000000000029ae84	b.eq	0x29ae9c
000000000029ae88	ldp	x11, x12, [x11, #0x30]
000000000029ae8c	sub	x11, x12, x11
000000000029ae90	asr	x11, x11, #3
000000000029ae94	mul	x11, x11, x24
000000000029ae98	mul	x24, x11, x10
000000000029ae9c	add	x8, x8, #0x8
000000000029aea0	cmp	x8, x9
000000000029aea4	b.ne	0x29ae74
000000000029aea8	ldrb	w8, [x20, #0x159]
000000000029aeac	cmp	w8, #0x0
000000000029aeb0	ccmp	x24, #0x2, #0x0, ne
000000000029aeb4	b.hs	0x29aed0
000000000029aeb8	ldrb	w8, [x20, #0x15d]
000000000029aebc	cbnz	w8, 0x29b0b4
000000000029aec0	mov	x0, x20
000000000029aec4	mov	x1, x22
000000000029aec8	bl	__ZN14ChemCombi_Impl13SynthesizeRxnER10ccReaction
000000000029aecc	b	0x29b0b4
000000000029aed0	sub	x8, x29, #0x78
000000000029aed4	mov	x0, x20
000000000029aed8	bl	__ZNK14ChemCombi_Impl22GetCurrentConstituentsEv
000000000029aedc	add	x25, x20, #0x160
000000000029aee0	sub	x1, x29, #0x78
000000000029aee4	mov	x0, x25
000000000029aee8	bl	__ZNSt3__16__treeINS_6vectorIjNS_9allocatorIjEEEENS_4lessIS4_EENS2_IS4_EEE4findIS4_EENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
000000000029aeec	mov	x23, x0
000000000029aef0	add	x26, x20, #0x168
000000000029aef4	cmp	x26, x0
000000000029aef8	b.eq	0x29af18
000000000029aefc	mov	x0, x20
000000000029af00	mov	x1, x22
000000000029af04	mov	x2, x19
000000000029af08	mov	x3, x21
000000000029af0c	bl	__ZN14ChemCombi_Impl15NextPermutationER10ccReactionPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPb
000000000029af10	mov	x24, x0
000000000029af14	b	0x29b09c
000000000029af18	sub	x1, x29, #0x78
000000000029af1c	sub	x2, x29, #0x78
000000000029af20	mov	x0, x25
000000000029af24	bl	__ZNSt3__16__treeINS_6vectorIjNS_9allocatorIjEEEENS_4lessIS4_EENS2_IS4_EEE25__emplace_unique_key_argsIS4_JRKS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000029af28	sub	x0, x29, #0x90
000000000029af2c	mov	x1, x24
000000000029af30	bl	__ZNSt3__16vectorI10ccReactionNS_9allocatorIS1_EEEC2Em
000000000029af34	ldrb	w8, [x20, #0x15d]
000000000029af38	cbnz	w8, 0x29af48
000000000029af3c	ldur	x1, [x29, #-0x90]
000000000029af40	mov	x0, x20
000000000029af44	bl	__ZN14ChemCombi_Impl13SynthesizeRxnER10ccReaction
000000000029af48	ldrb	w25, [x20, #0x15a]
000000000029af4c	mov	w8, #0x1
000000000029af50	strb	w8, [x20, #0x15a]
000000000029af54	sub	x24, x24, #0x1
000000000029af58	mov	w27, #0x118
000000000029af5c	mov	x0, x20
000000000029af60	bl	__ZN14ChemCombi_Impl20NextPermutation_PrivEv
000000000029af64	ldrb	w8, [x20, #0x15d]
000000000029af68	cbnz	w8, 0x29af7c
000000000029af6c	ldur	x8, [x29, #-0x90]
000000000029af70	add	x1, x8, x27
000000000029af74	mov	x0, x20
000000000029af78	bl	__ZN14ChemCombi_Impl13SynthesizeRxnER10ccReaction
000000000029af7c	add	x27, x27, #0x118
000000000029af80	subs	x24, x24, #0x1
000000000029af84	b.ne	0x29af5c
000000000029af88	ldrb	w8, [x20, #0x15d]
000000000029af8c	cbnz	w8, 0x29b088
000000000029af90	str	w25, [sp, #0x4]
000000000029af94	add	x0, sp, #0x8
000000000029af98	bl	__ZN10ccReactionC1Ev
000000000029af9c	ldp	x1, x8, [x29, #-0x90]
000000000029afa0	cmp	x1, x8
000000000029afa4	b.eq	0x29b06c
000000000029afa8	add	x0, sp, #0x8
000000000029afac	mov	w2, #0x0
000000000029afb0	bl	__ZN10ccReaction5SetToERKS_j
000000000029afb4	ldp	x9, x8, [sp, #0xf0]
000000000029afb8	sub	x8, x8, x9
000000000029afbc	cmp	x8, #0x8
000000000029afc0	b.ne	0x29b06c
000000000029afc4	ldp	x9, x8, [x29, #-0x90]
000000000029afc8	sub	x10, x8, x9
000000000029afcc	asr	x10, x10, #3
000000000029afd0	mov	x12, #0xaf8b
000000000029afd4	movk	x12, #0x8af8, lsl #16
000000000029afd8	movk	x12, #0xf8af, lsl #32
000000000029afdc	movk	x12, #0xaf8a, lsl #48
000000000029afe0	mul	x10, x10, x12
000000000029afe4	cmp	x10, #0x2
000000000029afe8	b.lo	0x29b06c
000000000029afec	mov	w27, #0x1
000000000029aff0	mov	w28, #0x118
000000000029aff4	madd	x10, x27, x28, x9
000000000029aff8	ldp	x10, x11, [x10, #0xe8]
000000000029affc	sub	x11, x11, x10
000000000029b000	cmp	x11, #0x8
000000000029b004	b.ne	0x29b054
000000000029b008	ldr	x10, [x10]
000000000029b00c	ldr	x10, [x10, #0x18]
000000000029b010	ldp	x25, x24, [x10]
000000000029b014	cmp	x25, x24
000000000029b018	b.eq	0x29b054
000000000029b01c	ldr	x1, [x25]
000000000029b020	add	x0, sp, #0x8
000000000029b024	mov	w2, #0x2
000000000029b028	mov	w3, #0x0
000000000029b02c	mov	w4, #0x0
000000000029b030	bl	__ZN10ccReaction30AddComponentUsingComponentMaskEPK10ccMoleculeh17TransferOwnershipb
000000000029b034	add	x25, x25, #0x8
000000000029b038	cmp	x25, x24
000000000029b03c	b.ne	0x29b01c
000000000029b040	ldp	x9, x8, [x29, #-0x90]
000000000029b044	mov	x12, #0xaf8b
000000000029b048	movk	x12, #0x8af8, lsl #16
000000000029b04c	movk	x12, #0xf8af, lsl #32
000000000029b050	movk	x12, #0xaf8a, lsl #48
000000000029b054	add	x27, x27, #0x1
000000000029b058	sub	x10, x8, x9
000000000029b05c	asr	x10, x10, #3
000000000029b060	mul	x10, x10, x12
000000000029b064	cmp	x10, x27
000000000029b068	b.hi	0x29aff4
000000000029b06c	add	x1, sp, #0x8
000000000029b070	mov	x0, x22
000000000029b074	mov	w2, #0x0
000000000029b078	bl	__ZN10ccReaction5SetToERKS_j
000000000029b07c	add	x0, sp, #0x8
000000000029b080	bl	__ZN10ccReactionD1Ev
000000000029b084	ldr	w25, [sp, #0x4]
000000000029b088	strb	w25, [x20, #0x15a]
000000000029b08c	sub	x8, x29, #0x90
000000000029b090	str	x8, [sp, #0x8]
000000000029b094	add	x0, sp, #0x8
000000000029b098	bl	__ZNSt3__16vectorI10ccReactionNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000029b09c	ldur	x0, [x29, #-0x78]
000000000029b0a0	cbz	x0, 0x29b0ac
000000000029b0a4	stur	x0, [x29, #-0x70]
000000000029b0a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029b0ac	cmp	x26, x23
000000000029b0b0	b.ne	0x29b24c
000000000029b0b4	ldrb	w8, [x20, #0x15d]
000000000029b0b8	cbz	w8, 0x29b0c4
000000000029b0bc	mov	w24, #0x1
000000000029b0c0	b	0x29b24c
000000000029b0c4	ldrb	w8, [x20, #0x158]
000000000029b0c8	cbz	w8, 0x29b0bc
000000000029b0cc	ldr	x8, [x22]
000000000029b0d0	ldr	x8, [x8, #0x128]
000000000029b0d4	mov	x0, x22
000000000029b0d8	blr	x8
000000000029b0dc	tbnz	w0, #0x0, 0x29b0f4
000000000029b0e0	mov	x0, x20
000000000029b0e4	mov	x1, x22
000000000029b0e8	mov	x2, x21
000000000029b0ec	bl	__ZN14ChemCombi_Impl26CheckIfReactionIsDuplicateER10ccReactionPb
000000000029b0f0	cbz	w0, 0x29b0bc
000000000029b0f4	mov	x0, x20
000000000029b0f8	mov	x1, x22
000000000029b0fc	mov	x2, x19
000000000029b100	mov	x3, x21
000000000029b104	bl	__ZN14ChemCombi_Impl15NextPermutationER10ccReactionPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPb
000000000029b108	mov	x24, x0
000000000029b10c	b	0x29b24c
000000000029b110	b	0x29b14c
000000000029b114	b	0x29b14c
000000000029b118	b	0x29b164
000000000029b11c	mov	x21, x1
000000000029b120	mov	x22, x0
000000000029b124	b	0x29b174
000000000029b128	b	0x29b130
000000000029b12c	b	0x29b130
000000000029b130	mov	x21, x1
000000000029b134	mov	x22, x0
000000000029b138	b	0x29b184
000000000029b13c	b	0x29b140
000000000029b140	mov	x21, x1
000000000029b144	mov	x22, x0
000000000029b148	b	0x29b194
000000000029b14c	mov	x21, x1
000000000029b150	mov	x22, x0
000000000029b154	add	x0, sp, #0x8
000000000029b158	bl	__ZN10ccReactionD1Ev
000000000029b15c	b	0x29b16c
000000000029b160	str	w25, [sp, #0x4]
000000000029b164	mov	x21, x1
000000000029b168	mov	x22, x0
000000000029b16c	ldr	w8, [sp, #0x4]
000000000029b170	strb	w8, [x20, #0x15a]
000000000029b174	sub	x8, x29, #0x90
000000000029b178	str	x8, [sp, #0x8]
000000000029b17c	add	x0, sp, #0x8
000000000029b180	bl	__ZNSt3__16vectorI10ccReactionNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000029b184	ldur	x0, [x29, #-0x78]
000000000029b188	cbz	x0, 0x29b194
000000000029b18c	stur	x0, [x29, #-0x70]
000000000029b190	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029b194	mov	x0, x22
000000000029b198	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000029b19c	cmp	w21, #0x2
000000000029b1a0	b.ne	0x29b230
000000000029b1a4	cbz	x19, 0x29b244
000000000029b1a8	mov	x20, x0
000000000029b1ac	adrp	x1, 1668 ; 0x91f000
000000000029b1b0	add	x1, x1, #0xe4e ; literal pool for: "Prog err in enumeration: "
000000000029b1b4	add	x0, sp, #0x8
000000000029b1b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000029b1bc	ldr	x8, [x20]
000000000029b1c0	ldr	x8, [x8, #0x10]
000000000029b1c4	mov	x0, x20
000000000029b1c8	blr	x8
000000000029b1cc	mov	x1, x0
000000000029b1d0	add	x0, sp, #0x8
000000000029b1d4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000029b1d8	sub	x20, x29, #0x78
000000000029b1dc	ldp	x21, x8, [x0]
000000000029b1e0	stur	x8, [x29, #-0x78]
000000000029b1e4	ldur	x8, [x0, #0xf]
000000000029b1e8	stur	x8, [x20, #0x7]
000000000029b1ec	ldrb	w22, [x0, #0x17]
000000000029b1f0	stp	xzr, xzr, [x0, #0x8]
; ... (truncated 52 instructions)
```

### `ChemCombi_Impl::GetHighlightedClip(ccMolecule*, unsigned int, int, ccMolecule&) const`

- **符号原名**：`__ZNK14ChemCombi_Impl18GetHighlightedClipEP10ccMoleculejiRS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：239 行

```asm
000000000029cb28	sub	sp, sp, #0x1c0
000000000029cb2c	stp	x28, x27, [sp, #0x160]
000000000029cb30	stp	x26, x25, [sp, #0x170]
000000000029cb34	stp	x24, x23, [sp, #0x180]
000000000029cb38	stp	x22, x21, [sp, #0x190]
000000000029cb3c	stp	x20, x19, [sp, #0x1a0]
000000000029cb40	stp	x29, x30, [sp, #0x1b0]
000000000029cb44	add	x29, sp, #0x1b0
000000000029cb48	mov	x19, x4
000000000029cb4c	mov	x23, x3
000000000029cb50	mov	x22, x2
000000000029cb54	mov	x21, x1
000000000029cb58	mov	x20, x0
000000000029cb5c	bl	__ZNK14ChemCombi_Impl14RetrieveTargetEP10ccMoleculej
000000000029cb60	cbz	x0, 0x29cdec
000000000029cb64	mov	x24, x0
000000000029cb68	ldr	x8, [x0]
000000000029cb6c	ldr	x8, [x8, #0x128]
000000000029cb70	blr	x8
000000000029cb74	cbnz	w0, 0x29cdec
000000000029cb78	ldr	x8, [x19]
000000000029cb7c	ldr	x8, [x8, #0x148]
000000000029cb80	mov	x0, x19
000000000029cb84	mov	x1, x24
000000000029cb88	blr	x8
000000000029cb8c	mov	x0, x20
000000000029cb90	mov	x1, x21
000000000029cb94	mov	x2, x22
000000000029cb98	bl	__ZNK14ChemCombi_Impl21RetrieveTargetHitMapsEP10ccMoleculej
000000000029cb9c	cbz	x0, 0x29cd88
000000000029cba0	tbnz	w23, #0x1f, 0x29cd88
000000000029cba4	ldp	x24, x8, [x0]
000000000029cba8	cmp	x24, x8
000000000029cbac	b.eq	0x29cd88
000000000029cbb0	sub	x8, x8, x24
000000000029cbb4	asr	x8, x8, #3
000000000029cbb8	mov	x9, #0x46cf
000000000029cbbc	movk	x9, #0x677d, lsl #16
000000000029cbc0	movk	x9, #0xbea3, lsl #32
000000000029cbc4	movk	x9, #0x51b3, lsl #48
000000000029cbc8	mul	x8, x8, x9
000000000029cbcc	cmp	x8, w23, uxtw
000000000029cbd0	b.ls	0x29cd88
000000000029cbd4	ldr	x8, [x19]
000000000029cbd8	ldr	x8, [x8, #0x130]
000000000029cbdc	mov	x0, x19
000000000029cbe0	blr	x8
000000000029cbe4	mov	x1, x0
000000000029cbe8	sub	x0, x29, #0xa8
000000000029cbec	bl	__ZN5ccSetC1Ei
000000000029cbf0	ldr	x8, [x19]
000000000029cbf4	ldr	x8, [x8, #0x138]
000000000029cbf8	mov	x0, x19
000000000029cbfc	blr	x8
000000000029cc00	mov	x1, x0
000000000029cc04	add	x0, sp, #0xb0
000000000029cc08	bl	__ZN5ccSetC1Ei
000000000029cc0c	ldr	x0, [x20, #0x8]
000000000029cc10	mov	x1, x21
000000000029cc14	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
000000000029cc18	mov	x20, x0
000000000029cc1c	mov	x0, x21
000000000029cc20	mov	w1, #0x20
000000000029cc24	mov	w2, #0x10
000000000029cc28	mov	w3, #0x0
000000000029cc2c	mov	x4, #0x0
000000000029cc30	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000029cc34	mov	x21, x0
000000000029cc38	mov	x0, x20
000000000029cc3c	mov	w1, #-0x1
000000000029cc40	bl	__ZNK5ccSet7NextMemEi
000000000029cc44	mov	x22, x0
000000000029cc48	mov	w8, w23
000000000029cc4c	mov	w9, #0x178
000000000029cc50	madd	x23, x8, x9, x24
000000000029cc54	add	x24, x23, #0x30
000000000029cc58	mov	w25, #0x38
000000000029cc5c	cmn	w22, #0x1
000000000029cc60	b.eq	0x29cd38
000000000029cc64	ldr	x8, [x23]
000000000029cc68	ldr	w1, [x8, w22, sxtw #2]
000000000029cc6c	sub	x0, x29, #0xa8
000000000029cc70	mov	w2, #0x1
000000000029cc74	bl	__ZN5ccSet6SetMemEib
000000000029cc78	add	x0, sp, #0x58
000000000029cc7c	mov	w1, #-0x1
000000000029cc80	bl	__ZN5ccSetC1Ei
000000000029cc84	mov	x0, sp
000000000029cc88	mov	w1, #-0x1
000000000029cc8c	bl	__ZN5ccSetC1Ei
000000000029cc90	add	x2, sp, #0x58
000000000029cc94	mov	x3, sp
000000000029cc98	mov	x0, x23
000000000029cc9c	mov	x1, x22
000000000029cca0	bl	__ZNK10AbasHitMap3Map34GetGroupCorrespondingToGenericAtomEiR5ccSetS2_
000000000029cca4	cbz	w0, 0x29ccc0
000000000029cca8	sub	x0, x29, #0xa8
000000000029ccac	add	x1, sp, #0x58
000000000029ccb0	bl	__ZN5ccSetpLERKS_
000000000029ccb4	add	x0, sp, #0xb0
000000000029ccb8	mov	x1, sp
000000000029ccbc	bl	__ZN5ccSetpLERKS_
000000000029ccc0	sxtw	x26, w22
000000000029ccc4	ldr	x8, [x21, #0x38]
000000000029ccc8	smull	x9, w26, w25
000000000029cccc	ldr	w9, [x8, x9]
000000000029ccd0	cmp	w9, #0x1
000000000029ccd4	b.lt	0x29cd14
000000000029ccd8	mov	x27, #0x0
000000000029ccdc	smaddl	x8, w26, w25, x8
000000000029cce0	ldr	x8, [x8, #0x30]
000000000029cce4	ldrsw	x8, [x8, x27, lsl #2]
000000000029cce8	ldr	x9, [x24]
000000000029ccec	ldr	w1, [x9, x8, lsl #2]
000000000029ccf0	add	x0, sp, #0xb0
000000000029ccf4	mov	w2, #0x1
000000000029ccf8	bl	__ZN5ccSet6SetMemEib
000000000029ccfc	add	x27, x27, #0x1
000000000029cd00	ldr	x8, [x21, #0x38]
000000000029cd04	smull	x9, w26, w25
000000000029cd08	ldrsw	x9, [x8, x9]
000000000029cd0c	cmp	x27, x9
000000000029cd10	b.lt	0x29ccdc
000000000029cd14	mov	x0, sp
000000000029cd18	bl	__ZN5ccSetD1Ev
000000000029cd1c	add	x0, sp, #0x58
000000000029cd20	bl	__ZN5ccSetD1Ev
000000000029cd24	mov	x0, x20
000000000029cd28	mov	x1, x22
000000000029cd2c	bl	__ZNK5ccSet7NextMemEi
000000000029cd30	mov	x22, x0
000000000029cd34	b	0x29cc5c
000000000029cd38	ldr	x8, [x19]
000000000029cd3c	ldr	x8, [x8, #0xd8]
000000000029cd40	sub	x1, x29, #0xa8
000000000029cd44	add	x2, sp, #0xb0
000000000029cd48	mov	x0, x19
000000000029cd4c	mov	w3, #0x2
000000000029cd50	mov	w4, #0x1
000000000029cd54	blr	x8
000000000029cd58	add	x0, sp, #0xb0
000000000029cd5c	bl	__ZN5ccSetD1Ev
000000000029cd60	sub	x0, x29, #0xa8
000000000029cd64	bl	__ZN5ccSetD1Ev
000000000029cd68	ldp	x29, x30, [sp, #0x1b0]
000000000029cd6c	ldp	x20, x19, [sp, #0x1a0]
000000000029cd70	ldp	x22, x21, [sp, #0x190]
000000000029cd74	ldp	x24, x23, [sp, #0x180]
000000000029cd78	ldp	x26, x25, [sp, #0x170]
000000000029cd7c	ldp	x28, x27, [sp, #0x160]
000000000029cd80	add	sp, sp, #0x1c0
000000000029cd84	ret
000000000029cd88	mov	w0, #0x18
000000000029cd8c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000029cd90	mov	x20, x0
000000000029cd94	adrp	x1, 1667 ; 0x91f000
000000000029cd98	add	x1, x1, #0xff4 ; literal pool for: "GetHighlightedClip: invalid tag index"
000000000029cd9c	sub	x0, x29, #0xa8
000000000029cda0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000029cda4	mov	w21, #0x1
000000000029cda8	sub	x1, x29, #0xa8
000000000029cdac	mov	x0, x20
000000000029cdb0	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000029cdb4	adrp	x8, 1826 ; 0x9be000
000000000029cdb8	add	x8, x8, #0x8e0
000000000029cdbc	add	x8, x8, #0x10
000000000029cdc0	str	x8, [x20]
000000000029cdc4	mov	w8, #0x4
000000000029cdc8	str	w8, [x20, #0x10]
000000000029cdcc	mov	w21, #0x0
000000000029cdd0	adrp	x1, 1826 ; 0x9be000
000000000029cdd4	add	x1, x1, #0x8b0
000000000029cdd8	adrp	x2, -512 ; 0x9c000
000000000029cddc	add	x2, x2, #0xf4c
000000000029cde0	mov	x0, x20
000000000029cde4	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000029cde8	b	0x29ce4c
000000000029cdec	mov	w0, #0x18
000000000029cdf0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000029cdf4	mov	x20, x0
000000000029cdf8	adrp	x1, 1667 ; 0x91f000
000000000029cdfc	add	x1, x1, #0xfc7 ; literal pool for: "GetHighlightedClip: target required as input"
000000000029ce00	sub	x0, x29, #0xa8
000000000029ce04	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000029ce08	mov	w21, #0x1
000000000029ce0c	sub	x1, x29, #0xa8
000000000029ce10	mov	x0, x20
000000000029ce14	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000029ce18	adrp	x8, 1826 ; 0x9be000
000000000029ce1c	add	x8, x8, #0x8e0
000000000029ce20	add	x8, x8, #0x10
000000000029ce24	str	x8, [x20]
000000000029ce28	mov	w8, #0x3
000000000029ce2c	str	w8, [x20, #0x10]
000000000029ce30	mov	w21, #0x0
000000000029ce34	adrp	x1, 1826 ; 0x9be000
000000000029ce38	add	x1, x1, #0x8b0
000000000029ce3c	adrp	x2, -512 ; 0x9c000
000000000029ce40	add	x2, x2, #0xf4c
000000000029ce44	mov	x0, x20
000000000029ce48	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000029ce4c	brk	#0x1
000000000029ce50	b	0x29ceac
000000000029ce54	b	0x29ceac
000000000029ce58	b	0x29ce60
000000000029ce5c	b	0x29ce84
000000000029ce60	mov	x19, x0
000000000029ce64	ldursb	w8, [x29, #-0x91]
000000000029ce68	tbz	w8, #0x1f, 0x29ce7c
000000000029ce6c	ldur	x0, [x29, #-0xa8]
000000000029ce70	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029ce74	tbnz	w21, #0x0, 0x29ce88
000000000029ce78	b	0x29cedc
000000000029ce7c	cbnz	w21, 0x29ce88
000000000029ce80	b	0x29cedc
000000000029ce84	mov	x19, x0
000000000029ce88	mov	x0, x20
000000000029ce8c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000029ce90	b	0x29cedc
000000000029ce94	b	0x29ceac
000000000029ce98	mov	x19, x0
000000000029ce9c	b	0x29ced4
000000000029cea0	b	0x29ceac
000000000029cea4	mov	x19, x0
000000000029cea8	b	0x29cec4
000000000029ceac	mov	x19, x0
000000000029ceb0	b	0x29cecc
000000000029ceb4	b	0x29ceb8
000000000029ceb8	mov	x19, x0
000000000029cebc	mov	x0, sp
000000000029cec0	bl	__ZN5ccSetD1Ev
000000000029cec4	add	x0, sp, #0x58
000000000029cec8	bl	__ZN5ccSetD1Ev
000000000029cecc	add	x0, sp, #0xb0
000000000029ced0	bl	__ZN5ccSetD1Ev
000000000029ced4	sub	x0, x29, #0xa8
000000000029ced8	bl	__ZN5ccSetD1Ev
000000000029cedc	mov	x0, x19
000000000029cee0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Impl::ChemCombi_Impl(ccChemCombi_Reactions*)`

- **符号原名**：`__ZN14ChemCombi_ImplC2EP21ccChemCombi_Reactions`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：235 行

```asm
0000000000295930	sub	sp, sp, #0xe0
0000000000295934	stp	x28, x27, [sp, #0x80]
0000000000295938	stp	x26, x25, [sp, #0x90]
000000000029593c	stp	x24, x23, [sp, #0xa0]
0000000000295940	stp	x22, x21, [sp, #0xb0]
0000000000295944	stp	x20, x19, [sp, #0xc0]
0000000000295948	stp	x29, x30, [sp, #0xd0]
000000000029594c	add	x29, sp, #0xd0
0000000000295950	mov	x19, x0
0000000000295954	stp	x1, xzr, [x0]
0000000000295958	strb	wzr, [x0, #0x10]
000000000029595c	add	x26, x0, #0x14
0000000000295960	mov	x0, x26
0000000000295964	mov	w1, #0x0
0000000000295968	bl	__ZN15ccSearchOptionsC2Eb
000000000029596c	mov	x8, x19
0000000000295970	str	xzr, [x8, #0x40]!
0000000000295974	mov	x9, x19
0000000000295978	str	x8, [x9, #0x38]!
000000000029597c	stp	x9, x8, [sp, #0x48]
0000000000295980	mov	x8, x19
0000000000295984	str	xzr, [x8, #0x58]!
0000000000295988	mov	x9, x19
000000000029598c	str	x8, [x9, #0x50]!
0000000000295990	stp	x9, x8, [sp, #0x38]
0000000000295994	str	xzr, [x19, #0x48]
0000000000295998	stp	xzr, xzr, [x19, #0x68]
000000000029599c	str	xzr, [x19, #0x60]
00000000002959a0	movi.2d	v0, #0xffffffffffffffff
00000000002959a4	str	d0, [x19, #0x78]
00000000002959a8	mov	x8, x19
00000000002959ac	str	xzr, [x8, #0x98]!
00000000002959b0	mov	x9, x19
00000000002959b4	str	x8, [x9, #0x90]!
00000000002959b8	stp	x9, x8, [sp, #0x28]
00000000002959bc	str	xzr, [x19, #0xa0]
00000000002959c0	stp	xzr, xzr, [x19, #0x80]
00000000002959c4	mov	x8, x19
00000000002959c8	str	xzr, [x8, #0xa8]!
00000000002959cc	str	x8, [sp, #0x20]
00000000002959d0	stp	xzr, xzr, [x19, #0xb0]
00000000002959d4	mov	w8, #-0x1
00000000002959d8	str	w8, [x19, #0xc0]
00000000002959dc	str	xzr, [x19, #0xe0]
00000000002959e0	mov	x24, x19
00000000002959e4	str	xzr, [x24, #0xd8]!
00000000002959e8	mov	x25, x19
00000000002959ec	str	xzr, [x25, #0xf0]!
00000000002959f0	mov	x8, x25
00000000002959f4	str	x24, [x8, #-0x20]!
00000000002959f8	str	x8, [sp, #0x18]
00000000002959fc	stur	wzr, [x25, #-0x29]
0000000000295a00	stur	wzr, [x25, #-0x2c]
0000000000295a04	str	xzr, [x25, #0x8]
0000000000295a08	stur	x25, [x25, #-0x8]
0000000000295a0c	strh	wzr, [x25, #0x10]
0000000000295a10	mov	x8, x25
0000000000295a14	str	xzr, [x8, #0x18]!
0000000000295a18	str	x8, [sp, #0x10]
0000000000295a1c	stp	xzr, xzr, [x25, #0x20]
0000000000295a20	mov	x21, x25
0000000000295a24	str	xzr, [x21, #0x38]!
0000000000295a28	mov	x8, x25
0000000000295a2c	str	x21, [x8, #0x30]!
0000000000295a30	str	x8, [sp, #0x8]
0000000000295a34	str	xzr, [x25, #0x40]
0000000000295a38	str	wzr, [x25, #0x48]
0000000000295a3c	mov	x22, x25
0000000000295a40	str	xzr, [x22, #0x58]!
0000000000295a44	mov	x8, x25
0000000000295a48	str	x22, [x8, #0x50]!
0000000000295a4c	str	x8, [sp]
0000000000295a50	str	xzr, [x25, #0x60]
0000000000295a54	mov	w8, #0x1
0000000000295a58	strb	w8, [x25, #0x68]
0000000000295a5c	mov	x23, x25
0000000000295a60	str	xzr, [x23, #0x78]!
0000000000295a64	str	xzr, [x25, #0x80]
0000000000295a68	strb	wzr, [x25, #0x6d]
0000000000295a6c	stur	wzr, [x25, #0x69]
0000000000295a70	str	x23, [x25, #0x70]
0000000000295a74	add	x0, sp, #0x58
0000000000295a78	mov	w1, #0x1
0000000000295a7c	bl	__ZN15ccSearchOptionsC2Eb
0000000000295a80	add	x1, sp, #0x58
0000000000295a84	mov	x0, x26
0000000000295a88	bl	__ZN15ccSearchOptionsaSERKS_
0000000000295a8c	ldr	w8, [x19, #0x14]
0000000000295a90	mov	w9, #0xaf00
0000000000295a94	orr	w8, w8, w9
0000000000295a98	str	w8, [x19, #0x14]
0000000000295a9c	ldrb	w8, [x19, #0x101]
0000000000295aa0	cbz	w8, 0x295be4
0000000000295aa4	adrp	x8, 1888 ; 0x9f5000
0000000000295aa8	add	x8, x8, #0x968
0000000000295aac	ldr	w9, [x8, #0x74]
0000000000295ab0	cbnz	w9, 0x295abc
0000000000295ab4	add	x0, x8, #0x78
0000000000295ab8	bl	__Z6ccTIMERNSt3__113basic_ostreamIcNS_11char_traitsIcEEEE
0000000000295abc	adrp	x0, 1888 ; 0x9f5000
0000000000295ac0	add	x0, x0, #0x968
0000000000295ac4	adrp	x1, 1674 ; 0x91f000
0000000000295ac8	add	x1, x1, #0xcf6 ; literal pool for: " ChemCombi_Impl starting"
0000000000295acc	bl	__ZN8ccOutputlsEPKc
0000000000295ad0	mov	x27, x0
0000000000295ad4	ldr	w8, [x0, #0x74]
0000000000295ad8	cbnz	w8, 0x295b34
0000000000295adc	mov	x28, x27
0000000000295ae0	ldr	x8, [x28, #0x78]!
0000000000295ae4	ldur	x8, [x8, #-0x18]
0000000000295ae8	add	x0, x28, x8
0000000000295aec	add	x8, sp, #0x58
0000000000295af0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000295af4	adrp	x1, 1807 ; 0x9a4000
0000000000295af8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000295afc	add	x0, sp, #0x58
0000000000295b00	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000295b04	ldr	x8, [x0]
0000000000295b08	ldr	x8, [x8, #0x38]
0000000000295b0c	mov	w1, #0xa
0000000000295b10	blr	x8
0000000000295b14	mov	x20, x0
0000000000295b18	add	x0, sp, #0x58
0000000000295b1c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000295b20	mov	x0, x28
0000000000295b24	mov	x1, x20
0000000000295b28	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000295b2c	mov	x0, x28
0000000000295b30	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000295b34	adrp	x1, 1666 ; 0x917000
0000000000295b38	add	x1, x1, #0x9a7 ; literal pool for: "SearchOpts = "
0000000000295b3c	mov	x0, x27
0000000000295b40	bl	__ZN8ccOutputlsEPKc
0000000000295b44	mov	x27, x0
0000000000295b48	add	x20, sp, #0x58
0000000000295b4c	add	x8, sp, #0x58
0000000000295b50	mov	x0, x26
0000000000295b54	mov	w1, #0x0
0000000000295b58	bl	__ZNK15ccSearchOptions4TextEb
0000000000295b5c	ldrsb	w8, [sp, #0x6f]
0000000000295b60	ldr	x9, [sp, #0x58]
0000000000295b64	cmp	w8, #0x0
0000000000295b68	csel	x1, x9, x20, lt
0000000000295b6c	mov	x0, x27
0000000000295b70	bl	__ZN8ccOutputlsEPKc
0000000000295b74	mov	x26, x0
0000000000295b78	ldr	w8, [x0, #0x74]
0000000000295b7c	cbnz	w8, 0x295bd4
0000000000295b80	ldr	x8, [x26, #0x78]!
0000000000295b84	ldur	x8, [x8, #-0x18]
0000000000295b88	add	x0, x26, x8
0000000000295b8c	sub	x8, x29, #0x58
0000000000295b90	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000295b94	adrp	x1, 1807 ; 0x9a4000
0000000000295b98	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000295b9c	sub	x0, x29, #0x58
0000000000295ba0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000295ba4	ldr	x8, [x0]
0000000000295ba8	ldr	x8, [x8, #0x38]
0000000000295bac	mov	w1, #0xa
0000000000295bb0	blr	x8
0000000000295bb4	mov	x20, x0
0000000000295bb8	sub	x0, x29, #0x58
0000000000295bbc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000295bc0	mov	x0, x26
0000000000295bc4	mov	x1, x20
0000000000295bc8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000295bcc	mov	x0, x26
0000000000295bd0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000295bd4	ldrsb	w8, [sp, #0x6f]
0000000000295bd8	tbz	w8, #0x1f, 0x295be4
0000000000295bdc	ldr	x0, [sp, #0x58]
0000000000295be0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000295be4	mov	x0, x19
0000000000295be8	ldp	x29, x30, [sp, #0xd0]
0000000000295bec	ldp	x20, x19, [sp, #0xc0]
0000000000295bf0	ldp	x22, x21, [sp, #0xb0]
0000000000295bf4	ldp	x24, x23, [sp, #0xa0]
0000000000295bf8	ldp	x26, x25, [sp, #0x90]
0000000000295bfc	ldp	x28, x27, [sp, #0x80]
0000000000295c00	add	sp, sp, #0xe0
0000000000295c04	ret
0000000000295c08	mov	x26, x0
0000000000295c0c	sub	x0, x29, #0x58
0000000000295c10	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000295c14	b	0x295c30
0000000000295c18	mov	x26, x0
0000000000295c1c	add	x0, sp, #0x58
0000000000295c20	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000295c24	b	0x295c48
0000000000295c28	b	0x295c44
0000000000295c2c	mov	x26, x0
0000000000295c30	ldrsb	w8, [sp, #0x6f]
0000000000295c34	tbz	w8, #0x1f, 0x295c48
0000000000295c38	ldr	x0, [sp, #0x58]
0000000000295c3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000295c40	b	0x295c48
0000000000295c44	mov	x26, x0
0000000000295c48	sub	x27, x25, #0x8
0000000000295c4c	add	x0, x25, #0x70
0000000000295c50	ldr	x1, [x23]
0000000000295c54	bl	__ZNSt3__16__treeINS_6vectorIjNS_9allocatorIjEEEENS_4lessIS4_EENS2_IS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000295c58	ldr	x1, [x22]
0000000000295c5c	ldr	x0, [sp]
0000000000295c60	bl	__ZNSt3__16__treeI5ccSetNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
0000000000295c64	ldr	x1, [x21]
0000000000295c68	ldr	x0, [sp, #0x8]
0000000000295c6c	bl	__ZNSt3__16__treeINS_6vectorINS_8multisetINS1_IhNS_9allocatorIhEEEENS_4lessIS5_EENS3_IS5_EEEENS3_IS9_EEEENS6_ISB_EENS3_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
0000000000295c70	ldr	x8, [sp, #0x10]
0000000000295c74	ldr	x0, [x8]
0000000000295c78	cbz	x0, 0x295c84
0000000000295c7c	str	x0, [x19, #0x110]
0000000000295c80	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000295c84	ldr	x1, [x25]
0000000000295c88	mov	x0, x27
0000000000295c8c	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairINS_6vectorIiNS_9allocatorIiEEEENS3_IhNS4_IhEEEEEEiEENS_19__map_value_compareIS9_SA_NS_4lessIS9_EELb1EEENS4_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
0000000000295c90	ldr	x1, [x24]
0000000000295c94	ldr	x0, [sp, #0x18]
0000000000295c98	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIhNS_9allocatorIhEEEEiEENS_19__map_value_compareIS5_S6_NS_4lessIS5_EELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000295c9c	ldr	x8, [sp, #0x20]
0000000000295ca0	ldr	x0, [x8]
0000000000295ca4	cbz	x0, 0x295cb0
0000000000295ca8	str	x0, [x19, #0xb0]
0000000000295cac	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000295cb0	ldp	x0, x8, [sp, #0x28]
0000000000295cb4	ldr	x1, [x8]
0000000000295cb8	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeN14ChemCombi_Impl20ccTargetsOfComponentEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000295cbc	ldp	x0, x8, [sp, #0x38]
0000000000295cc0	ldr	x1, [x8]
0000000000295cc4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeP11ccAbasQueryEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000295cc8	ldp	x0, x8, [sp, #0x48]
0000000000295ccc	ldr	x1, [x8]
0000000000295cd0	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeS2_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000295cd4	mov	x0, x26
0000000000295cd8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Impl::MakeQueryMolecules()`

- **符号原名**：`__ZN14ChemCombi_Impl18MakeQueryMoleculesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：202 行

```asm
0000000000297380	sub	sp, sp, #0x90
0000000000297384	stp	x28, x27, [sp, #0x30]
0000000000297388	stp	x26, x25, [sp, #0x40]
000000000029738c	stp	x24, x23, [sp, #0x50]
0000000000297390	stp	x22, x21, [sp, #0x60]
0000000000297394	stp	x20, x19, [sp, #0x70]
0000000000297398	stp	x29, x30, [sp, #0x80]
000000000029739c	add	x29, sp, #0x80
00000000002973a0	mov	x19, x0
00000000002973a4	ldrb	w8, [x0, #0x101]
00000000002973a8	cbz	w8, 0x297420
00000000002973ac	adrp	x0, 1886 ; 0x9f5000
00000000002973b0	add	x0, x0, #0x968
00000000002973b4	adrp	x1, 1672 ; 0x91f000
00000000002973b8	add	x1, x1, #0xe68 ; literal pool for: "MakeQueryMolecules"
00000000002973bc	bl	__ZN8ccOutputlsEPKc
00000000002973c0	ldr	w8, [x0, #0x74]
00000000002973c4	cbnz	w8, 0x297420
00000000002973c8	mov	x20, x0
00000000002973cc	ldr	x8, [x20, #0x78]!
00000000002973d0	ldur	x8, [x8, #-0x18]
00000000002973d4	add	x0, x20, x8
00000000002973d8	add	x8, sp, #0x8
00000000002973dc	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000002973e0	adrp	x1, 1805 ; 0x9a4000
00000000002973e4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000002973e8	add	x0, sp, #0x8
00000000002973ec	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000002973f0	ldr	x8, [x0]
00000000002973f4	ldr	x8, [x8, #0x38]
00000000002973f8	mov	w1, #0xa
00000000002973fc	blr	x8
0000000000297400	mov	x21, x0
0000000000297404	add	x0, sp, #0x8
0000000000297408	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000029740c	mov	x0, x20
0000000000297410	mov	x1, x21
0000000000297414	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000297418	mov	x0, x20
000000000029741c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000297420	ldr	x8, [x19, #0x8]
0000000000297424	ldp	x20, x8, [x8, #0xb8]
0000000000297428	cmp	x20, x8
000000000029742c	b.eq	0x297624
0000000000297430	mov	w21, #0x0
0000000000297434	adrp	x22, 1886 ; 0x9f5000
0000000000297438	add	x22, x22, #0x968
000000000029743c	adrp	x8, 1841 ; 0x9c8000
0000000000297440	add	x8, x8, #0xec0
0000000000297444	add	x23, x19, #0x38
0000000000297448	ldr	x8, [x8, #0x20]
000000000029744c	str	x8, [sp]
0000000000297450	adrp	x24, 1805 ; 0x9a4000
0000000000297454	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000297458	str	x20, [sp, #0x8]
000000000029745c	add	x3, sp, #0x8
0000000000297460	add	x4, sp, #0x28
0000000000297464	mov	x0, x23
0000000000297468	mov	x1, x20
000000000029746c	mov	x2, x24
0000000000297470	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeS2_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000297474	add	x28, x0, #0x28
0000000000297478	ldr	x0, [x19, #0x8]
000000000029747c	ldr	x1, [x20]
0000000000297480	mov	x2, x28
0000000000297484	bl	__Z27ccCombi_ComponentToQueryMolRK17ccGenericReactionP10ccMoleculeRS2_
0000000000297488	cbz	w0, 0x29760c
000000000029748c	ldrb	w8, [x19, #0x101]
0000000000297490	cbz	w8, 0x29760c
0000000000297494	ldr	w8, [x22, #0x74]
0000000000297498	cbnz	w8, 0x297500
000000000029749c	mov	x8, x22
00000000002974a0	ldr	x9, [x8, #0x78]!
00000000002974a4	ldur	x9, [x9, #-0x18]
00000000002974a8	add	x0, x8, x9
00000000002974ac	add	x8, sp, #0x8
00000000002974b0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000002974b4	add	x0, sp, #0x8
00000000002974b8	adrp	x1, 1805 ; 0x9a4000
00000000002974bc	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000002974c0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000002974c4	ldr	x8, [x0]
00000000002974c8	ldr	x8, [x8, #0x38]
00000000002974cc	mov	w1, #0xa
00000000002974d0	blr	x8
00000000002974d4	mov	x24, x0
00000000002974d8	add	x0, sp, #0x8
00000000002974dc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002974e0	add	x25, x22, #0x78
00000000002974e4	mov	x0, x25
00000000002974e8	mov	x1, x24
00000000002974ec	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000002974f0	mov	x0, x25
00000000002974f4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000002974f8	adrp	x24, 1805 ; 0x9a4000
00000000002974fc	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000297500	mov	w0, #0x20
0000000000297504	bl	0x889298 ; symbol stub for: __Znwm
0000000000297508	mov	x25, x0
000000000029750c	mov	x8, #0x2d2d
0000000000297510	movk	x8, #0x2d2d, lsl #16
0000000000297514	movk	x8, #0x2d2d, lsl #32
0000000000297518	movk	x8, #0x2d2d, lsl #48
000000000029751c	stp	x8, x8, [x0]
0000000000297520	str	x8, [x0, #0x10]
0000000000297524	mov	w8, #0x2d
0000000000297528	strh	w8, [x0, #0x18]
000000000029752c	mov	x0, x22
0000000000297530	mov	x1, x25
0000000000297534	bl	__ZN8ccOutputlsEPKc
0000000000297538	mov	x27, x0
000000000029753c	ldr	w8, [x0, #0x74]
0000000000297540	cbnz	w8, 0x2975a4
0000000000297544	mov	x26, x27
0000000000297548	ldr	x8, [x26, #0x78]!
000000000029754c	ldur	x8, [x8, #-0x18]
0000000000297550	add	x0, x26, x8
0000000000297554	add	x8, sp, #0x8
0000000000297558	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000029755c	add	x0, sp, #0x8
0000000000297560	adrp	x1, 1805 ; 0x9a4000
0000000000297564	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000297568	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000029756c	ldr	x8, [x0]
0000000000297570	ldr	x8, [x8, #0x38]
0000000000297574	mov	w1, #0xa
0000000000297578	blr	x8
000000000029757c	mov	x24, x0
0000000000297580	add	x0, sp, #0x8
0000000000297584	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000297588	mov	x0, x26
000000000029758c	mov	x1, x24
0000000000297590	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000297594	adrp	x24, 1805 ; 0x9a4000
0000000000297598	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029759c	mov	x0, x26
00000000002975a0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000002975a4	mov	x0, x27
00000000002975a8	adrp	x1, 1672 ; 0x91f000
00000000002975ac	add	x1, x1, #0xe7b ; literal pool for: "Prep'd query component #"
00000000002975b0	bl	__ZN8ccOutputlsEPKc
00000000002975b4	mov	x1, x21
00000000002975b8	bl	__ZN8ccOutputlsEi
00000000002975bc	adrp	x1, 1672 ; 0x91f000
00000000002975c0	add	x1, x1, #0xe94 ; literal pool for: " is:\n"
00000000002975c4	bl	__ZN8ccOutputlsEPKc
00000000002975c8	mov	x0, x25
00000000002975cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002975d0	add	x0, sp, #0x8
00000000002975d4	mov	w1, #0x3
00000000002975d8	mov	x2, x22
00000000002975dc	bl	__ZN10ccIndenterC1EiR8ccOutput
00000000002975e0	ldr	x8, [x28]
00000000002975e4	ldr	x8, [x8, #0x188]
00000000002975e8	mov	x0, x28
00000000002975ec	blr	x8
00000000002975f0	adrp	x8, 1841 ; 0x9c8000
00000000002975f4	add	x8, x8, #0xec0
00000000002975f8	add	x8, x8, #0x10
00000000002975fc	str	x8, [sp, #0x8]
0000000000297600	add	x0, sp, #0x8
0000000000297604	ldr	x8, [sp]
0000000000297608	blr	x8
000000000029760c	add	x20, x20, #0x8
0000000000297610	add	w21, w21, #0x1
0000000000297614	ldr	x8, [x19, #0x8]
0000000000297618	ldr	x8, [x8, #0xc0]
000000000029761c	cmp	x20, x8
0000000000297620	b.ne	0x297458
0000000000297624	ldp	x29, x30, [sp, #0x80]
0000000000297628	ldp	x20, x19, [sp, #0x70]
000000000029762c	ldp	x22, x21, [sp, #0x60]
0000000000297630	ldp	x24, x23, [sp, #0x50]
0000000000297634	ldp	x26, x25, [sp, #0x40]
0000000000297638	ldp	x28, x27, [sp, #0x30]
000000000029763c	add	sp, sp, #0x90
0000000000297640	ret
0000000000297644	b	0x297658
0000000000297648	mov	x19, x0
000000000029764c	add	x0, sp, #0x8
0000000000297650	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000297654	b	0x297698
0000000000297658	mov	x19, x0
000000000029765c	add	x0, sp, #0x8
0000000000297660	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000297664	b	0x2976a0
0000000000297668	bl	___clang_call_terminate
000000000029766c	mov	x19, x0
0000000000297670	adrp	x8, 1841 ; 0x9c8000
0000000000297674	add	x8, x8, #0xec0
0000000000297678	add	x8, x8, #0x10
000000000029767c	str	x8, [sp, #0x8]
0000000000297680	add	x0, sp, #0x8
0000000000297684	ldr	x8, [sp]
0000000000297688	blr	x8
000000000029768c	b	0x2976a0
0000000000297690	bl	___clang_call_terminate
0000000000297694	mov	x19, x0
0000000000297698	mov	x0, x25
000000000029769c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002976a0	mov	x0, x19
00000000002976a4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Impl::NextPermutation_Priv()`

- **符号原名**：`__ZN14ChemCombi_Impl20NextPermutation_PrivEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：136 行

```asm
000000000029a95c	stp	x28, x27, [sp, #-0x60]!
000000000029a960	stp	x26, x25, [sp, #0x10]
000000000029a964	stp	x24, x23, [sp, #0x20]
000000000029a968	stp	x22, x21, [sp, #0x30]
000000000029a96c	stp	x20, x19, [sp, #0x40]
000000000029a970	stp	x29, x30, [sp, #0x50]
000000000029a974	add	x29, sp, #0x50
000000000029a978	ldr	x8, [x0, #0xa0]
000000000029a97c	cbz	x8, 0x29ab50
000000000029a980	mov	x19, x0
000000000029a984	mov	x20, x0
000000000029a988	ldp	x22, x21, [x20, #0xa8]!
000000000029a98c	sub	x9, x21, x22
000000000029a990	cmp	x8, x9, asr #3
000000000029a994	b.ne	0x29a9d0
000000000029a998	ldrb	w8, [x19, #0x15c]
000000000029a99c	cbz	w8, 0x29ab20
000000000029a9a0	mov	x22, x21
000000000029a9a4	ldr	x23, [x20]
000000000029a9a8	cmp	x21, x23
000000000029a9ac	b.eq	0x29a9c4
000000000029a9b0	mov	x21, x22
000000000029a9b4	ldr	x1, [x21, #-0x8]!
000000000029a9b8	mov	x0, x19
000000000029a9bc	bl	__ZN14ChemCombi_Impl18IncrementOneTargetERNS_20ccTargetsOfComponentE
000000000029a9c0	tbz	w0, #0x0, 0x29a9a0
000000000029a9c4	cmp	x22, x23
000000000029a9c8	cset	w21, ne
000000000029a9cc	b	0x29ab54
000000000029a9d0	str	wzr, [x19, #0x138]
000000000029a9d4	str	x22, [x19, #0xb0]
000000000029a9d8	ldr	x23, [x19, #0x8]
000000000029a9dc	ldr	x8, [x23]
000000000029a9e0	ldr	x8, [x8, #0xc8]
000000000029a9e4	mov	x0, x23
000000000029a9e8	mov	x1, #0x0
000000000029a9ec	blr	x8
000000000029a9f0	cbz	x0, 0x29ab50
000000000029a9f4	mov	x22, x0
000000000029a9f8	mov	w21, #0x0
000000000029a9fc	add	x25, x23, #0x198
000000000029aa00	add	x23, x19, #0xb8
000000000029aa04	mov	x26, #0x7ffffffffffffff8
000000000029aa08	mov	x27, #0x1fffffffffffffff
000000000029aa0c	ldr	x9, [x25]
000000000029aa10	cbz	x9, 0x29ab00
000000000029aa14	mov	x8, x25
000000000029aa18	ldr	x10, [x9, #0x20]
000000000029aa1c	add	x11, x9, #0x8
000000000029aa20	cmp	x10, x22
000000000029aa24	csel	x10, x11, x9, lo
000000000029aa28	csel	x8, x8, x9, lo
000000000029aa2c	ldr	x9, [x10]
000000000029aa30	cbnz	x9, 0x29aa18
000000000029aa34	cmp	x8, x25
000000000029aa38	b.eq	0x29ab00
000000000029aa3c	ldr	x8, [x8, #0x20]
000000000029aa40	cmp	x22, x8
000000000029aa44	b.lo	0x29ab00
000000000029aa48	mov	x0, x19
000000000029aa4c	mov	x1, x22
000000000029aa50	bl	__ZN14ChemCombi_Impl27FindOrAddTargetsOfComponentEP10ccMolecule
000000000029aa54	mov	x24, x0
000000000029aa58	bl	__ZN14ChemCombi_Impl20ccTargetsOfComponent16ResetPermutationEv
000000000029aa5c	orr	w21, w21, w0
000000000029aa60	ldp	x9, x8, [x19, #0xb0]
000000000029aa64	cmp	x9, x8
000000000029aa68	b.hs	0x29aa78
000000000029aa6c	str	x24, [x9], #0x8
000000000029aa70	str	x9, [x19, #0xb0]
000000000029aa74	b	0x29ab00
000000000029aa78	ldr	x10, [x20]
000000000029aa7c	sub	x9, x9, x10
000000000029aa80	asr	x28, x9, #3
000000000029aa84	add	x9, x28, #0x1
000000000029aa88	lsr	x11, x9, #61
000000000029aa8c	cbnz	x11, 0x29ab74
000000000029aa90	sub	x8, x8, x10
000000000029aa94	asr	x10, x8, #2
000000000029aa98	cmp	x10, x9
000000000029aa9c	csel	x9, x10, x9, hi
000000000029aaa0	cmp	x8, x26
000000000029aaa4	csel	x1, x9, x27, lo
000000000029aaa8	cbz	x1, 0x29aab8
000000000029aaac	mov	x0, x23
000000000029aab0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN14ChemCombi_Impl20ccTargetsOfComponentEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000029aab4	b	0x29aabc
000000000029aab8	mov	x0, #0x0
000000000029aabc	add	x9, x0, x28, lsl #3
000000000029aac0	mov	x10, x9
000000000029aac4	str	x24, [x10], #0x8
000000000029aac8	ldp	x11, x8, [x19, #0xa8]
000000000029aacc	cmp	x8, x11
000000000029aad0	b.eq	0x29aae8
000000000029aad4	ldr	x12, [x8, #-0x8]!
000000000029aad8	str	x12, [x9, #-0x8]!
000000000029aadc	cmp	x8, x11
000000000029aae0	b.ne	0x29aad4
000000000029aae4	ldr	x8, [x20]
000000000029aae8	add	x11, x0, x1, lsl #3
000000000029aaec	stp	x9, x10, [x19, #0xa8]
000000000029aaf0	str	x11, [x19, #0xb8]
000000000029aaf4	cbz	x8, 0x29ab00
000000000029aaf8	mov	x0, x8
000000000029aafc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029ab00	ldr	x0, [x19, #0x8]
000000000029ab04	ldr	x8, [x0]
000000000029ab08	ldr	x8, [x8, #0xc8]
000000000029ab0c	mov	x1, x22
000000000029ab10	blr	x8
000000000029ab14	mov	x22, x0
000000000029ab18	cbnz	x0, 0x29aa0c
000000000029ab1c	b	0x29ab54
000000000029ab20	cmp	x22, x21
000000000029ab24	b.eq	0x29ab50
000000000029ab28	ldr	x1, [x22]
000000000029ab2c	mov	x0, x19
000000000029ab30	bl	__ZN14ChemCombi_Impl18IncrementOneTargetERNS_20ccTargetsOfComponentE
000000000029ab34	mov	x21, x0
000000000029ab38	tbnz	w0, #0x0, 0x29ab54
000000000029ab3c	add	x22, x22, #0x8
000000000029ab40	ldr	x8, [x19, #0xb0]
000000000029ab44	cmp	x22, x8
000000000029ab48	b.ne	0x29ab28
000000000029ab4c	b	0x29ab54
000000000029ab50	mov	w21, #0x0
000000000029ab54	and	w0, w21, #0x1
000000000029ab58	ldp	x29, x30, [sp, #0x50]
000000000029ab5c	ldp	x20, x19, [sp, #0x40]
000000000029ab60	ldp	x22, x21, [sp, #0x30]
000000000029ab64	ldp	x24, x23, [sp, #0x20]
000000000029ab68	ldp	x26, x25, [sp, #0x10]
000000000029ab6c	ldp	x28, x27, [sp], #0x60
000000000029ab70	ret
000000000029ab74	mov	x0, x20
000000000029ab78	bl	__ZNKSt3__16vectorIPN14ChemCombi_Impl20ccTargetsOfComponentENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
```

### `ChemCombi_Impl::CheckIfReactionIsDuplicate(ccReaction&, bool*)`

- **符号原名**：`__ZN14ChemCombi_Impl26CheckIfReactionIsDuplicateER10ccReactionPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：135 行

```asm
000000000029789c	sub	sp, sp, #0xb0
00000000002978a0	stp	x28, x27, [sp, #0x50]
00000000002978a4	stp	x26, x25, [sp, #0x60]
00000000002978a8	stp	x24, x23, [sp, #0x70]
00000000002978ac	stp	x22, x21, [sp, #0x80]
00000000002978b0	stp	x20, x19, [sp, #0x90]
00000000002978b4	stp	x29, x30, [sp, #0xa0]
00000000002978b8	add	x29, sp, #0xa0
00000000002978bc	mov	x19, x2
00000000002978c0	mov	x21, x1
00000000002978c4	mov	x20, x0
00000000002978c8	cbz	x2, 0x2978d0
00000000002978cc	strb	wzr, [x19]
00000000002978d0	stp	xzr, xzr, [sp, #0x38]
00000000002978d4	str	xzr, [sp, #0x48]
00000000002978d8	ldp	x23, x8, [x21, #0xd0]
00000000002978dc	cmp	x23, x8
00000000002978e0	b.eq	0x297998
00000000002978e4	add	x8, sp, #0x20
00000000002978e8	add	x24, x8, #0x8
00000000002978ec	mov	w25, #0x40
00000000002978f0	movk	w25, #0x2, lsl #16
00000000002978f4	mov	w26, #0x20000
00000000002978f8	stp	xzr, xzr, [x24]
00000000002978fc	str	x24, [sp, #0x20]
0000000000297900	ldr	x8, [x23]
0000000000297904	ldr	x27, [x8]
0000000000297908	ldr	x8, [x8, #0x8]
000000000029790c	cmp	x27, x8
0000000000297910	b.eq	0x297970
0000000000297914	ldr	x22, [x27]
0000000000297918	mov	x0, x22
000000000029791c	bl	__ZNK10ccMolecule16IsChiralCompoundEv
0000000000297920	cmp	w0, #0x0
0000000000297924	csel	w2, w26, w25, ne
0000000000297928	mov	x0, sp
000000000029792c	mov	x1, x22
0000000000297930	mov	x3, #0x0
0000000000297934	mov	x4, #0x0
0000000000297938	mov	w5, #0x0
000000000029793c	mov	x6, #0x0
0000000000297940	mov	w7, #0x1
0000000000297944	bl	__ZN15ccCanonicalCodeC1ERK10ccMoleculejPK5ccSetS5_tPK10ccSetArrayb
0000000000297948	mov	x0, sp
000000000029794c	bl	__ZNK10ccSerCtOut20BinaryRepresentationEv
0000000000297950	mov	x1, x0
0000000000297954	add	x0, sp, #0x20
0000000000297958	bl	__ZNSt3__16__treeINS_6vectorIhNS_9allocatorIhEEEENS_4lessIS4_EENS2_IS4_EEE15__emplace_multiIJRKS4_EEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
000000000029795c	mov	x0, sp
0000000000297960	bl	__ZN10ccSerCtOutD2Ev
0000000000297964	add	x27, x27, #0x8
0000000000297968	ldr	x8, [x23]
000000000029796c	b	0x297908
0000000000297970	add	x0, sp, #0x38
0000000000297974	add	x1, sp, #0x20
0000000000297978	bl	__ZNSt3__16vectorINS_8multisetINS0_IhNS_9allocatorIhEEEENS_4lessIS4_EENS2_IS4_EEEENS2_IS8_EEE9push_backB8ue170006ERKS8_
000000000029797c	ldr	x1, [sp, #0x28]
0000000000297980	add	x0, sp, #0x20
0000000000297984	bl	__ZNSt3__16__treeINS_6vectorIhNS_9allocatorIhEEEENS_4lessIS4_EENS2_IS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000297988	add	x23, x23, #0x8
000000000029798c	ldr	x8, [x21, #0xd8]
0000000000297990	cmp	x23, x8
0000000000297994	b.ne	0x2978f8
0000000000297998	add	x21, x20, #0x120
000000000029799c	add	x1, sp, #0x38
00000000002979a0	mov	x0, x21
00000000002979a4	bl	__ZNSt3__16__treeINS_6vectorINS_8multisetINS1_IhNS_9allocatorIhEEEENS_4lessIS5_EENS3_IS5_EEEENS3_IS9_EEEENS6_ISB_EENS3_ISB_EEE4findISB_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
00000000002979a8	add	x8, x20, #0x128
00000000002979ac	cmp	x8, x0
00000000002979b0	b.eq	0x2979f4
00000000002979b4	stp	xzr, xzr, [sp]
00000000002979b8	str	xzr, [sp, #0x10]
00000000002979bc	mov	x1, sp
00000000002979c0	mov	x0, x20
00000000002979c4	bl	__ZNK14ChemCombi_Impl17GetTagNumbersUsedERNSt3__16vectorIjNS0_9allocatorIjEEEE
00000000002979c8	ldr	w8, [x20, #0x138]
00000000002979cc	add	w8, w8, #0x1
00000000002979d0	str	w8, [x20, #0x138]
00000000002979d4	cbz	x19, 0x297a0c
00000000002979d8	mov	w8, #0x1
00000000002979dc	strb	w8, [x19]
00000000002979e0	ldr	x0, [sp]
00000000002979e4	cbz	x0, 0x297a04
00000000002979e8	str	x0, [sp, #0x8]
00000000002979ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002979f0	b	0x297a04
00000000002979f4	add	x1, sp, #0x38
00000000002979f8	add	x2, sp, #0x38
00000000002979fc	mov	x0, x21
0000000000297a00	bl	__ZNSt3__16__treeINS_6vectorINS_8multisetINS1_IhNS_9allocatorIhEEEENS_4lessIS5_EENS3_IS5_EEEENS3_IS9_EEEENS6_ISB_EENS3_ISB_EEE25__emplace_unique_key_argsISB_JRKSB_EEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
0000000000297a04	mov	w19, #0x0
0000000000297a08	b	0x297a20
0000000000297a0c	ldr	x0, [sp]
0000000000297a10	cbz	x0, 0x297a1c
0000000000297a14	str	x0, [sp, #0x8]
0000000000297a18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000297a1c	mov	w19, #0x1
0000000000297a20	add	x8, sp, #0x38
0000000000297a24	str	x8, [sp]
0000000000297a28	mov	x0, sp
0000000000297a2c	bl	__ZNSt3__16vectorINS_8multisetINS0_IhNS_9allocatorIhEEEENS_4lessIS4_EENS2_IS4_EEEENS2_IS8_EEE16__destroy_vectorclB8ue170006Ev
0000000000297a30	mov	x0, x19
0000000000297a34	ldp	x29, x30, [sp, #0xa0]
0000000000297a38	ldp	x20, x19, [sp, #0x90]
0000000000297a3c	ldp	x22, x21, [sp, #0x80]
0000000000297a40	ldp	x24, x23, [sp, #0x70]
0000000000297a44	ldp	x26, x25, [sp, #0x60]
0000000000297a48	ldp	x28, x27, [sp, #0x50]
0000000000297a4c	add	sp, sp, #0xb0
0000000000297a50	ret
0000000000297a54	b	0x297a70
0000000000297a58	mov	x19, x0
0000000000297a5c	ldr	x0, [sp]
0000000000297a60	cbz	x0, 0x297aa0
0000000000297a64	str	x0, [sp, #0x8]
0000000000297a68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000297a6c	b	0x297aa0
0000000000297a70	mov	x19, x0
0000000000297a74	b	0x297aa0
0000000000297a78	b	0x297a80
0000000000297a7c	b	0x297a80
0000000000297a80	mov	x19, x0
0000000000297a84	b	0x297a94
0000000000297a88	mov	x19, x0
0000000000297a8c	mov	x0, sp
0000000000297a90	bl	__ZN10ccSerCtOutD2Ev
0000000000297a94	ldr	x1, [sp, #0x28]
0000000000297a98	add	x0, sp, #0x20
0000000000297a9c	bl	__ZNSt3__16__treeINS_6vectorIhNS_9allocatorIhEEEENS_4lessIS4_EENS2_IS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000297aa0	add	x8, sp, #0x38
0000000000297aa4	str	x8, [sp]
0000000000297aa8	mov	x0, sp
0000000000297aac	bl	__ZNSt3__16vectorINS_8multisetINS0_IhNS_9allocatorIhEEEENS_4lessIS4_EENS2_IS4_EEEENS2_IS8_EEE16__destroy_vectorclB8ue170006Ev
0000000000297ab0	mov	x0, x19
0000000000297ab4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Impl::GetListOfTags(ccMolecule*, bool) const`

- **符号原名**：`__ZNK14ChemCombi_Impl13GetListOfTagsEP10ccMoleculeb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：112 行

```asm
00000000002966d8	sub	sp, sp, #0x70
00000000002966dc	stp	x26, x25, [sp, #0x20]
00000000002966e0	stp	x24, x23, [sp, #0x30]
00000000002966e4	stp	x22, x21, [sp, #0x40]
00000000002966e8	stp	x20, x19, [sp, #0x50]
00000000002966ec	stp	x29, x30, [sp, #0x60]
00000000002966f0	add	x29, sp, #0x60
00000000002966f4	mov	x21, x0
00000000002966f8	mov	x19, x8
00000000002966fc	tbz	w2, #0x0, 0x296838
0000000000296700	ldr	x0, [x21, #0x8]
0000000000296704	bl	__ZNK17ccGenericReaction17RNodesInComponentEPK10ccMolecule
0000000000296708	mov	w1, #-0x1
000000000029670c	bl	__ZNK5ccSet7NextMemEi
0000000000296710	mov	x20, x0
0000000000296714	ldr	x0, [x21, #0x8]
0000000000296718	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
000000000029671c	ldr	x10, [x0]
0000000000296720	stp	xzr, xzr, [x19, #0x8]
0000000000296724	str	xzr, [x19]
0000000000296728	mov	w8, #0x50
000000000029672c	smaddl	x21, w20, w8, x10
0000000000296730	ldr	x9, [x21, #0x8]!
0000000000296734	mov	x22, x21
0000000000296738	ldr	x8, [x22, #0x8]!
000000000029673c	sub	x11, x8, x9
0000000000296740	lsr	x11, x11, #3
0000000000296744	mov	w23, #0xfafb
0000000000296748	movk	w23, #0xfafa, lsl #16
000000000029674c	mul	w11, w11, w23
0000000000296750	cmp	w11, #0x1
0000000000296754	b.lt	0x29681c
0000000000296758	mov	x24, #0x0
000000000029675c	sxtw	x11, w20
0000000000296760	mov	w12, #0x50
0000000000296764	smaddl	x10, w11, w12, x10
0000000000296768	add	x20, x10, #0x20
000000000029676c	add	x25, sp, #0x8
0000000000296770	ldrb	w10, [x19, #0x17]
0000000000296774	sxtb	w11, w10
0000000000296778	ldr	x12, [x19, #0x8]
000000000029677c	cmp	w11, #0x0
0000000000296780	csel	x10, x12, x10, lt
0000000000296784	cbz	x10, 0x29679c
0000000000296788	mov	x0, x19
000000000029678c	mov	w1, #0x2c
0000000000296790	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
0000000000296794	ldr	x8, [x22]
0000000000296798	ldr	x9, [x21]
000000000029679c	sub	x8, x8, x9
00000000002967a0	lsr	x8, x8, #3
00000000002967a4	mul	w8, w8, w23
00000000002967a8	cmp	x24, w8, sxtw
00000000002967ac	b.ge	0x2967bc
00000000002967b0	ldr	x8, [x20]
00000000002967b4	ldr	w0, [x8, x24, lsl #2]
00000000002967b8	b	0x2967c0
00000000002967bc	mov	w0, #-0x1
00000000002967c0	add	x8, sp, #0x8
00000000002967c4	mov	x1, #0x0
00000000002967c8	bl	__ZN2cs8NumToStrEjPKc
00000000002967cc	ldrb	w8, [sp, #0x1f]
00000000002967d0	sxtb	w9, w8
00000000002967d4	ldp	x10, x11, [sp, #0x8]
00000000002967d8	cmp	w9, #0x0
00000000002967dc	csel	x1, x10, x25, lt
00000000002967e0	csel	x2, x11, x8, lt
00000000002967e4	mov	x0, x19
00000000002967e8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002967ec	ldrsb	w8, [sp, #0x1f]
00000000002967f0	tbz	w8, #0x1f, 0x2967fc
00000000002967f4	ldr	x0, [sp, #0x8]
00000000002967f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002967fc	add	x24, x24, #0x1
0000000000296800	ldr	x8, [x22]
0000000000296804	ldr	x9, [x21]
0000000000296808	sub	x10, x8, x9
000000000029680c	lsr	x10, x10, #3
0000000000296810	mul	w10, w10, w23
0000000000296814	cmp	x24, w10, sxtw
0000000000296818	b.lt	0x296770
000000000029681c	ldp	x29, x30, [sp, #0x60]
0000000000296820	ldp	x20, x19, [sp, #0x50]
0000000000296824	ldp	x22, x21, [sp, #0x40]
0000000000296828	ldp	x24, x23, [sp, #0x30]
000000000029682c	ldp	x26, x25, [sp, #0x20]
0000000000296830	add	sp, sp, #0x70
0000000000296834	ret
0000000000296838	mov	x0, x21
000000000029683c	bl	__ZNK14ChemCombi_Impl10GetHitlistEP10ccMolecule
0000000000296840	mov	x8, x19
0000000000296844	ldp	x29, x30, [sp, #0x60]
0000000000296848	ldp	x20, x19, [sp, #0x50]
000000000029684c	ldp	x22, x21, [sp, #0x40]
0000000000296850	ldp	x24, x23, [sp, #0x30]
0000000000296854	ldp	x26, x25, [sp, #0x20]
0000000000296858	add	sp, sp, #0x70
000000000029685c	b	__ZNK11csSetVector9SetToTextEv
0000000000296860	b	0x296864
0000000000296864	mov	x20, x0
0000000000296868	b	0x296880
000000000029686c	mov	x20, x0
0000000000296870	ldrsb	w8, [sp, #0x1f]
0000000000296874	tbz	w8, #0x1f, 0x296880
0000000000296878	ldr	x0, [sp, #0x8]
000000000029687c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000296880	ldrsb	w8, [x19, #0x17]
0000000000296884	tbz	w8, #0x1f, 0x296890
0000000000296888	ldr	x0, [x19]
000000000029688c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000296890	mov	x0, x20
0000000000296894	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Impl::HandleSuppressionOfBystanderProducts(ccMolecule&)`

- **符号原名**：`__ZN14ChemCombi_Impl36HandleSuppressionOfBystanderProductsER10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：105 行

```asm
000000000029a634	sub	sp, sp, #0xf0
000000000029a638	stp	x24, x23, [sp, #0xb0]
000000000029a63c	stp	x22, x21, [sp, #0xc0]
000000000029a640	stp	x20, x19, [sp, #0xd0]
000000000029a644	stp	x29, x30, [sp, #0xe0]
000000000029a648	add	x29, sp, #0xe0
000000000029a64c	ldrb	w8, [x0, #0x15b]
000000000029a650	cbz	w8, 0x29a790
000000000029a654	mov	x19, x1
000000000029a658	mov	x0, x1
000000000029a65c	mov	w1, #0x20
000000000029a660	mov	w2, #0x10
000000000029a664	mov	w3, #0x0
000000000029a668	mov	x4, #0x0
000000000029a66c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000029a670	mov	x20, x0
000000000029a674	bl	__ZNK5ccAdj11GetFragInfoEv
000000000029a678	ldr	w24, [x0, #0x48]
000000000029a67c	cmp	w24, #0x2
000000000029a680	b.lt	0x29a790
000000000029a684	ldr	x8, [x19]
000000000029a688	ldr	x8, [x8, #0x130]
000000000029a68c	mov	x0, x19
000000000029a690	blr	x8
000000000029a694	mov	x1, x0
000000000029a698	add	x0, sp, #0x58
000000000029a69c	bl	__ZN5ccSetC1Ei
000000000029a6a0	ldr	x8, [x19]
000000000029a6a4	ldr	x8, [x8, #0x138]
000000000029a6a8	mov	x0, x19
000000000029a6ac	blr	x8
000000000029a6b0	mov	x1, x0
000000000029a6b4	mov	x0, sp
000000000029a6b8	bl	__ZN5ccSetC1Ei
000000000029a6bc	mov	w21, #0x0
000000000029a6c0	mov	x0, x20
000000000029a6c4	bl	__ZNK5ccAdj11GetFragInfoEv
000000000029a6c8	add	x0, x0, #0x50
000000000029a6cc	mov	x1, x21
000000000029a6d0	bl	__ZNK10ccSetArrayixEi
000000000029a6d4	mov	x22, x0
000000000029a6d8	mov	w1, #-0x1
000000000029a6dc	bl	__ZNK5ccSet7NextMemEi
000000000029a6e0	mov	x23, x0
000000000029a6e4	cmn	w23, #0x1
000000000029a6e8	b.eq	0x29a71c
000000000029a6ec	ldr	x8, [x19]
000000000029a6f0	ldr	x8, [x8, #0x1a0]
000000000029a6f4	mov	x0, x19
000000000029a6f8	mov	x1, x23
000000000029a6fc	blr	x8
000000000029a700	ldrb	w8, [x0, #0x28]
000000000029a704	tbnz	w8, #0x7, 0x29a748
000000000029a708	mov	x0, x22
000000000029a70c	mov	x1, x23
000000000029a710	bl	__ZNK5ccSet7NextMemEi
000000000029a714	mov	x23, x0
000000000029a718	b	0x29a6e4
000000000029a71c	mov	x0, sp
000000000029a720	mov	x1, x22
000000000029a724	bl	__ZN5ccSetpLERKS_
000000000029a728	mov	x0, x20
000000000029a72c	bl	__ZNK5ccAdj11GetFragInfoEv
000000000029a730	add	x0, x0, #0x18
000000000029a734	mov	x1, x21
000000000029a738	bl	__ZNK10ccSetArrayixEi
000000000029a73c	mov	x1, x0
000000000029a740	add	x0, sp, #0x58
000000000029a744	bl	__ZN5ccSetpLERKS_
000000000029a748	add	w21, w21, #0x1
000000000029a74c	cmp	w21, w24
000000000029a750	b.ne	0x29a6c0
000000000029a754	ldr	w8, [sp, #0xa8]
000000000029a758	cmn	w8, #0x1
000000000029a75c	b.eq	0x29a780
000000000029a760	add	x1, sp, #0x58
000000000029a764	mov	x2, sp
000000000029a768	mov	x0, x19
000000000029a76c	mov	w3, #0x1
000000000029a770	mov	w4, #0x1
000000000029a774	mov	x5, #0x0
000000000029a778	mov	x6, #0x0
000000000029a77c	bl	__ZN10ccMolecule8DeleteABERK5ccSetS2_N20ccMoleculeOrReaction22AdjacentBondsDirectiveENS3_20CompressionDirectiveEPNSt3__16vectorIiNS6_9allocatorIiEEEESB_
000000000029a780	mov	x0, sp
000000000029a784	bl	__ZN5ccSetD1Ev
000000000029a788	add	x0, sp, #0x58
000000000029a78c	bl	__ZN5ccSetD1Ev
000000000029a790	ldp	x29, x30, [sp, #0xe0]
000000000029a794	ldp	x20, x19, [sp, #0xd0]
000000000029a798	ldp	x22, x21, [sp, #0xc0]
000000000029a79c	ldp	x24, x23, [sp, #0xb0]
000000000029a7a0	add	sp, sp, #0xf0
000000000029a7a4	ret
000000000029a7a8	b	0x29a7bc
000000000029a7ac	mov	x19, x0
000000000029a7b0	b	0x29a7c8
000000000029a7b4	b	0x29a7bc
000000000029a7b8	b	0x29a7bc
000000000029a7bc	mov	x19, x0
000000000029a7c0	mov	x0, sp
000000000029a7c4	bl	__ZN5ccSetD1Ev
000000000029a7c8	add	x0, sp, #0x58
000000000029a7cc	bl	__ZN5ccSetD1Ev
000000000029a7d0	mov	x0, x19
000000000029a7d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Impl::GetTags(ccMolecule*) const`

- **符号原名**：`__ZNK14ChemCombi_Impl7GetTagsEP10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：101 行

```asm
000000000029c8f8	stp	x26, x25, [sp, #-0x50]!
000000000029c8fc	stp	x24, x23, [sp, #0x10]
000000000029c900	stp	x22, x21, [sp, #0x20]
000000000029c904	stp	x20, x19, [sp, #0x30]
000000000029c908	stp	x29, x30, [sp, #0x40]
000000000029c90c	add	x29, sp, #0x40
000000000029c910	stp	xzr, xzr, [x8]
000000000029c914	str	xzr, [x8, #0x10]
000000000029c918	ldr	x9, [x0, #0x98]!
000000000029c91c	cbz	x9, 0x29ca48
000000000029c920	mov	x19, x8
000000000029c924	mov	x8, x0
000000000029c928	ldr	x10, [x9, #0x20]
000000000029c92c	add	x11, x9, #0x8
000000000029c930	cmp	x10, x1
000000000029c934	csel	x10, x11, x9, lo
000000000029c938	csel	x8, x8, x9, lo
000000000029c93c	ldr	x9, [x10]
000000000029c940	cbnz	x9, 0x29c928
000000000029c944	cmp	x8, x0
000000000029c948	b.eq	0x29ca48
000000000029c94c	ldr	x9, [x8, #0x20]
000000000029c950	cmp	x9, x1
000000000029c954	b.hi	0x29ca48
000000000029c958	ldr	x24, [x8, #0x28]
000000000029c95c	add	x21, x8, #0x30
000000000029c960	cmp	x24, x21
000000000029c964	b.eq	0x29ca48
000000000029c968	add	x20, x19, #0x10
000000000029c96c	mov	x22, #0x7ffffffffffffffc
000000000029c970	mov	x23, #0x3fffffffffffffff
000000000029c974	ldp	x9, x8, [x19, #0x8]
000000000029c978	cmp	x9, x8
000000000029c97c	b.eq	0x29c990
000000000029c980	ldr	w8, [x24, #0x20]
000000000029c984	str	w8, [x9], #0x4
000000000029c988	str	x9, [x19, #0x8]
000000000029c98c	b	0x29ca10
000000000029c990	ldr	x0, [x19]
000000000029c994	sub	x8, x9, x0
000000000029c998	asr	x25, x8, #2
000000000029c99c	add	x10, x25, #0x1
000000000029c9a0	lsr	x11, x10, #62
000000000029c9a4	cbnz	x11, 0x29ca60
000000000029c9a8	asr	x11, x8, #1
000000000029c9ac	cmp	x11, x10
000000000029c9b0	csel	x10, x11, x10, hi
000000000029c9b4	cmp	x8, x22
000000000029c9b8	csel	x1, x10, x23, lo
000000000029c9bc	cbz	x1, 0x29c9d4
000000000029c9c0	mov	x0, x20
000000000029c9c4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000029c9c8	mov	x8, x0
000000000029c9cc	ldp	x0, x9, [x19]
000000000029c9d0	b	0x29c9d8
000000000029c9d4	mov	x8, #0x0
000000000029c9d8	add	x10, x8, x25, lsl #2
000000000029c9dc	ldr	w12, [x24, #0x20]
000000000029c9e0	mov	x11, x10
000000000029c9e4	str	w12, [x11], #0x4
000000000029c9e8	cmp	x9, x0
000000000029c9ec	b.eq	0x29c9fc
000000000029c9f0	ldr	w12, [x9, #-0x4]!
000000000029c9f4	str	w12, [x10, #-0x4]!
000000000029c9f8	b	0x29c9e8
000000000029c9fc	add	x8, x8, x1, lsl #2
000000000029ca00	stp	x10, x11, [x19]
000000000029ca04	str	x8, [x19, #0x10]
000000000029ca08	cbz	x0, 0x29ca10
000000000029ca0c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029ca10	ldr	x9, [x24, #0x8]
000000000029ca14	cbz	x9, 0x29ca28
000000000029ca18	mov	x8, x9
000000000029ca1c	ldr	x9, [x9]
000000000029ca20	cbnz	x9, 0x29ca18
000000000029ca24	b	0x29ca3c
000000000029ca28	ldr	x8, [x24, #0x10]
000000000029ca2c	ldr	x9, [x8]
000000000029ca30	cmp	x9, x24
000000000029ca34	mov	x24, x8
000000000029ca38	b.ne	0x29ca28
000000000029ca3c	mov	x24, x8
000000000029ca40	cmp	x8, x21
000000000029ca44	b.ne	0x29c974
000000000029ca48	ldp	x29, x30, [sp, #0x40]
000000000029ca4c	ldp	x20, x19, [sp, #0x30]
000000000029ca50	ldp	x22, x21, [sp, #0x20]
000000000029ca54	ldp	x24, x23, [sp, #0x10]
000000000029ca58	ldp	x26, x25, [sp], #0x50
000000000029ca5c	ret
000000000029ca60	mov	x0, x19
000000000029ca64	bl	__ZNKSt3__16vectorIjNS_9allocatorIjEEE20__throw_length_errorB8ue170006Ev
000000000029ca68	brk	#0x1
000000000029ca6c	b	0x29ca70
000000000029ca70	mov	x20, x0
000000000029ca74	ldr	x0, [x19]
000000000029ca78	cbz	x0, 0x29ca84
000000000029ca7c	str	x0, [x19, #0x8]
000000000029ca80	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029ca84	mov	x0, x20
000000000029ca88	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Impl::ClipOneTarget(ccMolecule*, ccMolecule const&, unsigned int)`

- **符号原名**：`__ZN14ChemCombi_Impl13ClipOneTargetEP10ccMoleculeRKS0_j`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
00000000002976b8	sub	sp, sp, #0x50
00000000002976bc	stp	x24, x23, [sp, #0x10]
00000000002976c0	stp	x22, x21, [sp, #0x20]
00000000002976c4	stp	x20, x19, [sp, #0x30]
00000000002976c8	stp	x29, x30, [sp, #0x40]
00000000002976cc	add	x29, sp, #0x40
00000000002976d0	mov	x22, x3
00000000002976d4	mov	x20, x2
00000000002976d8	mov	x21, x1
00000000002976dc	mov	x19, x0
00000000002976e0	ldrb	w8, [x0, #0x101]
00000000002976e4	cbz	w8, 0x297778
00000000002976e8	adrp	x0, 1886 ; 0x9f5000
00000000002976ec	add	x0, x0, #0x968
00000000002976f0	adrp	x1, 1672 ; 0x91f000
00000000002976f4	add	x1, x1, #0xe1b ; literal pool for: "ClipOneTaget: comp "
00000000002976f8	bl	__ZN8ccOutputlsEPKc
00000000002976fc	mov	x1, x21
0000000000297700	bl	__ZN8ccOutputlsEPKv
0000000000297704	adrp	x1, 1672 ; 0x91f000
0000000000297708	add	x1, x1, #0xe2f ; literal pool for: ", tag "
000000000029770c	bl	__ZN8ccOutputlsEPKc
0000000000297710	mov	x1, x22
0000000000297714	bl	__ZN8ccOutputlsEj
0000000000297718	ldr	w8, [x0, #0x74]
000000000029771c	cbnz	w8, 0x297778
0000000000297720	mov	x23, x0
0000000000297724	ldr	x8, [x23, #0x78]!
0000000000297728	ldur	x8, [x8, #-0x18]
000000000029772c	add	x0, x23, x8
0000000000297730	add	x8, sp, #0x8
0000000000297734	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000297738	adrp	x1, 1805 ; 0x9a4000
000000000029773c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000297740	add	x0, sp, #0x8
0000000000297744	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000297748	ldr	x8, [x0]
000000000029774c	ldr	x8, [x8, #0x38]
0000000000297750	mov	w1, #0xa
0000000000297754	blr	x8
0000000000297758	mov	x24, x0
000000000029775c	add	x0, sp, #0x8
0000000000297760	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000297764	mov	x0, x23
0000000000297768	mov	x1, x24
000000000029776c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000297770	mov	x0, x23
0000000000297774	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000297778	str	x21, [x19, #0x70]
000000000029777c	str	x20, [x19, #0x80]
0000000000297780	mov	w8, #-0x1
0000000000297784	stp	w22, w8, [x19, #0x78]
0000000000297788	mov	x0, x19
000000000029778c	mov	x1, x21
0000000000297790	bl	__ZNK14ChemCombi_Impl20GetQueryRxnComponentEP10ccMolecule
0000000000297794	mov	x9, x19
0000000000297798	ldr	x10, [x9, #0x58]!
000000000029779c	cbz	x10, 0x2977e8
00000000002977a0	mov	x8, x9
00000000002977a4	ldr	x11, [x10, #0x20]
00000000002977a8	add	x12, x10, #0x8
00000000002977ac	cmp	x11, x0
00000000002977b0	csel	x11, x12, x10, lo
00000000002977b4	csel	x8, x8, x10, lo
00000000002977b8	ldr	x10, [x11]
00000000002977bc	cbnz	x10, 0x2977a4
00000000002977c0	cmp	x8, x9
00000000002977c4	b.eq	0x2977e8
00000000002977c8	ldr	x9, [x8, #0x20]
00000000002977cc	cmp	x0, x9
00000000002977d0	b.lo	0x2977e8
00000000002977d4	ldr	x0, [x8, #0x28]
00000000002977d8	mov	x1, x20
00000000002977dc	mov	w2, #0x0
00000000002977e0	mov	w3, #0x1
00000000002977e4	bl	__ZN11ccAbasQuery13TargetMatchesEPK20ccMoleculeOrReaction17TransferOwnershipb
00000000002977e8	str	xzr, [x19, #0x80]
00000000002977ec	ldp	x29, x30, [sp, #0x40]
00000000002977f0	ldp	x20, x19, [sp, #0x30]
00000000002977f4	ldp	x22, x21, [sp, #0x20]
00000000002977f8	ldp	x24, x23, [sp, #0x10]
00000000002977fc	add	sp, sp, #0x50
0000000000297800	ret
0000000000297804	mov	x19, x0
0000000000297808	add	x0, sp, #0x8
000000000029780c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000297810	mov	x0, x19
0000000000297814	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Impl::GetCurrentConstituents() const`

- **符号原名**：`__ZNK14ChemCombi_Impl22GetCurrentConstituentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：83 行

```asm
000000000029b2c4	stp	x26, x25, [sp, #-0x50]!
000000000029b2c8	stp	x24, x23, [sp, #0x10]
000000000029b2cc	stp	x22, x21, [sp, #0x20]
000000000029b2d0	stp	x20, x19, [sp, #0x30]
000000000029b2d4	stp	x29, x30, [sp, #0x40]
000000000029b2d8	add	x29, sp, #0x40
000000000029b2dc	mov	x19, x8
000000000029b2e0	stp	xzr, xzr, [x8]
000000000029b2e4	str	xzr, [x8, #0x10]
000000000029b2e8	ldp	x22, x8, [x0, #0xa8]
000000000029b2ec	cmp	x22, x8
000000000029b2f0	b.eq	0x29b3cc
000000000029b2f4	mov	x20, x0
000000000029b2f8	add	x21, x19, #0x10
000000000029b2fc	mov	x23, #0x7ffffffffffffffc
000000000029b300	mov	x24, #0x3fffffffffffffff
000000000029b304	ldr	x8, [x22]
000000000029b308	add	x9, x8, #0x8
000000000029b30c	ldr	x8, [x8, #0x48]
000000000029b310	cmp	x8, x9
000000000029b314	b.eq	0x29b320
000000000029b318	ldr	w25, [x8, #0x20]
000000000029b31c	b	0x29b324
000000000029b320	mov	w25, #-0x1
000000000029b324	ldp	x9, x8, [x19, #0x8]
000000000029b328	cmp	x9, x8
000000000029b32c	b.hs	0x29b33c
000000000029b330	str	w25, [x9], #0x4
000000000029b334	str	x9, [x19, #0x8]
000000000029b338	b	0x29b3bc
000000000029b33c	ldr	x0, [x19]
000000000029b340	sub	x10, x9, x0
000000000029b344	asr	x26, x10, #2
000000000029b348	add	x10, x26, #0x1
000000000029b34c	lsr	x11, x10, #62
000000000029b350	cbnz	x11, 0x29b3e4
000000000029b354	sub	x8, x8, x0
000000000029b358	asr	x11, x8, #1
000000000029b35c	cmp	x11, x10
000000000029b360	csel	x10, x11, x10, hi
000000000029b364	cmp	x8, x23
000000000029b368	csel	x1, x10, x24, lo
000000000029b36c	cbz	x1, 0x29b384
000000000029b370	mov	x0, x21
000000000029b374	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000029b378	mov	x8, x0
000000000029b37c	ldp	x0, x9, [x19]
000000000029b380	b	0x29b388
000000000029b384	mov	x8, #0x0
000000000029b388	add	x10, x8, x26, lsl #2
000000000029b38c	mov	x11, x10
000000000029b390	str	w25, [x11], #0x4
000000000029b394	cmp	x9, x0
000000000029b398	b.eq	0x29b3a8
000000000029b39c	ldr	w12, [x9, #-0x4]!
000000000029b3a0	str	w12, [x10, #-0x4]!
000000000029b3a4	b	0x29b394
000000000029b3a8	add	x8, x8, x1, lsl #2
000000000029b3ac	stp	x10, x11, [x19]
000000000029b3b0	str	x8, [x19, #0x10]
000000000029b3b4	cbz	x0, 0x29b3bc
000000000029b3b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029b3bc	add	x22, x22, #0x8
000000000029b3c0	ldr	x8, [x20, #0xb0]
000000000029b3c4	cmp	x22, x8
000000000029b3c8	b.ne	0x29b304
000000000029b3cc	ldp	x29, x30, [sp, #0x40]
000000000029b3d0	ldp	x20, x19, [sp, #0x30]
000000000029b3d4	ldp	x22, x21, [sp, #0x20]
000000000029b3d8	ldp	x24, x23, [sp, #0x10]
000000000029b3dc	ldp	x26, x25, [sp], #0x50
000000000029b3e0	ret
000000000029b3e4	mov	x0, x19
000000000029b3e8	bl	__ZNKSt3__16vectorIjNS_9allocatorIjEEE20__throw_length_errorB8ue170006Ev
000000000029b3ec	brk	#0x1
000000000029b3f0	b	0x29b3f4
000000000029b3f4	mov	x20, x0
000000000029b3f8	ldr	x0, [x19]
000000000029b3fc	cbz	x0, 0x29b408
000000000029b400	str	x0, [x19, #0x8]
000000000029b404	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029b408	mov	x0, x20
000000000029b40c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Impl::FindOrAddTargetsOfComponent(ccMolecule*)`

- **符号原名**：`__ZN14ChemCombi_Impl27FindOrAddTargetsOfComponentEP10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
000000000029ab7c	sub	sp, sp, #0xe0
000000000029ab80	stp	x20, x19, [sp, #0xc0]
000000000029ab84	stp	x29, x30, [sp, #0xd0]
000000000029ab88	add	x29, sp, #0xd0
000000000029ab8c	stur	x1, [x29, #-0x18]
000000000029ab90	mov	x19, x0
000000000029ab94	ldr	x9, [x19, #0x98]!
000000000029ab98	cbz	x9, 0x29abd0
000000000029ab9c	mov	x8, x19
000000000029aba0	ldr	x10, [x9, #0x20]
000000000029aba4	add	x11, x9, #0x8
000000000029aba8	cmp	x10, x1
000000000029abac	csel	x10, x11, x9, lo
000000000029abb0	csel	x8, x8, x9, lo
000000000029abb4	ldr	x9, [x10]
000000000029abb8	cbnz	x9, 0x29aba0
000000000029abbc	cmp	x8, x19
000000000029abc0	b.eq	0x29abd0
000000000029abc4	ldr	x9, [x8, #0x20]
000000000029abc8	cmp	x9, x1
000000000029abcc	b.ls	0x29ac7c
000000000029abd0	ldrb	w1, [x0, #0x159]
000000000029abd4	mov	x0, sp
000000000029abd8	bl	__ZN14ChemCombi_Impl20ccTargetsOfComponentC2ENS0_15EnumerationModeE
000000000029abdc	add	x0, sp, #0x58
000000000029abe0	sub	x1, x29, #0x18
000000000029abe4	mov	x2, sp
000000000029abe8	bl	__ZNSt3__14pairIP10ccMoleculeN14ChemCombi_Impl20ccTargetsOfComponentEEC2B8ue170006IRS2_S4_LPv0EEEOT_OT0_
000000000029abec	sub	x0, x19, #0x8
000000000029abf0	add	x1, sp, #0x58
000000000029abf4	add	x2, sp, #0x58
000000000029abf8	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeN14ChemCombi_Impl20ccTargetsOfComponentEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JNS_4pairIS3_S5_EEEEENSF_INS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000029abfc	ldr	x0, [sp, #0x80]
000000000029ac00	cbz	x0, 0x29ac0c
000000000029ac04	str	x0, [sp, #0x88]
000000000029ac08	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029ac0c	add	x8, sp, #0x58
000000000029ac10	add	x0, x8, #0x8
000000000029ac14	ldr	x1, [sp, #0x68]
000000000029ac18	bl	__ZNSt3__16__treeINS_12__value_typeIjN14ChemCombi_Impl19ccTargetOfComponentEEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000029ac1c	ldr	x0, [sp, #0x20]
000000000029ac20	cbz	x0, 0x29ac2c
000000000029ac24	str	x0, [sp, #0x28]
000000000029ac28	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029ac2c	ldr	x1, [sp, #0x8]
000000000029ac30	mov	x0, sp
000000000029ac34	bl	__ZNSt3__16__treeINS_12__value_typeIjN14ChemCombi_Impl19ccTargetOfComponentEEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000029ac38	ldr	x10, [x19]
000000000029ac3c	cbz	x10, 0x29ac78
000000000029ac40	ldur	x9, [x29, #-0x18]
000000000029ac44	mov	x8, x19
000000000029ac48	ldr	x11, [x10, #0x20]
000000000029ac4c	add	x12, x10, #0x8
000000000029ac50	cmp	x11, x9
000000000029ac54	csel	x11, x12, x10, lo
000000000029ac58	csel	x8, x8, x10, lo
000000000029ac5c	ldr	x10, [x11]
000000000029ac60	cbnz	x10, 0x29ac48
000000000029ac64	cmp	x8, x19
000000000029ac68	b.eq	0x29ac78
000000000029ac6c	ldr	x10, [x8, #0x20]
000000000029ac70	cmp	x9, x10
000000000029ac74	b.hs	0x29ac7c
000000000029ac78	mov	x8, x19
000000000029ac7c	add	x0, x8, #0x28
000000000029ac80	ldp	x29, x30, [sp, #0xd0]
000000000029ac84	ldp	x20, x19, [sp, #0xc0]
000000000029ac88	add	sp, sp, #0xe0
000000000029ac8c	ret
000000000029ac90	mov	x19, x0
000000000029ac94	add	x0, sp, #0x58
000000000029ac98	bl	__ZNSt3__14pairIP10ccMoleculeN14ChemCombi_Impl20ccTargetsOfComponentEED1Ev
000000000029ac9c	b	0x29aca4
000000000029aca0	mov	x19, x0
000000000029aca4	mov	x0, sp
000000000029aca8	bl	__ZN14ChemCombi_Impl20ccTargetsOfComponentD1Ev
000000000029acac	mov	x0, x19
000000000029acb0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Impl::GetTagNumbersUsed(std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>&) const`

- **符号原名**：`__ZNK14ChemCombi_Impl17GetTagNumbersUsedERNSt3__16vectorIjNS0_9allocatorIjEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
0000000000297ab8	stp	x26, x25, [sp, #-0x50]!
0000000000297abc	stp	x24, x23, [sp, #0x10]
0000000000297ac0	stp	x22, x21, [sp, #0x20]
0000000000297ac4	stp	x20, x19, [sp, #0x30]
0000000000297ac8	stp	x29, x30, [sp, #0x40]
0000000000297acc	add	x29, sp, #0x40
0000000000297ad0	ldr	x8, [x1]
0000000000297ad4	str	x8, [x1, #0x8]
0000000000297ad8	ldp	x22, x8, [x0, #0xa8]
0000000000297adc	cmp	x22, x8
0000000000297ae0	b.eq	0x297bc0
0000000000297ae4	mov	x19, x1
0000000000297ae8	mov	x20, x0
0000000000297aec	add	x21, x1, #0x10
0000000000297af0	mov	x23, #0x7ffffffffffffffc
0000000000297af4	mov	x24, #0x3fffffffffffffff
0000000000297af8	ldr	x8, [x22]
0000000000297afc	add	x9, x8, #0x8
0000000000297b00	ldr	x8, [x8, #0x48]
0000000000297b04	cmp	x8, x9
0000000000297b08	b.eq	0x297b14
0000000000297b0c	ldr	w25, [x8, #0x20]
0000000000297b10	b	0x297b18
0000000000297b14	mov	w25, #-0x1
0000000000297b18	ldp	x9, x8, [x19, #0x8]
0000000000297b1c	cmp	x9, x8
0000000000297b20	b.hs	0x297b30
0000000000297b24	str	w25, [x9], #0x4
0000000000297b28	str	x9, [x19, #0x8]
0000000000297b2c	b	0x297bb0
0000000000297b30	ldr	x0, [x19]
0000000000297b34	sub	x10, x9, x0
0000000000297b38	asr	x26, x10, #2
0000000000297b3c	add	x10, x26, #0x1
0000000000297b40	lsr	x11, x10, #62
0000000000297b44	cbnz	x11, 0x297bd8
0000000000297b48	sub	x8, x8, x0
0000000000297b4c	asr	x11, x8, #1
0000000000297b50	cmp	x11, x10
0000000000297b54	csel	x10, x11, x10, hi
0000000000297b58	cmp	x8, x23
0000000000297b5c	csel	x1, x10, x24, lo
0000000000297b60	cbz	x1, 0x297b78
0000000000297b64	mov	x0, x21
0000000000297b68	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000297b6c	mov	x8, x0
0000000000297b70	ldp	x0, x9, [x19]
0000000000297b74	b	0x297b7c
0000000000297b78	mov	x8, #0x0
0000000000297b7c	add	x10, x8, x26, lsl #2
0000000000297b80	mov	x11, x10
0000000000297b84	str	w25, [x11], #0x4
0000000000297b88	cmp	x9, x0
0000000000297b8c	b.eq	0x297b9c
0000000000297b90	ldr	w12, [x9, #-0x4]!
0000000000297b94	str	w12, [x10, #-0x4]!
0000000000297b98	b	0x297b88
0000000000297b9c	add	x8, x8, x1, lsl #2
0000000000297ba0	stp	x10, x11, [x19]
0000000000297ba4	str	x8, [x19, #0x10]
0000000000297ba8	cbz	x0, 0x297bb0
0000000000297bac	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000297bb0	add	x22, x22, #0x8
0000000000297bb4	ldr	x8, [x20, #0xb0]
0000000000297bb8	cmp	x22, x8
0000000000297bbc	b.ne	0x297af8
0000000000297bc0	ldp	x29, x30, [sp, #0x40]
0000000000297bc4	ldp	x20, x19, [sp, #0x30]
0000000000297bc8	ldp	x22, x21, [sp, #0x20]
0000000000297bcc	ldp	x24, x23, [sp, #0x10]
0000000000297bd0	ldp	x26, x25, [sp], #0x50
0000000000297bd4	ret
0000000000297bd8	mov	x0, x19
0000000000297bdc	bl	__ZNKSt3__16vectorIjNS_9allocatorIjEEE20__throw_length_errorB8ue170006Ev
```

### `ChemCombi_Impl::SetSearchParameters(ccSearchOptions const&)`

- **符号原名**：`__ZN14ChemCombi_Impl19SetSearchParametersERK15ccSearchOptions`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
0000000000296b98	sub	sp, sp, #0x50
0000000000296b9c	stp	x22, x21, [sp, #0x20]
0000000000296ba0	stp	x20, x19, [sp, #0x30]
0000000000296ba4	stp	x29, x30, [sp, #0x40]
0000000000296ba8	add	x29, sp, #0x40
0000000000296bac	mov	x20, x0
0000000000296bb0	add	x19, x0, #0x14
0000000000296bb4	mov	x0, x19
0000000000296bb8	bl	__ZN15ccSearchOptionsaSERKS_
0000000000296bbc	ldrb	w8, [x20, #0x101]
0000000000296bc0	cbz	w8, 0x296c78
0000000000296bc4	adrp	x0, 1887 ; 0x9f5000
0000000000296bc8	add	x0, x0, #0x968
0000000000296bcc	adrp	x1, 1673 ; 0x91f000
0000000000296bd0	add	x1, x1, #0xd80 ; literal pool for: "ChemCombi_Impl: SearchOpts changed to "
0000000000296bd4	bl	__ZN8ccOutputlsEPKc
0000000000296bd8	mov	x20, x0
0000000000296bdc	mov	x21, sp
0000000000296be0	mov	x8, sp
0000000000296be4	mov	x0, x19
0000000000296be8	mov	w1, #0x0
0000000000296bec	bl	__ZNK15ccSearchOptions4TextEb
0000000000296bf0	ldrsb	w8, [sp, #0x17]
0000000000296bf4	ldr	x9, [sp]
0000000000296bf8	cmp	w8, #0x0
0000000000296bfc	csel	x1, x9, x21, lt
0000000000296c00	mov	x0, x20
0000000000296c04	bl	__ZN8ccOutputlsEPKc
0000000000296c08	mov	x19, x0
0000000000296c0c	ldr	w8, [x0, #0x74]
0000000000296c10	cbnz	w8, 0x296c68
0000000000296c14	ldr	x8, [x19, #0x78]!
0000000000296c18	ldur	x8, [x8, #-0x18]
0000000000296c1c	add	x0, x19, x8
0000000000296c20	add	x8, sp, #0x18
0000000000296c24	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000296c28	adrp	x1, 1806 ; 0x9a4000
0000000000296c2c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000296c30	add	x0, sp, #0x18
0000000000296c34	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000296c38	ldr	x8, [x0]
0000000000296c3c	ldr	x8, [x8, #0x38]
0000000000296c40	mov	w1, #0xa
0000000000296c44	blr	x8
0000000000296c48	mov	x20, x0
0000000000296c4c	add	x0, sp, #0x18
0000000000296c50	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000296c54	mov	x0, x19
0000000000296c58	mov	x1, x20
0000000000296c5c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000296c60	mov	x0, x19
0000000000296c64	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000296c68	ldrsb	w8, [sp, #0x17]
0000000000296c6c	tbz	w8, #0x1f, 0x296c78
0000000000296c70	ldr	x0, [sp]
0000000000296c74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000296c78	ldp	x29, x30, [sp, #0x40]
0000000000296c7c	ldp	x20, x19, [sp, #0x30]
0000000000296c80	ldp	x22, x21, [sp, #0x20]
0000000000296c84	add	sp, sp, #0x50
0000000000296c88	ret
0000000000296c8c	mov	x19, x0
0000000000296c90	add	x0, sp, #0x18
0000000000296c94	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000296c98	b	0x296ca0
0000000000296c9c	mov	x19, x0
0000000000296ca0	ldrsb	w8, [sp, #0x17]
0000000000296ca4	tbz	w8, #0x1f, 0x296cb0
0000000000296ca8	ldr	x0, [sp]
0000000000296cac	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000296cb0	mov	x0, x19
0000000000296cb4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Impl::DeleteClip(ccMolecule*, unsigned int, int)`

- **符号原名**：`__ZN14ChemCombi_Impl10DeleteClipEP10ccMoleculeji`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
000000000029cee4	sub	sp, sp, #0x30
000000000029cee8	stp	x20, x19, [sp, #0x10]
000000000029ceec	stp	x29, x30, [sp, #0x20]
000000000029cef0	add	x29, sp, #0x20
000000000029cef4	ldr	x9, [x0, #0x98]!
000000000029cef8	cbz	x9, 0x29cfd8
000000000029cefc	mov	x8, x0
000000000029cf00	ldr	x10, [x9, #0x20]
000000000029cf04	add	x11, x9, #0x8
000000000029cf08	cmp	x10, x1
000000000029cf0c	csel	x10, x11, x9, lo
000000000029cf10	csel	x8, x8, x9, lo
000000000029cf14	ldr	x9, [x10]
000000000029cf18	cbnz	x9, 0x29cf00
000000000029cf1c	cmp	x8, x0
000000000029cf20	b.eq	0x29cfd8
000000000029cf24	ldr	x9, [x8, #0x20]
000000000029cf28	cmp	x9, x1
000000000029cf2c	b.hi	0x29cfd8
000000000029cf30	ldr	x9, [x8, #0x30]!
000000000029cf34	cbz	x9, 0x29cfd8
000000000029cf38	mov	x20, x8
000000000029cf3c	ldr	w10, [x9, #0x20]
000000000029cf40	add	x11, x9, #0x8
000000000029cf44	cmp	w10, w2
000000000029cf48	csel	x10, x11, x9, lo
000000000029cf4c	csel	x20, x20, x9, lo
000000000029cf50	ldr	x9, [x10]
000000000029cf54	cbnz	x9, 0x29cf3c
000000000029cf58	cmp	x20, x8
000000000029cf5c	b.eq	0x29cfd8
000000000029cf60	ldr	w8, [x20, #0x20]
000000000029cf64	cmp	w8, w2
000000000029cf68	b.hi	0x29cfd8
000000000029cf6c	tbnz	w3, #0x1f, 0x29cfd8
000000000029cf70	ldp	x8, x2, [x20, #0x30]
000000000029cf74	sub	x9, x2, x8
000000000029cf78	asr	x9, x9, #3
000000000029cf7c	mov	x10, #0x46cf
000000000029cf80	movk	x10, #0x677d, lsl #16
000000000029cf84	movk	x10, #0xbea3, lsl #32
000000000029cf88	movk	x10, #0x51b3, lsl #48
000000000029cf8c	mov	x11, #-0x1
000000000029cf90	madd	x10, x9, x10, x11
000000000029cf94	sxtw	x9, w3
000000000029cf98	cmp	x10, x9
000000000029cf9c	b.lo	0x29cfd8
000000000029cfa0	mov	w10, #0x178
000000000029cfa4	smaddl	x3, w9, w10, x8
000000000029cfa8	add	x1, x3, #0x178
000000000029cfac	add	x0, sp, #0x8
000000000029cfb0	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IP10AbasHitMapS5_S5_EENS_4pairIT_T1_EES7_T0_S8_
000000000029cfb4	mov	x19, x1
000000000029cfb8	ldr	x0, [x20, #0x38]
000000000029cfbc	cmp	x0, x1
000000000029cfc0	b.eq	0x29cfd4
000000000029cfc4	sub	x0, x0, #0x178
000000000029cfc8	bl	__ZN10AbasHitMapD2Ev
000000000029cfcc	cmp	x0, x19
000000000029cfd0	b.ne	0x29cfc4
000000000029cfd4	str	x19, [x20, #0x38]
000000000029cfd8	ldp	x29, x30, [sp, #0x20]
000000000029cfdc	ldp	x20, x19, [sp, #0x10]
000000000029cfe0	add	sp, sp, #0x30
000000000029cfe4	ret
```

### `ChemCombi_Impl::~ChemCombi_Impl()`

- **符号原名**：`__ZN14ChemCombi_ImplD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
0000000000295ce0	stp	x20, x19, [sp, #-0x20]!
0000000000295ce4	stp	x29, x30, [sp, #0x10]
0000000000295ce8	add	x29, sp, #0x10
0000000000295cec	mov	x19, x0
0000000000295cf0	add	x20, x0, #0x50
0000000000295cf4	mov	x0, x20
0000000000295cf8	bl	__Z20csEraseMapOfPointersINSt3__13mapIPK10ccMoleculeP11ccAbasQueryNS0_4lessIS4_EENS0_9allocatorINS0_4pairIKS4_S6_EEEEEEEvRT_
0000000000295cfc	ldr	x0, [x19, #0x88]
0000000000295d00	cbz	x0, 0x295d10
0000000000295d04	ldr	x8, [x0]
0000000000295d08	ldr	x8, [x8, #0x8]
0000000000295d0c	blr	x8
0000000000295d10	str	xzr, [x19, #0x88]
0000000000295d14	ldrb	w8, [x19, #0x10]
0000000000295d18	cbz	w8, 0x295d30
0000000000295d1c	ldr	x0, [x19, #0x8]
0000000000295d20	cbz	x0, 0x295d30
0000000000295d24	ldr	x8, [x0]
0000000000295d28	ldr	x8, [x8, #0x8]
0000000000295d2c	blr	x8
0000000000295d30	mov	x0, x19
0000000000295d34	bl	__ZN14ChemCombi_Impl12ClearTargetsEv
0000000000295d38	add	x0, x19, #0x160
0000000000295d3c	ldr	x1, [x19, #0x168]
0000000000295d40	bl	__ZNSt3__16__treeINS_6vectorIjNS_9allocatorIjEEEENS_4lessIS4_EENS2_IS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000295d44	add	x0, x19, #0x140
0000000000295d48	ldr	x1, [x19, #0x148]
0000000000295d4c	bl	__ZNSt3__16__treeI5ccSetNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
0000000000295d50	add	x0, x19, #0x120
0000000000295d54	ldr	x1, [x19, #0x128]
0000000000295d58	bl	__ZNSt3__16__treeINS_6vectorINS_8multisetINS1_IhNS_9allocatorIhEEEENS_4lessIS5_EENS3_IS5_EEEENS3_IS9_EEEENS6_ISB_EENS3_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
0000000000295d5c	ldr	x0, [x19, #0x108]
0000000000295d60	cbz	x0, 0x295d6c
0000000000295d64	str	x0, [x19, #0x110]
0000000000295d68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000295d6c	add	x0, x19, #0xe8
0000000000295d70	ldr	x1, [x19, #0xf0]
0000000000295d74	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairINS_6vectorIiNS_9allocatorIiEEEENS3_IhNS4_IhEEEEEEiEENS_19__map_value_compareIS9_SA_NS_4lessIS9_EELb1EEENS4_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
0000000000295d78	add	x0, x19, #0xd0
0000000000295d7c	ldr	x1, [x19, #0xd8]
0000000000295d80	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIhNS_9allocatorIhEEEEiEENS_19__map_value_compareIS5_S6_NS_4lessIS5_EELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000295d84	ldr	x0, [x19, #0xa8]
0000000000295d88	cbz	x0, 0x295d94
0000000000295d8c	str	x0, [x19, #0xb0]
0000000000295d90	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000295d94	add	x0, x19, #0x90
0000000000295d98	ldr	x1, [x19, #0x98]
0000000000295d9c	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeN14ChemCombi_Impl20ccTargetsOfComponentEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000295da0	ldr	x1, [x19, #0x58]
0000000000295da4	mov	x0, x20
0000000000295da8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeP11ccAbasQueryEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000295dac	add	x0, x19, #0x38
0000000000295db0	ldr	x1, [x19, #0x40]
0000000000295db4	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeS2_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000295db8	mov	x0, x19
0000000000295dbc	ldp	x29, x30, [sp, #0x10]
0000000000295dc0	ldp	x20, x19, [sp], #0x20
0000000000295dc4	ret
0000000000295dc8	bl	___clang_call_terminate
```

### `ChemCombi_Impl::SetOffset(unsigned long)`

- **符号原名**：`__ZN14ChemCombi_Impl9SetOffsetEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
000000000029ad4c	sub	sp, sp, #0x150
000000000029ad50	stp	x22, x21, [sp, #0x120]
000000000029ad54	stp	x20, x19, [sp, #0x130]
000000000029ad58	stp	x29, x30, [sp, #0x140]
000000000029ad5c	add	x29, sp, #0x140
000000000029ad60	mov	x20, x1
000000000029ad64	mov	x19, x0
000000000029ad68	bl	__ZN14ChemCombi_Impl17ResetPermutationsEv
000000000029ad6c	ldrb	w21, [x19, #0x15d]
000000000029ad70	mov	w8, #0x1
000000000029ad74	strb	w8, [x19, #0x15d]
000000000029ad78	add	x0, sp, #0x8
000000000029ad7c	bl	__ZN10ccReactionC1Ev
000000000029ad80	cbz	x20, 0x29ada4
000000000029ad84	add	x1, sp, #0x8
000000000029ad88	mov	x0, x19
000000000029ad8c	mov	x2, #0x0
000000000029ad90	mov	x3, #0x0
000000000029ad94	bl	__ZN14ChemCombi_Impl15NextPermutationER10ccReactionPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPb
000000000029ad98	tbz	w0, #0x0, 0x29adc4
000000000029ad9c	subs	x20, x20, #0x1
000000000029ada0	b.ne	0x29ad84
000000000029ada4	add	x0, sp, #0x8
000000000029ada8	bl	__ZN10ccReactionD1Ev
000000000029adac	strb	w21, [x19, #0x15d]
000000000029adb0	ldp	x29, x30, [sp, #0x140]
000000000029adb4	ldp	x20, x19, [sp, #0x130]
000000000029adb8	ldp	x22, x21, [sp, #0x120]
000000000029adbc	add	sp, sp, #0x150
000000000029adc0	ret
000000000029adc4	ldr	x20, [x19, #0xa8]
000000000029adc8	ldr	x8, [x19, #0xb0]
000000000029adcc	cmp	x20, x8
000000000029add0	b.eq	0x29ada4
000000000029add4	ldr	x0, [x20]
000000000029add8	bl	__ZN14ChemCombi_Impl20ccTargetsOfComponent15NextPermutationEv
000000000029addc	tbnz	w0, #0x0, 0x29add4
000000000029ade0	add	x20, x20, #0x8
000000000029ade4	b	0x29adc8
000000000029ade8	mov	x20, x0
000000000029adec	b	0x29ae00
000000000029adf0	b	0x29adf4
000000000029adf4	mov	x20, x0
000000000029adf8	add	x0, sp, #0x8
000000000029adfc	bl	__ZN10ccReactionD1Ev
000000000029ae00	strb	w21, [x19, #0x15d]
000000000029ae04	mov	x0, x20
000000000029ae08	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Impl::ConditionallyCopyEnhancedStereo(ccMolecule const&, ChemCombi_Impl::ccTargetOfComponent&)`

- **符号原名**：`__ZN14ChemCombi_Impl31ConditionallyCopyEnhancedStereoERK10ccMoleculeRNS_19ccTargetOfComponentE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
0000000000297be0	stp	x26, x25, [sp, #-0x50]!
0000000000297be4	stp	x24, x23, [sp, #0x10]
0000000000297be8	stp	x22, x21, [sp, #0x20]
0000000000297bec	stp	x20, x19, [sp, #0x30]
0000000000297bf0	stp	x29, x30, [sp, #0x40]
0000000000297bf4	add	x29, sp, #0x40
0000000000297bf8	ldr	x23, [x2, #0x20]
0000000000297bfc	ldp	x24, x8, [x23]
0000000000297c00	cmp	x24, x8
0000000000297c04	b.eq	0x297c84
0000000000297c08	mov	x19, x2
0000000000297c0c	mov	x20, x1
0000000000297c10	mov	w21, #0x0
0000000000297c14	ldr	w8, [x24]
0000000000297c18	cmn	w8, #0x1
0000000000297c1c	b.eq	0x297c70
0000000000297c20	ldr	x8, [x20]
0000000000297c24	ldr	x8, [x8, #0x198]
0000000000297c28	mov	x0, x20
0000000000297c2c	mov	x1, x21
0000000000297c30	blr	x8
0000000000297c34	mov	x22, x0
0000000000297c38	ldr	w8, [x0, #0x40]
0000000000297c3c	sub	w25, w8, #0x5
0000000000297c40	ldr	x0, [x19]
0000000000297c44	ldr	w1, [x24]
0000000000297c48	ldr	x8, [x0]
0000000000297c4c	ldr	x8, [x8, #0x190]
0000000000297c50	blr	x8
0000000000297c54	ldr	w8, [x0, #0x40]
0000000000297c58	sub	w8, w8, #0x2
0000000000297c5c	cmn	w25, #0x3
0000000000297c60	ccmp	w8, #0x3, #0x0, hs
0000000000297c64	b.lo	0x297c70
0000000000297c68	ldr	d0, [x22, #0x40]
0000000000297c6c	str	d0, [x0, #0x40]
0000000000297c70	add	x24, x24, #0x4
0000000000297c74	add	w21, w21, #0x1
0000000000297c78	ldr	x8, [x23, #0x8]
0000000000297c7c	cmp	x24, x8
0000000000297c80	b.ne	0x297c14
0000000000297c84	ldp	x29, x30, [sp, #0x40]
0000000000297c88	ldp	x20, x19, [sp, #0x30]
0000000000297c8c	ldp	x22, x21, [sp, #0x20]
0000000000297c90	ldp	x24, x23, [sp, #0x10]
0000000000297c94	ldp	x26, x25, [sp], #0x50
0000000000297c98	ret
```

### `ChemCombi_Impl::GetMapping(ccMolecule*, unsigned int, int) const`

- **符号原名**：`__ZNK14ChemCombi_Impl10GetMappingEP10ccMoleculeji`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
000000000029cfe8	stp	x20, x19, [sp, #-0x20]!
000000000029cfec	stp	x29, x30, [sp, #0x10]
000000000029cff0	add	x29, sp, #0x10
000000000029cff4	mov	x19, x8
000000000029cff8	ldr	x9, [x0, #0x98]!
000000000029cffc	cbz	x9, 0x29d070
000000000029d000	mov	x8, x0
000000000029d004	ldr	x10, [x9, #0x20]
000000000029d008	add	x11, x9, #0x8
000000000029d00c	cmp	x10, x1
000000000029d010	csel	x10, x11, x9, lo
000000000029d014	csel	x8, x8, x9, lo
000000000029d018	ldr	x9, [x10]
000000000029d01c	cbnz	x9, 0x29d004
000000000029d020	cmp	x8, x0
000000000029d024	b.eq	0x29d070
000000000029d028	ldr	x9, [x8, #0x20]
000000000029d02c	cmp	x9, x1
000000000029d030	b.hi	0x29d070
000000000029d034	ldr	x10, [x8, #0x30]!
000000000029d038	cbz	x10, 0x29d070
000000000029d03c	mov	x9, x8
000000000029d040	ldr	w11, [x10, #0x20]
000000000029d044	add	x12, x10, #0x8
000000000029d048	cmp	w11, w2
000000000029d04c	csel	x11, x12, x10, lo
000000000029d050	csel	x9, x9, x10, lo
000000000029d054	ldr	x10, [x11]
000000000029d058	cbnz	x10, 0x29d040
000000000029d05c	cmp	x9, x8
000000000029d060	b.eq	0x29d070
000000000029d064	ldr	w8, [x9, #0x20]
000000000029d068	cmp	w8, w2
000000000029d06c	b.ls	0x29d084
000000000029d070	stp	xzr, xzr, [x19]
000000000029d074	str	xzr, [x19, #0x10]
000000000029d078	ldp	x29, x30, [sp, #0x10]
000000000029d07c	ldp	x20, x19, [sp], #0x20
000000000029d080	ret
000000000029d084	ldr	x8, [x9, #0x30]
000000000029d088	mov	w9, #0x178
000000000029d08c	smaddl	x0, w3, w9, x8
000000000029d090	bl	__ZNK10AbasHitMap18GetInvolvedAtoms_TEv
000000000029d094	mov	x8, x19
000000000029d098	ldp	x29, x30, [sp, #0x10]
000000000029d09c	ldp	x20, x19, [sp], #0x20
000000000029d0a0	b	__ZNK5ccSet9SetToTextEv
```

### `ChemCombi_Impl::ClearTargets()`

- **符号原名**：`__ZN14ChemCombi_Impl12ClearTargetsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
0000000000295e60	stp	x22, x21, [sp, #-0x30]!
0000000000295e64	stp	x20, x19, [sp, #0x10]
0000000000295e68	stp	x29, x30, [sp, #0x20]
0000000000295e6c	add	x29, sp, #0x20
0000000000295e70	mov	x19, x0
0000000000295e74	mov	x20, x0
0000000000295e78	ldr	x22, [x20, #0x90]!
0000000000295e7c	add	x21, x20, #0x8
0000000000295e80	cmp	x22, x21
0000000000295e84	b.eq	0x295ec8
0000000000295e88	add	x0, x22, #0x28
0000000000295e8c	bl	__ZN14ChemCombi_Impl20ccTargetsOfComponent5ClearEv
0000000000295e90	ldr	x9, [x22, #0x8]
0000000000295e94	cbz	x9, 0x295ea8
0000000000295e98	mov	x8, x9
0000000000295e9c	ldr	x9, [x9]
0000000000295ea0	cbnz	x9, 0x295e98
0000000000295ea4	b	0x295ebc
0000000000295ea8	ldr	x8, [x22, #0x10]
0000000000295eac	ldr	x9, [x8]
0000000000295eb0	cmp	x9, x22
0000000000295eb4	mov	x22, x8
0000000000295eb8	b.ne	0x295ea8
0000000000295ebc	mov	x22, x8
0000000000295ec0	cmp	x8, x21
0000000000295ec4	b.ne	0x295e88
0000000000295ec8	ldr	x1, [x19, #0x98]
0000000000295ecc	mov	x0, x20
0000000000295ed0	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeN14ChemCombi_Impl20ccTargetsOfComponentEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000295ed4	stp	xzr, xzr, [x19, #0x98]
0000000000295ed8	str	x21, [x19, #0x90]
0000000000295edc	ldr	x8, [x19, #0xa8]
0000000000295ee0	str	x8, [x19, #0xb0]
0000000000295ee4	add	x0, x19, #0x120
0000000000295ee8	add	x20, x19, #0x128
0000000000295eec	ldr	x1, [x19, #0x128]
0000000000295ef0	bl	__ZNSt3__16__treeINS_6vectorINS_8multisetINS1_IhNS_9allocatorIhEEEENS_4lessIS5_EENS3_IS5_EEEENS3_IS9_EEEENS6_ISB_EENS3_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
0000000000295ef4	stp	xzr, xzr, [x19, #0x128]
0000000000295ef8	str	x20, [x19, #0x120]
0000000000295efc	ldp	x29, x30, [sp, #0x20]
0000000000295f00	ldp	x20, x19, [sp, #0x10]
0000000000295f04	ldp	x22, x21, [sp], #0x30
0000000000295f08	ret
```

### `ChemCombi_Impl::NumClipsForTarget(ccMolecule*, unsigned int) const`

- **符号原名**：`__ZNK14ChemCombi_Impl17NumClipsForTargetEP10ccMoleculej`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
000000000029ca8c	ldr	x9, [x0, #0x98]!
000000000029ca90	cbz	x9, 0x29cb04
000000000029ca94	mov	x8, x0
000000000029ca98	ldr	x10, [x9, #0x20]
000000000029ca9c	add	x11, x9, #0x8
000000000029caa0	cmp	x10, x1
000000000029caa4	csel	x10, x11, x9, lo
000000000029caa8	csel	x8, x8, x9, lo
000000000029caac	ldr	x9, [x10]
000000000029cab0	cbnz	x9, 0x29ca98
000000000029cab4	cmp	x8, x0
000000000029cab8	b.eq	0x29cb04
000000000029cabc	ldr	x9, [x8, #0x20]
000000000029cac0	cmp	x9, x1
000000000029cac4	b.hi	0x29cb04
000000000029cac8	ldr	x10, [x8, #0x30]!
000000000029cacc	cbz	x10, 0x29cb04
000000000029cad0	mov	x9, x8
000000000029cad4	ldr	w11, [x10, #0x20]
000000000029cad8	add	x12, x10, #0x8
000000000029cadc	cmp	w11, w2
000000000029cae0	csel	x11, x12, x10, lo
000000000029cae4	csel	x9, x9, x10, lo
000000000029cae8	ldr	x10, [x11]
000000000029caec	cbnz	x10, 0x29cad4
000000000029caf0	cmp	x9, x8
000000000029caf4	b.eq	0x29cb04
000000000029caf8	ldr	w8, [x9, #0x20]
000000000029cafc	cmp	w8, w2
000000000029cb00	b.ls	0x29cb0c
000000000029cb04	mov	w0, #0x0
000000000029cb08	ret
000000000029cb0c	ldp	x9, x8, [x9, #0x30]
000000000029cb10	sub	x8, x8, x9
000000000029cb14	lsr	x8, x8, #3
000000000029cb18	mov	w9, #0x46cf
000000000029cb1c	movk	w9, #0x677d, lsl #16
000000000029cb20	mul	w0, w8, w9
000000000029cb24	ret
```

### `ChemCombi_Impl::ccTargetsOfComponent::Clear()`

- **符号原名**：`__ZN14ChemCombi_Impl20ccTargetsOfComponent5ClearEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
0000000000295f10	stp	x22, x21, [sp, #-0x30]!
0000000000295f14	stp	x20, x19, [sp, #0x10]
0000000000295f18	stp	x29, x30, [sp, #0x20]
0000000000295f1c	add	x29, sp, #0x20
0000000000295f20	mov	x19, x0
0000000000295f24	mov	x20, x0
0000000000295f28	ldr	x21, [x20], #0x8
0000000000295f2c	cmp	x21, x20
0000000000295f30	b.eq	0x295f74
0000000000295f34	add	x0, x21, #0x28
0000000000295f38	bl	__ZN14ChemCombi_Impl19ccTargetOfComponent5ClearEv
0000000000295f3c	ldr	x9, [x21, #0x8]
0000000000295f40	cbz	x9, 0x295f54
0000000000295f44	mov	x8, x9
0000000000295f48	ldr	x9, [x9]
0000000000295f4c	cbnz	x9, 0x295f44
0000000000295f50	b	0x295f68
0000000000295f54	ldr	x8, [x21, #0x10]
0000000000295f58	ldr	x9, [x8]
0000000000295f5c	cmp	x9, x21
0000000000295f60	mov	x21, x8
0000000000295f64	b.ne	0x295f54
0000000000295f68	mov	x21, x8
0000000000295f6c	cmp	x8, x20
0000000000295f70	b.ne	0x295f34
0000000000295f74	ldr	x1, [x19, #0x8]
0000000000295f78	mov	x0, x19
0000000000295f7c	bl	__ZNSt3__16__treeINS_12__value_typeIjN14ChemCombi_Impl19ccTargetOfComponentEEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000295f80	stp	xzr, xzr, [x19, #0x8]
0000000000295f84	str	x20, [x19]
0000000000295f88	ldr	x8, [x19, #0x20]
0000000000295f8c	str	x8, [x19, #0x28]
0000000000295f90	str	wzr, [x19, #0x40]
0000000000295f94	ldp	x29, x30, [sp, #0x20]
0000000000295f98	ldp	x20, x19, [sp, #0x10]
0000000000295f9c	ldp	x22, x21, [sp], #0x30
0000000000295fa0	ret
```

### `ChemCombi_Impl::GetQueryRxnComponent(ccMolecule*) const`

- **符号原名**：`__ZNK14ChemCombi_Impl20GetQueryRxnComponentEP10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
0000000000296b08	ldr	x8, [x0, #0x8]
0000000000296b0c	ldr	x10, [x8, #0x198]
0000000000296b10	cbz	x10, 0x296b90
0000000000296b14	add	x8, x8, #0x198
0000000000296b18	mov	x9, x8
0000000000296b1c	ldr	x11, [x10, #0x20]
0000000000296b20	add	x12, x10, #0x8
0000000000296b24	cmp	x11, x1
0000000000296b28	csel	x11, x12, x10, lo
0000000000296b2c	csel	x9, x9, x10, lo
0000000000296b30	ldr	x10, [x11]
0000000000296b34	cbnz	x10, 0x296b1c
0000000000296b38	cmp	x9, x8
0000000000296b3c	b.eq	0x296b90
0000000000296b40	ldr	x8, [x9, #0x20]
0000000000296b44	cmp	x8, x1
0000000000296b48	b.hi	0x296b90
0000000000296b4c	ldr	x9, [x0, #0x40]!
0000000000296b50	cbz	x9, 0x296b90
0000000000296b54	mov	x8, x0
0000000000296b58	ldr	x10, [x9, #0x20]
0000000000296b5c	add	x11, x9, #0x8
0000000000296b60	cmp	x10, x1
0000000000296b64	csel	x10, x11, x9, lo
0000000000296b68	csel	x8, x8, x9, lo
0000000000296b6c	ldr	x9, [x10]
0000000000296b70	cbnz	x9, 0x296b58
0000000000296b74	cmp	x8, x0
0000000000296b78	b.eq	0x296b90
0000000000296b7c	ldr	x9, [x8, #0x20]
0000000000296b80	add	x8, x8, #0x28
0000000000296b84	cmp	x9, x1
0000000000296b88	csel	x0, xzr, x8, hi
0000000000296b8c	ret
0000000000296b90	mov	x0, #0x0
0000000000296b94	ret
```

### `ChemCombi_Impl::GetHitlist(ccMolecule*) const`

- **符号原名**：`__ZNK14ChemCombi_Impl10GetHitlistEP10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
0000000000296898	ldr	x8, [x0, #0x98]!
000000000029689c	cbz	x8, 0x2968d8
00000000002968a0	mov	x9, x0
00000000002968a4	mov	x10, x8
00000000002968a8	ldr	x11, [x10, #0x20]
00000000002968ac	add	x12, x10, #0x8
00000000002968b0	cmp	x11, x1
00000000002968b4	csel	x11, x12, x10, lo
00000000002968b8	csel	x9, x9, x10, lo
00000000002968bc	ldr	x10, [x11]
00000000002968c0	cbnz	x10, 0x2968a8
00000000002968c4	cmp	x9, x0
00000000002968c8	b.eq	0x2968d8
00000000002968cc	ldr	x9, [x9, #0x20]
00000000002968d0	cmp	x9, x1
00000000002968d4	b.ls	0x2968e4
00000000002968d8	adrp	x0, 1887 ; 0x9f5000
00000000002968dc	add	x0, x0, #0x218
00000000002968e0	ret
00000000002968e4	mov	x9, x0
00000000002968e8	ldr	x10, [x8, #0x20]
00000000002968ec	add	x11, x8, #0x8
00000000002968f0	cmp	x10, x1
00000000002968f4	csel	x10, x11, x8, lo
00000000002968f8	csel	x9, x9, x8, lo
00000000002968fc	ldr	x8, [x10]
0000000000296900	cbnz	x8, 0x2968e8
0000000000296904	cmp	x9, x0
0000000000296908	b.eq	0x296918
000000000029690c	ldr	x8, [x9, #0x20]
0000000000296910	cmp	x8, x1
0000000000296914	b.ls	0x29691c
0000000000296918	mov	x9, x0
000000000029691c	add	x0, x9, #0x40
0000000000296920	ret
```

### `ChemCombi_Impl::ccTargetsOfComponent::NumSubstituents() const`

- **符号原名**：`__ZNK14ChemCombi_Impl20ccTargetsOfComponent15NumSubstituentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
0000000000296970	mov	x9, x0
0000000000296974	ldr	x11, [x9], #0x8
0000000000296978	cmp	x11, x9
000000000029697c	b.eq	0x2969f0
0000000000296980	mov	x8, x0
0000000000296984	mov	w0, #0x0
0000000000296988	ldr	w8, [x8, #0x50]
000000000029698c	mov	w10, #0x46cf
0000000000296990	movk	w10, #0x677d, lsl #16
0000000000296994	cbz	w8, 0x2969a0
0000000000296998	mov	w12, #0x1
000000000029699c	b	0x2969b0
00000000002969a0	ldp	x13, x12, [x11, #0x30]
00000000002969a4	sub	x12, x12, x13
00000000002969a8	lsr	x12, x12, #3
00000000002969ac	mul	w12, w12, w10
00000000002969b0	ldr	x14, [x11, #0x8]
00000000002969b4	cbz	x14, 0x2969c8
00000000002969b8	mov	x13, x14
00000000002969bc	ldr	x14, [x14]
00000000002969c0	cbnz	x14, 0x2969b8
00000000002969c4	b	0x2969dc
00000000002969c8	ldr	x13, [x11, #0x10]
00000000002969cc	ldr	x14, [x13]
00000000002969d0	cmp	x14, x11
00000000002969d4	mov	x11, x13
00000000002969d8	b.ne	0x2969c8
00000000002969dc	add	w0, w12, w0
00000000002969e0	mov	x11, x13
00000000002969e4	cmp	x13, x9
00000000002969e8	b.ne	0x296994
00000000002969ec	ret
00000000002969f0	mov	w0, #0x0
00000000002969f4	ret
```

### `ChemCombi_Impl::RetrieveTarget(ccMolecule*, unsigned int) const`

- **符号原名**：`__ZNK14ChemCombi_Impl14RetrieveTargetEP10ccMoleculej`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000002969f8	ldr	x9, [x0, #0x98]!
00000000002969fc	cbz	x9, 0x296a70
0000000000296a00	mov	x8, x0
0000000000296a04	ldr	x10, [x9, #0x20]
0000000000296a08	add	x11, x9, #0x8
0000000000296a0c	cmp	x10, x1
0000000000296a10	csel	x10, x11, x9, lo
0000000000296a14	csel	x8, x8, x9, lo
0000000000296a18	ldr	x9, [x10]
0000000000296a1c	cbnz	x9, 0x296a04
0000000000296a20	cmp	x8, x0
0000000000296a24	b.eq	0x296a70
0000000000296a28	ldr	x9, [x8, #0x20]
0000000000296a2c	cmp	x9, x1
0000000000296a30	b.hi	0x296a70
0000000000296a34	ldr	x10, [x8, #0x30]!
0000000000296a38	cbz	x10, 0x296a70
0000000000296a3c	mov	x9, x8
0000000000296a40	ldr	w11, [x10, #0x20]
0000000000296a44	add	x12, x10, #0x8
0000000000296a48	cmp	w11, w2
0000000000296a4c	csel	x11, x12, x10, lo
0000000000296a50	csel	x9, x9, x10, lo
0000000000296a54	ldr	x10, [x11]
0000000000296a58	cbnz	x10, 0x296a40
0000000000296a5c	cmp	x9, x8
0000000000296a60	b.eq	0x296a70
0000000000296a64	ldr	w8, [x9, #0x20]
0000000000296a68	cmp	w8, w2
0000000000296a6c	b.ls	0x296a78
0000000000296a70	mov	x0, #0x0
0000000000296a74	ret
0000000000296a78	ldr	x0, [x9, #0x28]
0000000000296a7c	ret
```

### `ChemCombi_Impl::RetrieveTargetHitMaps(ccMolecule*, unsigned int) const`

- **符号原名**：`__ZNK14ChemCombi_Impl21RetrieveTargetHitMapsEP10ccMoleculej`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
0000000000296a80	ldr	x9, [x0, #0x98]!
0000000000296a84	cbz	x9, 0x296b00
0000000000296a88	mov	x8, x0
0000000000296a8c	ldr	x10, [x9, #0x20]
0000000000296a90	add	x11, x9, #0x8
0000000000296a94	cmp	x10, x1
0000000000296a98	csel	x10, x11, x9, lo
0000000000296a9c	csel	x8, x8, x9, lo
0000000000296aa0	ldr	x9, [x10]
0000000000296aa4	cbnz	x9, 0x296a8c
0000000000296aa8	cmp	x8, x0
0000000000296aac	b.eq	0x296b00
0000000000296ab0	ldr	x9, [x8, #0x20]
0000000000296ab4	cmp	x9, x1
0000000000296ab8	b.hi	0x296b00
0000000000296abc	ldr	x10, [x8, #0x30]!
0000000000296ac0	cbz	x10, 0x296b00
0000000000296ac4	mov	x9, x8
0000000000296ac8	ldr	w11, [x10, #0x20]
0000000000296acc	add	x12, x10, #0x8
0000000000296ad0	cmp	w11, w2
0000000000296ad4	csel	x11, x12, x10, lo
0000000000296ad8	csel	x9, x9, x10, lo
0000000000296adc	ldr	x10, [x11]
0000000000296ae0	cbnz	x10, 0x296ac8
0000000000296ae4	cmp	x9, x8
0000000000296ae8	b.eq	0x296b00
0000000000296aec	ldr	w8, [x9, #0x20]
0000000000296af0	add	x9, x9, #0x30
0000000000296af4	cmp	w8, w2
0000000000296af8	csel	x0, xzr, x9, hi
0000000000296afc	ret
0000000000296b00	mov	x0, #0x0
0000000000296b04	ret
```

### `ChemCombi_Impl::ccTargetsOfComponent::NextPermutation()`

- **符号原名**：`__ZN14ChemCombi_Impl20ccTargetsOfComponent15NextPermutationEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
000000000029a85c	add	x8, x0, #0x8
000000000029a860	ldr	x9, [x0, #0x48]
000000000029a864	cmp	x9, x8
000000000029a868	b.eq	0x29a8dc
000000000029a86c	ldr	x10, [x9, #0x38]
000000000029a870	ldr	x11, [x9, #0x48]
000000000029a874	cmp	x11, x10
000000000029a878	b.eq	0x29a88c
000000000029a87c	add	x11, x11, #0x178
000000000029a880	str	x11, [x9, #0x48]
000000000029a884	cmp	x11, x10
000000000029a888	b.ne	0x29a8d4
000000000029a88c	ldr	x11, [x9, #0x8]
000000000029a890	cbz	x11, 0x29a8a4
000000000029a894	mov	x10, x11
000000000029a898	ldr	x11, [x11]
000000000029a89c	cbnz	x11, 0x29a894
000000000029a8a0	b	0x29a8b8
000000000029a8a4	ldr	x10, [x9, #0x10]
000000000029a8a8	ldr	x11, [x10]
000000000029a8ac	cmp	x11, x9
000000000029a8b0	mov	x9, x10
000000000029a8b4	b.ne	0x29a8a4
000000000029a8b8	str	x10, [x0, #0x48]
000000000029a8bc	cmp	x10, x8
000000000029a8c0	b.eq	0x29a8dc
000000000029a8c4	ldp	x9, x11, [x10, #0x30]
000000000029a8c8	str	x9, [x10, #0x48]
000000000029a8cc	cmp	x9, x11
000000000029a8d0	b.eq	0x29a860
000000000029a8d4	mov	w0, #0x1
000000000029a8d8	ret
000000000029a8dc	mov	w0, #0x0
000000000029a8e0	ret
```

### `ChemCombi_Impl::NumPermutations(int) const`

- **符号原名**：`__ZNK14ChemCombi_Impl15NumPermutationsEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000297818	stp	x22, x21, [sp, #-0x30]!
000000000029781c	stp	x20, x19, [sp, #0x10]
0000000000297820	stp	x29, x30, [sp, #0x20]
0000000000297824	add	x29, sp, #0x20
0000000000297828	ldr	x21, [x0, #0x90]
000000000029782c	add	x20, x0, #0x98
0000000000297830	mov	w19, #0x1
0000000000297834	cmp	x21, x20
0000000000297838	b.eq	0x297888
000000000029783c	add	x0, x21, #0x28
0000000000297840	bl	__ZNK14ChemCombi_Impl20ccTargetsOfComponent15NumSubstituentsEv
0000000000297844	cmp	w0, #0x0
0000000000297848	csinc	w8, w0, wzr, ne
000000000029784c	ldr	x10, [x21, #0x8]
0000000000297850	cbz	x10, 0x297864
0000000000297854	mov	x9, x10
0000000000297858	ldr	x10, [x10]
000000000029785c	cbnz	x10, 0x297854
0000000000297860	b	0x297878
0000000000297864	ldr	x9, [x21, #0x10]
0000000000297868	ldr	x10, [x9]
000000000029786c	cmp	x10, x21
0000000000297870	mov	x21, x9
0000000000297874	b.ne	0x297864
0000000000297878	mul	w19, w8, w19
000000000029787c	mov	x21, x9
0000000000297880	cmp	x9, x20
0000000000297884	b.ne	0x29783c
0000000000297888	mov	x0, x19
000000000029788c	ldp	x29, x30, [sp, #0x20]
0000000000297890	ldp	x20, x19, [sp, #0x10]
0000000000297894	ldp	x22, x21, [sp], #0x30
0000000000297898	ret
```

### `ChemCombi_Impl::IncrementOneTarget(ChemCombi_Impl::ccTargetsOfComponent&)`

- **符号原名**：`__ZN14ChemCombi_Impl18IncrementOneTargetERNS_20ccTargetsOfComponentE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
000000000029a7d8	stp	x20, x19, [sp, #-0x20]!
000000000029a7dc	stp	x29, x30, [sp, #0x10]
000000000029a7e0	add	x29, sp, #0x10
000000000029a7e4	mov	x19, x1
000000000029a7e8	ldrb	w8, [x0, #0x15a]
000000000029a7ec	cbz	w8, 0x29a830
000000000029a7f0	add	x9, x19, #0x8
000000000029a7f4	ldr	x8, [x19, #0x48]
000000000029a7f8	cmp	x8, x9
000000000029a7fc	b.eq	0x29a84c
000000000029a800	ldr	x9, [x8, #0x38]
000000000029a804	ldr	x10, [x8, #0x48]
000000000029a808	cmp	x10, x9
000000000029a80c	b.eq	0x29a820
000000000029a810	add	x10, x10, #0x178
000000000029a814	str	x10, [x8, #0x48]
000000000029a818	cmp	x10, x9
000000000029a81c	b.ne	0x29a84c
000000000029a820	mov	w0, #0x0
000000000029a824	ldr	x9, [x8, #0x30]
000000000029a828	str	x9, [x8, #0x48]
000000000029a82c	b	0x29a850
000000000029a830	mov	x0, x19
000000000029a834	bl	__ZN14ChemCombi_Impl20ccTargetsOfComponent15NextPermutationEv
000000000029a838	tbz	w0, #0x0, 0x29a844
000000000029a83c	mov	w0, #0x1
000000000029a840	b	0x29a850
000000000029a844	mov	x0, x19
000000000029a848	bl	__ZN14ChemCombi_Impl20ccTargetsOfComponent16ResetPermutationEv
000000000029a84c	mov	w0, #0x0
000000000029a850	ldp	x29, x30, [sp, #0x10]
000000000029a854	ldp	x20, x19, [sp], #0x20
000000000029a858	ret
```

### `ChemCombi_Impl::CumulativeNumPermutations(ccMolecule*) const`

- **符号原名**：`__ZNK14ChemCombi_Impl25CumulativeNumPermutationsEP10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
0000000000296cb8	stp	x22, x21, [sp, #-0x30]!
0000000000296cbc	stp	x20, x19, [sp, #0x10]
0000000000296cc0	stp	x29, x30, [sp, #0x20]
0000000000296cc4	add	x29, sp, #0x20
0000000000296cc8	ldr	x8, [x0, #0x8]
0000000000296ccc	ldp	x22, x8, [x8, #0xb8]
0000000000296cd0	cmp	x22, x8
0000000000296cd4	b.eq	0x296d20
0000000000296cd8	mov	x19, x1
0000000000296cdc	mov	x20, x0
0000000000296ce0	mov	w21, #0x1
0000000000296ce4	ldr	x1, [x22]
0000000000296ce8	mov	x0, x20
0000000000296cec	bl	__ZNK14ChemCombi_Impl27NumSubstituentsForComponentEP10ccMolecule
0000000000296cf0	cbz	w0, 0x296d08
0000000000296cf4	ldr	x8, [x22]
0000000000296cf8	sxtw	x9, w0
0000000000296cfc	mul	x9, x21, x9
0000000000296d00	cmp	x8, x19
0000000000296d04	csel	x21, x21, x9, eq
0000000000296d08	add	x22, x22, #0x8
0000000000296d0c	ldr	x8, [x20, #0x8]
0000000000296d10	ldr	x8, [x8, #0xc0]
0000000000296d14	cmp	x22, x8
0000000000296d18	b.ne	0x296ce4
0000000000296d1c	b	0x296d24
0000000000296d20	mov	w21, #0x1
0000000000296d24	mov	x0, x21
0000000000296d28	ldp	x29, x30, [sp, #0x20]
0000000000296d2c	ldp	x20, x19, [sp, #0x10]
0000000000296d30	ldp	x22, x21, [sp], #0x30
0000000000296d34	ret
```

### `ChemCombi_Impl::ccTargetsOfComponent::ResetPermutation()`

- **符号原名**：`__ZN14ChemCombi_Impl20ccTargetsOfComponent16ResetPermutationEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000029a8e4	ldr	x9, [x0]
000000000029a8e8	add	x8, x0, #0x8
000000000029a8ec	str	x9, [x0, #0x48]
000000000029a8f0	cmp	x9, x8
000000000029a8f4	b.eq	0x29a950
000000000029a8f8	ldp	x11, x12, [x9, #0x30]
000000000029a8fc	str	x11, [x9, #0x48]
000000000029a900	ldr	x10, [x0, #0x48]
000000000029a904	cmp	x11, x12
000000000029a908	b.ne	0x29a94c
000000000029a90c	ldr	x11, [x10, #0x8]
000000000029a910	cbz	x11, 0x29a924
000000000029a914	mov	x9, x11
000000000029a918	ldr	x11, [x11]
000000000029a91c	cbnz	x11, 0x29a914
000000000029a920	b	0x29a938
000000000029a924	ldr	x9, [x10, #0x10]
000000000029a928	ldr	x11, [x9]
000000000029a92c	cmp	x11, x10
000000000029a930	mov	x10, x9
000000000029a934	b.ne	0x29a924
000000000029a938	str	x9, [x0, #0x48]
000000000029a93c	cmp	x9, x8
000000000029a940	b.ne	0x29a8f8
000000000029a944	mov	x9, x8
000000000029a948	b	0x29a950
000000000029a94c	mov	x9, x10
000000000029a950	cmp	x9, x8
000000000029a954	cset	w0, ne
000000000029a958	ret
```

### `ChemCombi_Impl::ccTargetsOfComponent::ccTargetsOfComponent(ChemCombi_Impl::ccTargetsOfComponent::EnumerationMode)`

- **符号原名**：`__ZN14ChemCombi_Impl20ccTargetsOfComponentC2ENS0_15EnumerationModeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000029d9e0	stp	x20, x19, [sp, #-0x20]!
000000000029d9e4	stp	x29, x30, [sp, #0x10]
000000000029d9e8	add	x29, sp, #0x10
000000000029d9ec	mov	x20, x1
000000000029d9f0	mov	x19, x0
000000000029d9f4	str	xzr, [x0, #0x10]
000000000029d9f8	mov	x8, x0
000000000029d9fc	str	xzr, [x8, #0x8]!
000000000029da00	str	x8, [x0], #0x18
000000000029da04	mov	w1, #0x1
000000000029da08	bl	__ZN11csSetVectorC1Ei
000000000029da0c	ldr	x8, [x19]
000000000029da10	str	x8, [x19, #0x48]
000000000029da14	str	w20, [x19, #0x50]
000000000029da18	mov	x0, x19
000000000029da1c	ldp	x29, x30, [sp, #0x10]
000000000029da20	ldp	x20, x19, [sp], #0x20
000000000029da24	ret
000000000029da28	mov	x20, x0
000000000029da2c	ldr	x1, [x19, #0x8]
000000000029da30	mov	x0, x19
000000000029da34	bl	__ZNSt3__16__treeINS_12__value_typeIjN14ChemCombi_Impl19ccTargetOfComponentEEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000029da38	mov	x0, x20
000000000029da3c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemCombi_Impl::ccTargetOfComponent::Clear()`

- **符号原名**：`__ZN14ChemCombi_Impl19ccTargetOfComponent5ClearEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000295fa4	stp	x20, x19, [sp, #-0x20]!
0000000000295fa8	stp	x29, x30, [sp, #0x10]
0000000000295fac	add	x29, sp, #0x10
0000000000295fb0	mov	x19, x0
0000000000295fb4	ldr	x0, [x0]
0000000000295fb8	cbz	x0, 0x295fc8
0000000000295fbc	ldr	x8, [x0]
0000000000295fc0	ldr	x8, [x8, #0x8]
0000000000295fc4	blr	x8
0000000000295fc8	str	xzr, [x19]
0000000000295fcc	ldp	x20, x0, [x19, #0x8]
0000000000295fd0	cmp	x0, x20
0000000000295fd4	b.eq	0x295fe4
0000000000295fd8	sub	x0, x0, #0x178
0000000000295fdc	bl	__ZN10AbasHitMapD2Ev
0000000000295fe0	b	0x295fd0
0000000000295fe4	str	x20, [x19, #0x10]
0000000000295fe8	ldp	x29, x30, [sp, #0x10]
0000000000295fec	ldp	x20, x19, [sp], #0x20
0000000000295ff0	ret
```

### `ChemCombi_Impl::ResetPermutations()`

- **符号原名**：`__ZN14ChemCombi_Impl17ResetPermutationsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000029acb4	stp	x20, x19, [sp, #-0x20]!
000000000029acb8	stp	x29, x30, [sp, #0x10]
000000000029acbc	add	x29, sp, #0x10
000000000029acc0	mov	x19, x0
000000000029acc4	ldp	x20, x8, [x0, #0xa8]
000000000029acc8	cmp	x20, x8
000000000029accc	b.eq	0x29ace0
000000000029acd0	ldr	x0, [x20], #0x8
000000000029acd4	bl	__ZN14ChemCombi_Impl20ccTargetsOfComponent16ResetPermutationEv
000000000029acd8	ldr	x8, [x19, #0xb0]
000000000029acdc	b	0x29acc8
000000000029ace0	add	x0, x19, #0x160
000000000029ace4	add	x20, x19, #0x168
000000000029ace8	ldr	x1, [x19, #0x168]
000000000029acec	bl	__ZNSt3__16__treeINS_6vectorIjNS_9allocatorIjEEEENS_4lessIS4_EENS2_IS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000029acf0	stp	xzr, xzr, [x19, #0x168]
000000000029acf4	str	x20, [x19, #0x160]
000000000029acf8	ldp	x29, x30, [sp, #0x10]
000000000029acfc	ldp	x20, x19, [sp], #0x20
000000000029ad00	ret
```

### `ChemCombi_Impl::ClearClipsAndReagents()`

- **符号原名**：`__ZN14ChemCombi_Impl21ClearClipsAndReagentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000296684	stp	x20, x19, [sp, #-0x20]!
0000000000296688	stp	x29, x30, [sp, #0x10]
000000000029668c	add	x29, sp, #0x10
0000000000296690	mov	x19, x0
0000000000296694	add	x0, x0, #0xe8
0000000000296698	mov	x20, x19
000000000029669c	ldr	x1, [x20, #0xf0]!
00000000002966a0	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairINS_6vectorIiNS_9allocatorIiEEEENS3_IhNS4_IhEEEEEEiEENS_19__map_value_compareIS9_SA_NS_4lessIS9_EELb1EEENS4_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000002966a4	str	x20, [x19, #0xe8]
00000000002966a8	str	xzr, [x20]
00000000002966ac	ldr	x1, [x19, #0xd8]!
00000000002966b0	str	xzr, [x19, #0x20]
00000000002966b4	sub	x0, x19, #0x8
00000000002966b8	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIhNS_9allocatorIhEEEEiEENS_19__map_value_compareIS5_S6_NS_4lessIS5_EELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002966bc	stp	x19, xzr, [x19, #-0x8]
00000000002966c0	str	xzr, [x19, #0x8]
00000000002966c4	ldp	x29, x30, [sp, #0x10]
00000000002966c8	ldp	x20, x19, [sp], #0x20
00000000002966cc	ret
```

