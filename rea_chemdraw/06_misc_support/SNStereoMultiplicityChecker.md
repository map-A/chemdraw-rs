# 类反汇编规范：`SNStereoMultiplicityChecker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNStereoMultiplicityChecker::~SNStereoMultiplicityChecker()` | 14 | Medium |
| `SNStereoMultiplicityChecker::IsMultiplicityForbiddenByStereo()` | 239 | Complex |
| `SNStereoMultiplicityChecker::GetRingGroups(ccSet const&) const` | 36 | Complex |
| `SNStereoMultiplicityChecker::GetChainGroups(ccSet const&) const` | 53 | Complex |
| `SNStereoMultiplicityChecker::FindSymmetricalHydrides(std::__1::vector<ccSet, std::__1::allocator<ccSet>> const&, ccSymmetry const&) const` | 160 | Complex |
| `SNStereoMultiplicityChecker::DoesStereochemistryMatch(std::__1::vector<std::__1::pair<SNParentHydride const*, SNParentHydride const*>, std::__1::allocator<std::__1::pair<SNParentHydride const*, SNParentHydride const*>>> const&, ccSymmetry const&) const` | 181 | Complex |
| `SNStereoMultiplicityChecker::MapAtomOrbitToStereoLabel(SNParentHydride const&, ccSymmetry const&)` | 75 | Complex |
| `SNStereoMultiplicityChecker::MapBondOrbitToStereoLabel(SNParentHydride const&, ccSymmetry const&, ccMolecule const&)` | 100 | Complex |
| `SNStereoMultiplicityChecker::CompletePartialRingGroups(std::__1::vector<ccSet, std::__1::allocator<ccSet>>&) const` | 52 | Complex |
| `SNStereoMultiplicityChecker::FragmentChainGroups(std::__1::vector<ccSet, std::__1::allocator<ccSet>> const&) const` | 164 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNStereoMultiplicityChecker::IsMultiplicityForbiddenByStereo()`

- **符号原名**：`__ZN27SNStereoMultiplicityChecker31IsMultiplicityForbiddenByStereoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：239 行

```asm
000000000033ec80	sub	sp, sp, #0x160
000000000033ec84	stp	x28, x27, [sp, #0x100]
000000000033ec88	stp	x26, x25, [sp, #0x110]
000000000033ec8c	stp	x24, x23, [sp, #0x120]
000000000033ec90	stp	x22, x21, [sp, #0x130]
000000000033ec94	stp	x20, x19, [sp, #0x140]
000000000033ec98	stp	x29, x30, [sp, #0x150]
000000000033ec9c	add	x29, sp, #0x150
000000000033eca0	str	x0, [sp, #0x8]
000000000033eca4	ldr	x8, [x0, #0x10]
000000000033eca8	ldr	x19, [x8, #0x8]
000000000033ecac	str	x8, [sp, #0x18]
000000000033ecb0	cmp	x19, x8
000000000033ecb4	b.eq	0x33ee38
000000000033ecb8	ldr	x8, [sp, #0x8]
000000000033ecbc	add	x9, x8, #0x18
000000000033ecc0	str	x9, [sp, #0x10]
000000000033ecc4	add	x21, x8, #0x30
000000000033ecc8	adrp	x22, 1638 ; 0x9a4000
000000000033eccc	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000033ecd0	add	x20, sp, #0x38
000000000033ecd4	ldr	x23, [x19, #0x10]
000000000033ecd8	ldr	x8, [x23]
000000000033ecdc	ldr	x8, [x8, #0xa8]
000000000033ece0	mov	x0, x23
000000000033ece4	blr	x8
000000000033ece8	ldr	x8, [x0, #0x10]
000000000033ecec	cbnz	x8, 0x33ed08
000000000033ecf0	ldr	x8, [x23]
000000000033ecf4	ldr	x8, [x8, #0xb0]
000000000033ecf8	mov	x0, x23
000000000033ecfc	blr	x8
000000000033ed00	ldr	x8, [x0, #0x10]
000000000033ed04	cbz	x8, 0x33ee28
000000000033ed08	add	x24, x23, #0x308
000000000033ed0c	str	x24, [sp, #0xa0]
000000000033ed10	add	x3, sp, #0xa0
000000000033ed14	add	x4, sp, #0x38
000000000033ed18	ldr	x0, [sp, #0x10]
000000000033ed1c	mov	x1, x24
000000000033ed20	mov	x2, x22
000000000033ed24	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetP15SNParentHydrideEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000033ed28	str	x23, [x0, #0x78]
000000000033ed2c	mov	x0, x24
000000000033ed30	mov	w1, #-0x1
000000000033ed34	bl	__ZNK5ccSet7NextMemEi
000000000033ed38	cmn	w0, #0x1
000000000033ed3c	b.eq	0x33ee28
000000000033ed40	mov	x25, x0
000000000033ed44	str	w25, [sp, #0x38]
000000000033ed48	str	x20, [sp, #0xa0]
000000000033ed4c	add	x1, sp, #0x38
000000000033ed50	add	x3, sp, #0xa0
000000000033ed54	add	x4, sp, #0x88
000000000033ed58	mov	x0, x21
000000000033ed5c	mov	x2, x22
000000000033ed60	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP15SNParentHydrideNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000033ed64	mov	x26, x0
000000000033ed68	ldr	x8, [x0, #0x30]
000000000033ed6c	ldr	x9, [x0, #0x38]!
000000000033ed70	cmp	x8, x9
000000000033ed74	b.eq	0x33ed84
000000000033ed78	str	x23, [x8], #0x8
000000000033ed7c	str	x8, [x26, #0x30]
000000000033ed80	b	0x33ee10
000000000033ed84	add	x27, x26, #0x28
000000000033ed88	ldr	x9, [x27]
000000000033ed8c	sub	x8, x8, x9
000000000033ed90	asr	x28, x8, #3
000000000033ed94	add	x9, x28, #0x1
000000000033ed98	lsr	x10, x9, #61
000000000033ed9c	cbnz	x10, 0x33efac
000000000033eda0	asr	x10, x8, #2
000000000033eda4	cmp	x10, x9
000000000033eda8	csel	x9, x10, x9, hi
000000000033edac	mov	x10, #0x7ffffffffffffff8
000000000033edb0	cmp	x8, x10
000000000033edb4	mov	x8, #0x1fffffffffffffff
000000000033edb8	csel	x1, x9, x8, lo
000000000033edbc	cbz	x1, 0x33edc8
000000000033edc0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP15SNParentHydrideEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000033edc4	b	0x33edcc
000000000033edc8	mov	x0, #0x0
000000000033edcc	add	x9, x0, x28, lsl #3
000000000033edd0	mov	x10, x9
000000000033edd4	str	x23, [x10], #0x8
000000000033edd8	ldp	x11, x8, [x26, #0x28]
000000000033eddc	cmp	x8, x11
000000000033ede0	b.eq	0x33edf8
000000000033ede4	ldr	x12, [x8, #-0x8]!
000000000033ede8	str	x12, [x9, #-0x8]!
000000000033edec	cmp	x8, x11
000000000033edf0	b.ne	0x33ede4
000000000033edf4	ldr	x8, [x27]
000000000033edf8	add	x11, x0, x1, lsl #3
000000000033edfc	stp	x9, x10, [x26, #0x28]
000000000033ee00	str	x11, [x26, #0x38]
000000000033ee04	cbz	x8, 0x33ee10
000000000033ee08	mov	x0, x8
000000000033ee0c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000033ee10	mov	x0, x24
000000000033ee14	mov	x1, x25
000000000033ee18	bl	__ZNK5ccSet7NextMemEi
000000000033ee1c	mov	x25, x0
000000000033ee20	cmn	w0, #0x1
000000000033ee24	b.ne	0x33ed44
000000000033ee28	ldr	x19, [x19, #0x8]
000000000033ee2c	ldr	x8, [sp, #0x18]
000000000033ee30	cmp	x19, x8
000000000033ee34	b.ne	0x33ecd4
000000000033ee38	ldr	x20, [sp, #0x8]
000000000033ee3c	ldr	x8, [x20, #0x28]
000000000033ee40	cbz	x8, 0x33ef84
000000000033ee44	ldr	x0, [x20]
000000000033ee48	mov	w1, #0x0
000000000033ee4c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000033ee50	add	x0, x0, #0x468
000000000033ee54	ldr	x1, [x20, #0x8]
000000000033ee58	add	x8, sp, #0xa0
000000000033ee5c	bl	__ZNK5ccSetanERKS_
000000000033ee60	add	x8, sp, #0x88
000000000033ee64	add	x1, sp, #0xa0
000000000033ee68	mov	x0, x20
000000000033ee6c	bl	__ZNK27SNStereoMultiplicityChecker13GetRingGroupsERK5ccSet
000000000033ee70	add	x8, sp, #0x70
000000000033ee74	add	x1, sp, #0xa0
000000000033ee78	mov	x0, x20
000000000033ee7c	bl	__ZNK27SNStereoMultiplicityChecker14GetChainGroupsERK5ccSet
000000000033ee80	stp	xzr, xzr, [sp, #0x58]
000000000033ee84	str	xzr, [sp, #0x68]
000000000033ee88	ldp	x2, x3, [sp, #0x88]
000000000033ee8c	sub	x8, x3, x2
000000000033ee90	asr	x8, x8, #3
000000000033ee94	mov	x19, #0x8ba3
000000000033ee98	movk	x19, #0xba2e, lsl #16
000000000033ee9c	movk	x19, #0xa2e8, lsl #32
000000000033eea0	movk	x19, #0x2e8b, lsl #48
000000000033eea4	mul	x4, x8, x19
000000000033eea8	add	x0, sp, #0x58
000000000033eeac	mov	x1, #0x0
000000000033eeb0	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS1_EES9_EENS6_IPS1_EES9_T_T0_l
000000000033eeb4	ldr	x1, [sp, #0x60]
000000000033eeb8	ldp	x2, x3, [sp, #0x70]
000000000033eebc	sub	x8, x3, x2
000000000033eec0	asr	x8, x8, #3
000000000033eec4	mul	x4, x8, x19
000000000033eec8	add	x0, sp, #0x58
000000000033eecc	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS1_EES9_EENS6_IPS1_EES9_T_T0_l
000000000033eed0	ldr	x1, [x20]
000000000033eed4	mov	w8, #0x410
000000000033eed8	str	w8, [sp, #0x20]
000000000033eedc	add	x0, sp, #0x38
000000000033eee0	add	x2, sp, #0x20
000000000033eee4	mov	x3, #0x0
000000000033eee8	mov	x4, #0x0
000000000033eeec	mov	w5, #0x0
000000000033eef0	mov	x6, #0x0
000000000033eef4	mov	x7, #0x0
000000000033eef8	bl	__ZN10ccSymmetryC1ERK10ccMoleculeRKjPK5ccSetS7_tPK14ccColoringDataSA_
000000000033eefc	add	x0, sp, #0x38
000000000033ef00	mov	w1, #0x0
000000000033ef04	bl	__ZNK10ccSymmetry8PerceiveEb
000000000033ef08	add	x8, sp, #0x20
000000000033ef0c	add	x1, sp, #0x58
000000000033ef10	add	x2, sp, #0x38
000000000033ef14	mov	x0, x20
000000000033ef18	bl	__ZNK27SNStereoMultiplicityChecker23FindSymmetricalHydridesERKNSt3__16vectorI5ccSetNS0_9allocatorIS2_EEEERK10ccSymmetry
000000000033ef1c	add	x1, sp, #0x20
000000000033ef20	add	x2, sp, #0x38
000000000033ef24	mov	x0, x20
000000000033ef28	bl	__ZNK27SNStereoMultiplicityChecker24DoesStereochemistryMatchERKNSt3__16vectorINS0_4pairIPK15SNParentHydrideS5_EENS0_9allocatorIS6_EEEERK10ccSymmetry
000000000033ef2c	eor	w19, w0, #0x1
000000000033ef30	ldr	x0, [sp, #0x20]
000000000033ef34	cbz	x0, 0x33ef40
000000000033ef38	str	x0, [sp, #0x28]
000000000033ef3c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000033ef40	add	x0, sp, #0x38
000000000033ef44	bl	__ZN10ccSymmetryD1Ev
000000000033ef48	add	x8, sp, #0x58
000000000033ef4c	str	x8, [sp, #0x38]
000000000033ef50	add	x0, sp, #0x38
000000000033ef54	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000033ef58	add	x8, sp, #0x70
000000000033ef5c	str	x8, [sp, #0x38]
000000000033ef60	add	x0, sp, #0x38
000000000033ef64	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000033ef68	add	x8, sp, #0x88
000000000033ef6c	str	x8, [sp, #0x38]
000000000033ef70	add	x0, sp, #0x38
000000000033ef74	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000033ef78	add	x0, sp, #0xa0
000000000033ef7c	bl	__ZN5ccSetD1Ev
000000000033ef80	b	0x33ef88
000000000033ef84	mov	w19, #0x0
000000000033ef88	mov	x0, x19
000000000033ef8c	ldp	x29, x30, [sp, #0x150]
000000000033ef90	ldp	x20, x19, [sp, #0x140]
000000000033ef94	ldp	x22, x21, [sp, #0x130]
000000000033ef98	ldp	x24, x23, [sp, #0x120]
000000000033ef9c	ldp	x26, x25, [sp, #0x110]
000000000033efa0	ldp	x28, x27, [sp, #0x100]
000000000033efa4	add	sp, sp, #0x160
000000000033efa8	ret
000000000033efac	mov	x0, x27
000000000033efb0	bl	__ZNKSt3__16vectorIP15SNParentHydrideNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000033efb4	mov	x19, x0
000000000033efb8	ldr	x0, [sp, #0x20]
000000000033efbc	cbz	x0, 0x33efd4
000000000033efc0	str	x0, [sp, #0x28]
000000000033efc4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000033efc8	b	0x33efd4
000000000033efcc	b	0x33efd0
000000000033efd0	mov	x19, x0
000000000033efd4	add	x0, sp, #0x38
000000000033efd8	bl	__ZN10ccSymmetryD1Ev
000000000033efdc	b	0x33efec
000000000033efe0	b	0x33efe8
000000000033efe4	b	0x33efe8
000000000033efe8	mov	x19, x0
000000000033efec	add	x8, sp, #0x58
000000000033eff0	str	x8, [sp, #0x38]
000000000033eff4	add	x0, sp, #0x38
000000000033eff8	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000033effc	add	x8, sp, #0x70
000000000033f000	str	x8, [sp, #0x38]
000000000033f004	add	x0, sp, #0x38
000000000033f008	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000033f00c	add	x8, sp, #0x88
000000000033f010	str	x8, [sp, #0x38]
000000000033f014	add	x0, sp, #0x38
000000000033f018	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000033f01c	add	x0, sp, #0xa0
000000000033f020	bl	__ZN5ccSetD1Ev
000000000033f024	mov	x0, x19
000000000033f028	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000033f02c	mov	x19, x0
000000000033f030	b	0x33f00c
000000000033f034	mov	x19, x0
000000000033f038	b	0x33f01c
```

### `SNStereoMultiplicityChecker::DoesStereochemistryMatch(std::__1::vector<std::__1::pair<SNParentHydride const*, SNParentHydride const*>, std::__1::allocator<std::__1::pair<SNParentHydride const*, SNParentHydride const*>>> const&, ccSymmetry const&) const`

- **符号原名**：`__ZNK27SNStereoMultiplicityChecker24DoesStereochemistryMatchERKNSt3__16vectorINS0_4pairIPK15SNParentHydrideS5_EENS0_9allocatorIS6_EEEERK10ccSymmetry`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：181 行

```asm
000000000033f420	sub	sp, sp, #0x90
000000000033f424	stp	x26, x25, [sp, #0x40]
000000000033f428	stp	x24, x23, [sp, #0x50]
000000000033f42c	stp	x22, x21, [sp, #0x60]
000000000033f430	stp	x20, x19, [sp, #0x70]
000000000033f434	stp	x29, x30, [sp, #0x80]
000000000033f438	add	x29, sp, #0x80
000000000033f43c	ldp	x21, x22, [x1]
000000000033f440	cmp	x21, x22
000000000033f444	b.eq	0x33f644
000000000033f448	mov	x19, x2
000000000033f44c	mov	x20, x0
000000000033f450	add	x8, sp, #0x20
000000000033f454	add	x23, x8, #0x8
000000000033f458	ldr	x0, [x21]
000000000033f45c	ldr	x8, [x0]
000000000033f460	ldr	x8, [x8, #0xa8]
000000000033f464	blr	x8
000000000033f468	ldr	x8, [x0, #0x10]
000000000033f46c	cbz	x8, 0x33f544
000000000033f470	ldr	x0, [x21]
000000000033f474	add	x8, sp, #0x20
000000000033f478	mov	x1, x19
000000000033f47c	bl	__ZN27SNStereoMultiplicityChecker25MapAtomOrbitToStereoLabelERK15SNParentHydrideRK10ccSymmetry
000000000033f480	ldr	x0, [x21, #0x8]
000000000033f484	add	x8, sp, #0x8
000000000033f488	mov	x1, x19
000000000033f48c	bl	__ZN27SNStereoMultiplicityChecker25MapAtomOrbitToStereoLabelERK15SNParentHydrideRK10ccSymmetry
000000000033f490	ldr	x8, [sp, #0x30]
000000000033f494	ldr	x9, [sp, #0x18]
000000000033f498	cmp	x8, x9
000000000033f49c	b.ne	0x33f64c
000000000033f4a0	ldr	x24, [sp, #0x20]
000000000033f4a4	cmp	x24, x23
000000000033f4a8	b.eq	0x33f52c
000000000033f4ac	ldr	x25, [sp, #0x8]
000000000033f4b0	add	x1, x24, #0x20
000000000033f4b4	add	x2, x25, #0x20
000000000033f4b8	add	x0, sp, #0x38
000000000033f4bc	bl	__ZNKSt3__110__equal_toclB8ue170006INS_4pairIKiNS_3setI13ccCIPAtomTypeNS_4lessIS5_EENS_9allocatorIS5_EEEEEESB_EEbRKT_RKT0_
000000000033f4c0	cbz	w0, 0x33f64c
000000000033f4c4	ldr	x8, [x24, #0x8]
000000000033f4c8	mov	x9, x24
000000000033f4cc	cbz	x8, 0x33f4e0
000000000033f4d0	mov	x24, x8
000000000033f4d4	ldr	x8, [x8]
000000000033f4d8	cbnz	x8, 0x33f4d0
000000000033f4dc	b	0x33f4f4
000000000033f4e0	ldr	x24, [x9, #0x10]
000000000033f4e4	ldr	x8, [x24]
000000000033f4e8	cmp	x8, x9
000000000033f4ec	mov	x9, x24
000000000033f4f0	b.ne	0x33f4e0
000000000033f4f4	ldr	x9, [x25, #0x8]
000000000033f4f8	cbz	x9, 0x33f50c
000000000033f4fc	mov	x8, x9
000000000033f500	ldr	x9, [x9]
000000000033f504	cbnz	x9, 0x33f4fc
000000000033f508	b	0x33f520
000000000033f50c	ldr	x8, [x25, #0x10]
000000000033f510	ldr	x9, [x8]
000000000033f514	cmp	x9, x25
000000000033f518	mov	x25, x8
000000000033f51c	b.ne	0x33f50c
000000000033f520	mov	x25, x8
000000000033f524	cmp	x24, x23
000000000033f528	b.ne	0x33f4b0
000000000033f52c	ldr	x1, [sp, #0x10]
000000000033f530	add	x0, sp, #0x8
000000000033f534	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPAtomTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000033f538	ldr	x1, [sp, #0x28]
000000000033f53c	add	x0, sp, #0x20
000000000033f540	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPAtomTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000033f544	ldr	x0, [x21]
000000000033f548	ldr	x8, [x0]
000000000033f54c	ldr	x8, [x8, #0xb0]
000000000033f550	blr	x8
000000000033f554	ldr	x8, [x0, #0x10]
000000000033f558	cbz	x8, 0x33f638
000000000033f55c	ldr	x0, [x21]
000000000033f560	ldr	x2, [x20]
000000000033f564	add	x8, sp, #0x20
000000000033f568	mov	x1, x19
000000000033f56c	bl	__ZN27SNStereoMultiplicityChecker25MapBondOrbitToStereoLabelERK15SNParentHydrideRK10ccSymmetryRK10ccMolecule
000000000033f570	ldr	x0, [x21, #0x8]
000000000033f574	ldr	x2, [x20]
000000000033f578	add	x8, sp, #0x8
000000000033f57c	mov	x1, x19
000000000033f580	bl	__ZN27SNStereoMultiplicityChecker25MapBondOrbitToStereoLabelERK15SNParentHydrideRK10ccSymmetryRK10ccMolecule
000000000033f584	ldr	x8, [sp, #0x30]
000000000033f588	ldr	x9, [sp, #0x18]
000000000033f58c	cmp	x8, x9
000000000033f590	b.ne	0x33f668
000000000033f594	ldr	x24, [sp, #0x20]
000000000033f598	cmp	x24, x23
000000000033f59c	b.eq	0x33f620
000000000033f5a0	ldr	x25, [sp, #0x8]
000000000033f5a4	add	x1, x24, #0x20
000000000033f5a8	add	x2, x25, #0x20
000000000033f5ac	add	x0, sp, #0x38
000000000033f5b0	bl	__ZNKSt3__110__equal_toclB8ue170006INS_4pairIKiNS_3setI13ccCIPBondTypeNS_4lessIS5_EENS_9allocatorIS5_EEEEEESB_EEbRKT_RKT0_
000000000033f5b4	cbz	w0, 0x33f668
000000000033f5b8	ldr	x8, [x24, #0x8]
000000000033f5bc	mov	x9, x24
000000000033f5c0	cbz	x8, 0x33f5d4
000000000033f5c4	mov	x24, x8
000000000033f5c8	ldr	x8, [x8]
000000000033f5cc	cbnz	x8, 0x33f5c4
000000000033f5d0	b	0x33f5e8
000000000033f5d4	ldr	x24, [x9, #0x10]
000000000033f5d8	ldr	x8, [x24]
000000000033f5dc	cmp	x8, x9
000000000033f5e0	mov	x9, x24
000000000033f5e4	b.ne	0x33f5d4
000000000033f5e8	ldr	x9, [x25, #0x8]
000000000033f5ec	cbz	x9, 0x33f600
000000000033f5f0	mov	x8, x9
000000000033f5f4	ldr	x9, [x9]
000000000033f5f8	cbnz	x9, 0x33f5f0
000000000033f5fc	b	0x33f614
000000000033f600	ldr	x8, [x25, #0x10]
000000000033f604	ldr	x9, [x8]
000000000033f608	cmp	x9, x25
000000000033f60c	mov	x25, x8
000000000033f610	b.ne	0x33f600
000000000033f614	mov	x25, x8
000000000033f618	cmp	x24, x23
000000000033f61c	b.ne	0x33f5a4
000000000033f620	ldr	x1, [sp, #0x10]
000000000033f624	add	x0, sp, #0x8
000000000033f628	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPBondTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000033f62c	ldr	x1, [sp, #0x28]
000000000033f630	add	x0, sp, #0x20
000000000033f634	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPBondTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000033f638	add	x21, x21, #0x10
000000000033f63c	cmp	x21, x22
000000000033f640	b.ne	0x33f458
000000000033f644	mov	w0, #0x1
000000000033f648	b	0x33f684
000000000033f64c	ldr	x1, [sp, #0x10]
000000000033f650	add	x0, sp, #0x8
000000000033f654	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPAtomTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000033f658	ldr	x1, [sp, #0x28]
000000000033f65c	add	x0, sp, #0x20
000000000033f660	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPAtomTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000033f664	b	0x33f680
000000000033f668	ldr	x1, [sp, #0x10]
000000000033f66c	add	x0, sp, #0x8
000000000033f670	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPBondTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000033f674	ldr	x1, [sp, #0x28]
000000000033f678	add	x0, sp, #0x20
000000000033f67c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPBondTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000033f680	mov	w0, #0x0
000000000033f684	ldp	x29, x30, [sp, #0x80]
000000000033f688	ldp	x20, x19, [sp, #0x70]
000000000033f68c	ldp	x22, x21, [sp, #0x60]
000000000033f690	ldp	x24, x23, [sp, #0x50]
000000000033f694	ldp	x26, x25, [sp, #0x40]
000000000033f698	add	sp, sp, #0x90
000000000033f69c	ret
000000000033f6a0	mov	x19, x0
000000000033f6a4	b	0x33f6c0
000000000033f6a8	mov	x19, x0
000000000033f6ac	b	0x33f6e0
000000000033f6b0	mov	x19, x0
000000000033f6b4	ldr	x1, [sp, #0x10]
000000000033f6b8	add	x0, sp, #0x8
000000000033f6bc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPBondTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000033f6c0	ldr	x1, [sp, #0x28]
000000000033f6c4	add	x0, sp, #0x20
000000000033f6c8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPBondTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000033f6cc	b	0x33f6ec
000000000033f6d0	mov	x19, x0
000000000033f6d4	ldr	x1, [sp, #0x10]
000000000033f6d8	add	x0, sp, #0x8
000000000033f6dc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPAtomTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000033f6e0	ldr	x1, [sp, #0x28]
000000000033f6e4	add	x0, sp, #0x20
000000000033f6e8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPAtomTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000033f6ec	mov	x0, x19
000000000033f6f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNStereoMultiplicityChecker::FragmentChainGroups(std::__1::vector<ccSet, std::__1::allocator<ccSet>> const&) const`

- **符号原名**：`__ZNK27SNStereoMultiplicityChecker19FragmentChainGroupsERKNSt3__16vectorI5ccSetNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：164 行

```asm
000000000033fa80	sub	sp, sp, #0x1d0
000000000033fa84	stp	x28, x27, [sp, #0x170]
000000000033fa88	stp	x26, x25, [sp, #0x180]
000000000033fa8c	stp	x24, x23, [sp, #0x190]
000000000033fa90	stp	x22, x21, [sp, #0x1a0]
000000000033fa94	stp	x20, x19, [sp, #0x1b0]
000000000033fa98	stp	x29, x30, [sp, #0x1c0]
000000000033fa9c	add	x29, sp, #0x1c0
000000000033faa0	mov	x19, x8
000000000033faa4	stp	xzr, xzr, [x8]
000000000033faa8	str	xzr, [x8, #0x10]
000000000033faac	ldp	x21, x8, [x1]
000000000033fab0	str	x8, [sp]
000000000033fab4	cmp	x21, x8
000000000033fab8	b.eq	0x33fc7c
000000000033fabc	mov	x20, x0
000000000033fac0	add	x26, x0, #0x38
000000000033fac4	mov	x0, x21
000000000033fac8	mov	w1, #-0x1
000000000033facc	bl	__ZNK5ccSet7NextMemEi
000000000033fad0	mov	x22, x0
000000000033fad4	cmn	w0, #0x1
000000000033fad8	b.eq	0x33fb40
000000000033fadc	str	w22, [sp, #0xb8]
000000000033fae0	ldr	w0, [x21, #0x54]
000000000033fae4	tbz	w0, #0x1f, 0x33faf4
000000000033fae8	mov	x0, x21
000000000033faec	bl	__ZNK5ccSet14CountTotalBitsEv
000000000033faf0	str	w0, [x21, #0x54]
000000000033faf4	cmp	w0, #0x1
000000000033faf8	b.eq	0x33fb3c
000000000033fafc	ldr	x0, [x20]
000000000033fb00	sub	x8, x29, #0xb0
000000000033fb04	add	x1, sp, #0xb8
000000000033fb08	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000033fb0c	sub	x0, x29, #0xb0
000000000033fb10	mov	x1, x21
000000000033fb14	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000033fb18	mov	x23, x0
000000000033fb1c	sub	x0, x29, #0xb0
000000000033fb20	bl	__ZN5ccSetD1Ev
000000000033fb24	cmp	w23, #0x1
000000000033fb28	b.eq	0x33fb3c
000000000033fb2c	mov	x0, x21
000000000033fb30	mov	x1, x22
000000000033fb34	bl	__ZNK5ccSet7NextMemEi
000000000033fb38	b	0x33fad0
000000000033fb3c	ldr	w22, [sp, #0xb8]
000000000033fb40	sub	x0, x29, #0xb0
000000000033fb44	mov	x1, x21
000000000033fb48	bl	__ZN5ccSetC1ERKS_
000000000033fb4c	ldur	w8, [x29, #-0x60]
000000000033fb50	cmn	w8, #0x1
000000000033fb54	b.eq	0x33fc64
000000000033fb58	add	x0, sp, #0xb8
000000000033fb5c	mov	w1, #-0x1
000000000033fb60	bl	__ZN5ccSetC1Ei
000000000033fb64	ldr	x9, [x26]
000000000033fb68	cbz	x9, 0x33fc5c
000000000033fb6c	mov	x8, x26
000000000033fb70	ldr	w10, [x9, #0x20]
000000000033fb74	add	x11, x9, #0x8
000000000033fb78	cmp	w10, w22
000000000033fb7c	csel	x10, x11, x9, lt
000000000033fb80	csel	x8, x8, x9, lt
000000000033fb84	ldr	x9, [x10]
000000000033fb88	cbnz	x9, 0x33fb70
000000000033fb8c	cmp	x8, x26
000000000033fb90	b.eq	0x33fc5c
000000000033fb94	ldr	w9, [x8, #0x20]
000000000033fb98	cmp	w22, w9
000000000033fb9c	b.lt	0x33fc5c
000000000033fba0	ldp	x27, x28, [x8, #0x28]
000000000033fba4	cmp	x27, x28
000000000033fba8	b.eq	0x33fbec
000000000033fbac	mov	w25, #0x0
000000000033fbb0	ldr	x8, [x27]
000000000033fbb4	add	x23, x8, #0x308
000000000033fbb8	sub	x1, x29, #0xb0
000000000033fbbc	mov	x0, x23
000000000033fbc0	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000033fbc4	mov	x24, x0
000000000033fbc8	cmp	w0, w25
000000000033fbcc	b.le	0x33fbe0
000000000033fbd0	add	x0, sp, #0xb8
000000000033fbd4	mov	x1, x23
000000000033fbd8	bl	__ZN5ccSetaSERKS_
000000000033fbdc	mov	x25, x24
000000000033fbe0	add	x27, x27, #0x8
000000000033fbe4	cmp	x27, x28
000000000033fbe8	b.ne	0x33fbb0
000000000033fbec	add	x1, sp, #0xb8
000000000033fbf0	mov	x0, x19
000000000033fbf4	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000033fbf8	sub	x0, x29, #0xb0
000000000033fbfc	add	x1, sp, #0xb8
000000000033fc00	bl	__ZN5ccSetmIERKS_
000000000033fc04	ldur	w8, [x29, #-0x60]
000000000033fc08	cmn	w8, #0x1
000000000033fc0c	b.eq	0x33fc50
000000000033fc10	ldr	x0, [x20]
000000000033fc14	add	x8, sp, #0x8
000000000033fc18	add	x1, sp, #0xb8
000000000033fc1c	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
000000000033fc20	add	x8, sp, #0x60
000000000033fc24	add	x0, sp, #0x8
000000000033fc28	sub	x1, x29, #0xb0
000000000033fc2c	bl	__ZNK5ccSetanERKS_
000000000033fc30	add	x0, sp, #0x60
000000000033fc34	mov	w1, #-0x1
000000000033fc38	bl	__ZNK5ccSet7NextMemEi
000000000033fc3c	mov	x22, x0
000000000033fc40	add	x0, sp, #0x60
000000000033fc44	bl	__ZN5ccSetD1Ev
000000000033fc48	add	x0, sp, #0x8
000000000033fc4c	bl	__ZN5ccSetD1Ev
000000000033fc50	add	x0, sp, #0xb8
000000000033fc54	bl	__ZN5ccSetD1Ev
000000000033fc58	b	0x33fb4c
000000000033fc5c	add	x0, sp, #0xb8
000000000033fc60	bl	__ZN5ccSetD1Ev
000000000033fc64	sub	x0, x29, #0xb0
000000000033fc68	bl	__ZN5ccSetD1Ev
000000000033fc6c	add	x21, x21, #0x58
000000000033fc70	ldr	x8, [sp]
000000000033fc74	cmp	x21, x8
000000000033fc78	b.ne	0x33fac4
000000000033fc7c	ldp	x29, x30, [sp, #0x1c0]
000000000033fc80	ldp	x20, x19, [sp, #0x1b0]
000000000033fc84	ldp	x22, x21, [sp, #0x1a0]
000000000033fc88	ldp	x24, x23, [sp, #0x190]
000000000033fc8c	ldp	x26, x25, [sp, #0x180]
000000000033fc90	ldp	x28, x27, [sp, #0x170]
000000000033fc94	add	sp, sp, #0x1d0
000000000033fc98	ret
000000000033fc9c	b	0x33fcdc
000000000033fca0	b	0x33fcdc
000000000033fca4	b	0x33fcdc
000000000033fca8	mov	x20, x0
000000000033fcac	add	x0, sp, #0x60
000000000033fcb0	bl	__ZN5ccSetD1Ev
000000000033fcb4	b	0x33fcbc
000000000033fcb8	mov	x20, x0
000000000033fcbc	add	x0, sp, #0x8
000000000033fcc0	bl	__ZN5ccSetD1Ev
000000000033fcc4	b	0x33fcec
000000000033fcc8	b	0x33fce8
000000000033fccc	b	0x33fcd4
000000000033fcd0	b	0x33fcdc
000000000033fcd4	mov	x20, x0
000000000033fcd8	b	0x33fcf4
000000000033fcdc	mov	x20, x0
000000000033fce0	b	0x33fcfc
000000000033fce4	b	0x33fce8
000000000033fce8	mov	x20, x0
000000000033fcec	add	x0, sp, #0xb8
000000000033fcf0	bl	__ZN5ccSetD1Ev
000000000033fcf4	sub	x0, x29, #0xb0
000000000033fcf8	bl	__ZN5ccSetD1Ev
000000000033fcfc	stur	x19, [x29, #-0xb0]
000000000033fd00	sub	x0, x29, #0xb0
000000000033fd04	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000033fd08	mov	x0, x20
000000000033fd0c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNStereoMultiplicityChecker::FindSymmetricalHydrides(std::__1::vector<ccSet, std::__1::allocator<ccSet>> const&, ccSymmetry const&) const`

- **符号原名**：`__ZNK27SNStereoMultiplicityChecker23FindSymmetricalHydridesERKNSt3__16vectorI5ccSetNS0_9allocatorIS2_EEEERK10ccSymmetry`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：160 行

```asm
000000000033f1a0	sub	sp, sp, #0xd0
000000000033f1a4	stp	x28, x27, [sp, #0x70]
000000000033f1a8	stp	x26, x25, [sp, #0x80]
000000000033f1ac	stp	x24, x23, [sp, #0x90]
000000000033f1b0	stp	x22, x21, [sp, #0xa0]
000000000033f1b4	stp	x20, x19, [sp, #0xb0]
000000000033f1b8	stp	x29, x30, [sp, #0xc0]
000000000033f1bc	add	x29, sp, #0xc0
000000000033f1c0	str	x0, [sp]
000000000033f1c4	mov	x19, x8
000000000033f1c8	stp	xzr, xzr, [x8]
000000000033f1cc	str	xzr, [x8, #0x10]
000000000033f1d0	ldp	x24, x8, [x1]
000000000033f1d4	cmp	x24, x8
000000000033f1d8	b.eq	0x33f3a8
000000000033f1dc	mov	x20, x2
000000000033f1e0	mov	x21, x1
000000000033f1e4	ldr	x8, [sp]
000000000033f1e8	add	x23, x8, #0x18
000000000033f1ec	add	x28, x8, #0x20
000000000033f1f0	add	x8, x19, #0x10
000000000033f1f4	str	x8, [sp, #0x8]
000000000033f1f8	ldr	x8, [sp]
000000000033f1fc	ldr	x0, [x8]
000000000033f200	ldr	x8, [x0]
000000000033f204	ldr	x8, [x8, #0x130]
000000000033f208	blr	x8
000000000033f20c	mov	x1, x0
000000000033f210	add	x0, sp, #0x18
000000000033f214	bl	__ZN5ccSetC1Ei
000000000033f218	mov	x0, x24
000000000033f21c	mov	w1, #-0x1
000000000033f220	bl	__ZNK5ccSet7NextMemEi
000000000033f224	mov	x26, x0
000000000033f228	cmn	w0, #0x1
000000000033f22c	b.eq	0x33f258
000000000033f230	mov	x0, x20
000000000033f234	mov	x1, x26
000000000033f238	bl	__ZNK10ccSymmetry17AtomsEquivalentToEi
000000000033f23c	mov	x1, x0
000000000033f240	add	x0, sp, #0x18
000000000033f244	bl	__ZN5ccSetpLERKS_
000000000033f248	mov	x0, x24
000000000033f24c	mov	x1, x26
000000000033f250	bl	__ZNK5ccSet7NextMemEi
000000000033f254	b	0x33f224
000000000033f258	add	x0, sp, #0x18
000000000033f25c	mov	x1, x24
000000000033f260	bl	__ZN5ccSetmIERKS_
000000000033f264	add	x9, x24, #0x58
000000000033f268	ldr	x8, [x21, #0x8]
000000000033f26c	mov	x26, x9
000000000033f270	str	x9, [sp, #0x10]
000000000033f274	cmp	x9, x8
000000000033f278	b.eq	0x33f38c
000000000033f27c	add	x0, sp, #0x18
000000000033f280	mov	x1, x26
000000000033f284	bl	__ZNK5ccSet8ContainsERKS_
000000000033f288	cbz	w0, 0x33f37c
000000000033f28c	mov	x0, x23
000000000033f290	mov	x1, x24
000000000033f294	bl	__ZNKSt3__16__treeINS_12__value_typeI5ccSetP15SNParentHydrideEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE4findIS2_EENS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEERKT_
000000000033f298	mov	x27, x0
000000000033f29c	mov	x0, x23
000000000033f2a0	mov	x1, x26
000000000033f2a4	bl	__ZNKSt3__16__treeINS_12__value_typeI5ccSetP15SNParentHydrideEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE4findIS2_EENS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEERKT_
000000000033f2a8	cmp	x28, x27
000000000033f2ac	b.eq	0x33f37c
000000000033f2b0	cmp	x28, x0
000000000033f2b4	b.eq	0x33f37c
000000000033f2b8	ldr	x25, [x27, #0x78]
000000000033f2bc	ldr	x27, [x0, #0x78]
000000000033f2c0	ldp	x9, x8, [x19, #0x8]
000000000033f2c4	cmp	x9, x8
000000000033f2c8	b.hs	0x33f2dc
000000000033f2cc	stp	x25, x27, [x9]
000000000033f2d0	add	x8, x9, #0x10
000000000033f2d4	str	x8, [x19, #0x8]
000000000033f2d8	b	0x33f37c
000000000033f2dc	ldr	x10, [x19]
000000000033f2e0	sub	x9, x9, x10
000000000033f2e4	asr	x22, x9, #4
000000000033f2e8	add	x9, x22, #0x1
000000000033f2ec	lsr	x11, x9, #60
000000000033f2f0	cbnz	x11, 0x33f3c8
000000000033f2f4	sub	x8, x8, x10
000000000033f2f8	asr	x10, x8, #3
000000000033f2fc	cmp	x10, x9
000000000033f300	csel	x9, x10, x9, hi
000000000033f304	mov	x10, #0x7ffffffffffffff0
000000000033f308	cmp	x8, x10
000000000033f30c	mov	x8, #0xfffffffffffffff
000000000033f310	csel	x1, x9, x8, lo
000000000033f314	cbz	x1, 0x33f324
000000000033f318	ldr	x0, [sp, #0x8]
000000000033f31c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIPK15SNParentHydrideS5_EEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000033f320	b	0x33f328
000000000033f324	mov	x0, #0x0
000000000033f328	add	x9, x0, x22, lsl #4
000000000033f32c	stp	x25, x27, [x9]
000000000033f330	ldp	x11, x8, [x19]
000000000033f334	mov	x10, x9
000000000033f338	cmp	x8, x11
000000000033f33c	b.eq	0x33f360
000000000033f340	ldur	q0, [x8, #-0x10]
000000000033f344	stur	q0, [x10, #-0x10]
000000000033f348	sub	x10, x10, #0x10
000000000033f34c	sub	x12, x8, #0x10
000000000033f350	mov	x8, x12
000000000033f354	cmp	x12, x11
000000000033f358	b.ne	0x33f340
000000000033f35c	ldr	x8, [x19]
000000000033f360	add	x11, x0, x1, lsl #4
000000000033f364	add	x9, x9, #0x10
000000000033f368	stp	x10, x9, [x19]
000000000033f36c	str	x11, [x19, #0x10]
000000000033f370	cbz	x8, 0x33f37c
000000000033f374	mov	x0, x8
000000000033f378	bl	0x889280 ; symbol stub for: __ZdlPv
000000000033f37c	add	x26, x26, #0x58
000000000033f380	ldr	x8, [x21, #0x8]
000000000033f384	cmp	x26, x8
000000000033f388	b.ne	0x33f27c
000000000033f38c	add	x0, sp, #0x18
000000000033f390	bl	__ZN5ccSetD1Ev
000000000033f394	ldr	x8, [x21, #0x8]
000000000033f398	ldr	x9, [sp, #0x10]
000000000033f39c	mov	x24, x9
000000000033f3a0	cmp	x9, x8
000000000033f3a4	b.ne	0x33f1f8
000000000033f3a8	ldp	x29, x30, [sp, #0xc0]
000000000033f3ac	ldp	x20, x19, [sp, #0xb0]
000000000033f3b0	ldp	x22, x21, [sp, #0xa0]
000000000033f3b4	ldp	x24, x23, [sp, #0x90]
000000000033f3b8	ldp	x26, x25, [sp, #0x80]
000000000033f3bc	ldp	x28, x27, [sp, #0x70]
000000000033f3c0	add	sp, sp, #0xd0
000000000033f3c4	ret
000000000033f3c8	mov	x0, x19
000000000033f3cc	bl	__ZNKSt3__16vectorINS_4pairIPK15SNParentHydrideS4_EENS_9allocatorIS5_EEE20__throw_length_errorB8ue170006Ev
000000000033f3d0	brk	#0x1
000000000033f3d4	b	0x33f3fc
000000000033f3d8	b	0x33f3fc
000000000033f3dc	b	0x33f3fc
000000000033f3e0	mov	x20, x0
000000000033f3e4	b	0x33f408
000000000033f3e8	b	0x33f3fc
000000000033f3ec	b	0x33f3fc
000000000033f3f0	b	0x33f3fc
000000000033f3f4	b	0x33f3fc
000000000033f3f8	b	0x33f3fc
000000000033f3fc	mov	x20, x0
000000000033f400	add	x0, sp, #0x18
000000000033f404	bl	__ZN5ccSetD1Ev
000000000033f408	ldr	x0, [x19]
000000000033f40c	cbz	x0, 0x33f418
000000000033f410	str	x0, [x19, #0x8]
000000000033f414	bl	0x889280 ; symbol stub for: __ZdlPv
000000000033f418	mov	x0, x20
000000000033f41c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNStereoMultiplicityChecker::MapBondOrbitToStereoLabel(SNParentHydride const&, ccSymmetry const&, ccMolecule const&)`

- **符号原名**：`__ZN27SNStereoMultiplicityChecker25MapBondOrbitToStereoLabelERK15SNParentHydrideRK10ccSymmetryRK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：100 行

```asm
000000000033f820	sub	sp, sp, #0xd0
000000000033f824	stp	x28, x27, [sp, #0x70]
000000000033f828	stp	x26, x25, [sp, #0x80]
000000000033f82c	stp	x24, x23, [sp, #0x90]
000000000033f830	stp	x22, x21, [sp, #0xa0]
000000000033f834	stp	x20, x19, [sp, #0xb0]
000000000033f838	stp	x29, x30, [sp, #0xc0]
000000000033f83c	add	x29, sp, #0xc0
000000000033f840	mov	x20, x2
000000000033f844	mov	x21, x1
000000000033f848	mov	x22, x0
000000000033f84c	mov	x19, x8
000000000033f850	str	xzr, [x8, #0x10]
000000000033f854	str	xzr, [x8, #0x8]!
000000000033f858	str	x8, [x19]
000000000033f85c	ldr	x8, [x0]
000000000033f860	ldr	x8, [x8, #0xb0]
000000000033f864	blr	x8
000000000033f868	mov	x23, x0
000000000033f86c	ldr	x27, [x23], #0x8
000000000033f870	cmp	x27, x23
000000000033f874	b.eq	0x33f95c
000000000033f878	add	x8, sp, #0x60
000000000033f87c	orr	x24, x8, #0x4
000000000033f880	add	x25, x22, #0x360
000000000033f884	add	x26, x22, #0x308
000000000033f888	ldur	x1, [x27, #0x1c]
000000000033f88c	str	x1, [sp, #0x60]
000000000033f890	ldr	w8, [x22, #0x3b0]
000000000033f894	cmn	w8, #0x1
000000000033f898	b.eq	0x33f8b4
000000000033f89c	mov	x0, x25
000000000033f8a0	bl	__ZNK5ccSet5IsMemEi
000000000033f8a4	tbnz	w0, #0x0, 0x33f8e0
000000000033f8a8	ldr	w8, [x22, #0x3b0]
000000000033f8ac	cmn	w8, #0x1
000000000033f8b0	b.ne	0x33f924
000000000033f8b4	add	x8, sp, #0x8
000000000033f8b8	mov	x0, x20
000000000033f8bc	mov	x1, x26
000000000033f8c0	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
000000000033f8c4	ldr	w1, [sp, #0x60]
000000000033f8c8	add	x0, sp, #0x8
000000000033f8cc	bl	__ZNK5ccSet5IsMemEi
000000000033f8d0	mov	x28, x0
000000000033f8d4	add	x0, sp, #0x8
000000000033f8d8	bl	__ZN5ccSetD1Ev
000000000033f8dc	cbz	w28, 0x33f924
000000000033f8e0	ldr	w1, [sp, #0x60]
000000000033f8e4	mov	x0, x21
000000000033f8e8	bl	__ZNK10ccSymmetry16BondsOrbitNumberEi
000000000033f8ec	str	w0, [sp, #0x4]
000000000033f8f0	add	x8, sp, #0x4
000000000033f8f4	str	x8, [sp, #0x8]
000000000033f8f8	add	x1, sp, #0x4
000000000033f8fc	add	x3, sp, #0x8
000000000033f900	sub	x4, x29, #0x58
000000000033f904	mov	x0, x19
000000000033f908	adrp	x2, 1637 ; 0x9a4000
000000000033f90c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000033f910	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPBondTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000033f914	add	x0, x0, #0x28
000000000033f918	mov	x1, x24
000000000033f91c	mov	x2, x24
000000000033f920	bl	__ZNSt3__16__treeI13ccCIPBondTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000033f924	ldr	x9, [x27, #0x8]
000000000033f928	cbz	x9, 0x33f93c
000000000033f92c	mov	x8, x9
000000000033f930	ldr	x9, [x9]
000000000033f934	cbnz	x9, 0x33f92c
000000000033f938	b	0x33f950
000000000033f93c	ldr	x8, [x27, #0x10]
000000000033f940	ldr	x9, [x8]
000000000033f944	cmp	x9, x27
000000000033f948	mov	x27, x8
000000000033f94c	b.ne	0x33f93c
000000000033f950	mov	x27, x8
000000000033f954	cmp	x8, x23
000000000033f958	b.ne	0x33f888
000000000033f95c	ldp	x29, x30, [sp, #0xc0]
000000000033f960	ldp	x20, x19, [sp, #0xb0]
000000000033f964	ldp	x22, x21, [sp, #0xa0]
000000000033f968	ldp	x24, x23, [sp, #0x90]
000000000033f96c	ldp	x26, x25, [sp, #0x80]
000000000033f970	ldp	x28, x27, [sp, #0x70]
000000000033f974	add	sp, sp, #0xd0
000000000033f978	ret
000000000033f97c	b	0x33f998
000000000033f980	mov	x20, x0
000000000033f984	add	x0, sp, #0x8
000000000033f988	bl	__ZN5ccSetD1Ev
000000000033f98c	b	0x33f99c
000000000033f990	b	0x33f998
000000000033f994	b	0x33f998
000000000033f998	mov	x20, x0
000000000033f99c	ldr	x1, [x19, #0x8]
000000000033f9a0	mov	x0, x19
000000000033f9a4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPBondTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000033f9a8	mov	x0, x20
000000000033f9ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNStereoMultiplicityChecker::MapAtomOrbitToStereoLabel(SNParentHydride const&, ccSymmetry const&)`

- **符号原名**：`__ZN27SNStereoMultiplicityChecker25MapAtomOrbitToStereoLabelERK15SNParentHydrideRK10ccSymmetry`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
000000000033f6f4	sub	sp, sp, #0x70
000000000033f6f8	stp	x26, x25, [sp, #0x20]
000000000033f6fc	stp	x24, x23, [sp, #0x30]
000000000033f700	stp	x22, x21, [sp, #0x40]
000000000033f704	stp	x20, x19, [sp, #0x50]
000000000033f708	stp	x29, x30, [sp, #0x60]
000000000033f70c	add	x29, sp, #0x60
000000000033f710	mov	x20, x1
000000000033f714	mov	x23, x0
000000000033f718	mov	x19, x8
000000000033f71c	str	xzr, [x8, #0x10]
000000000033f720	str	xzr, [x8, #0x8]!
000000000033f724	str	x8, [x19]
000000000033f728	ldr	x8, [x0]
000000000033f72c	ldr	x8, [x8, #0xa8]
000000000033f730	blr	x8
000000000033f734	mov	x21, x0
000000000033f738	ldr	x26, [x21], #0x8
000000000033f73c	cmp	x26, x21
000000000033f740	b.eq	0x33f7e4
000000000033f744	add	x8, sp, #0x8
000000000033f748	orr	x22, x8, #0x4
000000000033f74c	add	x23, x23, #0x308
000000000033f750	add	x25, sp, #0x4
000000000033f754	adrp	x24, 1637 ; 0x9a4000
000000000033f758	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000033f75c	ldur	x1, [x26, #0x1c]
000000000033f760	str	x1, [sp, #0x8]
000000000033f764	mov	x0, x23
000000000033f768	bl	__ZNK5ccSet5IsMemEi
000000000033f76c	cbz	w0, 0x33f7ac
000000000033f770	ldr	w1, [sp, #0x8]
000000000033f774	mov	x0, x20
000000000033f778	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
000000000033f77c	str	w0, [sp, #0x4]
000000000033f780	str	x25, [sp, #0x18]
000000000033f784	add	x1, sp, #0x4
000000000033f788	add	x3, sp, #0x18
000000000033f78c	add	x4, sp, #0x10
000000000033f790	mov	x0, x19
000000000033f794	mov	x2, x24
000000000033f798	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPAtomTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000033f79c	add	x0, x0, #0x28
000000000033f7a0	mov	x1, x22
000000000033f7a4	mov	x2, x22
000000000033f7a8	bl	__ZNSt3__16__treeI13ccCIPAtomTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000033f7ac	ldr	x9, [x26, #0x8]
000000000033f7b0	cbz	x9, 0x33f7c4
000000000033f7b4	mov	x8, x9
000000000033f7b8	ldr	x9, [x9]
000000000033f7bc	cbnz	x9, 0x33f7b4
000000000033f7c0	b	0x33f7d8
000000000033f7c4	ldr	x8, [x26, #0x10]
000000000033f7c8	ldr	x9, [x8]
000000000033f7cc	cmp	x9, x26
000000000033f7d0	mov	x26, x8
000000000033f7d4	b.ne	0x33f7c4
000000000033f7d8	mov	x26, x8
000000000033f7dc	cmp	x8, x21
000000000033f7e0	b.ne	0x33f75c
000000000033f7e4	ldp	x29, x30, [sp, #0x60]
000000000033f7e8	ldp	x20, x19, [sp, #0x50]
000000000033f7ec	ldp	x22, x21, [sp, #0x40]
000000000033f7f0	ldp	x24, x23, [sp, #0x30]
000000000033f7f4	ldp	x26, x25, [sp, #0x20]
000000000033f7f8	add	sp, sp, #0x70
000000000033f7fc	ret
000000000033f800	b	0x33f808
000000000033f804	b	0x33f808
000000000033f808	mov	x20, x0
000000000033f80c	ldr	x1, [x19, #0x8]
000000000033f810	mov	x0, x19
000000000033f814	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setI13ccCIPAtomTypeNS_4lessIS3_EENS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS9_NS4_IiEELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000033f818	mov	x0, x20
000000000033f81c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNStereoMultiplicityChecker::GetChainGroups(ccSet const&) const`

- **符号原名**：`__ZNK27SNStereoMultiplicityChecker14GetChainGroupsERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
000000000033f0cc	sub	sp, sp, #0x100
000000000033f0d0	stp	x22, x21, [sp, #0xd0]
000000000033f0d4	stp	x20, x19, [sp, #0xe0]
000000000033f0d8	stp	x29, x30, [sp, #0xf0]
000000000033f0dc	add	x29, sp, #0xf0
000000000033f0e0	mov	x19, x0
000000000033f0e4	mov	x20, x8
000000000033f0e8	stp	xzr, xzr, [x29, #-0x38]
000000000033f0ec	stur	xzr, [x29, #-0x28]
000000000033f0f0	ldr	x0, [x0, #0x8]
000000000033f0f4	add	x8, sp, #0x60
000000000033f0f8	bl	__ZNK5ccSetmiERKS_
000000000033f0fc	ldr	x0, [x19]
000000000033f100	add	x8, sp, #0x8
000000000033f104	add	x1, sp, #0x60
000000000033f108	bl	__Z14ccJoiningBondsRK10ccMoleculeRK5ccSet
000000000033f10c	ldr	x0, [x19]
000000000033f110	add	x1, sp, #0x60
000000000033f114	add	x2, sp, #0x8
000000000033f118	sub	x3, x29, #0x38
000000000033f11c	bl	__Z13GetAtomGroupsRK10ccMoleculeRK5ccSetS4_RNSt3__16vectorIS2_NS5_9allocatorIS2_EEEE
000000000033f120	sub	x21, x29, #0x38
000000000033f124	sub	x1, x29, #0x38
000000000033f128	mov	x8, x20
000000000033f12c	mov	x0, x19
000000000033f130	bl	__ZNK27SNStereoMultiplicityChecker19FragmentChainGroupsERKNSt3__16vectorI5ccSetNS0_9allocatorIS2_EEEE
000000000033f134	add	x0, sp, #0x8
000000000033f138	bl	__ZN5ccSetD1Ev
000000000033f13c	add	x0, sp, #0x60
000000000033f140	bl	__ZN5ccSetD1Ev
000000000033f144	str	x21, [sp, #0x60]
000000000033f148	add	x0, sp, #0x60
000000000033f14c	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000033f150	ldp	x29, x30, [sp, #0xf0]
000000000033f154	ldp	x20, x19, [sp, #0xe0]
000000000033f158	ldp	x22, x21, [sp, #0xd0]
000000000033f15c	add	sp, sp, #0x100
000000000033f160	ret
000000000033f164	mov	x19, x0
000000000033f168	b	0x33f180
000000000033f16c	mov	x19, x0
000000000033f170	b	0x33f188
000000000033f174	mov	x19, x0
000000000033f178	add	x0, sp, #0x8
000000000033f17c	bl	__ZN5ccSetD1Ev
000000000033f180	add	x0, sp, #0x60
000000000033f184	bl	__ZN5ccSetD1Ev
000000000033f188	sub	x8, x29, #0x38
000000000033f18c	str	x8, [sp, #0x60]
000000000033f190	add	x0, sp, #0x60
000000000033f194	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000033f198	mov	x0, x19
000000000033f19c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNStereoMultiplicityChecker::CompletePartialRingGroups(std::__1::vector<ccSet, std::__1::allocator<ccSet>>&) const`

- **符号原名**：`__ZNK27SNStereoMultiplicityChecker25CompletePartialRingGroupsERNSt3__16vectorI5ccSetNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
000000000033f9b0	sub	sp, sp, #0xa0
000000000033f9b4	stp	x24, x23, [sp, #0x60]
000000000033f9b8	stp	x22, x21, [sp, #0x70]
000000000033f9bc	stp	x20, x19, [sp, #0x80]
000000000033f9c0	stp	x29, x30, [sp, #0x90]
000000000033f9c4	add	x29, sp, #0x90
000000000033f9c8	mov	x21, x1
000000000033f9cc	mov	x22, x0
000000000033f9d0	ldr	x0, [x0]
000000000033f9d4	mov	w1, #0x0
000000000033f9d8	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000033f9dc	ldp	x20, x23, [x21]
000000000033f9e0	cmp	x20, x23
000000000033f9e4	b.eq	0x33fa54
000000000033f9e8	mov	x19, x0
000000000033f9ec	add	x21, x22, #0x18
000000000033f9f0	add	x22, x22, #0x20
000000000033f9f4	mov	x0, x21
000000000033f9f8	mov	x1, x20
000000000033f9fc	bl	__ZNKSt3__16__treeINS_12__value_typeI5ccSetP15SNParentHydrideEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE4findIS2_EENS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEERKT_
000000000033fa00	cmp	x22, x0
000000000033fa04	b.ne	0x33fa48
000000000033fa08	mov	x0, x20
000000000033fa0c	mov	w1, #-0x1
000000000033fa10	bl	__ZNK5ccSet7NextMemEi
000000000033fa14	mov	x1, x0
000000000033fa18	mov	x0, x19
000000000033fa1c	bl	__ZNK10ccRingInfo14GetAtomsRBlockEi
000000000033fa20	tbnz	w0, #0x1f, 0x33fa48
000000000033fa24	mov	x1, x0
000000000033fa28	add	x8, sp, #0x8
000000000033fa2c	mov	x0, x19
000000000033fa30	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
000000000033fa34	add	x1, sp, #0x8
000000000033fa38	mov	x0, x20
000000000033fa3c	bl	__ZN5ccSetaSERKS_
000000000033fa40	add	x0, sp, #0x8
000000000033fa44	bl	__ZN5ccSetD1Ev
000000000033fa48	add	x20, x20, #0x58
000000000033fa4c	cmp	x20, x23
000000000033fa50	b.ne	0x33f9f4
000000000033fa54	ldp	x29, x30, [sp, #0x90]
000000000033fa58	ldp	x20, x19, [sp, #0x80]
000000000033fa5c	ldp	x22, x21, [sp, #0x70]
000000000033fa60	ldp	x24, x23, [sp, #0x60]
000000000033fa64	add	sp, sp, #0xa0
000000000033fa68	ret
000000000033fa6c	mov	x19, x0
000000000033fa70	add	x0, sp, #0x8
000000000033fa74	bl	__ZN5ccSetD1Ev
000000000033fa78	mov	x0, x19
000000000033fa7c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNStereoMultiplicityChecker::GetRingGroups(ccSet const&) const`

- **符号原名**：`__ZNK27SNStereoMultiplicityChecker13GetRingGroupsERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000033f03c	sub	sp, sp, #0x90
000000000033f040	stp	x22, x21, [sp, #0x60]
000000000033f044	stp	x20, x19, [sp, #0x70]
000000000033f048	stp	x29, x30, [sp, #0x80]
000000000033f04c	add	x29, sp, #0x80
000000000033f050	mov	x21, x1
000000000033f054	mov	x20, x0
000000000033f058	mov	x19, x8
000000000033f05c	ldr	x0, [x0]
000000000033f060	mov	x8, sp
000000000033f064	bl	__Z14ccJoiningBondsRK10ccMoleculeRK5ccSet
000000000033f068	stp	xzr, xzr, [x19]
000000000033f06c	str	xzr, [x19, #0x10]
000000000033f070	ldr	x0, [x20]
000000000033f074	mov	x2, sp
000000000033f078	mov	x1, x21
000000000033f07c	mov	x3, x19
000000000033f080	bl	__Z13GetAtomGroupsRK10ccMoleculeRK5ccSetS4_RNSt3__16vectorIS2_NS5_9allocatorIS2_EEEE
000000000033f084	mov	x0, x20
000000000033f088	mov	x1, x19
000000000033f08c	bl	__ZNK27SNStereoMultiplicityChecker25CompletePartialRingGroupsERNSt3__16vectorI5ccSetNS0_9allocatorIS2_EEEE
000000000033f090	mov	x0, sp
000000000033f094	bl	__ZN5ccSetD1Ev
000000000033f098	ldp	x29, x30, [sp, #0x80]
000000000033f09c	ldp	x20, x19, [sp, #0x70]
000000000033f0a0	ldp	x22, x21, [sp, #0x60]
000000000033f0a4	add	sp, sp, #0x90
000000000033f0a8	ret
000000000033f0ac	mov	x20, x0
000000000033f0b0	stur	x19, [x29, #-0x28]
000000000033f0b4	sub	x0, x29, #0x28
000000000033f0b8	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000033f0bc	mov	x0, sp
000000000033f0c0	bl	__ZN5ccSetD1Ev
000000000033f0c4	mov	x0, x20
000000000033f0c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNStereoMultiplicityChecker::~SNStereoMultiplicityChecker()`

- **符号原名**：`__ZN27SNStereoMultiplicityCheckerD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
0000000000254ca8	stp	x20, x19, [sp, #-0x20]!
0000000000254cac	stp	x29, x30, [sp, #0x10]
0000000000254cb0	add	x29, sp, #0x10
0000000000254cb4	mov	x19, x0
0000000000254cb8	add	x0, x0, #0x30
0000000000254cbc	ldr	x1, [x19, #0x38]
0000000000254cc0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP15SNParentHydrideNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000254cc4	add	x0, x19, #0x18
0000000000254cc8	ldr	x1, [x19, #0x20]
0000000000254ccc	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetP15SNParentHydrideEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000254cd0	mov	x0, x19
0000000000254cd4	ldp	x29, x30, [sp, #0x10]
0000000000254cd8	ldp	x20, x19, [sp], #0x20
0000000000254cdc	ret
```

