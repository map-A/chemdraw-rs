# 类反汇编规范：`SelectionAnalyzer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SelectionAnalyzer::SelectionAnalyzer()` | 5 | Medium |
| `SelectionAnalyzer::SelectionAnalyzer()` | 5 | Medium |
| `SelectionAnalyzer::SelectionAnalyzer(CdSelection const&)` | 12 | Medium |
| `SelectionAnalyzer::Analyze(CdSelection const&)` | 241 | Complex |
| `SelectionAnalyzer::SelectionAnalyzer(CdSelection const&)` | 12 | Medium |
| `SelectionAnalyzer::IsFragment() const` | 12 | Medium |
| `SelectionAnalyzer::AnalyzeStep(RxnReactionStep const&)` | 53 | Complex |
| `SelectionAnalyzer::GetOrderedListOfStructures(CdSelection const&)` | 291 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SelectionAnalyzer::GetOrderedListOfStructures(CdSelection const&)`

- **符号原名**：`__ZN17SelectionAnalyzer26GetOrderedListOfStructuresERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：291 行

```asm
00000000000b03e0	stp	x28, x27, [sp, #-0x60]!
00000000000b03e4	stp	x26, x25, [sp, #0x10]
00000000000b03e8	stp	x24, x23, [sp, #0x20]
00000000000b03ec	stp	x22, x21, [sp, #0x30]
00000000000b03f0	stp	x20, x19, [sp, #0x40]
00000000000b03f4	stp	x29, x30, [sp, #0x50]
00000000000b03f8	add	x29, sp, #0x50
00000000000b03fc	sub	sp, sp, #0x2e0
00000000000b0400	mov	x28, x1
00000000000b0404	mov	x19, x8
00000000000b0408	stp	xzr, xzr, [x8]
00000000000b040c	str	xzr, [x8, #0x10]
00000000000b0410	mov	x0, x1
00000000000b0414	bl	__ZNK11CdSelection19RefreshCachedGroupsEv
00000000000b0418	ldr	x2, [x28, #0x98]
00000000000b041c	ldr	x1, [x2], #0x8
00000000000b0420	sub	x0, x29, #0x78
00000000000b0424	bl	__ZNSt3__16vectorIP16CDGroupLikeThingNS_9allocatorIS2_EEEC2INS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEELi0EEET_SD_
00000000000b0428	ldp	x0, x1, [x29, #-0x78]
00000000000b042c	subs	x8, x1, x0
00000000000b0430	asr	x8, x8, #3
00000000000b0434	clz	x8, x8
00000000000b0438	mov	w9, #0x7e
00000000000b043c	sub	x8, x9, x8, lsl #1
00000000000b0440	cmp	x1, x0
00000000000b0444	csel	x2, xzr, x8, eq
00000000000b0448	mov	w3, #0x1
00000000000b044c	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERN12_GLOBAL__N_120CompareGroupsByYAxisEPP16CDGroupLikeThingLb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
00000000000b0450	sub	x8, x29, #0x90
00000000000b0454	stp	xzr, xzr, [x29, #-0x88]
00000000000b0458	add	x8, x8, #0x8
00000000000b045c	stur	x8, [x29, #-0x90]
00000000000b0460	mov	x0, x28
00000000000b0464	bl	__ZNK11CdSelection17GetRxnInterpreterEv
00000000000b0468	bl	__ZNK14RxnInterpreter21GetAllRxnReactionStepEv
00000000000b046c	stp	xzr, xzr, [x29, #-0xa0]
00000000000b0470	stur	xzr, [x29, #-0xa8]
00000000000b0474	ldp	x1, x2, [x0]
00000000000b0478	sub	x8, x2, x1
00000000000b047c	asr	x8, x8, #5
00000000000b0480	mov	x9, #0x6db7
00000000000b0484	movk	x9, #0xb6db, lsl #16
00000000000b0488	movk	x9, #0xdb6d, lsl #32
00000000000b048c	movk	x9, #0x6db6, lsl #48
00000000000b0490	mul	x3, x8, x9
00000000000b0494	sub	x0, x29, #0xa8
00000000000b0498	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000b049c	ldp	x24, x25, [x29, #-0x78]
00000000000b04a0	cmp	x24, x25
00000000000b04a4	b.eq	0xb0774
00000000000b04a8	add	x8, sp, #0x18
00000000000b04ac	add	x26, x8, #0x8
00000000000b04b0	sub	x9, x29, #0xc0
00000000000b04b4	add	x27, x9, #0x8
00000000000b04b8	add	x8, x8, #0x238
00000000000b04bc	str	x8, [sp, #0x10]
00000000000b04c0	adrp	x8, 1487 ; 0x67f000
00000000000b04c4	add	x8, x8, #0x120
00000000000b04c8	add	x8, x8, #0x10
00000000000b04cc	str	x8, [sp, #0x8]
00000000000b04d0	ldur	x8, [x29, #-0x88]
00000000000b04d4	cbz	x8, 0xb04fc
00000000000b04d8	ldr	x9, [x24]
00000000000b04dc	ldr	x10, [x8, #0x20]
00000000000b04e0	cmp	x9, x10
00000000000b04e4	b.lo	0xb04f4
00000000000b04e8	cmp	x10, x9
00000000000b04ec	b.hs	0xb0768
00000000000b04f0	add	x8, x8, #0x8
00000000000b04f4	ldr	x8, [x8]
00000000000b04f8	cbnz	x8, 0xb04dc
00000000000b04fc	ldr	x20, [x24]
00000000000b0500	ldr	x8, [x20, #0x30]
00000000000b0504	cbnz	x8, 0xb0768
00000000000b0508	ldp	x22, x21, [x29, #-0xa8]
00000000000b050c	cmp	x22, x21
00000000000b0510	b.eq	0xb05ec
00000000000b0514	stp	xzr, xzr, [x26]
00000000000b0518	str	x26, [sp, #0x18]
00000000000b051c	add	x1, sp, #0x18
00000000000b0520	mov	x0, x22
00000000000b0524	bl	__ZNK15RxnReactionStep13GetAllObjectsER11CDObjectSetI8CDObjectE
00000000000b0528	stur	x20, [x29, #-0xc0]
00000000000b052c	add	x0, sp, #0x18
00000000000b0530	sub	x1, x29, #0xc0
00000000000b0534	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000b0538	mov	x23, x0
00000000000b053c	ldr	x1, [sp, #0x20]
00000000000b0540	add	x0, sp, #0x18
00000000000b0544	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000b0548	cmp	x26, x23
00000000000b054c	b.ne	0xb0560
00000000000b0550	add	x22, x22, #0xe0
00000000000b0554	cmp	x22, x21
00000000000b0558	b.ne	0xb0514
00000000000b055c	mov	x22, x21
00000000000b0560	ldur	x8, [x29, #-0xa0]
00000000000b0564	stp	xzr, xzr, [x27]
00000000000b0568	stur	x27, [x29, #-0xc0]
00000000000b056c	cmp	x22, x8
00000000000b0570	b.eq	0xb05f4
00000000000b0574	sub	x1, x29, #0xc0
00000000000b0578	mov	x0, x22
00000000000b057c	bl	__ZNK15RxnReactionStep13GetAllObjectsER11CDObjectSetI8CDObjectE
00000000000b0580	ldr	x1, [x28, #0x10]
00000000000b0584	add	x0, sp, #0x18
00000000000b0588	sub	x2, x29, #0xc0
00000000000b058c	mov	w3, #0x0
00000000000b0590	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000b0594	add	x0, sp, #0x18
00000000000b0598	bl	__ZNK11CdSelection19RefreshCachedGroupsEv
00000000000b059c	ldr	x8, [sp, #0xb0]
00000000000b05a0	ldr	x23, [x8]
00000000000b05a4	add	x0, sp, #0x18
00000000000b05a8	bl	__ZNK11CdSelection19RefreshCachedGroupsEv
00000000000b05ac	ldr	x8, [sp, #0xb0]
00000000000b05b0	add	x2, x8, #0x8
00000000000b05b4	sub	x0, x29, #0x90
00000000000b05b8	mov	x1, x23
00000000000b05bc	bl	__ZNSt3__13setIPK16CDGroupLikeThingNS_4lessIS3_EENS_9allocatorIS3_EEE6insertB8ue170006INS_21__tree_const_iteratorIPS1_PNS_11__tree_nodeISB_PvEElEEEEvT_SH_
00000000000b05c0	ldp	x2, x21, [x29, #-0xa8]
00000000000b05c4	cmp	x2, x21
00000000000b05c8	b.eq	0xb0634
00000000000b05cc	cmp	x2, x22
00000000000b05d0	b.eq	0xb063c
00000000000b05d4	add	x2, x2, #0xe0
00000000000b05d8	cmp	x2, x21
00000000000b05dc	b.ne	0xb05cc
00000000000b05e0	mov	x2, x21
00000000000b05e4	mov	x23, x21
00000000000b05e8	b	0xb0708
00000000000b05ec	stp	xzr, xzr, [x27]
00000000000b05f0	stur	x27, [x29, #-0xc0]
00000000000b05f4	ldr	x0, [x24]
00000000000b05f8	add	x8, sp, #0x18
00000000000b05fc	bl	__ZNK16CDGroupLikeThing48GetObjectsIncludingBracketsAndChemicalPropertiesEv
00000000000b0600	sub	x0, x29, #0xc0
00000000000b0604	add	x1, sp, #0x18
00000000000b0608	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000000b060c	ldr	x1, [sp, #0x20]
00000000000b0610	add	x0, sp, #0x18
00000000000b0614	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000b0618	ldr	x8, [x24]
00000000000b061c	stur	x8, [x29, #-0x60]
00000000000b0620	sub	x0, x29, #0xc0
00000000000b0624	sub	x1, x29, #0x60
00000000000b0628	sub	x2, x29, #0x60
00000000000b062c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000b0630	b	0xb0750
00000000000b0634	mov	x23, x2
00000000000b0638	b	0xb0708
00000000000b063c	cmp	x22, x21
00000000000b0640	b.eq	0xb0700
00000000000b0644	add	x8, x22, #0xe0
00000000000b0648	cmp	x8, x21
00000000000b064c	b.eq	0xb0700
00000000000b0650	str	x28, [sp]
00000000000b0654	mov	x28, #0x0
00000000000b0658	mov	x23, x22
00000000000b065c	cmn	x28, #0xe0
00000000000b0660	b.eq	0xb06e0
00000000000b0664	add	x20, x22, x28
00000000000b0668	add	x1, x20, #0xe0
00000000000b066c	mov	x0, x23
00000000000b0670	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE13__move_assignERS5_NS_17integral_constantIbLb1EEE
00000000000b0674	add	x0, x23, #0x18
00000000000b0678	add	x1, x20, #0xf8
00000000000b067c	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE13__move_assignERS5_NS_17integral_constantIbLb1EEE
00000000000b0680	add	x0, x23, #0x30
00000000000b0684	add	x1, x20, #0x110
00000000000b0688	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE13__move_assignERS5_NS_17integral_constantIbLb1EEE
00000000000b068c	add	x0, x23, #0x48
00000000000b0690	add	x1, x20, #0x128
00000000000b0694	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE13__move_assignERS5_NS_17integral_constantIbLb1EEE
00000000000b0698	add	x0, x23, #0x60
00000000000b069c	add	x1, x20, #0x140
00000000000b06a0	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE13__move_assignERS5_NS_17integral_constantIbLb1EEE
00000000000b06a4	add	x0, x23, #0x78
00000000000b06a8	add	x1, x20, #0x158
00000000000b06ac	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE13__move_assignERS5_NS_17integral_constantIbLb1EEE
00000000000b06b0	add	x0, x23, #0x90
00000000000b06b4	add	x1, x20, #0x170
00000000000b06b8	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE13__move_assignERS5_NS_17integral_constantIbLb1EEE
00000000000b06bc	add	x0, x23, #0xa8
00000000000b06c0	add	x1, x20, #0x188
00000000000b06c4	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE13__move_assignERS5_NS_17integral_constantIbLb1EEE
00000000000b06c8	add	x0, x23, #0xc0
00000000000b06cc	add	x1, x20, #0x1a0
00000000000b06d0	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObjectS3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE13__move_assignERSB_NS_17integral_constantIbLb1EEE
00000000000b06d4	ldr	x8, [x20, #0x1b8]
00000000000b06d8	str	x8, [x23, #0xd8]
00000000000b06dc	add	x23, x23, #0xe0
00000000000b06e0	add	x28, x28, #0xe0
00000000000b06e4	add	x8, x22, x28
00000000000b06e8	add	x8, x8, #0xe0
00000000000b06ec	cmp	x8, x21
00000000000b06f0	b.ne	0xb065c
00000000000b06f4	ldur	x2, [x29, #-0xa0]
00000000000b06f8	ldr	x28, [sp]
00000000000b06fc	b	0xb0708
00000000000b0700	mov	x2, x21
00000000000b0704	mov	x23, x22
00000000000b0708	add	x1, x23, #0xe0
00000000000b070c	sub	x0, x29, #0x60
00000000000b0710	mov	x3, x23
00000000000b0714	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IP15RxnReactionStepS5_S5_EENS_4pairIT_T1_EES7_T0_S8_
00000000000b0718	mov	x22, x1
00000000000b071c	ldur	x0, [x29, #-0xa0]
00000000000b0720	cmp	x0, x22
00000000000b0724	b.eq	0xb0734
00000000000b0728	sub	x0, x0, #0xe0
00000000000b072c	bl	__ZN15RxnReactionStepD2Ev
00000000000b0730	b	0xb0720
00000000000b0734	stur	x22, [x29, #-0xa0]
00000000000b0738	ldp	x8, x0, [sp, #0x8]
00000000000b073c	str	x8, [sp, #0x18]
00000000000b0740	ldr	x1, [sp, #0x258]
00000000000b0744	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000b0748	add	x0, sp, #0x18
00000000000b074c	bl	__ZN11CdSelectionD2Ev
00000000000b0750	sub	x1, x29, #0xc0
00000000000b0754	mov	x0, x19
00000000000b0758	bl	__ZNSt3__16vectorI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE9push_backB8ue170006ERKS3_
00000000000b075c	ldur	x1, [x29, #-0xb8]
00000000000b0760	sub	x0, x29, #0xc0
00000000000b0764	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000b0768	add	x24, x24, #0x8
00000000000b076c	cmp	x24, x25
00000000000b0770	b.ne	0xb04d0
00000000000b0774	sub	x8, x29, #0xa8
00000000000b0778	str	x8, [sp, #0x18]
00000000000b077c	add	x0, sp, #0x18
00000000000b0780	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000b0784	ldur	x1, [x29, #-0x88]
00000000000b0788	sub	x0, x29, #0x90
00000000000b078c	bl	__ZNSt3__16__treeIPK16CDGroupLikeThingNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000000b0790	ldur	x0, [x29, #-0x78]
00000000000b0794	cbz	x0, 0xb07a0
00000000000b0798	stur	x0, [x29, #-0x70]
00000000000b079c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b07a0	add	sp, sp, #0x2e0
00000000000b07a4	ldp	x29, x30, [sp, #0x50]
00000000000b07a8	ldp	x20, x19, [sp, #0x40]
00000000000b07ac	ldp	x22, x21, [sp, #0x30]
00000000000b07b0	ldp	x24, x23, [sp, #0x20]
00000000000b07b4	ldp	x26, x25, [sp, #0x10]
00000000000b07b8	ldp	x28, x27, [sp], #0x60
00000000000b07bc	ret
00000000000b07c0	mov	x20, x0
00000000000b07c4	b	0xb0848
; ... (truncated 41 instructions)
```

### `SelectionAnalyzer::Analyze(CdSelection const&)`

- **符号原名**：`__ZN17SelectionAnalyzer7AnalyzeERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：241 行

```asm
00000000000afee8	sub	sp, sp, #0x180
00000000000afeec	stp	x28, x27, [sp, #0x120]
00000000000afef0	stp	x26, x25, [sp, #0x130]
00000000000afef4	stp	x24, x23, [sp, #0x140]
00000000000afef8	stp	x22, x21, [sp, #0x150]
00000000000afefc	stp	x20, x19, [sp, #0x160]
00000000000aff00	stp	x29, x30, [sp, #0x170]
00000000000aff04	add	x29, sp, #0x170
00000000000aff08	mov	x20, x1
00000000000aff0c	mov	x19, x0
00000000000aff10	strb	wzr, [x0, #0x2]
00000000000aff14	strh	wzr, [x0]
00000000000aff18	str	xzr, [x0, #0x20]
00000000000aff1c	mov	x0, x1
00000000000aff20	bl	__ZNK11CdSelection17GetRxnInterpreterEv
00000000000aff24	bl	__ZNK14RxnInterpreter10GetSchemesEv
00000000000aff28	ldp	x8, x9, [x0]
00000000000aff2c	sub	x9, x9, x8
00000000000aff30	and	x10, x9, #0x1fffffffe0
00000000000aff34	cmp	x10, #0x20
00000000000aff38	b.ne	0xaffec
00000000000aff3c	ldr	w9, [x8]
00000000000aff40	stur	w9, [x29, #-0x70]
00000000000aff44	sub	x9, x29, #0x70
00000000000aff48	add	x21, x9, #0x8
00000000000aff4c	stp	xzr, xzr, [x29, #-0x60]
00000000000aff50	stur	xzr, [x29, #-0x68]
00000000000aff54	ldp	x1, x2, [x8, #0x8]
00000000000aff58	sub	x8, x2, x1
00000000000aff5c	asr	x8, x8, #5
00000000000aff60	mov	x22, #0x6db7
00000000000aff64	movk	x22, #0xb6db, lsl #16
00000000000aff68	movk	x22, #0xdb6d, lsl #32
00000000000aff6c	movk	x22, #0x6db6, lsl #48
00000000000aff70	mul	x3, x8, x22
00000000000aff74	mov	x0, x21
00000000000aff78	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000aff7c	stp	xzr, xzr, [x29, #-0x88]
00000000000aff80	stur	xzr, [x29, #-0x78]
00000000000aff84	ldp	x1, x2, [x29, #-0x68]
00000000000aff88	sub	x8, x2, x1
00000000000aff8c	asr	x8, x8, #5
00000000000aff90	mul	x3, x8, x22
00000000000aff94	sub	x0, x29, #0x88
00000000000aff98	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000aff9c	ldp	x1, x8, [x29, #-0x88]
00000000000affa0	sub	x8, x8, x1
00000000000affa4	cmp	x8, #0xe0
00000000000affa8	b.ne	0xafff4
00000000000affac	add	x0, sp, #0x8
00000000000affb0	bl	__ZN15RxnReactionStepC2ERKS_
00000000000affb4	ldp	x8, x9, [sp, #0x8]
00000000000affb8	cmp	x8, x9
00000000000affbc	b.eq	0xafffc
00000000000affc0	ldp	x8, x9, [sp, #0x20]
00000000000affc4	cmp	x8, x9
00000000000affc8	b.eq	0xafffc
00000000000affcc	ldr	x8, [sp, #0xe0]
00000000000affd0	cbz	x8, 0xaffe4
00000000000affd4	ldr	x9, [x8, #0x18]
00000000000affd8	cbnz	x9, 0xaffe4
00000000000affdc	ldrb	w8, [x8, #0x20]
00000000000affe0	cbz	w8, 0xafffc
00000000000affe4	mov	w22, #0x1
00000000000affe8	b	0xb0000
00000000000affec	asr	x22, x9, #5
00000000000afff0	b	0xb0024
00000000000afff4	mov	w22, #0x1
00000000000afff8	b	0xb0008
00000000000afffc	mov	x22, #0x0
00000000000b0000	add	x0, sp, #0x8
00000000000b0004	bl	__ZN15RxnReactionStepD2Ev
00000000000b0008	sub	x8, x29, #0x88
00000000000b000c	str	x8, [sp, #0x8]
00000000000b0010	add	x0, sp, #0x8
00000000000b0014	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000b0018	str	x21, [sp, #0x8]
00000000000b001c	add	x0, sp, #0x8
00000000000b0020	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000b0024	lsl	x8, x22, #32
00000000000b0028	sxtw	x9, w22
00000000000b002c	str	x9, [x19, #0x8]
00000000000b0030	cbz	x8, 0xb0084
00000000000b0034	mov	x0, x20
00000000000b0038	bl	__ZNK11CdSelection17GetRxnInterpreterEv
00000000000b003c	bl	__ZNK14RxnInterpreter10GetSchemesEv
00000000000b0040	ldp	x8, x9, [x0]
00000000000b0044	cmp	x8, x9
00000000000b0048	b.eq	0xb007c
00000000000b004c	mov	w10, #0x0
00000000000b0050	mov	w11, #0x6db7
00000000000b0054	movk	w11, #0xb6db, lsl #16
00000000000b0058	ldp	x13, x12, [x8, #0x8]
00000000000b005c	sub	x12, x12, x13
00000000000b0060	lsr	x12, x12, #5
00000000000b0064	madd	w10, w12, w11, w10
00000000000b0068	add	x8, x8, #0x20
00000000000b006c	cmp	x8, x9
00000000000b0070	b.ne	0xb0058
00000000000b0074	sxtw	x8, w10
00000000000b0078	b	0xb0080
00000000000b007c	mov	x8, #0x0
00000000000b0080	str	x8, [x19, #0x20]
00000000000b0084	mov	x0, x20
00000000000b0088	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
00000000000b008c	ldr	x8, [x20, #0xa0]
00000000000b0090	ldr	x8, [x8, #0x10]
00000000000b0094	str	x8, [x19, #0x10]
00000000000b0098	ldr	x8, [x20]
00000000000b009c	ldr	x8, [x8, #0x10]
00000000000b00a0	mov	x0, x20
00000000000b00a4	blr	x8
00000000000b00a8	ldr	x8, [x0, #0x10]
00000000000b00ac	str	x8, [x19, #0x18]
00000000000b00b0	ldr	x8, [x20]
00000000000b00b4	ldr	x8, [x8, #0xf0]
00000000000b00b8	mov	x0, x20
00000000000b00bc	blr	x8
00000000000b00c0	ldr	x21, [x20, #0x28]
00000000000b00c4	ldr	x8, [x20]
00000000000b00c8	ldr	x8, [x8, #0xe8]
00000000000b00cc	mov	x0, x20
00000000000b00d0	blr	x8
00000000000b00d4	ldr	x22, [x20, #0x20]
00000000000b00d8	mov	x23, x21
00000000000b00dc	ldr	x25, [x23], #0x8
00000000000b00e0	cmp	x25, x23
00000000000b00e4	b.eq	0xb0164
00000000000b00e8	add	x24, x22, #0x8
00000000000b00ec	ldr	x8, [x25, #0x20]
00000000000b00f0	ldp	x9, x26, [x8, #0xf0]
00000000000b00f4	str	x9, [sp, #0x8]
00000000000b00f8	cbz	x9, 0xb01f8
00000000000b00fc	add	x1, sp, #0x8
00000000000b0100	mov	x0, x22
00000000000b0104	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000b0108	cmp	x24, x0
00000000000b010c	b.eq	0xb01f8
00000000000b0110	str	x26, [sp, #0x8]
00000000000b0114	cbz	x26, 0xb01f8
00000000000b0118	add	x1, sp, #0x8
00000000000b011c	mov	x0, x22
00000000000b0120	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000b0124	cmp	x24, x0
00000000000b0128	b.eq	0xb01f8
00000000000b012c	ldr	x9, [x25, #0x8]
00000000000b0130	cbz	x9, 0xb0144
00000000000b0134	mov	x8, x9
00000000000b0138	ldr	x9, [x9]
00000000000b013c	cbnz	x9, 0xb0134
00000000000b0140	b	0xb0158
00000000000b0144	ldr	x8, [x25, #0x10]
00000000000b0148	ldr	x9, [x8]
00000000000b014c	cmp	x9, x25
00000000000b0150	mov	x25, x8
00000000000b0154	b.ne	0xb0144
00000000000b0158	mov	x25, x8
00000000000b015c	cmp	x8, x23
00000000000b0160	b.ne	0xb00ec
00000000000b0164	ldr	x24, [x22], #0x8
00000000000b0168	cmp	x24, x22
00000000000b016c	b.eq	0xb0274
00000000000b0170	ldr	x0, [x24, #0x20]
00000000000b0174	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000b0178	ldr	x25, [x0]
00000000000b017c	ldr	x0, [x24, #0x20]
00000000000b0180	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000b0184	ldr	x8, [x0, #0x8]
00000000000b0188	cmp	x25, x8
00000000000b018c	b.eq	0xb01b8
00000000000b0190	ldr	x8, [x25]
00000000000b0194	str	x8, [sp, #0x8]
00000000000b0198	cbz	x8, 0xb01f8
00000000000b019c	add	x1, sp, #0x8
00000000000b01a0	mov	x0, x21
00000000000b01a4	bl	__ZNKSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000b01a8	cmp	x23, x0
00000000000b01ac	b.eq	0xb01f8
00000000000b01b0	add	x25, x25, #0x8
00000000000b01b4	b	0xb017c
00000000000b01b8	ldr	x8, [x24, #0x8]
00000000000b01bc	cbz	x8, 0xb01d0
00000000000b01c0	mov	x9, x8
00000000000b01c4	ldr	x8, [x8]
00000000000b01c8	cbnz	x8, 0xb01c0
00000000000b01cc	b	0xb01e4
00000000000b01d0	ldr	x9, [x24, #0x10]
00000000000b01d4	ldr	x8, [x9]
00000000000b01d8	cmp	x8, x24
00000000000b01dc	mov	x24, x9
00000000000b01e0	b.ne	0xb01d0
00000000000b01e4	mov	w8, #0x0
00000000000b01e8	mov	x24, x9
00000000000b01ec	cmp	x9, x22
00000000000b01f0	b.ne	0xb0170
00000000000b01f4	b	0xb01fc
00000000000b01f8	mov	w8, #0x1
00000000000b01fc	strb	w8, [x19, #0x3]
00000000000b0200	mov	x0, x20
00000000000b0204	bl	__ZNK11CdSelection17GetRxnInterpreterEv
00000000000b0208	bl	__ZNK14RxnInterpreter21GetAllRxnReactionStepEv
00000000000b020c	ldp	x20, x21, [x0]
00000000000b0210	cmp	x20, x21
00000000000b0214	b.eq	0xb0254
00000000000b0218	add	x0, sp, #0x8
00000000000b021c	mov	x1, x20
00000000000b0220	bl	__ZN15RxnReactionStepC2ERKS_
00000000000b0224	ldr	x8, [sp, #0xe0]
00000000000b0228	ldr	x9, [x8, #0x18]
00000000000b022c	cbnz	x9, 0xb0238
00000000000b0230	ldrb	w8, [x8, #0x20]
00000000000b0234	cbz	w8, 0xb0244
00000000000b0238	add	x1, sp, #0x8
00000000000b023c	mov	x0, x19
00000000000b0240	bl	__ZN17SelectionAnalyzer11AnalyzeStepERK15RxnReactionStep
00000000000b0244	add	x0, sp, #0x8
00000000000b0248	bl	__ZN15RxnReactionStepD2Ev
00000000000b024c	add	x20, x20, #0xe0
00000000000b0250	b	0xb0210
00000000000b0254	ldp	x29, x30, [sp, #0x170]
00000000000b0258	ldp	x20, x19, [sp, #0x160]
00000000000b025c	ldp	x22, x21, [sp, #0x150]
00000000000b0260	ldp	x24, x23, [sp, #0x140]
00000000000b0264	ldp	x26, x25, [sp, #0x130]
00000000000b0268	ldp	x28, x27, [sp, #0x120]
00000000000b026c	add	sp, sp, #0x180
00000000000b0270	ret
00000000000b0274	mov	w8, #0x0
00000000000b0278	b	0xb01fc
00000000000b027c	mov	x19, x0
00000000000b0280	sub	x8, x29, #0x88
00000000000b0284	str	x8, [sp, #0x8]
00000000000b0288	add	x0, sp, #0x8
00000000000b028c	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000b0290	b	0xb0298
00000000000b0294	mov	x19, x0
00000000000b0298	str	x21, [sp, #0x8]
00000000000b029c	add	x0, sp, #0x8
00000000000b02a0	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000b02a4	mov	x0, x19
00000000000b02a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SelectionAnalyzer::AnalyzeStep(RxnReactionStep const&)`

- **符号原名**：`__ZN17SelectionAnalyzer11AnalyzeStepERK15RxnReactionStep`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000000b030c	ldp	x8, x9, [x1]
00000000000b0310	cmp	x8, x9
00000000000b0314	b.eq	0xb0340
00000000000b0318	mov	w10, #0x1
00000000000b031c	ldr	x11, [x8]
00000000000b0320	ldr	x12, [x11, #0x18]
00000000000b0324	cbnz	x12, 0xb0330
00000000000b0328	ldrb	w11, [x11, #0x20]
00000000000b032c	cbz	w11, 0xb0334
00000000000b0330	strb	w10, [x0]
00000000000b0334	add	x8, x8, #0x8
00000000000b0338	cmp	x8, x9
00000000000b033c	b.ne	0xb031c
00000000000b0340	ldp	x8, x9, [x1, #0x18]
00000000000b0344	cmp	x8, x9
00000000000b0348	b.eq	0xb0374
00000000000b034c	mov	w10, #0x1
00000000000b0350	ldr	x11, [x8]
00000000000b0354	ldr	x12, [x11, #0x18]
00000000000b0358	cbnz	x12, 0xb0364
00000000000b035c	ldrb	w11, [x11, #0x20]
00000000000b0360	cbz	w11, 0xb0368
00000000000b0364	strb	w10, [x0, #0x1]
00000000000b0368	add	x8, x8, #0x8
00000000000b036c	cmp	x8, x9
00000000000b0370	b.ne	0xb0350
00000000000b0374	ldp	x8, x9, [x1, #0x30]
00000000000b0378	cmp	x8, x9
00000000000b037c	b.eq	0xb03a8
00000000000b0380	mov	w10, #0x1
00000000000b0384	ldr	x11, [x8]
00000000000b0388	ldr	x12, [x11, #0x18]
00000000000b038c	cbnz	x12, 0xb0398
00000000000b0390	ldrb	w11, [x11, #0x20]
00000000000b0394	cbz	w11, 0xb039c
00000000000b0398	strb	w10, [x0, #0x2]
00000000000b039c	add	x8, x8, #0x8
00000000000b03a0	cmp	x8, x9
00000000000b03a4	b.ne	0xb0384
00000000000b03a8	ldp	x8, x9, [x1, #0x48]
00000000000b03ac	cmp	x8, x9
00000000000b03b0	b.eq	0xb03dc
00000000000b03b4	mov	w10, #0x1
00000000000b03b8	ldr	x11, [x8]
00000000000b03bc	ldr	x12, [x11, #0x18]
00000000000b03c0	cbnz	x12, 0xb03cc
00000000000b03c4	ldrb	w11, [x11, #0x20]
00000000000b03c8	cbz	w11, 0xb03d0
00000000000b03cc	strb	w10, [x0, #0x2]
00000000000b03d0	add	x8, x8, #0x8
00000000000b03d4	cmp	x8, x9
00000000000b03d8	b.ne	0xb03b8
00000000000b03dc	ret
```

### `SelectionAnalyzer::SelectionAnalyzer(CdSelection const&)`

- **符号原名**：`__ZN17SelectionAnalyzerC2ERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000000afeb8	stp	x20, x19, [sp, #-0x20]!
00000000000afebc	stp	x29, x30, [sp, #0x10]
00000000000afec0	add	x29, sp, #0x10
00000000000afec4	mov	x19, x0
00000000000afec8	str	xzr, [x0, #0x20]
00000000000afecc	str	wzr, [x0]
00000000000afed0	stp	xzr, xzr, [x0, #0x8]
00000000000afed4	bl	__ZN17SelectionAnalyzer7AnalyzeERK11CdSelection
00000000000afed8	mov	x0, x19
00000000000afedc	ldp	x29, x30, [sp, #0x10]
00000000000afee0	ldp	x20, x19, [sp], #0x20
00000000000afee4	ret
```

### `SelectionAnalyzer::SelectionAnalyzer(CdSelection const&)`

- **符号原名**：`__ZN17SelectionAnalyzerC1ERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000000b02ac	stp	x20, x19, [sp, #-0x20]!
00000000000b02b0	stp	x29, x30, [sp, #0x10]
00000000000b02b4	add	x29, sp, #0x10
00000000000b02b8	mov	x19, x0
00000000000b02bc	str	xzr, [x0, #0x20]
00000000000b02c0	str	wzr, [x0]
00000000000b02c4	stp	xzr, xzr, [x0, #0x8]
00000000000b02c8	bl	__ZN17SelectionAnalyzer7AnalyzeERK11CdSelection
00000000000b02cc	mov	x0, x19
00000000000b02d0	ldp	x29, x30, [sp, #0x10]
00000000000b02d4	ldp	x20, x19, [sp], #0x20
00000000000b02d8	ret
```

### `SelectionAnalyzer::IsFragment() const`

- **符号原名**：`__ZNK17SelectionAnalyzer10IsFragmentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000000b02dc	ldr	x8, [x0, #0x8]
00000000000b02e0	cbnz	x8, 0xb02f4
00000000000b02e4	ldrb	w8, [x0]
00000000000b02e8	cbnz	w8, 0xb02f4
00000000000b02ec	ldrb	w8, [x0, #0x1]
00000000000b02f0	cbz	w8, 0xb02fc
00000000000b02f4	mov	w0, #0x0
00000000000b02f8	ret
00000000000b02fc	ldrb	w8, [x0, #0x2]
00000000000b0300	cmp	w8, #0x0
00000000000b0304	cset	w0, eq
00000000000b0308	ret
```

### `SelectionAnalyzer::SelectionAnalyzer()`

- **符号原名**：`__ZN17SelectionAnalyzerC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000afe90	str	wzr, [x0]
00000000000afe94	movi.2d	v0, #0000000000000000
00000000000afe98	stur	q0, [x0, #0x8]
00000000000afe9c	stur	q0, [x0, #0x18]
00000000000afea0	ret
```

### `SelectionAnalyzer::SelectionAnalyzer()`

- **符号原名**：`__ZN17SelectionAnalyzerC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000afea4	str	wzr, [x0]
00000000000afea8	movi.2d	v0, #0000000000000000
00000000000afeac	stur	q0, [x0, #0x8]
00000000000afeb0	stur	q0, [x0, #0x18]
00000000000afeb4	ret
```

