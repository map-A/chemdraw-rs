# 类反汇编规范：`SNQueryGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：32

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNQueryGroup::FindPolyalene3or4(SNQueryGroup*)` | 1 | Trivial/Inline |
| `SNQueryGroup::FindPolyaceneGT10(SNQueryGroup*)` | 1 | Trivial/Inline |
| `SNQueryGroup::FindPolyapheneGT10(SNQueryGroup*)` | 1 | Trivial/Inline |
| `SNQueryGroup::FindPolyheliceneGT9(SNQueryGroup*)` | 1 | Trivial/Inline |
| `SNQueryGroup::FindPolyphenyleneGT8(SNQueryGroup*)` | 1 | Trivial/Inline |
| `SNQueryGroup::FindPolynaphthyleneGT4(SNQueryGroup*)` | 1 | Trivial/Inline |
| `SNQueryGroup::SNQueryGroup(SNQueryGroupConfig const&)` | 59 | Complex |
| `SNQueryGroup::SNQueryGroup(SNQueryGroupConfig const&)` | 1 | Trivial/Inline |
| `SNQueryGroup::~SNQueryGroup()` | 20 | Medium |
| `SNQueryGroup::~SNQueryGroup()` | 1 | Trivial/Inline |
| `SNQueryGroup::~SNQueryGroup()` | 5 | Medium |
| `SNQueryGroup::MatchesQuery(ccMolecule const&, ccSet const*, ccSet const*, int const*, ccSet const*)` | 77 | Complex |
| `SNQueryGroup::ProcessAbasSearchHit(AbasHitMapPerComponent const&, void*)` | 351 | Complex |
| `SNQueryGroup::GetHeterocycleWithAtLeastOneS(SNQueryGroup*)` | 41 | Complex |
| `SNQueryGroup::GetHeterocycle(SNQueryGroup*, int, int, int, int, ccSet const&, ccSet const&)` | 577 | Complex |
| `SNQueryGroup::GetHeterocycleWithAtLeastOneP(SNQueryGroup*)` | 41 | Complex |
| `SNQueryGroup::GetHeterocycleWithAtLeastOneSe(SNQueryGroup*)` | 41 | Complex |
| `SNQueryGroup::GetHeterocycleWithAtLeastOneTe(SNQueryGroup*)` | 41 | Complex |
| `SNQueryGroup::GetHeterocycleWithHalogenAndNoN(SNQueryGroup*)` | 32 | Medium |
| `SNQueryGroup::GetHeptaHeterocycleWithAtLeastOneN(SNQueryGroup*)` | 41 | Complex |
| `SNQueryGroup::GetTriOrTetraHeterocycleWithAtLeastOneN(SNQueryGroup*)` | 41 | Complex |
| `SNQueryGroup::GetHeptaHeterocycleWithNoNAndAtLeastOneO(SNQueryGroup*)` | 45 | Complex |
| `SNQueryGroup::GetHeterocycleWithAtLeastOneAsSiGeSnPbBOrHg(SNQueryGroup*)` | 65 | Complex |
| `SNQueryGroup::GetTriOrTetraHeterocycleWithNoNAndAtLeastOneO(SNQueryGroup*)` | 45 | Complex |
| `SNQueryGroup::GetHexaHeterocycleWithOneNAndADifferentHeteroatom(SNQueryGroup*)` | 41 | Complex |
| `SNQueryGroup::GetPentaHeterocycleWithOneNAndADifferentHeteroatom(SNQueryGroup*)` | 41 | Complex |
| `SNQueryGroup::GetHexaHeterocycleWithTwoOrMoreHeteroAtomsNoNAndAtLeastOneO(SNQueryGroup*)` | 45 | Complex |
| `SNQueryGroup::GetHexaHeterocycleWithAtLeastThreeHeteroatomsAndAtLeastOneN(SNQueryGroup*)` | 41 | Complex |
| `SNQueryGroup::GetPentaHeterocycleWithAtLeastThreeHeteroatomsAndAtLeastOneN(SNQueryGroup*)` | 41 | Complex |
| `SNQueryGroup::GetPentaHeterocycleWithAtLeastTwoHeteroatomsNoNAndAtLeastOneO(SNQueryGroup*)` | 45 | Complex |
| `SNQueryGroup::GetPhenoxazines(SNQueryGroup*)` | 218 | Complex |
| `SNQueryGroup::FindPolyaleneGT6(SNQueryGroup*)` | 187 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNQueryGroup::GetHeterocycle(SNQueryGroup*, int, int, int, int, ccSet const&, ccSet const&)`

- **符号原名**：`__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：577 行

```asm
000000000061d780	stp	x28, x27, [sp, #-0x60]!
000000000061d784	stp	x26, x25, [sp, #0x10]
000000000061d788	stp	x24, x23, [sp, #0x20]
000000000061d78c	stp	x22, x21, [sp, #0x30]
000000000061d790	stp	x20, x19, [sp, #0x40]
000000000061d794	stp	x29, x30, [sp, #0x50]
000000000061d798	add	x29, sp, #0x50
000000000061d79c	sub	sp, sp, #0x390
000000000061d7a0	mov	x21, x6
000000000061d7a4	mov	x20, x5
000000000061d7a8	mov	x25, x4
000000000061d7ac	stp	w3, w2, [sp, #0x24]
000000000061d7b0	str	w1, [sp, #0x2c]
000000000061d7b4	str	x0, [sp, #0x8]
000000000061d7b8	ldr	x27, [x0, #0x688]
000000000061d7bc	mov	x0, x27
000000000061d7c0	bl	__Z13ccGetRingInfoRK10ccMolecule
000000000061d7c4	mov	x19, x0
000000000061d7c8	sub	x0, x29, #0xb0
000000000061d7cc	mov	w1, #-0x1
000000000061d7d0	bl	__ZN5ccSetC1Ei
000000000061d7d4	sub	x8, x29, #0xc8
000000000061d7d8	stp	xzr, xzr, [x29, #-0xc0]
000000000061d7dc	add	x8, x8, #0x8
000000000061d7e0	str	x8, [sp]
000000000061d7e4	stur	x8, [x29, #-0xc8]
000000000061d7e8	str	x19, [sp, #0x30]
000000000061d7ec	add	x19, x19, #0x548
000000000061d7f0	mov	x0, x19
000000000061d7f4	mov	w1, #-0x1
000000000061d7f8	bl	__ZNK5ccSet7NextMemEi
000000000061d7fc	mov	x28, x0
000000000061d800	add	x8, sp, #0x268
000000000061d804	add	x26, x8, #0x8
000000000061d808	add	x8, sp, #0x98
000000000061d80c	add	x23, x8, #0x8
000000000061d810	mov	w22, #0x1
000000000061d814	adrp	x24, 903 ; 0x9a4000
000000000061d818	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000061d81c	mov	w8, #-0x1
000000000061d820	str	w8, [sp, #0x20]
000000000061d824	str	x20, [sp, #0x18]
000000000061d828	str	w25, [sp, #0x14]
000000000061d82c	cmn	w28, #0x1
000000000061d830	b.eq	0x61dd54
000000000061d834	ldr	x8, [sp, #0x30]
000000000061d838	ldr	x8, [x8, #0x420]
000000000061d83c	ldr	x1, [x8, w28, sxtw #3]
000000000061d840	add	x0, sp, #0xd0
000000000061d844	bl	__ZN5ccSetC1ERKS_
000000000061d848	ldr	w0, [sp, #0x124]
000000000061d84c	tbz	w0, #0x1f, 0x61d85c
000000000061d850	add	x0, sp, #0xd0
000000000061d854	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061d858	str	w0, [sp, #0x124]
000000000061d85c	ldr	w8, [sp, #0x2c]
000000000061d860	cmp	w0, w8
000000000061d864	b.lt	0x61dc64
000000000061d868	tbz	w0, #0x1f, 0x61d878
000000000061d86c	add	x0, sp, #0xd0
000000000061d870	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061d874	str	w0, [sp, #0x124]
000000000061d878	ldr	w8, [sp, #0x28]
000000000061d87c	cmp	w0, w8
000000000061d880	b.gt	0x61dc64
000000000061d884	add	x8, sp, #0x268
000000000061d888	mov	x0, x27
000000000061d88c	mov	w1, #0x6
000000000061d890	mov	w2, #0x0
000000000061d894	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000061d898	add	x8, sp, #0x2c0
000000000061d89c	add	x0, sp, #0xd0
000000000061d8a0	add	x1, sp, #0x268
000000000061d8a4	bl	__ZNK5ccSetmiERKS_
000000000061d8a8	add	x0, sp, #0x268
000000000061d8ac	bl	__ZN5ccSetD1Ev
000000000061d8b0	ldr	w0, [sp, #0x314]
000000000061d8b4	tbz	w0, #0x1f, 0x61d8c4
000000000061d8b8	add	x0, sp, #0x2c0
000000000061d8bc	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061d8c0	str	w0, [sp, #0x314]
000000000061d8c4	ldr	w8, [sp, #0x24]
000000000061d8c8	cmp	w0, w8
000000000061d8cc	b.lt	0x61dc5c
000000000061d8d0	tbz	w0, #0x1f, 0x61d8e0
000000000061d8d4	add	x0, sp, #0x2c0
000000000061d8d8	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061d8dc	str	w0, [sp, #0x314]
000000000061d8e0	cmp	w0, w25
000000000061d8e4	b.gt	0x61dc5c
000000000061d8e8	stp	xzr, xzr, [x26]
000000000061d8ec	str	x26, [sp, #0x268]
000000000061d8f0	stp	xzr, xzr, [x23]
000000000061d8f4	str	x23, [sp, #0x98]
000000000061d8f8	add	x0, sp, #0x2c0
000000000061d8fc	mov	w1, #-0x1
000000000061d900	bl	__ZNK5ccSet7NextMemEi
000000000061d904	mov	x25, x0
000000000061d908	cmn	w25, #0x1
000000000061d90c	b.eq	0x61db4c
000000000061d910	ldr	x8, [x27]
000000000061d914	ldr	x8, [x8, #0x198]
000000000061d918	mov	x0, x27
000000000061d91c	mov	x1, x25
000000000061d920	blr	x8
000000000061d924	ldr	w8, [x0, #0x14]
000000000061d928	str	w8, [sp, #0x38]
000000000061d92c	ldr	x12, [sp, #0x270]
000000000061d930	cbz	x12, 0x61d978
000000000061d934	mov	x13, x26
000000000061d938	mov	x9, x12
000000000061d93c	mov	x10, x13
000000000061d940	ldr	w11, [x12, #0x1c]
000000000061d944	add	x12, x12, #0x8
000000000061d948	cmp	w11, w8
000000000061d94c	csel	x12, x12, x9, lt
000000000061d950	csel	x13, x13, x9, lt
000000000061d954	ldr	x12, [x12]
000000000061d958	cbnz	x12, 0x61d938
000000000061d95c	cmp	x13, x26
000000000061d960	b.eq	0x61d978
000000000061d964	cmp	w11, w8
000000000061d968	csel	x9, x10, x9, lt
000000000061d96c	ldr	w9, [x9, #0x1c]
000000000061d970	cmp	w8, w9
000000000061d974	b.ge	0x61daec
000000000061d978	add	x8, sp, #0x38
000000000061d97c	str	x8, [sp, #0x68]
000000000061d980	add	x0, sp, #0x268
000000000061d984	add	x1, sp, #0x38
000000000061d988	add	x3, sp, #0x68
000000000061d98c	add	x4, sp, #0x250
000000000061d990	mov	x2, x24
000000000061d994	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000061d998	str	w22, [x0, #0x20]
000000000061d99c	bl	__Z32GetRingFusionHeteroatomSeniorityv
000000000061d9a0	ldr	x9, [x0, #0x8]!
000000000061d9a4	cbz	x9, 0x61d9e0
000000000061d9a8	ldr	w8, [sp, #0x38]
000000000061d9ac	mov	x20, x0
000000000061d9b0	ldr	w10, [x9, #0x1c]
000000000061d9b4	add	x11, x9, #0x8
000000000061d9b8	cmp	w10, w8
000000000061d9bc	csel	x10, x11, x9, lt
000000000061d9c0	csel	x20, x20, x9, lt
000000000061d9c4	ldr	x9, [x10]
000000000061d9c8	cbnz	x9, 0x61d9b0
000000000061d9cc	cmp	x20, x0
000000000061d9d0	b.eq	0x61d9e0
000000000061d9d4	ldr	w9, [x20, #0x1c]
000000000061d9d8	cmp	w8, w9
000000000061d9dc	b.ge	0x61d9e4
000000000061d9e0	mov	x20, x0
000000000061d9e4	bl	__Z32GetRingFusionHeteroatomSeniorityv
000000000061d9e8	add	x8, x0, #0x8
000000000061d9ec	cmp	x20, x8
000000000061d9f0	b.eq	0x61da50
000000000061d9f4	bl	__Z32GetRingFusionHeteroatomSeniorityv
000000000061d9f8	ldr	x10, [x0, #0x8]!
000000000061d9fc	cbz	x10, 0x61da38
000000000061da00	ldr	w9, [sp, #0x38]
000000000061da04	mov	x8, x0
000000000061da08	ldr	w11, [x10, #0x1c]
000000000061da0c	add	x12, x10, #0x8
000000000061da10	cmp	w11, w9
000000000061da14	csel	x11, x12, x10, lt
000000000061da18	csel	x8, x8, x10, lt
000000000061da1c	ldr	x10, [x11]
000000000061da20	cbnz	x10, 0x61da08
000000000061da24	cmp	x8, x0
000000000061da28	b.eq	0x61da38
000000000061da2c	ldr	w10, [x8, #0x1c]
000000000061da30	cmp	w9, w10
000000000061da34	b.ge	0x61da3c
000000000061da38	mov	x8, x0
000000000061da3c	ldr	w8, [x8, #0x20]
000000000061da40	str	w8, [sp, #0x250]
000000000061da44	cmn	w8, #0x1
000000000061da48	b.ne	0x61da64
000000000061da4c	b	0x61da58
000000000061da50	mov	w8, #-0x1
000000000061da54	str	w8, [sp, #0x250]
000000000061da58	adrp	x0, 791 ; 0x934000
000000000061da5c	add	x0, x0, #0x68f ; literal pool for: "Unable to prioritize this heteroatom in this fused ring system."
000000000061da60	bl	__Z16ThrowSNExceptionPKc
000000000061da64	ldr	x12, [sp, #0xa0]
000000000061da68	cbz	x12, 0x61dab4
000000000061da6c	ldr	w8, [sp, #0x250]
000000000061da70	mov	x13, x23
000000000061da74	mov	x9, x12
000000000061da78	mov	x10, x13
000000000061da7c	ldr	w11, [x12, #0x1c]
000000000061da80	add	x12, x12, #0x8
000000000061da84	cmp	w11, w8
000000000061da88	csel	x12, x12, x9, lt
000000000061da8c	csel	x13, x13, x9, lt
000000000061da90	ldr	x12, [x12]
000000000061da94	cbnz	x12, 0x61da74
000000000061da98	cmp	x13, x23
000000000061da9c	b.eq	0x61dab4
000000000061daa0	cmp	w11, w8
000000000061daa4	csel	x9, x10, x9, lt
000000000061daa8	ldr	w9, [x9, #0x1c]
000000000061daac	cmp	w8, w9
000000000061dab0	b.ge	0x61db1c
000000000061dab4	add	x8, sp, #0x250
000000000061dab8	str	x8, [sp, #0x68]
000000000061dabc	add	x0, sp, #0x98
000000000061dac0	add	x1, sp, #0x250
000000000061dac4	add	x3, sp, #0x68
000000000061dac8	add	x4, sp, #0xc8
000000000061dacc	mov	x2, x24
000000000061dad0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000061dad4	str	w22, [x0, #0x20]
000000000061dad8	add	x0, sp, #0x2c0
000000000061dadc	mov	x1, x25
000000000061dae0	bl	__ZNK5ccSet7NextMemEi
000000000061dae4	mov	x25, x0
000000000061dae8	b	0x61d908
000000000061daec	add	x8, sp, #0x38
000000000061daf0	str	x8, [sp, #0x68]
000000000061daf4	add	x0, sp, #0x268
000000000061daf8	add	x1, sp, #0x38
000000000061dafc	add	x3, sp, #0x68
000000000061db00	add	x4, sp, #0x250
000000000061db04	mov	x2, x24
000000000061db08	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000061db0c	ldr	w8, [x0, #0x20]
000000000061db10	add	w8, w8, #0x1
000000000061db14	str	w8, [x0, #0x20]
000000000061db18	b	0x61d99c
000000000061db1c	add	x8, sp, #0x250
000000000061db20	str	x8, [sp, #0x68]
000000000061db24	add	x0, sp, #0x98
000000000061db28	add	x1, sp, #0x250
000000000061db2c	add	x3, sp, #0x68
000000000061db30	add	x4, sp, #0xc8
000000000061db34	mov	x2, x24
000000000061db38	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000061db3c	ldr	w8, [x0, #0x20]
000000000061db40	add	w8, w8, #0x1
000000000061db44	str	w8, [x0, #0x20]
000000000061db48	b	0x61dad8
000000000061db4c	mov	x0, x21
000000000061db50	mov	w1, #-0x1
000000000061db54	bl	__ZNK5ccSet7NextMemEi
000000000061db58	mov	x1, x0
000000000061db5c	ldr	x20, [sp, #0x18]
000000000061db60	cmn	w1, #0x1
000000000061db64	b.eq	0x61dbc4
; ... (truncated 327 instructions)
```

### `SNQueryGroup::ProcessAbasSearchHit(AbasHitMapPerComponent const&, void*)`

- **符号原名**：`__ZN12SNQueryGroup20ProcessAbasSearchHitERK22AbasHitMapPerComponentPv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：351 行

```asm
000000000061ceb4	stp	x28, x27, [sp, #-0x60]!
000000000061ceb8	stp	x26, x25, [sp, #0x10]
000000000061cebc	stp	x24, x23, [sp, #0x20]
000000000061cec0	stp	x22, x21, [sp, #0x30]
000000000061cec4	stp	x20, x19, [sp, #0x40]
000000000061cec8	stp	x29, x30, [sp, #0x50]
000000000061cecc	add	x29, sp, #0x50
000000000061ced0	sub	sp, sp, #0x240
000000000061ced4	ldp	x19, x25, [x0]
000000000061ced8	cmp	x19, x25
000000000061cedc	b.eq	0x61cfa4
000000000061cee0	mov	x20, x1
000000000061cee4	mov	x0, x19
000000000061cee8	bl	__ZNK10AbasHitMap18GetInvolvedAtoms_TEv
000000000061ceec	mov	x21, x0
000000000061cef0	mov	x0, x19
000000000061cef4	bl	__ZNK10AbasHitMap17GetAtomMap_T_to_QEv
000000000061cef8	ldr	w8, [x20, #0x6ac]
000000000061cefc	cmn	w8, #0x1
000000000061cf00	b.eq	0x61cfdc
000000000061cf04	mov	x22, x0
000000000061cf08	add	x1, x20, #0x168
000000000061cf0c	mov	x0, sp
000000000061cf10	bl	__ZN5ccSetC1ERKS_
000000000061cf14	add	x1, x20, #0x270
000000000061cf18	sub	x0, x29, #0xb0
000000000061cf1c	bl	__ZN5ccSetC1ERKS_
000000000061cf20	ldrsw	x8, [x20, #0x6ac]
000000000061cf24	ldr	x9, [x22]
000000000061cf28	ldr	w22, [x9, x8, lsl #2]
000000000061cf2c	ldr	w0, [sp, #0x54]
000000000061cf30	tbz	w0, #0x1f, 0x61cf40
000000000061cf34	mov	x0, sp
000000000061cf38	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061cf3c	str	w0, [sp, #0x54]
000000000061cf40	cmp	w0, #0x1
000000000061cf44	b.lt	0x61cf60
000000000061cf48	cmn	w22, #0x1
000000000061cf4c	b.eq	0x61cf94
000000000061cf50	mov	x0, sp
000000000061cf54	mov	x1, x22
000000000061cf58	bl	__ZNK5ccSet5IsMemEi
000000000061cf5c	tbz	w0, #0x0, 0x61cf94
000000000061cf60	ldur	w0, [x29, #-0x5c]
000000000061cf64	tbz	w0, #0x1f, 0x61cf74
000000000061cf68	sub	x0, x29, #0xb0
000000000061cf6c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061cf70	stur	w0, [x29, #-0x5c]
000000000061cf74	cmp	w0, #0x1
000000000061cf78	b.lt	0x61cfcc
000000000061cf7c	cmn	w22, #0x1
000000000061cf80	b.eq	0x61cf94
000000000061cf84	sub	x0, x29, #0xb0
000000000061cf88	mov	x1, x22
000000000061cf8c	bl	__ZNK5ccSet5IsMemEi
000000000061cf90	tbz	w0, #0x0, 0x61cfcc
000000000061cf94	sub	x0, x29, #0xb0
000000000061cf98	bl	__ZN5ccSetD1Ev
000000000061cf9c	mov	x0, sp
000000000061cfa0	bl	__ZN5ccSetD1Ev
000000000061cfa4	cmp	x19, x25
000000000061cfa8	cset	w0, ne
000000000061cfac	add	sp, sp, #0x240
000000000061cfb0	ldp	x29, x30, [sp, #0x50]
000000000061cfb4	ldp	x20, x19, [sp, #0x40]
000000000061cfb8	ldp	x22, x21, [sp, #0x30]
000000000061cfbc	ldp	x24, x23, [sp, #0x20]
000000000061cfc0	ldp	x26, x25, [sp, #0x10]
000000000061cfc4	ldp	x28, x27, [sp], #0x60
000000000061cfc8	ret
000000000061cfcc	sub	x0, x29, #0xb0
000000000061cfd0	bl	__ZN5ccSetD1Ev
000000000061cfd4	mov	x0, sp
000000000061cfd8	bl	__ZN5ccSetD1Ev
000000000061cfdc	add	x22, x20, #0x760
000000000061cfe0	mov	x0, x22
000000000061cfe4	mov	w1, #-0x1
000000000061cfe8	bl	__ZNK5ccSet7NextMemEi
000000000061cfec	cmn	w0, #0x1
000000000061cff0	b.eq	0x61d020
000000000061cff4	mov	x23, x0
000000000061cff8	mov	x0, x21
000000000061cffc	mov	x1, x23
000000000061d000	bl	__ZNK5ccSet5IsMemEi
000000000061d004	tbnz	w0, #0x0, 0x61cfa4
000000000061d008	mov	x0, x22
000000000061d00c	mov	x1, x23
000000000061d010	bl	__ZNK5ccSet7NextMemEi
000000000061d014	mov	x23, x0
000000000061d018	cmn	w0, #0x1
000000000061d01c	b.ne	0x61cff8
000000000061d020	ldr	x0, [x20, #0x688]
000000000061d024	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000061d028	bl	__ZNK5ccVal24FeaturelessHydrogenAtomsEv
000000000061d02c	mov	x22, x0
000000000061d030	add	x23, x20, #0xb8
000000000061d034	mov	x0, x23
000000000061d038	mov	w1, #-0x1
000000000061d03c	bl	__ZNK5ccSet7NextMemEi
000000000061d040	cmn	w0, #0x1
000000000061d044	b.eq	0x61d0e4
000000000061d048	mov	x24, x0
000000000061d04c	ldr	x8, [x19]
000000000061d050	ldr	w26, [x8, w24, sxtw #2]
000000000061d054	tbnz	w26, #0x1f, 0x61cfa4
000000000061d058	ldr	x0, [x20, #0x688]
000000000061d05c	ldr	x8, [x0]
000000000061d060	ldr	x8, [x8, #0x130]
000000000061d064	blr	x8
000000000061d068	cmp	w0, w26
000000000061d06c	b.le	0x61cfa4
000000000061d070	sxtw	x24, w24
000000000061d074	ldr	x0, [x20, #0x688]
000000000061d078	ldr	x8, [x19]
000000000061d07c	add	x1, x8, x24, lsl #2
000000000061d080	add	x8, sp, #0x188
000000000061d084	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000061d088	sub	x8, x29, #0xb0
000000000061d08c	add	x0, sp, #0x188
000000000061d090	mov	x1, x21
000000000061d094	bl	__ZNK5ccSetmiERKS_
000000000061d098	mov	x8, sp
000000000061d09c	sub	x0, x29, #0xb0
000000000061d0a0	mov	x1, x22
000000000061d0a4	bl	__ZNK5ccSetmiERKS_
000000000061d0a8	sub	x0, x29, #0xb0
000000000061d0ac	bl	__ZN5ccSetD1Ev
000000000061d0b0	add	x0, sp, #0x188
000000000061d0b4	bl	__ZN5ccSetD1Ev
000000000061d0b8	ldr	w26, [sp, #0x50]
000000000061d0bc	mov	x0, sp
000000000061d0c0	bl	__ZN5ccSetD1Ev
000000000061d0c4	cmn	w26, #0x1
000000000061d0c8	b.ne	0x61cfa4
000000000061d0cc	mov	x0, x23
000000000061d0d0	mov	x1, x24
000000000061d0d4	bl	__ZNK5ccSet7NextMemEi
000000000061d0d8	mov	x24, x0
000000000061d0dc	cmn	w0, #0x1
000000000061d0e0	b.ne	0x61d04c
000000000061d0e4	add	x23, x20, #0x1c0
000000000061d0e8	mov	x0, x23
000000000061d0ec	mov	w1, #-0x1
000000000061d0f0	bl	__ZNK5ccSet7NextMemEi
000000000061d0f4	cmn	w0, #0x1
000000000061d0f8	b.eq	0x61d170
000000000061d0fc	mov	x24, x0
000000000061d100	ldr	x0, [x20, #0x688]
000000000061d104	ldr	x8, [x19]
000000000061d108	add	x1, x8, w24, sxtw #2
000000000061d10c	add	x8, sp, #0x188
000000000061d110	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000061d114	sub	x8, x29, #0xb0
000000000061d118	add	x0, sp, #0x188
000000000061d11c	mov	x1, x21
000000000061d120	bl	__ZNK5ccSetmiERKS_
000000000061d124	mov	x8, sp
000000000061d128	sub	x0, x29, #0xb0
000000000061d12c	mov	x1, x22
000000000061d130	bl	__ZNK5ccSetmiERKS_
000000000061d134	sub	x0, x29, #0xb0
000000000061d138	bl	__ZN5ccSetD1Ev
000000000061d13c	add	x0, sp, #0x188
000000000061d140	bl	__ZN5ccSetD1Ev
000000000061d144	ldr	w26, [sp, #0x50]
000000000061d148	mov	x0, sp
000000000061d14c	bl	__ZN5ccSetD1Ev
000000000061d150	cmn	w26, #0x1
000000000061d154	b.eq	0x61cfa4
000000000061d158	mov	x0, x23
000000000061d15c	mov	x1, x24
000000000061d160	bl	__ZNK5ccSet7NextMemEi
000000000061d164	mov	x24, x0
000000000061d168	cmn	w0, #0x1
000000000061d16c	b.ne	0x61d100
000000000061d170	ldr	x0, [x20, #0x688]
000000000061d174	bl	__Z13ccGetRingInfoRK10ccMolecule
000000000061d178	mov	x21, x0
000000000061d17c	add	x22, x20, #0x428
000000000061d180	mov	x0, x22
000000000061d184	mov	w1, #-0x1
000000000061d188	bl	__ZNK5ccSet7NextMemEi
000000000061d18c	cmn	w0, #0x1
000000000061d190	b.eq	0x61d218
000000000061d194	sxtw	x23, w0
000000000061d198	ldr	x8, [x19]
000000000061d19c	ldr	w24, [x8, w0, sxtw #2]
000000000061d1a0	tbnz	w24, #0x1f, 0x61d20c
000000000061d1a4	ldr	x0, [x20, #0x688]
000000000061d1a8	ldr	x8, [x0]
000000000061d1ac	ldr	x8, [x8, #0x130]
000000000061d1b0	blr	x8
000000000061d1b4	cmp	w0, w24
000000000061d1b8	b.le	0x61d20c
000000000061d1bc	ldr	x8, [x19]
000000000061d1c0	ldr	w1, [x8, x23, lsl #2]
000000000061d1c4	mov	x0, x21
000000000061d1c8	bl	__ZNK10ccRingInfo14GetAtomsRBlockEi
000000000061d1cc	mov	x1, x0
000000000061d1d0	mov	x8, sp
000000000061d1d4	mov	x0, x21
000000000061d1d8	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
000000000061d1dc	sub	x8, x29, #0xb0
000000000061d1e0	mov	x0, x21
000000000061d1e4	bl	__ZNK10ccRingInfo11FusionAtomsEv
000000000061d1e8	mov	x0, sp
000000000061d1ec	sub	x1, x29, #0xb0
000000000061d1f0	bl	__ZNK5ccSet10IntersectsERKS_
000000000061d1f4	mov	x24, x0
000000000061d1f8	sub	x0, x29, #0xb0
000000000061d1fc	bl	__ZN5ccSetD1Ev
000000000061d200	mov	x0, sp
000000000061d204	bl	__ZN5ccSetD1Ev
000000000061d208	tbnz	w24, #0x0, 0x61cfa4
000000000061d20c	mov	x0, x22
000000000061d210	mov	x1, x23
000000000061d214	b	0x61d188
000000000061d218	add	x21, x20, #0x2c8
000000000061d21c	mov	x0, x21
000000000061d220	mov	w1, #-0x1
000000000061d224	bl	__ZNK5ccSet7NextMemEi
000000000061d228	cmn	w0, #0x1
000000000061d22c	b.eq	0x61d260
000000000061d230	mov	x22, x0
000000000061d234	ldr	x0, [x20, #0x688]
000000000061d238	ldr	x8, [x19]
000000000061d23c	add	x1, x8, w22, sxtw #2
000000000061d240	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
000000000061d244	tbnz	w0, #0x0, 0x61cfa4
000000000061d248	mov	x0, x21
000000000061d24c	mov	x1, x22
000000000061d250	bl	__ZNK5ccSet7NextMemEi
000000000061d254	mov	x22, x0
000000000061d258	cmn	w0, #0x1
000000000061d25c	b.ne	0x61d234
000000000061d260	ldr	x8, [x19]
000000000061d264	ldr	w8, [x8]
000000000061d268	str	w8, [sp, #0x184]
000000000061d26c	mov	x0, x19
000000000061d270	bl	__ZNK10AbasHitMap18GetInvolvedAtoms_TEv
000000000061d274	mov	x1, x0
000000000061d278	sub	x0, x29, #0xb0
000000000061d27c	bl	__ZN5ccSetC1ERKS_
000000000061d280	add	x21, x20, #0x60
000000000061d284	mov	x0, x21
000000000061d288	mov	w1, #-0x1
000000000061d28c	bl	__ZNK5ccSet7NextMemEi
000000000061d290	mov	x22, x0
000000000061d294	cmn	w22, #0x1
000000000061d298	b.eq	0x61d2c4
; ... (truncated 101 instructions)
```

### `SNQueryGroup::GetPhenoxazines(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup15GetPhenoxazinesEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：218 行

```asm
000000000061ea9c	stp	x24, x23, [sp, #-0x40]!
000000000061eaa0	stp	x22, x21, [sp, #0x10]
000000000061eaa4	stp	x20, x19, [sp, #0x20]
000000000061eaa8	stp	x29, x30, [sp, #0x30]
000000000061eaac	add	x29, sp, #0x30
000000000061eab0	sub	sp, sp, #0x1c0
000000000061eab4	ldr	x8, [x0, #0x6a0]
000000000061eab8	cbz	x8, 0x61ed60
000000000061eabc	mov	x19, x0
000000000061eac0	ldr	x0, [x0, #0x590]
000000000061eac4	sub	x8, x29, #0x88
000000000061eac8	mov	w1, #0x7
000000000061eacc	mov	w2, #0x0
000000000061ead0	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000061ead4	ldur	w0, [x29, #-0x34]
000000000061ead8	tbz	w0, #0x1f, 0x61eae8
000000000061eadc	sub	x0, x29, #0x88
000000000061eae0	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061eae4	stur	w0, [x29, #-0x34]
000000000061eae8	add	x20, x19, #0x690
000000000061eaec	cmp	w0, #0x1
000000000061eaf0	b.ne	0x61ec64
000000000061eaf4	ldr	x21, [x19, #0x688]
000000000061eaf8	ldr	x0, [x19, #0x5a0]
000000000061eafc	ldr	x8, [x0]
000000000061eb00	ldr	x8, [x8, #0x10]
000000000061eb04	mov	w1, #0x1
000000000061eb08	blr	x8
000000000061eb0c	ldr	x0, [x19, #0x598]
000000000061eb10	bl	__ZNK8ABASBase9GetHitMapEv
000000000061eb14	ldp	x8, x9, [x0]
000000000061eb18	cmp	x8, x9
000000000061eb1c	b.eq	0x61ed58
000000000061eb20	ldr	x0, [x19, #0x5a0]
000000000061eb24	ldr	x8, [x0]
000000000061eb28	ldr	x8, [x8, #0x10]
000000000061eb2c	mov	w1, #0x1
000000000061eb30	blr	x8
000000000061eb34	ldr	x0, [x19, #0x598]
000000000061eb38	bl	__ZNK8ABASBase9GetHitMapEv
000000000061eb3c	ldr	x22, [x0]
000000000061eb40	sub	x0, x29, #0x88
000000000061eb44	mov	w1, #-0x1
000000000061eb48	bl	__ZNK5ccSet7NextMemEi
000000000061eb4c	ldr	x8, [x22]
000000000061eb50	ldr	w22, [x8, w0, sxtw #2]
000000000061eb54	sub	x0, x29, #0xe0
000000000061eb58	mov	w1, #-0x1
000000000061eb5c	bl	__ZN5ccSetC1Ei
000000000061eb60	mov	x0, x21
000000000061eb64	mov	w1, #0x0
000000000061eb68	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000061eb6c	add	x8, sp, #0xb8
000000000061eb70	mov	x1, x22
000000000061eb74	mov	w2, #0x0
000000000061eb78	bl	__ZNK10ccRingInfo13GetAtomsRingsEiNS_8RingTypeE
000000000061eb7c	mov	x0, x21
000000000061eb80	mov	w1, #0x0
000000000061eb84	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000061eb88	add	x8, sp, #0x60
000000000061eb8c	mov	x1, x22
000000000061eb90	mov	w2, #0x0
000000000061eb94	bl	__ZNK10ccRingInfo13GetAtomsRingsEiNS_8RingTypeE
000000000061eb98	add	x0, sp, #0xb8
000000000061eb9c	mov	w1, #-0x1
000000000061eba0	bl	__ZNK5ccSet7NextMemEi
000000000061eba4	mov	x23, x0
000000000061eba8	add	x0, sp, #0x60
000000000061ebac	bl	__ZN5ccSetD1Ev
000000000061ebb0	add	x0, sp, #0xb8
000000000061ebb4	bl	__ZN5ccSetD1Ev
000000000061ebb8	cmn	w23, #0x1
000000000061ebbc	b.eq	0x61ec84
000000000061ebc0	mov	x0, x21
000000000061ebc4	mov	w1, #0x0
000000000061ebc8	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000061ebcc	ldr	x8, [x0, #0x420]
000000000061ebd0	ldr	x1, [x8, w23, sxtw #3]
000000000061ebd4	add	x0, sp, #0xb8
000000000061ebd8	bl	__ZN5ccSetC1ERKS_
000000000061ebdc	ldr	x0, [x19, #0x5a0]
000000000061ebe0	ldr	x8, [x0]
000000000061ebe4	ldr	x8, [x8, #0x10]
000000000061ebe8	mov	w1, #0x1
000000000061ebec	blr	x8
000000000061ebf0	ldr	x0, [x19, #0x598]
000000000061ebf4	bl	__ZNK8ABASBase9GetHitMapEv
000000000061ebf8	add	x8, sp, #0x8
000000000061ebfc	bl	__ZNK22AbasHitMapPerComponent18GetInvolvedAtoms_TEv
000000000061ec00	add	x8, sp, #0x60
000000000061ec04	add	x0, sp, #0xb8
000000000061ec08	add	x1, sp, #0x8
000000000061ec0c	bl	__ZNK5ccSetanERKS_
000000000061ec10	sub	x0, x29, #0xe0
000000000061ec14	add	x1, sp, #0x60
000000000061ec18	bl	__ZN5ccSetpLERKS_
000000000061ec1c	add	x0, sp, #0x60
000000000061ec20	bl	__ZN5ccSetD1Ev
000000000061ec24	add	x0, sp, #0x8
000000000061ec28	bl	__ZN5ccSetD1Ev
000000000061ec2c	add	x0, sp, #0xb8
000000000061ec30	bl	__ZN5ccSetD1Ev
000000000061ec34	mov	x0, x21
000000000061ec38	mov	w1, #0x0
000000000061ec3c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000061ec40	add	x8, sp, #0xb8
000000000061ec44	mov	x1, x22
000000000061ec48	mov	w2, #0x0
000000000061ec4c	bl	__ZNK10ccRingInfo13GetAtomsRingsEiNS_8RingTypeE
000000000061ec50	add	x0, sp, #0xb8
000000000061ec54	mov	x1, x23
000000000061ec58	bl	__ZNK5ccSet7NextMemEi
000000000061ec5c	mov	x23, x0
000000000061ec60	b	0x61ebb0
000000000061ec64	add	x21, x19, #0x698
000000000061ec68	ldr	x1, [x19, #0x698]
000000000061ec6c	mov	x0, x20
000000000061ec70	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000061ec74	str	x21, [x19, #0x690]
000000000061ec78	str	xzr, [x19, #0x6a0]
000000000061ec7c	str	xzr, [x19, #0x698]
000000000061ec80	b	0x61ed58
000000000061ec84	sub	x0, x29, #0xe0
000000000061ec88	mov	x1, x22
000000000061ec8c	mov	w2, #0x0
000000000061ec90	bl	__ZN5ccSet6SetMemEib
000000000061ec94	mov	x0, x21
000000000061ec98	mov	w1, #0x0
000000000061ec9c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000061eca0	add	x8, sp, #0xb8
000000000061eca4	bl	__ZNK10ccRingInfo11FusionAtomsEv
000000000061eca8	sub	x0, x29, #0xe0
000000000061ecac	add	x1, sp, #0xb8
000000000061ecb0	bl	__ZN5ccSetmIERKS_
000000000061ecb4	add	x0, sp, #0xb8
000000000061ecb8	bl	__ZN5ccSetD1Ev
000000000061ecbc	ldur	w0, [x29, #-0x8c]
000000000061ecc0	tbz	w0, #0x1f, 0x61ecd0
000000000061ecc4	sub	x0, x29, #0xe0
000000000061ecc8	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061eccc	stur	w0, [x29, #-0x8c]
000000000061ecd0	cmp	w0, #0x1
000000000061ecd4	b.ne	0x61ed34
000000000061ecd8	sub	x0, x29, #0xe0
000000000061ecdc	mov	w1, #-0x1
000000000061ece0	bl	__ZNK5ccSet7NextMemEi
000000000061ece4	mov	x1, x0
000000000061ece8	ldr	x8, [x21]
000000000061ecec	ldr	x8, [x8, #0x198]
000000000061ecf0	mov	x0, x21
000000000061ecf4	blr	x8
000000000061ecf8	ldr	w21, [x0, #0x14]
000000000061ecfc	cmp	w21, #0x21
000000000061ed00	b.hi	0x61ed1c
000000000061ed04	mov	w8, #0x1
000000000061ed08	lsl	x8, x8, x21
000000000061ed0c	mov	x9, #0x8080
000000000061ed10	movk	x9, #0x2, lsl #32
000000000061ed14	tst	x8, x9
000000000061ed18	b.ne	0x61ed50
000000000061ed1c	cmp	w21, #0x50
000000000061ed20	b.eq	0x61ed50
000000000061ed24	bl	__Z15GetChalcogenSetv
000000000061ed28	mov	x1, x21
000000000061ed2c	bl	__ZNK5ccSet5IsMemEi
000000000061ed30	tbnz	w0, #0x0, 0x61ed50
000000000061ed34	add	x21, x19, #0x698
000000000061ed38	ldr	x1, [x19, #0x698]
000000000061ed3c	mov	x0, x20
000000000061ed40	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000061ed44	str	x21, [x19, #0x690]
000000000061ed48	str	xzr, [x19, #0x6a0]
000000000061ed4c	str	xzr, [x19, #0x698]
000000000061ed50	sub	x0, x29, #0xe0
000000000061ed54	bl	__ZN5ccSetD1Ev
000000000061ed58	sub	x0, x29, #0x88
000000000061ed5c	bl	__ZN5ccSetD1Ev
000000000061ed60	add	sp, sp, #0x1c0
000000000061ed64	ldp	x29, x30, [sp, #0x30]
000000000061ed68	ldp	x20, x19, [sp, #0x20]
000000000061ed6c	ldp	x22, x21, [sp, #0x10]
000000000061ed70	ldp	x24, x23, [sp], #0x40
000000000061ed74	ret
000000000061ed78	b	0x61ede0
000000000061ed7c	mov	x19, x0
000000000061ed80	add	x0, sp, #0x60
000000000061ed84	b	0x61edcc
000000000061ed88	b	0x61eda8
000000000061ed8c	b	0x61edd8
000000000061ed90	b	0x61eda8
000000000061ed94	b	0x61edd8
000000000061ed98	b	0x61edd8
000000000061ed9c	b	0x61ede0
000000000061eda0	b	0x61edd8
000000000061eda4	b	0x61eda8
000000000061eda8	mov	x19, x0
000000000061edac	b	0x61edf4
000000000061edb0	b	0x61ede0
000000000061edb4	mov	x19, x0
000000000061edb8	add	x0, sp, #0x60
000000000061edbc	bl	__ZN5ccSetD1Ev
000000000061edc0	b	0x61edc8
000000000061edc4	mov	x19, x0
000000000061edc8	add	x0, sp, #0x8
000000000061edcc	bl	__ZN5ccSetD1Ev
000000000061edd0	b	0x61ede4
000000000061edd4	b	0x61edd8
000000000061edd8	mov	x19, x0
000000000061eddc	b	0x61edec
000000000061ede0	mov	x19, x0
000000000061ede4	add	x0, sp, #0xb8
000000000061ede8	bl	__ZN5ccSetD1Ev
000000000061edec	sub	x0, x29, #0xe0
000000000061edf0	bl	__ZN5ccSetD1Ev
000000000061edf4	sub	x0, x29, #0x88
000000000061edf8	bl	__ZN5ccSetD1Ev
000000000061edfc	mov	x0, x19
000000000061ee00	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::FindPolyaleneGT6(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup16FindPolyaleneGT6EPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：187 行

```asm
000000000061ee04	sub	sp, sp, #0x150
000000000061ee08	stp	x28, x27, [sp, #0x110]
000000000061ee0c	stp	x22, x21, [sp, #0x120]
000000000061ee10	stp	x20, x19, [sp, #0x130]
000000000061ee14	stp	x29, x30, [sp, #0x140]
000000000061ee18	add	x29, sp, #0x140
000000000061ee1c	mov	x19, x0
000000000061ee20	ldr	x20, [x0, #0x688]
000000000061ee24	mov	x0, x20
000000000061ee28	mov	w1, #0x0
000000000061ee2c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000061ee30	ldr	x8, [x0, #0x440]
000000000061ee34	ldr	x9, [x0, #0x438]
000000000061ee38	sub	x8, x8, x9
000000000061ee3c	lsr	x8, x8, #3
000000000061ee40	mov	w9, #0x8ba3
000000000061ee44	movk	w9, #0xba2e, lsl #16
000000000061ee48	mul	w8, w8, w9
000000000061ee4c	cmp	w8, #0x1
000000000061ee50	b.ne	0x61f074
000000000061ee54	mov	x0, x20
000000000061ee58	mov	w1, #0x0
000000000061ee5c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000061ee60	mov	x21, x0
000000000061ee64	ldr	w0, [x0, #0x20c]
000000000061ee68	tbz	w0, #0x1f, 0x61ee78
000000000061ee6c	add	x0, x21, #0x1b8
000000000061ee70	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061ee74	str	w0, [x21, #0x20c]
000000000061ee78	cmp	w0, #0x1
000000000061ee7c	b.ne	0x61f074
000000000061ee80	sub	x8, x29, #0x88
000000000061ee84	mov	x0, x20
000000000061ee88	mov	w1, #0x6
000000000061ee8c	mov	w2, #0x0
000000000061ee90	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000061ee94	ldur	w0, [x29, #-0x34]
000000000061ee98	tbnz	w0, #0x1f, 0x61f05c
000000000061ee9c	tbnz	w0, #0x0, 0x61f06c
000000000061eea0	add	x8, sp, #0x60
000000000061eea4	mov	x0, x20
000000000061eea8	mov	w1, #0x6
000000000061eeac	mov	w2, #0x0
000000000061eeb0	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000061eeb4	ldr	w21, [sp, #0xb4]
000000000061eeb8	tbz	w21, #0x1f, 0x61eecc
000000000061eebc	add	x0, sp, #0x60
000000000061eec0	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061eec4	mov	x21, x0
000000000061eec8	str	w0, [sp, #0xb4]
000000000061eecc	add	x0, sp, #0x60
000000000061eed0	bl	__ZN5ccSetD1Ev
000000000061eed4	sub	x0, x29, #0x88
000000000061eed8	bl	__ZN5ccSetD1Ev
000000000061eedc	cmp	w21, #0xb
000000000061eee0	b.le	0x61f074
000000000061eee4	sub	x8, x29, #0x88
000000000061eee8	mov	x0, x20
000000000061eeec	mov	w1, #0x6
000000000061eef0	mov	w2, #0x0
000000000061eef4	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000061eef8	mov	x0, x20
000000000061eefc	mov	w1, #0x0
000000000061ef00	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000061ef04	mov	x21, x0
000000000061ef08	sub	x0, x29, #0x88
000000000061ef0c	mov	w1, #-0x1
000000000061ef10	bl	__ZNK5ccSet7NextMemEi
000000000061ef14	mov	x1, x0
000000000061ef18	mov	x0, x21
000000000061ef1c	bl	__ZNK10ccRingInfo14GetAtomsRBlockEi
000000000061ef20	mov	x21, x0
000000000061ef24	mov	x0, x20
000000000061ef28	mov	w1, #0x0
000000000061ef2c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000061ef30	add	x8, sp, #0x60
000000000061ef34	mov	x1, x21
000000000061ef38	mov	w2, #0x1
000000000061ef3c	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
000000000061ef40	ldr	w0, [sp, #0xb4]
000000000061ef44	tbz	w0, #0x1f, 0x61ef54
000000000061ef48	add	x0, sp, #0x60
000000000061ef4c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061ef50	str	w0, [sp, #0xb4]
000000000061ef54	cmp	w0, #0x2
000000000061ef58	b.ne	0x61f02c
000000000061ef5c	mov	x0, x20
000000000061ef60	mov	w1, #0x0
000000000061ef64	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000061ef68	mov	x21, x0
000000000061ef6c	add	x0, sp, #0x60
000000000061ef70	mov	w1, #-0x1
000000000061ef74	bl	__ZNK5ccSet7NextMemEi
000000000061ef78	ldr	x8, [x21, #0x420]
000000000061ef7c	ldr	x22, [x8, w0, sxtw #3]
000000000061ef80	ldr	w21, [x22, #0x54]
000000000061ef84	tbz	w21, #0x1f, 0x61ef98
000000000061ef88	mov	x0, x22
000000000061ef8c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061ef90	mov	x21, x0
000000000061ef94	str	w0, [x22, #0x54]
000000000061ef98	mov	x0, x20
000000000061ef9c	mov	w1, #0x0
000000000061efa0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000061efa4	mov	x22, x0
000000000061efa8	add	x0, sp, #0x60
000000000061efac	bl	__ZNK5ccSet7LastMemEv
000000000061efb0	ldr	x8, [x22, #0x420]
000000000061efb4	ldr	x22, [x8, w0, sxtw #3]
000000000061efb8	ldr	w0, [x22, #0x54]
000000000061efbc	tbz	w0, #0x1f, 0x61efcc
000000000061efc0	mov	x0, x22
000000000061efc4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061efc8	str	w0, [x22, #0x54]
000000000061efcc	cmp	w21, w0
000000000061efd0	b.ne	0x61f02c
000000000061efd4	ldur	w21, [x29, #-0x34]
000000000061efd8	tbz	w21, #0x1f, 0x61efec
000000000061efdc	sub	x0, x29, #0x88
000000000061efe0	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061efe4	mov	x21, x0
000000000061efe8	stur	w0, [x29, #-0x34]
000000000061efec	mov	x0, x20
000000000061eff0	mov	w1, #0x0
000000000061eff4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000061eff8	add	x8, sp, #0x8
000000000061effc	add	x1, sp, #0x60
000000000061f000	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
000000000061f004	ldr	w20, [sp, #0x5c]
000000000061f008	tbz	w20, #0x1f, 0x61f01c
000000000061f00c	add	x0, sp, #0x8
000000000061f010	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061f014	mov	x20, x0
000000000061f018	str	w0, [sp, #0x5c]
000000000061f01c	add	x0, sp, #0x8
000000000061f020	bl	__ZN5ccSetD1Ev
000000000061f024	cmp	w21, w20
000000000061f028	b.eq	0x61f048
000000000061f02c	add	x0, x19, #0x690
000000000061f030	add	x20, x19, #0x698
000000000061f034	ldr	x1, [x19, #0x698]
000000000061f038	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000061f03c	str	x20, [x19, #0x690]
000000000061f040	str	xzr, [x19, #0x6a0]
000000000061f044	str	xzr, [x19, #0x698]
000000000061f048	add	x0, sp, #0x60
000000000061f04c	bl	__ZN5ccSetD1Ev
000000000061f050	sub	x0, x29, #0x88
000000000061f054	bl	__ZN5ccSetD1Ev
000000000061f058	b	0x61f090
000000000061f05c	sub	x0, x29, #0x88
000000000061f060	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061f064	stur	w0, [x29, #-0x34]
000000000061f068	tbz	w0, #0x0, 0x61eea0
000000000061f06c	sub	x0, x29, #0x88
000000000061f070	bl	__ZN5ccSetD1Ev
000000000061f074	add	x0, x19, #0x690
000000000061f078	add	x20, x19, #0x698
000000000061f07c	ldr	x1, [x19, #0x698]
000000000061f080	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000061f084	str	x20, [x19, #0x690]
000000000061f088	str	xzr, [x19, #0x6a0]
000000000061f08c	str	xzr, [x19, #0x698]
000000000061f090	ldp	x29, x30, [sp, #0x140]
000000000061f094	ldp	x20, x19, [sp, #0x130]
000000000061f098	ldp	x22, x21, [sp, #0x120]
000000000061f09c	ldp	x28, x27, [sp, #0x110]
000000000061f0a0	add	sp, sp, #0x150
000000000061f0a4	ret
000000000061f0a8	mov	x19, x0
000000000061f0ac	add	x0, sp, #0x8
000000000061f0b0	bl	__ZN5ccSetD1Ev
000000000061f0b4	b	0x61f0d0
000000000061f0b8	b	0x61f0cc
000000000061f0bc	b	0x61f0cc
000000000061f0c0	b	0x61f0dc
000000000061f0c4	b	0x61f0dc
000000000061f0c8	b	0x61f0dc
000000000061f0cc	mov	x19, x0
000000000061f0d0	add	x0, sp, #0x60
000000000061f0d4	bl	__ZN5ccSetD1Ev
000000000061f0d8	b	0x61f0e0
000000000061f0dc	mov	x19, x0
000000000061f0e0	sub	x0, x29, #0x88
000000000061f0e4	bl	__ZN5ccSetD1Ev
000000000061f0e8	mov	x0, x19
000000000061f0ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::MatchesQuery(ccMolecule const&, ccSet const*, ccSet const*, int const*, ccSet const*)`

- **符号原名**：`__ZN12SNQueryGroup12MatchesQueryERK10ccMoleculePK5ccSetS5_PKiS5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
000000000061cd80	stp	x26, x25, [sp, #-0x50]!
000000000061cd84	stp	x24, x23, [sp, #0x10]
000000000061cd88	stp	x22, x21, [sp, #0x20]
000000000061cd8c	stp	x20, x19, [sp, #0x30]
000000000061cd90	stp	x29, x30, [sp, #0x40]
000000000061cd94	add	x29, sp, #0x40
000000000061cd98	mov	x23, x5
000000000061cd9c	mov	x21, x4
000000000061cda0	mov	x24, x3
000000000061cda4	mov	x22, x2
000000000061cda8	mov	x20, x1
000000000061cdac	mov	x19, x0
000000000061cdb0	str	x1, [x0, #0x688]
000000000061cdb4	add	x0, x0, #0x690
000000000061cdb8	add	x25, x19, #0x698
000000000061cdbc	ldr	x1, [x19, #0x698]
000000000061cdc0	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000061cdc4	str	x25, [x19, #0x690]
000000000061cdc8	str	xzr, [x19, #0x6a0]
000000000061cdcc	add	x0, x19, #0x6b0
000000000061cdd0	str	xzr, [x19, #0x698]
000000000061cdd4	cbz	x24, 0x61cde4
000000000061cdd8	mov	x1, x24
000000000061cddc	bl	__ZN5ccSetaSERKS_
000000000061cde0	b	0x61cde8
000000000061cde4	bl	__ZN5ccSet5clearEv
000000000061cde8	add	x0, x19, #0x708
000000000061cdec	cbz	x23, 0x61cdfc
000000000061cdf0	mov	x1, x23
000000000061cdf4	bl	__ZN5ccSetaSERKS_
000000000061cdf8	b	0x61ce00
000000000061cdfc	bl	__ZN5ccSet5clearEv
000000000061ce00	add	x0, x19, #0x760
000000000061ce04	cbz	x22, 0x61ce1c
000000000061ce08	mov	x1, x22
000000000061ce0c	bl	__ZN5ccSetaSERKS_
000000000061ce10	cbz	x21, 0x61ce24
000000000061ce14	ldr	w8, [x21]
000000000061ce18	b	0x61ce28
000000000061ce1c	bl	__ZN5ccSet5clearEv
000000000061ce20	cbnz	x21, 0x61ce14
000000000061ce24	mov	w8, #-0x1
000000000061ce28	str	w8, [x19, #0x6ac]
000000000061ce2c	ldr	x0, [x19, #0x590]
000000000061ce30	ldr	x8, [x0]
000000000061ce34	ldr	x8, [x8, #0x130]
000000000061ce38	blr	x8
000000000061ce3c	cmp	w0, #0x1
000000000061ce40	b.lt	0x61ce7c
000000000061ce44	ldr	x0, [x19, #0x5a0]
000000000061ce48	ldr	x8, [x0]
000000000061ce4c	ldr	x8, [x8, #0x10]
000000000061ce50	mov	w1, #0x1
000000000061ce54	blr	x8
000000000061ce58	ldr	x0, [x19, #0x598]
000000000061ce5c	adrp	x2, 0 ; 0x61c000
000000000061ce60	add	x2, x2, #0xeb4
000000000061ce64	mov	x1, x20
000000000061ce68	mov	x3, x19
000000000061ce6c	mov	x4, #0x0
000000000061ce70	mov	x5, #0x0
000000000061ce74	mov	w6, #0x1
000000000061ce78	bl	__ZN8ABASBase9ssMatchesERK20ccMoleculeOrReactionPFbRK22AbasHitMapPerComponentPvES6_PK5ccSetSB_b
000000000061ce7c	ldr	x8, [x19, #0x680]
000000000061ce80	cbz	x8, 0x61ce8c
000000000061ce84	mov	x0, x19
000000000061ce88	blr	x8
000000000061ce8c	str	xzr, [x19, #0x688]
000000000061ce90	ldr	x8, [x19, #0x6a0]
000000000061ce94	cmp	x8, #0x0
000000000061ce98	cset	w0, ne
000000000061ce9c	ldp	x29, x30, [sp, #0x40]
000000000061cea0	ldp	x20, x19, [sp, #0x30]
000000000061cea4	ldp	x22, x21, [sp, #0x20]
000000000061cea8	ldp	x24, x23, [sp, #0x10]
000000000061ceac	ldp	x26, x25, [sp], #0x50
000000000061ceb0	ret
```

### `SNQueryGroup::GetHeterocycleWithAtLeastOneAsSiGeSnPbBOrHg(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup43GetHeterocycleWithAtLeastOneAsSiGeSnPbBOrHgEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
000000000061e4ec	sub	sp, sp, #0xd0
000000000061e4f0	stp	x20, x19, [sp, #0xb0]
000000000061e4f4	stp	x29, x30, [sp, #0xc0]
000000000061e4f8	add	x29, sp, #0xc0
000000000061e4fc	mov	x19, x0
000000000061e500	add	x0, sp, #0x58
000000000061e504	mov	w1, #-0x1
000000000061e508	bl	__ZN5ccSetC1Ei
000000000061e50c	add	x0, sp, #0x58
000000000061e510	mov	w1, #0x21
000000000061e514	mov	w2, #0x1
000000000061e518	bl	__ZN5ccSet6SetMemEib
000000000061e51c	add	x0, sp, #0x58
000000000061e520	mov	w1, #0xe
000000000061e524	mov	w2, #0x1
000000000061e528	bl	__ZN5ccSet6SetMemEib
000000000061e52c	add	x0, sp, #0x58
000000000061e530	mov	w1, #0x20
000000000061e534	mov	w2, #0x1
000000000061e538	bl	__ZN5ccSet6SetMemEib
000000000061e53c	add	x0, sp, #0x58
000000000061e540	mov	w1, #0x32
000000000061e544	mov	w2, #0x1
000000000061e548	bl	__ZN5ccSet6SetMemEib
000000000061e54c	add	x0, sp, #0x58
000000000061e550	mov	w1, #0x52
000000000061e554	mov	w2, #0x1
000000000061e558	bl	__ZN5ccSet6SetMemEib
000000000061e55c	add	x0, sp, #0x58
000000000061e560	mov	w1, #0x5
000000000061e564	mov	w2, #0x1
000000000061e568	bl	__ZN5ccSet6SetMemEib
000000000061e56c	add	x0, sp, #0x58
000000000061e570	mov	w1, #0x50
000000000061e574	mov	w2, #0x1
000000000061e578	bl	__ZN5ccSet6SetMemEib
000000000061e57c	mov	x0, sp
000000000061e580	mov	w1, #-0x1
000000000061e584	bl	__ZN5ccSetC1Ei
000000000061e588	add	x5, sp, #0x58
000000000061e58c	mov	x6, sp
000000000061e590	mov	x0, x19
000000000061e594	mov	w1, #0x3
000000000061e598	mov	w2, #0x270f
000000000061e59c	mov	w3, #0x1
000000000061e5a0	mov	w4, #0x270f
000000000061e5a4	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061e5a8	mov	x0, sp
000000000061e5ac	bl	__ZN5ccSetD1Ev
000000000061e5b0	add	x0, sp, #0x58
000000000061e5b4	bl	__ZN5ccSetD1Ev
000000000061e5b8	ldp	x29, x30, [sp, #0xc0]
000000000061e5bc	ldp	x20, x19, [sp, #0xb0]
000000000061e5c0	add	sp, sp, #0xd0
000000000061e5c4	ret
000000000061e5c8	mov	x19, x0
000000000061e5cc	mov	x0, sp
000000000061e5d0	bl	__ZN5ccSetD1Ev
000000000061e5d4	b	0x61e5e0
000000000061e5d8	b	0x61e5dc
000000000061e5dc	mov	x19, x0
000000000061e5e0	add	x0, sp, #0x58
000000000061e5e4	bl	__ZN5ccSetD1Ev
000000000061e5e8	mov	x0, x19
000000000061e5ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::SNQueryGroup(SNQueryGroupConfig const&)`

- **符号原名**：`__ZN12SNQueryGroupC2ERK18SNQueryGroupConfig`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
000000000061c648	stp	x24, x23, [sp, #-0x40]!
000000000061c64c	stp	x22, x21, [sp, #0x10]
000000000061c650	stp	x20, x19, [sp, #0x20]
000000000061c654	stp	x29, x30, [sp, #0x30]
000000000061c658	add	x29, sp, #0x30
000000000061c65c	mov	x19, x0
000000000061c660	bl	__ZN18SNQueryGroupConfigC2ERKS_
000000000061c664	adrp	x8, 946 ; 0x9ce000
000000000061c668	add	x8, x8, #0x208
000000000061c66c	str	x8, [x0]
000000000061c670	str	xzr, [x0, #0x688]
000000000061c674	add	x20, x0, #0x690
000000000061c678	add	x23, x0, #0x698
000000000061c67c	str	xzr, [x0, #0x6a0]
000000000061c680	str	xzr, [x0, #0x698]
000000000061c684	str	x23, [x0, #0x690]
000000000061c688	movi.2d	v0, #0xffffffffffffffff
000000000061c68c	str	d0, [x0, #0x6a8]
000000000061c690	add	x21, x0, #0x6b0
000000000061c694	mov	x0, x21
000000000061c698	mov	w1, #-0x1
000000000061c69c	bl	__ZN5ccSetC1Ei
000000000061c6a0	add	x22, x19, #0x708
000000000061c6a4	mov	x0, x22
000000000061c6a8	mov	w1, #-0x1
000000000061c6ac	bl	__ZN5ccSetC1Ei
000000000061c6b0	add	x0, x19, #0x760
000000000061c6b4	mov	w1, #-0x1
000000000061c6b8	bl	__ZN5ccSetC1Ei
000000000061c6bc	add	x21, x19, #0x698
000000000061c6c0	ldr	x1, [x19, #0x698]
000000000061c6c4	mov	x0, x20
000000000061c6c8	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000061c6cc	str	x23, [x19, #0x690]
000000000061c6d0	movi.2d	v0, #0000000000000000
000000000061c6d4	str	q0, [x21]
000000000061c6d8	mov	x0, x19
000000000061c6dc	ldp	x29, x30, [sp, #0x30]
000000000061c6e0	ldp	x20, x19, [sp, #0x20]
000000000061c6e4	ldp	x22, x21, [sp, #0x10]
000000000061c6e8	ldp	x24, x23, [sp], #0x40
000000000061c6ec	ret
000000000061c6f0	mov	x8, x22
000000000061c6f4	mov	x22, x0
000000000061c6f8	mov	x0, x8
000000000061c6fc	bl	__ZN5ccSetD1Ev
000000000061c700	b	0x61c708
000000000061c704	mov	x22, x0
000000000061c708	mov	x0, x21
000000000061c70c	bl	__ZN5ccSetD1Ev
000000000061c710	b	0x61c718
000000000061c714	mov	x22, x0
000000000061c718	ldr	x1, [x19, #0x698]
000000000061c71c	mov	x0, x20
000000000061c720	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000061c724	mov	x0, x19
000000000061c728	bl	__ZN18SNQueryGroupConfigD2Ev
000000000061c72c	mov	x0, x22
000000000061c730	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetHeptaHeterocycleWithNoNAndAtLeastOneO(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup40GetHeptaHeterocycleWithNoNAndAtLeastOneOEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
000000000061e438	sub	sp, sp, #0xd0
000000000061e43c	stp	x20, x19, [sp, #0xb0]
000000000061e440	stp	x29, x30, [sp, #0xc0]
000000000061e444	add	x29, sp, #0xc0
000000000061e448	mov	x19, x0
000000000061e44c	add	x0, sp, #0x58
000000000061e450	mov	w1, #-0x1
000000000061e454	bl	__ZN5ccSetC1Ei
000000000061e458	add	x0, sp, #0x58
000000000061e45c	mov	w1, #0x8
000000000061e460	mov	w2, #0x1
000000000061e464	bl	__ZN5ccSet6SetMemEib
000000000061e468	mov	x0, sp
000000000061e46c	mov	w1, #-0x1
000000000061e470	bl	__ZN5ccSetC1Ei
000000000061e474	mov	x0, sp
000000000061e478	mov	w1, #0x7
000000000061e47c	mov	w2, #0x1
000000000061e480	bl	__ZN5ccSet6SetMemEib
000000000061e484	add	x5, sp, #0x58
000000000061e488	mov	x6, sp
000000000061e48c	mov	x0, x19
000000000061e490	mov	w1, #0x7
000000000061e494	mov	w2, #0x270f
000000000061e498	mov	w3, #0x1
000000000061e49c	mov	w4, #0x270f
000000000061e4a0	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061e4a4	mov	x0, sp
000000000061e4a8	bl	__ZN5ccSetD1Ev
000000000061e4ac	add	x0, sp, #0x58
000000000061e4b0	bl	__ZN5ccSetD1Ev
000000000061e4b4	ldp	x29, x30, [sp, #0xc0]
000000000061e4b8	ldp	x20, x19, [sp, #0xb0]
000000000061e4bc	add	sp, sp, #0xd0
000000000061e4c0	ret
000000000061e4c4	b	0x61e4c8
000000000061e4c8	mov	x19, x0
000000000061e4cc	b	0x61e4dc
000000000061e4d0	mov	x19, x0
000000000061e4d4	mov	x0, sp
000000000061e4d8	bl	__ZN5ccSetD1Ev
000000000061e4dc	add	x0, sp, #0x58
000000000061e4e0	bl	__ZN5ccSetD1Ev
000000000061e4e4	mov	x0, x19
000000000061e4e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetTriOrTetraHeterocycleWithNoNAndAtLeastOneO(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup45GetTriOrTetraHeterocycleWithNoNAndAtLeastOneOEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
000000000061e5f0	sub	sp, sp, #0xd0
000000000061e5f4	stp	x20, x19, [sp, #0xb0]
000000000061e5f8	stp	x29, x30, [sp, #0xc0]
000000000061e5fc	add	x29, sp, #0xc0
000000000061e600	mov	x19, x0
000000000061e604	add	x0, sp, #0x58
000000000061e608	mov	w1, #-0x1
000000000061e60c	bl	__ZN5ccSetC1Ei
000000000061e610	add	x0, sp, #0x58
000000000061e614	mov	w1, #0x8
000000000061e618	mov	w2, #0x1
000000000061e61c	bl	__ZN5ccSet6SetMemEib
000000000061e620	mov	x0, sp
000000000061e624	mov	w1, #-0x1
000000000061e628	bl	__ZN5ccSetC1Ei
000000000061e62c	mov	x0, sp
000000000061e630	mov	w1, #0x7
000000000061e634	mov	w2, #0x1
000000000061e638	bl	__ZN5ccSet6SetMemEib
000000000061e63c	add	x5, sp, #0x58
000000000061e640	mov	x6, sp
000000000061e644	mov	x0, x19
000000000061e648	mov	w1, #0x3
000000000061e64c	mov	w2, #0x4
000000000061e650	mov	w3, #0x1
000000000061e654	mov	w4, #0x270f
000000000061e658	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061e65c	mov	x0, sp
000000000061e660	bl	__ZN5ccSetD1Ev
000000000061e664	add	x0, sp, #0x58
000000000061e668	bl	__ZN5ccSetD1Ev
000000000061e66c	ldp	x29, x30, [sp, #0xc0]
000000000061e670	ldp	x20, x19, [sp, #0xb0]
000000000061e674	add	sp, sp, #0xd0
000000000061e678	ret
000000000061e67c	b	0x61e680
000000000061e680	mov	x19, x0
000000000061e684	b	0x61e694
000000000061e688	mov	x19, x0
000000000061e68c	mov	x0, sp
000000000061e690	bl	__ZN5ccSetD1Ev
000000000061e694	add	x0, sp, #0x58
000000000061e698	bl	__ZN5ccSetD1Ev
000000000061e69c	mov	x0, x19
000000000061e6a0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetHexaHeterocycleWithTwoOrMoreHeteroAtomsNoNAndAtLeastOneO(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup59GetHexaHeterocycleWithTwoOrMoreHeteroAtomsNoNAndAtLeastOneOEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
000000000061e7ec	sub	sp, sp, #0xd0
000000000061e7f0	stp	x20, x19, [sp, #0xb0]
000000000061e7f4	stp	x29, x30, [sp, #0xc0]
000000000061e7f8	add	x29, sp, #0xc0
000000000061e7fc	mov	x19, x0
000000000061e800	add	x0, sp, #0x58
000000000061e804	mov	w1, #-0x1
000000000061e808	bl	__ZN5ccSetC1Ei
000000000061e80c	add	x0, sp, #0x58
000000000061e810	mov	w1, #0x8
000000000061e814	mov	w2, #0x1
000000000061e818	bl	__ZN5ccSet6SetMemEib
000000000061e81c	mov	x0, sp
000000000061e820	mov	w1, #-0x1
000000000061e824	bl	__ZN5ccSetC1Ei
000000000061e828	mov	x0, sp
000000000061e82c	mov	w1, #0x7
000000000061e830	mov	w2, #0x1
000000000061e834	bl	__ZN5ccSet6SetMemEib
000000000061e838	add	x5, sp, #0x58
000000000061e83c	mov	x6, sp
000000000061e840	mov	x0, x19
000000000061e844	mov	w1, #0x6
000000000061e848	mov	w2, #0x6
000000000061e84c	mov	w3, #0x2
000000000061e850	mov	w4, #0x270f
000000000061e854	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061e858	mov	x0, sp
000000000061e85c	bl	__ZN5ccSetD1Ev
000000000061e860	add	x0, sp, #0x58
000000000061e864	bl	__ZN5ccSetD1Ev
000000000061e868	ldp	x29, x30, [sp, #0xc0]
000000000061e86c	ldp	x20, x19, [sp, #0xb0]
000000000061e870	add	sp, sp, #0xd0
000000000061e874	ret
000000000061e878	b	0x61e87c
000000000061e87c	mov	x19, x0
000000000061e880	b	0x61e890
000000000061e884	mov	x19, x0
000000000061e888	mov	x0, sp
000000000061e88c	bl	__ZN5ccSetD1Ev
000000000061e890	add	x0, sp, #0x58
000000000061e894	bl	__ZN5ccSetD1Ev
000000000061e898	mov	x0, x19
000000000061e89c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetPentaHeterocycleWithAtLeastTwoHeteroatomsNoNAndAtLeastOneO(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup61GetPentaHeterocycleWithAtLeastTwoHeteroatomsNoNAndAtLeastOneOEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
000000000061e9e8	sub	sp, sp, #0xd0
000000000061e9ec	stp	x20, x19, [sp, #0xb0]
000000000061e9f0	stp	x29, x30, [sp, #0xc0]
000000000061e9f4	add	x29, sp, #0xc0
000000000061e9f8	mov	x19, x0
000000000061e9fc	add	x0, sp, #0x58
000000000061ea00	mov	w1, #-0x1
000000000061ea04	bl	__ZN5ccSetC1Ei
000000000061ea08	add	x0, sp, #0x58
000000000061ea0c	mov	w1, #0x8
000000000061ea10	mov	w2, #0x1
000000000061ea14	bl	__ZN5ccSet6SetMemEib
000000000061ea18	mov	x0, sp
000000000061ea1c	mov	w1, #-0x1
000000000061ea20	bl	__ZN5ccSetC1Ei
000000000061ea24	mov	x0, sp
000000000061ea28	mov	w1, #0x7
000000000061ea2c	mov	w2, #0x1
000000000061ea30	bl	__ZN5ccSet6SetMemEib
000000000061ea34	add	x5, sp, #0x58
000000000061ea38	mov	x6, sp
000000000061ea3c	mov	x0, x19
000000000061ea40	mov	w1, #0x5
000000000061ea44	mov	w2, #0x5
000000000061ea48	mov	w3, #0x2
000000000061ea4c	mov	w4, #0x270f
000000000061ea50	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061ea54	mov	x0, sp
000000000061ea58	bl	__ZN5ccSetD1Ev
000000000061ea5c	add	x0, sp, #0x58
000000000061ea60	bl	__ZN5ccSetD1Ev
000000000061ea64	ldp	x29, x30, [sp, #0xc0]
000000000061ea68	ldp	x20, x19, [sp, #0xb0]
000000000061ea6c	add	sp, sp, #0xd0
000000000061ea70	ret
000000000061ea74	b	0x61ea78
000000000061ea78	mov	x19, x0
000000000061ea7c	b	0x61ea8c
000000000061ea80	mov	x19, x0
000000000061ea84	mov	x0, sp
000000000061ea88	bl	__ZN5ccSetD1Ev
000000000061ea8c	add	x0, sp, #0x58
000000000061ea90	bl	__ZN5ccSetD1Ev
000000000061ea94	mov	x0, x19
000000000061ea98	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetHeterocycleWithAtLeastOneS(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup29GetHeterocycleWithAtLeastOneSEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000061d6dc	sub	sp, sp, #0xd0
000000000061d6e0	stp	x20, x19, [sp, #0xb0]
000000000061d6e4	stp	x29, x30, [sp, #0xc0]
000000000061d6e8	add	x29, sp, #0xc0
000000000061d6ec	mov	x19, x0
000000000061d6f0	add	x0, sp, #0x58
000000000061d6f4	mov	w1, #-0x1
000000000061d6f8	bl	__ZN5ccSetC1Ei
000000000061d6fc	add	x0, sp, #0x58
000000000061d700	mov	w1, #0x10
000000000061d704	mov	w2, #0x1
000000000061d708	bl	__ZN5ccSet6SetMemEib
000000000061d70c	mov	x0, sp
000000000061d710	mov	w1, #-0x1
000000000061d714	bl	__ZN5ccSetC1Ei
000000000061d718	add	x5, sp, #0x58
000000000061d71c	mov	x6, sp
000000000061d720	mov	x0, x19
000000000061d724	mov	w1, #0x3
000000000061d728	mov	w2, #0x270f
000000000061d72c	mov	w3, #0x1
000000000061d730	mov	w4, #0x270f
000000000061d734	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061d738	mov	x0, sp
000000000061d73c	bl	__ZN5ccSetD1Ev
000000000061d740	add	x0, sp, #0x58
000000000061d744	bl	__ZN5ccSetD1Ev
000000000061d748	ldp	x29, x30, [sp, #0xc0]
000000000061d74c	ldp	x20, x19, [sp, #0xb0]
000000000061d750	add	sp, sp, #0xd0
000000000061d754	ret
000000000061d758	mov	x19, x0
000000000061d75c	mov	x0, sp
000000000061d760	bl	__ZN5ccSetD1Ev
000000000061d764	b	0x61d770
000000000061d768	b	0x61d76c
000000000061d76c	mov	x19, x0
000000000061d770	add	x0, sp, #0x58
000000000061d774	bl	__ZN5ccSetD1Ev
000000000061d778	mov	x0, x19
000000000061d77c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetHeterocycleWithAtLeastOneP(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup29GetHeterocycleWithAtLeastOnePEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000061e084	sub	sp, sp, #0xd0
000000000061e088	stp	x20, x19, [sp, #0xb0]
000000000061e08c	stp	x29, x30, [sp, #0xc0]
000000000061e090	add	x29, sp, #0xc0
000000000061e094	mov	x19, x0
000000000061e098	add	x0, sp, #0x58
000000000061e09c	mov	w1, #-0x1
000000000061e0a0	bl	__ZN5ccSetC1Ei
000000000061e0a4	add	x0, sp, #0x58
000000000061e0a8	mov	w1, #0xf
000000000061e0ac	mov	w2, #0x1
000000000061e0b0	bl	__ZN5ccSet6SetMemEib
000000000061e0b4	mov	x0, sp
000000000061e0b8	mov	w1, #-0x1
000000000061e0bc	bl	__ZN5ccSetC1Ei
000000000061e0c0	add	x5, sp, #0x58
000000000061e0c4	mov	x6, sp
000000000061e0c8	mov	x0, x19
000000000061e0cc	mov	w1, #0x3
000000000061e0d0	mov	w2, #0x270f
000000000061e0d4	mov	w3, #0x1
000000000061e0d8	mov	w4, #0x270f
000000000061e0dc	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061e0e0	mov	x0, sp
000000000061e0e4	bl	__ZN5ccSetD1Ev
000000000061e0e8	add	x0, sp, #0x58
000000000061e0ec	bl	__ZN5ccSetD1Ev
000000000061e0f0	ldp	x29, x30, [sp, #0xc0]
000000000061e0f4	ldp	x20, x19, [sp, #0xb0]
000000000061e0f8	add	sp, sp, #0xd0
000000000061e0fc	ret
000000000061e100	mov	x19, x0
000000000061e104	mov	x0, sp
000000000061e108	bl	__ZN5ccSetD1Ev
000000000061e10c	b	0x61e118
000000000061e110	b	0x61e114
000000000061e114	mov	x19, x0
000000000061e118	add	x0, sp, #0x58
000000000061e11c	bl	__ZN5ccSetD1Ev
000000000061e120	mov	x0, x19
000000000061e124	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetHeterocycleWithAtLeastOneSe(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup30GetHeterocycleWithAtLeastOneSeEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000061e128	sub	sp, sp, #0xd0
000000000061e12c	stp	x20, x19, [sp, #0xb0]
000000000061e130	stp	x29, x30, [sp, #0xc0]
000000000061e134	add	x29, sp, #0xc0
000000000061e138	mov	x19, x0
000000000061e13c	add	x0, sp, #0x58
000000000061e140	mov	w1, #-0x1
000000000061e144	bl	__ZN5ccSetC1Ei
000000000061e148	add	x0, sp, #0x58
000000000061e14c	mov	w1, #0x22
000000000061e150	mov	w2, #0x1
000000000061e154	bl	__ZN5ccSet6SetMemEib
000000000061e158	mov	x0, sp
000000000061e15c	mov	w1, #-0x1
000000000061e160	bl	__ZN5ccSetC1Ei
000000000061e164	add	x5, sp, #0x58
000000000061e168	mov	x6, sp
000000000061e16c	mov	x0, x19
000000000061e170	mov	w1, #0x3
000000000061e174	mov	w2, #0x270f
000000000061e178	mov	w3, #0x1
000000000061e17c	mov	w4, #0x270f
000000000061e180	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061e184	mov	x0, sp
000000000061e188	bl	__ZN5ccSetD1Ev
000000000061e18c	add	x0, sp, #0x58
000000000061e190	bl	__ZN5ccSetD1Ev
000000000061e194	ldp	x29, x30, [sp, #0xc0]
000000000061e198	ldp	x20, x19, [sp, #0xb0]
000000000061e19c	add	sp, sp, #0xd0
000000000061e1a0	ret
000000000061e1a4	mov	x19, x0
000000000061e1a8	mov	x0, sp
000000000061e1ac	bl	__ZN5ccSetD1Ev
000000000061e1b0	b	0x61e1bc
000000000061e1b4	b	0x61e1b8
000000000061e1b8	mov	x19, x0
000000000061e1bc	add	x0, sp, #0x58
000000000061e1c0	bl	__ZN5ccSetD1Ev
000000000061e1c4	mov	x0, x19
000000000061e1c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetHeterocycleWithAtLeastOneTe(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup30GetHeterocycleWithAtLeastOneTeEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000061e1cc	sub	sp, sp, #0xd0
000000000061e1d0	stp	x20, x19, [sp, #0xb0]
000000000061e1d4	stp	x29, x30, [sp, #0xc0]
000000000061e1d8	add	x29, sp, #0xc0
000000000061e1dc	mov	x19, x0
000000000061e1e0	add	x0, sp, #0x58
000000000061e1e4	mov	w1, #-0x1
000000000061e1e8	bl	__ZN5ccSetC1Ei
000000000061e1ec	add	x0, sp, #0x58
000000000061e1f0	mov	w1, #0x34
000000000061e1f4	mov	w2, #0x1
000000000061e1f8	bl	__ZN5ccSet6SetMemEib
000000000061e1fc	mov	x0, sp
000000000061e200	mov	w1, #-0x1
000000000061e204	bl	__ZN5ccSetC1Ei
000000000061e208	add	x5, sp, #0x58
000000000061e20c	mov	x6, sp
000000000061e210	mov	x0, x19
000000000061e214	mov	w1, #0x3
000000000061e218	mov	w2, #0x270f
000000000061e21c	mov	w3, #0x1
000000000061e220	mov	w4, #0x270f
000000000061e224	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061e228	mov	x0, sp
000000000061e22c	bl	__ZN5ccSetD1Ev
000000000061e230	add	x0, sp, #0x58
000000000061e234	bl	__ZN5ccSetD1Ev
000000000061e238	ldp	x29, x30, [sp, #0xc0]
000000000061e23c	ldp	x20, x19, [sp, #0xb0]
000000000061e240	add	sp, sp, #0xd0
000000000061e244	ret
000000000061e248	mov	x19, x0
000000000061e24c	mov	x0, sp
000000000061e250	bl	__ZN5ccSetD1Ev
000000000061e254	b	0x61e260
000000000061e258	b	0x61e25c
000000000061e25c	mov	x19, x0
000000000061e260	add	x0, sp, #0x58
000000000061e264	bl	__ZN5ccSetD1Ev
000000000061e268	mov	x0, x19
000000000061e26c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetHeptaHeterocycleWithAtLeastOneN(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup34GetHeptaHeterocycleWithAtLeastOneNEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000061e2f0	sub	sp, sp, #0xd0
000000000061e2f4	stp	x20, x19, [sp, #0xb0]
000000000061e2f8	stp	x29, x30, [sp, #0xc0]
000000000061e2fc	add	x29, sp, #0xc0
000000000061e300	mov	x19, x0
000000000061e304	add	x0, sp, #0x58
000000000061e308	mov	w1, #-0x1
000000000061e30c	bl	__ZN5ccSetC1Ei
000000000061e310	add	x0, sp, #0x58
000000000061e314	mov	w1, #0x7
000000000061e318	mov	w2, #0x1
000000000061e31c	bl	__ZN5ccSet6SetMemEib
000000000061e320	mov	x0, sp
000000000061e324	mov	w1, #-0x1
000000000061e328	bl	__ZN5ccSetC1Ei
000000000061e32c	add	x5, sp, #0x58
000000000061e330	mov	x6, sp
000000000061e334	mov	x0, x19
000000000061e338	mov	w1, #0x7
000000000061e33c	mov	w2, #0x270f
000000000061e340	mov	w3, #0x1
000000000061e344	mov	w4, #0x270f
000000000061e348	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061e34c	mov	x0, sp
000000000061e350	bl	__ZN5ccSetD1Ev
000000000061e354	add	x0, sp, #0x58
000000000061e358	bl	__ZN5ccSetD1Ev
000000000061e35c	ldp	x29, x30, [sp, #0xc0]
000000000061e360	ldp	x20, x19, [sp, #0xb0]
000000000061e364	add	sp, sp, #0xd0
000000000061e368	ret
000000000061e36c	mov	x19, x0
000000000061e370	mov	x0, sp
000000000061e374	bl	__ZN5ccSetD1Ev
000000000061e378	b	0x61e384
000000000061e37c	b	0x61e380
000000000061e380	mov	x19, x0
000000000061e384	add	x0, sp, #0x58
000000000061e388	bl	__ZN5ccSetD1Ev
000000000061e38c	mov	x0, x19
000000000061e390	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetTriOrTetraHeterocycleWithAtLeastOneN(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup39GetTriOrTetraHeterocycleWithAtLeastOneNEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000061e394	sub	sp, sp, #0xd0
000000000061e398	stp	x20, x19, [sp, #0xb0]
000000000061e39c	stp	x29, x30, [sp, #0xc0]
000000000061e3a0	add	x29, sp, #0xc0
000000000061e3a4	mov	x19, x0
000000000061e3a8	add	x0, sp, #0x58
000000000061e3ac	mov	w1, #-0x1
000000000061e3b0	bl	__ZN5ccSetC1Ei
000000000061e3b4	add	x0, sp, #0x58
000000000061e3b8	mov	w1, #0x7
000000000061e3bc	mov	w2, #0x1
000000000061e3c0	bl	__ZN5ccSet6SetMemEib
000000000061e3c4	mov	x0, sp
000000000061e3c8	mov	w1, #-0x1
000000000061e3cc	bl	__ZN5ccSetC1Ei
000000000061e3d0	add	x5, sp, #0x58
000000000061e3d4	mov	x6, sp
000000000061e3d8	mov	x0, x19
000000000061e3dc	mov	w1, #0x3
000000000061e3e0	mov	w2, #0x4
000000000061e3e4	mov	w3, #0x1
000000000061e3e8	mov	w4, #0x4
000000000061e3ec	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061e3f0	mov	x0, sp
000000000061e3f4	bl	__ZN5ccSetD1Ev
000000000061e3f8	add	x0, sp, #0x58
000000000061e3fc	bl	__ZN5ccSetD1Ev
000000000061e400	ldp	x29, x30, [sp, #0xc0]
000000000061e404	ldp	x20, x19, [sp, #0xb0]
000000000061e408	add	sp, sp, #0xd0
000000000061e40c	ret
000000000061e410	mov	x19, x0
000000000061e414	mov	x0, sp
000000000061e418	bl	__ZN5ccSetD1Ev
000000000061e41c	b	0x61e428
000000000061e420	b	0x61e424
000000000061e424	mov	x19, x0
000000000061e428	add	x0, sp, #0x58
000000000061e42c	bl	__ZN5ccSetD1Ev
000000000061e430	mov	x0, x19
000000000061e434	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetHexaHeterocycleWithOneNAndADifferentHeteroatom(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup49GetHexaHeterocycleWithOneNAndADifferentHeteroatomEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000061e6a4	sub	sp, sp, #0xd0
000000000061e6a8	stp	x20, x19, [sp, #0xb0]
000000000061e6ac	stp	x29, x30, [sp, #0xc0]
000000000061e6b0	add	x29, sp, #0xc0
000000000061e6b4	mov	x19, x0
000000000061e6b8	add	x0, sp, #0x58
000000000061e6bc	mov	w1, #-0x1
000000000061e6c0	bl	__ZN5ccSetC1Ei
000000000061e6c4	add	x0, sp, #0x58
000000000061e6c8	mov	w1, #0x7
000000000061e6cc	mov	w2, #0x1
000000000061e6d0	bl	__ZN5ccSet6SetMemEib
000000000061e6d4	mov	x0, sp
000000000061e6d8	mov	w1, #-0x1
000000000061e6dc	bl	__ZN5ccSetC1Ei
000000000061e6e0	add	x5, sp, #0x58
000000000061e6e4	mov	x6, sp
000000000061e6e8	mov	x0, x19
000000000061e6ec	mov	w1, #0x6
000000000061e6f0	mov	w2, #0x6
000000000061e6f4	mov	w3, #0x2
000000000061e6f8	mov	w4, #0x270f
000000000061e6fc	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061e700	mov	x0, sp
000000000061e704	bl	__ZN5ccSetD1Ev
000000000061e708	add	x0, sp, #0x58
000000000061e70c	bl	__ZN5ccSetD1Ev
000000000061e710	ldp	x29, x30, [sp, #0xc0]
000000000061e714	ldp	x20, x19, [sp, #0xb0]
000000000061e718	add	sp, sp, #0xd0
000000000061e71c	ret
000000000061e720	mov	x19, x0
000000000061e724	mov	x0, sp
000000000061e728	bl	__ZN5ccSetD1Ev
000000000061e72c	b	0x61e738
000000000061e730	b	0x61e734
000000000061e734	mov	x19, x0
000000000061e738	add	x0, sp, #0x58
000000000061e73c	bl	__ZN5ccSetD1Ev
000000000061e740	mov	x0, x19
000000000061e744	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetPentaHeterocycleWithOneNAndADifferentHeteroatom(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup50GetPentaHeterocycleWithOneNAndADifferentHeteroatomEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000061e748	sub	sp, sp, #0xd0
000000000061e74c	stp	x20, x19, [sp, #0xb0]
000000000061e750	stp	x29, x30, [sp, #0xc0]
000000000061e754	add	x29, sp, #0xc0
000000000061e758	mov	x19, x0
000000000061e75c	add	x0, sp, #0x58
000000000061e760	mov	w1, #-0x1
000000000061e764	bl	__ZN5ccSetC1Ei
000000000061e768	add	x0, sp, #0x58
000000000061e76c	mov	w1, #0x7
000000000061e770	mov	w2, #0x1
000000000061e774	bl	__ZN5ccSet6SetMemEib
000000000061e778	mov	x0, sp
000000000061e77c	mov	w1, #-0x1
000000000061e780	bl	__ZN5ccSetC1Ei
000000000061e784	add	x5, sp, #0x58
000000000061e788	mov	x6, sp
000000000061e78c	mov	x0, x19
000000000061e790	mov	w1, #0x5
000000000061e794	mov	w2, #0x5
000000000061e798	mov	w3, #0x2
000000000061e79c	mov	w4, #0x270f
000000000061e7a0	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061e7a4	mov	x0, sp
000000000061e7a8	bl	__ZN5ccSetD1Ev
000000000061e7ac	add	x0, sp, #0x58
000000000061e7b0	bl	__ZN5ccSetD1Ev
000000000061e7b4	ldp	x29, x30, [sp, #0xc0]
000000000061e7b8	ldp	x20, x19, [sp, #0xb0]
000000000061e7bc	add	sp, sp, #0xd0
000000000061e7c0	ret
000000000061e7c4	mov	x19, x0
000000000061e7c8	mov	x0, sp
000000000061e7cc	bl	__ZN5ccSetD1Ev
000000000061e7d0	b	0x61e7dc
000000000061e7d4	b	0x61e7d8
000000000061e7d8	mov	x19, x0
000000000061e7dc	add	x0, sp, #0x58
000000000061e7e0	bl	__ZN5ccSetD1Ev
000000000061e7e4	mov	x0, x19
000000000061e7e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetHexaHeterocycleWithAtLeastThreeHeteroatomsAndAtLeastOneN(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup59GetHexaHeterocycleWithAtLeastThreeHeteroatomsAndAtLeastOneNEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000061e8a0	sub	sp, sp, #0xd0
000000000061e8a4	stp	x20, x19, [sp, #0xb0]
000000000061e8a8	stp	x29, x30, [sp, #0xc0]
000000000061e8ac	add	x29, sp, #0xc0
000000000061e8b0	mov	x19, x0
000000000061e8b4	add	x0, sp, #0x58
000000000061e8b8	mov	w1, #-0x1
000000000061e8bc	bl	__ZN5ccSetC1Ei
000000000061e8c0	add	x0, sp, #0x58
000000000061e8c4	mov	w1, #0x7
000000000061e8c8	mov	w2, #0x1
000000000061e8cc	bl	__ZN5ccSet6SetMemEib
000000000061e8d0	mov	x0, sp
000000000061e8d4	mov	w1, #-0x1
000000000061e8d8	bl	__ZN5ccSetC1Ei
000000000061e8dc	add	x5, sp, #0x58
000000000061e8e0	mov	x6, sp
000000000061e8e4	mov	x0, x19
000000000061e8e8	mov	w1, #0x6
000000000061e8ec	mov	w2, #0x6
000000000061e8f0	mov	w3, #0x3
000000000061e8f4	mov	w4, #0x270f
000000000061e8f8	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061e8fc	mov	x0, sp
000000000061e900	bl	__ZN5ccSetD1Ev
000000000061e904	add	x0, sp, #0x58
000000000061e908	bl	__ZN5ccSetD1Ev
000000000061e90c	ldp	x29, x30, [sp, #0xc0]
000000000061e910	ldp	x20, x19, [sp, #0xb0]
000000000061e914	add	sp, sp, #0xd0
000000000061e918	ret
000000000061e91c	mov	x19, x0
000000000061e920	mov	x0, sp
000000000061e924	bl	__ZN5ccSetD1Ev
000000000061e928	b	0x61e934
000000000061e92c	b	0x61e930
000000000061e930	mov	x19, x0
000000000061e934	add	x0, sp, #0x58
000000000061e938	bl	__ZN5ccSetD1Ev
000000000061e93c	mov	x0, x19
000000000061e940	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetPentaHeterocycleWithAtLeastThreeHeteroatomsAndAtLeastOneN(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup60GetPentaHeterocycleWithAtLeastThreeHeteroatomsAndAtLeastOneNEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000061e944	sub	sp, sp, #0xd0
000000000061e948	stp	x20, x19, [sp, #0xb0]
000000000061e94c	stp	x29, x30, [sp, #0xc0]
000000000061e950	add	x29, sp, #0xc0
000000000061e954	mov	x19, x0
000000000061e958	add	x0, sp, #0x58
000000000061e95c	mov	w1, #-0x1
000000000061e960	bl	__ZN5ccSetC1Ei
000000000061e964	add	x0, sp, #0x58
000000000061e968	mov	w1, #0x7
000000000061e96c	mov	w2, #0x1
000000000061e970	bl	__ZN5ccSet6SetMemEib
000000000061e974	mov	x0, sp
000000000061e978	mov	w1, #-0x1
000000000061e97c	bl	__ZN5ccSetC1Ei
000000000061e980	add	x5, sp, #0x58
000000000061e984	mov	x6, sp
000000000061e988	mov	x0, x19
000000000061e98c	mov	w1, #0x5
000000000061e990	mov	w2, #0x5
000000000061e994	mov	w3, #0x3
000000000061e998	mov	w4, #0x270f
000000000061e99c	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061e9a0	mov	x0, sp
000000000061e9a4	bl	__ZN5ccSetD1Ev
000000000061e9a8	add	x0, sp, #0x58
000000000061e9ac	bl	__ZN5ccSetD1Ev
000000000061e9b0	ldp	x29, x30, [sp, #0xc0]
000000000061e9b4	ldp	x20, x19, [sp, #0xb0]
000000000061e9b8	add	sp, sp, #0xd0
000000000061e9bc	ret
000000000061e9c0	mov	x19, x0
000000000061e9c4	mov	x0, sp
000000000061e9c8	bl	__ZN5ccSetD1Ev
000000000061e9cc	b	0x61e9d8
000000000061e9d0	b	0x61e9d4
000000000061e9d4	mov	x19, x0
000000000061e9d8	add	x0, sp, #0x58
000000000061e9dc	bl	__ZN5ccSetD1Ev
000000000061e9e0	mov	x0, x19
000000000061e9e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::GetHeterocycleWithHalogenAndNoN(SNQueryGroup*)`

- **符号原名**：`__ZN12SNQueryGroup31GetHeterocycleWithHalogenAndNoNEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
000000000061e270	sub	sp, sp, #0x80
000000000061e274	stp	x20, x19, [sp, #0x60]
000000000061e278	stp	x29, x30, [sp, #0x70]
000000000061e27c	add	x29, sp, #0x70
000000000061e280	mov	x19, x0
000000000061e284	add	x0, sp, #0x8
000000000061e288	mov	w1, #-0x1
000000000061e28c	bl	__ZN5ccSetC1Ei
000000000061e290	add	x0, sp, #0x8
000000000061e294	mov	w1, #0x7
000000000061e298	mov	w2, #0x1
000000000061e29c	bl	__ZN5ccSet6SetMemEib
000000000061e2a0	bl	__Z13GetHalogenSetv
000000000061e2a4	mov	x5, x0
000000000061e2a8	add	x6, sp, #0x8
000000000061e2ac	mov	x0, x19
000000000061e2b0	mov	w1, #0x3
000000000061e2b4	mov	w2, #0x270f
000000000061e2b8	mov	w3, #0x1
000000000061e2bc	mov	w4, #0x270f
000000000061e2c0	bl	__ZN12SNQueryGroup14GetHeterocycleEPS_iiiiRK5ccSetS3_
000000000061e2c4	add	x0, sp, #0x8
000000000061e2c8	bl	__ZN5ccSetD1Ev
000000000061e2cc	ldp	x29, x30, [sp, #0x70]
000000000061e2d0	ldp	x20, x19, [sp, #0x60]
000000000061e2d4	add	sp, sp, #0x80
000000000061e2d8	ret
000000000061e2dc	mov	x19, x0
000000000061e2e0	add	x0, sp, #0x8
000000000061e2e4	bl	__ZN5ccSetD1Ev
000000000061e2e8	mov	x0, x19
000000000061e2ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroup::~SNQueryGroup()`

- **符号原名**：`__ZN12SNQueryGroupD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000061c738	stp	x20, x19, [sp, #-0x20]!
000000000061c73c	stp	x29, x30, [sp, #0x10]
000000000061c740	add	x29, sp, #0x10
000000000061c744	mov	x19, x0
000000000061c748	adrp	x8, 946 ; 0x9ce000
000000000061c74c	add	x8, x8, #0x208
000000000061c750	str	x8, [x0]
000000000061c754	add	x0, x0, #0x760
000000000061c758	bl	__ZN5ccSetD1Ev
000000000061c75c	add	x0, x19, #0x708
000000000061c760	bl	__ZN5ccSetD1Ev
000000000061c764	add	x0, x19, #0x6b0
000000000061c768	bl	__ZN5ccSetD1Ev
000000000061c76c	add	x0, x19, #0x690
000000000061c770	ldr	x1, [x19, #0x698]
000000000061c774	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000061c778	mov	x0, x19
000000000061c77c	ldp	x29, x30, [sp, #0x10]
000000000061c780	ldp	x20, x19, [sp], #0x20
000000000061c784	b	__ZN18SNQueryGroupConfigD2Ev
```

### `SNQueryGroup::~SNQueryGroup()`

- **符号原名**：`__ZN12SNQueryGroupD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000061c78c	stp	x29, x30, [sp, #-0x10]!
000000000061c790	mov	x29, sp
000000000061c794	bl	__ZN12SNQueryGroupD2Ev
000000000061c798	ldp	x29, x30, [sp], #0x10
000000000061c79c	b	0x889280 ; symbol stub for: __ZdlPv
```

