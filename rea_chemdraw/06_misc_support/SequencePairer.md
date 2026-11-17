# 类反汇编规范：`SequencePairer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SequencePairer::Pair(CDObjectSet<CDObject> const&, CDObjectSet<CDObject> const&) const` | 257 | Complex |
| `SequencePairer::Pair(CDFragment const&, CDFragment const&) const` | 3 | Trivial/Inline |
| `SequencePairer::IntraPair(CDObjectSet<CDObject> const&) const` | 397 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SequencePairer::IntraPair(CDObjectSet<CDObject> const&) const`

- **符号原名**：`__ZNK14SequencePairer9IntraPairERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：397 行

```asm
000000000041d91c	stp	x28, x27, [sp, #-0x60]!
000000000041d920	stp	x26, x25, [sp, #0x10]
000000000041d924	stp	x24, x23, [sp, #0x20]
000000000041d928	stp	x22, x21, [sp, #0x30]
000000000041d92c	stp	x20, x19, [sp, #0x40]
000000000041d930	stp	x29, x30, [sp, #0x50]
000000000041d934	add	x29, sp, #0x50
000000000041d938	sub	sp, sp, #0x330
000000000041d93c	ldr	x8, [x1, #0x10]
000000000041d940	cbz	x8, 0x41dcd4
000000000041d944	mov	x19, x1
000000000041d948	mov	x0, x1
000000000041d94c	bl	__ZN12_GLOBAL__N_114HasRNAMonomersERK11CDObjectSetI8CDObjectE
000000000041d950	tbz	w0, #0x0, 0x41dd30
000000000041d954	mov	x0, x19
000000000041d958	bl	__ZN12_GLOBAL__N_123HasExpandedBaseMonomersERK11CDObjectSetI8CDObjectE
000000000041d95c	cbnz	w0, 0x41dd4c
000000000041d960	ldr	x8, [x19]
000000000041d964	ldr	x20, [x8, #0x20]
000000000041d968	cbz	x20, 0x41dd68
000000000041d96c	mov	x0, x20
000000000041d970	bl	__ZNK8CDObject11GetFragmentEv
000000000041d974	add	x21, sp, #0x8
000000000041d978	add	x8, sp, #0x8
000000000041d97c	bl	__ZNK16CDGroupLikeThing8GetBondsEv
000000000041d980	ldr	x23, [sp, #0x8]
000000000041d984	add	x22, x21, #0x8
000000000041d988	cmp	x23, x22
000000000041d98c	b.eq	0x41da1c
000000000041d990	ldr	x21, [x23, #0x20]
000000000041d994	mov	x0, x21
000000000041d998	bl	__ZNK6CDBond15GetConnectivityEv
000000000041d99c	cmp	w0, #0x2
000000000041d9a0	b.eq	0x41d9f0
000000000041d9a4	mov	x0, x21
000000000041d9a8	bl	__ZNK6CDBond15GetConnectivityEv
000000000041d9ac	cmp	w0, #0x4
000000000041d9b0	b.eq	0x41dcf4
000000000041d9b4	ldr	x9, [x23, #0x8]
000000000041d9b8	cbz	x9, 0x41d9cc
000000000041d9bc	mov	x8, x9
000000000041d9c0	ldr	x9, [x9]
000000000041d9c4	cbnz	x9, 0x41d9bc
000000000041d9c8	b	0x41d9e0
000000000041d9cc	ldr	x8, [x23, #0x10]
000000000041d9d0	ldr	x9, [x8]
000000000041d9d4	cmp	x9, x23
000000000041d9d8	mov	x23, x8
000000000041d9dc	b.ne	0x41d9cc
000000000041d9e0	mov	x23, x8
000000000041d9e4	cmp	x8, x22
000000000041d9e8	b.ne	0x41d990
000000000041d9ec	b	0x41da1c
000000000041d9f0	ldp	x0, x21, [x21, #0xf0]
000000000041d9f4	bl	__ZNK6CDAtom12IsRNAMonomerEv
000000000041d9f8	cbz	w0, 0x41da1c
000000000041d9fc	mov	x0, x21
000000000041da00	bl	__ZNK6CDAtom12IsRNAMonomerEv
000000000041da04	mov	x21, x0
000000000041da08	ldr	x1, [sp, #0x10]
000000000041da0c	add	x0, sp, #0x8
000000000041da10	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000041da14	cbz	w21, 0x41da28
000000000041da18	b	0x41dd00
000000000041da1c	ldr	x1, [sp, #0x10]
000000000041da20	add	x0, sp, #0x8
000000000041da24	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000041da28	sub	x23, x29, #0xd8
000000000041da2c	sub	x0, x29, #0xd8
000000000041da30	mov	x1, x19
000000000041da34	bl	__ZN13SequenceGraphC1ERK11CDObjectSetI8CDObjectE
000000000041da38	stp	xzr, xzr, [x29, #-0xf0]
000000000041da3c	stur	xzr, [x29, #-0xe0]
000000000041da40	ldp	x21, x24, [x29, #-0xa8]
000000000041da44	cmp	x21, x24
000000000041da48	b.eq	0x41db28
000000000041da4c	add	x25, x19, #0x8
000000000041da50	add	x8, sp, #0x8
000000000041da54	mov	x0, x21
000000000041da58	bl	__ZN13SequenceGraph18GetTrimmedBackboneERKNSt3__16vectorIPKNS_4NodeENS0_9allocatorIS4_EEEE
000000000041da5c	add	x8, sp, #0x278
000000000041da60	sub	x0, x29, #0xd8
000000000041da64	add	x1, sp, #0x8
000000000041da68	bl	__ZNK13SequenceGraph34GetOrderedBasesFromOrderedBackboneERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE
000000000041da6c	ldr	x22, [sp, #0x278]
000000000041da70	ldr	x26, [sp, #0x280]
000000000041da74	cmp	x22, x26
000000000041da78	b.eq	0x41daf4
000000000041da7c	ldr	x8, [x22]
000000000041da80	str	x8, [sp, #0x260]
000000000041da84	cbz	x8, 0x41da9c
000000000041da88	add	x1, sp, #0x260
000000000041da8c	mov	x0, x19
000000000041da90	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000041da94	cmp	x25, x0
000000000041da98	b.ne	0x41daac
000000000041da9c	add	x22, x22, #0x8
000000000041daa0	cmp	x22, x26
000000000041daa4	b.ne	0x41da7c
000000000041daa8	b	0x41daf0
000000000041daac	ldp	x22, x8, [x29, #-0xe8]
000000000041dab0	cmp	x22, x8
000000000041dab4	b.eq	0x41dae4
000000000041dab8	stp	xzr, xzr, [x22, #0x8]
000000000041dabc	str	xzr, [x22]
000000000041dac0	ldr	x1, [sp, #0x278]
000000000041dac4	ldr	x2, [sp, #0x280]
000000000041dac8	sub	x8, x2, x1
000000000041dacc	asr	x3, x8, #3
000000000041dad0	mov	x0, x22
000000000041dad4	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000041dad8	add	x8, x22, #0x18
000000000041dadc	stur	x8, [x29, #-0xe8]
000000000041dae0	b	0x41daf0
000000000041dae4	sub	x0, x29, #0xf0
000000000041dae8	add	x1, sp, #0x278
000000000041daec	bl	__ZNSt3__16vectorINS0_IP6CDAtomNS_9allocatorIS2_EEEENS3_IS5_EEE21__push_back_slow_pathIRKS5_EEvOT_
000000000041daf0	ldr	x22, [sp, #0x278]
000000000041daf4	cbz	x22, 0x41db04
000000000041daf8	str	x22, [sp, #0x280]
000000000041dafc	mov	x0, x22
000000000041db00	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041db04	ldr	x0, [sp, #0x8]
000000000041db08	cbz	x0, 0x41db14
000000000041db0c	str	x0, [sp, #0x10]
000000000041db10	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041db14	add	x21, x21, #0x18
000000000041db18	cmp	x21, x24
000000000041db1c	b.ne	0x41da50
000000000041db20	ldp	x0, x8, [x29, #-0xf0]
000000000041db24	b	0x41db30
000000000041db28	mov	x0, #0x0
000000000041db2c	mov	x8, #0x0
000000000041db30	sub	x8, x8, x0
000000000041db34	asr	x8, x8, #3
000000000041db38	mov	x9, #-0x5555555555555556
000000000041db3c	movk	x9, #0xaaab
000000000041db40	mul	x8, x8, x9
000000000041db44	cmp	x8, #0x1
000000000041db48	b.eq	0x41db68
000000000041db4c	cmp	x8, #0x2
000000000041db50	b.ne	0x41ddcc
000000000041db54	add	x1, x0, #0x18
000000000041db58	mov	x2, x19
000000000041db5c	mov	x3, x19
000000000041db60	bl	__ZN12_GLOBAL__N_126JoinInterBackboneBasePairsERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEES8_RK11CDObjectSetI8CDObjectESD_
000000000041db64	b	0x41dc24
000000000041db68	add	x8, sp, #0x278
000000000041db6c	sub	x0, x29, #0xd8
000000000041db70	bl	__ZNK13SequenceGraph20GetValidOrderedBasesEv
000000000041db74	add	x0, sp, #0x8
000000000041db78	add	x1, sp, #0x278
000000000041db7c	bl	__ZN18RNAHairpinAnalyzerC1ERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE
000000000041db80	add	x0, sp, #0x8
000000000041db84	bl	__ZN18RNAHairpinAnalyzer7AnalyzeEv
000000000041db88	add	x8, sp, #0x260
000000000041db8c	add	x0, sp, #0x8
000000000041db90	mov	x1, x19
000000000041db94	bl	__ZNK18RNAHairpinAnalyzer24GetComplementaryPairingsERK11CDObjectSetI8CDObjectE
000000000041db98	add	x0, sp, #0x260
000000000041db9c	mov	x1, x19
000000000041dba0	bl	__ZN12_GLOBAL__N_19JoinBasesERKNSt3__16vectorINS0_4pairIP6CDAtomS4_EENS0_9allocatorIS5_EEEERK11CDObjectSetI8CDObjectE
000000000041dba4	ldr	x0, [sp, #0x260]
000000000041dba8	cbz	x0, 0x41dbb4
000000000041dbac	str	x0, [sp, #0x268]
000000000041dbb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041dbb4	ldr	x0, [sp, #0x80]
000000000041dbb8	cbz	x0, 0x41dbc4
000000000041dbbc	str	x0, [sp, #0x88]
000000000041dbc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041dbc4	ldr	x0, [sp, #0x68]
000000000041dbc8	cbz	x0, 0x41dbd4
000000000041dbcc	str	x0, [sp, #0x70]
000000000041dbd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041dbd4	ldr	x0, [sp, #0x50]
000000000041dbd8	cbz	x0, 0x41dbe4
000000000041dbdc	str	x0, [sp, #0x58]
000000000041dbe0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041dbe4	ldr	x0, [sp, #0x38]
000000000041dbe8	cbz	x0, 0x41dbf4
000000000041dbec	str	x0, [sp, #0x40]
000000000041dbf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041dbf4	add	x8, sp, #0x8
000000000041dbf8	add	x0, x8, #0x18
000000000041dbfc	ldr	x1, [sp, #0x28]
000000000041dc00	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtommEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000041dc04	ldr	x0, [sp, #0x8]
000000000041dc08	cbz	x0, 0x41dc14
000000000041dc0c	str	x0, [sp, #0x10]
000000000041dc10	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041dc14	ldr	x0, [sp, #0x278]
000000000041dc18	cbz	x0, 0x41dc24
000000000041dc1c	str	x0, [sp, #0x280]
000000000041dc20	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041dc24	ldr	x1, [x20, #0x70]
000000000041dc28	add	x0, sp, #0x8
000000000041dc2c	mov	x2, x19
000000000041dc30	mov	w3, #0x0
000000000041dc34	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000041dc38	mov	w8, #0x100
000000000041dc3c	strh	w8, [sp, #0x278]
000000000041dc40	mov	w8, #0x1
000000000041dc44	strb	w8, [sp, #0x27a]
000000000041dc48	add	x19, sp, #0x8
000000000041dc4c	add	x0, sp, #0x278
000000000041dc50	add	x1, sp, #0x8
000000000041dc54	bl	__ZNK20ObjectCleanupHandler15CleanUpSequenceERK11CdSelection
000000000041dc58	add	x20, x23, #0x30
000000000041dc5c	adrp	x8, 610 ; 0x67f000
000000000041dc60	add	x8, x8, #0x120
000000000041dc64	add	x8, x8, #0x10
000000000041dc68	str	x8, [sp, #0x8]
000000000041dc6c	add	x0, x19, #0x238
000000000041dc70	ldr	x1, [sp, #0x248]
000000000041dc74	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000041dc78	add	x0, sp, #0x8
000000000041dc7c	bl	__ZN11CdSelectionD2Ev
000000000041dc80	sub	x8, x29, #0xf0
000000000041dc84	str	x8, [sp, #0x8]
000000000041dc88	add	x0, sp, #0x8
000000000041dc8c	bl	__ZNSt3__16vectorINS0_IP6CDAtomNS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
000000000041dc90	sub	x19, x29, #0xd8
000000000041dc94	add	x0, x19, #0x60
000000000041dc98	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPKN13SequenceGraph4NodeENS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEENS_22__unordered_map_hasherIS5_SC_NS_4hashIS5_EENS_8equal_toIS5_EELb1EEENS_21__unordered_map_equalIS5_SC_SH_SF_Lb1EEENS9_ISC_EEED2Ev
000000000041dc9c	add	x8, x19, #0x48
000000000041dca0	str	x8, [sp, #0x8]
000000000041dca4	add	x0, sp, #0x8
000000000041dca8	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
000000000041dcac	str	x20, [sp, #0x8]
000000000041dcb0	add	x0, sp, #0x8
000000000041dcb4	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
000000000041dcb8	add	x8, x19, #0x18
000000000041dcbc	str	x8, [sp, #0x8]
000000000041dcc0	add	x0, sp, #0x8
000000000041dcc4	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4EdgeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
000000000041dcc8	str	x19, [sp, #0x8]
000000000041dccc	add	x0, sp, #0x8
000000000041dcd0	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4NodeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
000000000041dcd4	add	sp, sp, #0x330
000000000041dcd8	ldp	x29, x30, [sp, #0x50]
000000000041dcdc	ldp	x20, x19, [sp, #0x40]
000000000041dce0	ldp	x22, x21, [sp, #0x30]
000000000041dce4	ldp	x24, x23, [sp, #0x20]
000000000041dce8	ldp	x26, x25, [sp, #0x10]
000000000041dcec	ldp	x28, x27, [sp], #0x60
000000000041dcf0	ret
000000000041dcf4	ldr	x1, [sp, #0x10]
000000000041dcf8	add	x0, sp, #0x8
000000000041dcfc	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000041dd00	mov	w0, #0x10
; ... (truncated 147 instructions)
```

### `SequencePairer::Pair(CDObjectSet<CDObject> const&, CDObjectSet<CDObject> const&) const`

- **符号原名**：`__ZNK14SequencePairer4PairERK11CDObjectSetI8CDObjectES4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：257 行

```asm
000000000041cc28	stp	x22, x21, [sp, #-0x30]!
000000000041cc2c	stp	x20, x19, [sp, #0x10]
000000000041cc30	stp	x29, x30, [sp, #0x20]
000000000041cc34	add	x29, sp, #0x20
000000000041cc38	sub	sp, sp, #0x3d0
000000000041cc3c	mov	x19, x2
000000000041cc40	mov	x20, x1
000000000041cc44	mov	x0, x1
000000000041cc48	bl	__ZN12_GLOBAL__N_114HasRNAMonomersERK11CDObjectSetI8CDObjectE
000000000041cc4c	cbz	w0, 0x41ce20
000000000041cc50	mov	x0, x19
000000000041cc54	bl	__ZN12_GLOBAL__N_114HasRNAMonomersERK11CDObjectSetI8CDObjectE
000000000041cc58	tbz	w0, #0x0, 0x41ce20
000000000041cc5c	mov	x0, x20
000000000041cc60	bl	__ZN12_GLOBAL__N_123HasExpandedBaseMonomersERK11CDObjectSetI8CDObjectE
000000000041cc64	tbnz	w0, #0x0, 0x41ce3c
000000000041cc68	mov	x0, x19
000000000041cc6c	bl	__ZN12_GLOBAL__N_123HasExpandedBaseMonomersERK11CDObjectSetI8CDObjectE
000000000041cc70	cbnz	w0, 0x41ce3c
000000000041cc74	sub	x0, x29, #0xa8
000000000041cc78	mov	x1, x20
000000000041cc7c	bl	__ZN13SequenceGraphC1ERK11CDObjectSetI8CDObjectE
000000000041cc80	add	x0, sp, #0x2c0
000000000041cc84	mov	x1, x19
000000000041cc88	bl	__ZN13SequenceGraphC1ERK11CDObjectSetI8CDObjectE
000000000041cc8c	add	x8, sp, #0x2a8
000000000041cc90	sub	x0, x29, #0xa8
000000000041cc94	bl	__ZNK13SequenceGraph20GetValidOrderedBasesEv
000000000041cc98	add	x8, sp, #0x290
000000000041cc9c	add	x0, sp, #0x2c0
000000000041cca0	bl	__ZNK13SequenceGraph20GetValidOrderedBasesEv
000000000041cca4	add	x0, sp, #0x2a8
000000000041cca8	add	x1, sp, #0x290
000000000041ccac	mov	x2, x20
000000000041ccb0	mov	x3, x19
000000000041ccb4	bl	__ZN12_GLOBAL__N_126JoinInterBackboneBasePairsERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEES8_RK11CDObjectSetI8CDObjectESD_
000000000041ccb8	add	x8, sp, #0x278
000000000041ccbc	str	xzr, [sp, #0x288]
000000000041ccc0	add	x8, x8, #0x8
000000000041ccc4	str	xzr, [sp, #0x280]
000000000041ccc8	str	x8, [sp, #0x278]
000000000041cccc	add	x0, sp, #0x278
000000000041ccd0	mov	x1, x20
000000000041ccd4	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000041ccd8	add	x0, sp, #0x278
000000000041ccdc	mov	x1, x19
000000000041cce0	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000041cce4	ldr	x8, [sp, #0x288]
000000000041cce8	cbz	x8, 0x41ce6c
000000000041ccec	ldr	x8, [sp, #0x278]
000000000041ccf0	ldr	x8, [x8, #0x20]
000000000041ccf4	cbz	x8, 0x41ced0
000000000041ccf8	ldr	x1, [x8, #0x70]
000000000041ccfc	add	x0, sp, #0x8
000000000041cd00	add	x2, sp, #0x278
000000000041cd04	mov	w3, #0x0
000000000041cd08	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000041cd0c	mov	w8, #0x100
000000000041cd10	strh	w8, [sp, #0x260]
000000000041cd14	mov	w8, #0x1
000000000041cd18	strb	w8, [sp, #0x262]
000000000041cd1c	add	x19, sp, #0x8
000000000041cd20	add	x0, sp, #0x260
000000000041cd24	add	x1, sp, #0x8
000000000041cd28	bl	__ZNK20ObjectCleanupHandler15CleanUpSequenceERK11CdSelection
000000000041cd2c	adrp	x8, 611 ; 0x67f000
000000000041cd30	add	x8, x8, #0x120
000000000041cd34	add	x8, x8, #0x10
000000000041cd38	str	x8, [sp, #0x8]
000000000041cd3c	add	x0, x19, #0x238
000000000041cd40	ldr	x1, [sp, #0x248]
000000000041cd44	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000041cd48	add	x0, sp, #0x8
000000000041cd4c	bl	__ZN11CdSelectionD2Ev
000000000041cd50	ldr	x1, [sp, #0x280]
000000000041cd54	add	x0, sp, #0x278
000000000041cd58	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000041cd5c	ldr	x0, [sp, #0x290]
000000000041cd60	cbz	x0, 0x41cd6c
000000000041cd64	str	x0, [sp, #0x298]
000000000041cd68	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041cd6c	ldr	x0, [sp, #0x2a8]
000000000041cd70	cbz	x0, 0x41cd7c
000000000041cd74	str	x0, [sp, #0x2b0]
000000000041cd78	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041cd7c	add	x19, sp, #0x2c0
000000000041cd80	add	x0, x19, #0x60
000000000041cd84	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPKN13SequenceGraph4NodeENS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEENS_22__unordered_map_hasherIS5_SC_NS_4hashIS5_EENS_8equal_toIS5_EELb1EEENS_21__unordered_map_equalIS5_SC_SH_SF_Lb1EEENS9_ISC_EEED2Ev
000000000041cd88	add	x8, x19, #0x48
000000000041cd8c	str	x8, [sp, #0x8]
000000000041cd90	add	x0, sp, #0x8
000000000041cd94	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
000000000041cd98	add	x8, x19, #0x30
000000000041cd9c	str	x8, [sp, #0x8]
000000000041cda0	add	x0, sp, #0x8
000000000041cda4	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
000000000041cda8	add	x8, x19, #0x18
000000000041cdac	str	x8, [sp, #0x8]
000000000041cdb0	add	x0, sp, #0x8
000000000041cdb4	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4EdgeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
000000000041cdb8	str	x19, [sp, #0x8]
000000000041cdbc	add	x0, sp, #0x8
000000000041cdc0	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4NodeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
000000000041cdc4	sub	x19, x29, #0xa8
000000000041cdc8	add	x0, x19, #0x60
000000000041cdcc	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPKN13SequenceGraph4NodeENS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEENS_22__unordered_map_hasherIS5_SC_NS_4hashIS5_EENS_8equal_toIS5_EELb1EEENS_21__unordered_map_equalIS5_SC_SH_SF_Lb1EEENS9_ISC_EEED2Ev
000000000041cdd0	add	x8, x19, #0x48
000000000041cdd4	str	x8, [sp, #0x8]
000000000041cdd8	add	x0, sp, #0x8
000000000041cddc	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
000000000041cde0	add	x8, x19, #0x30
000000000041cde4	str	x8, [sp, #0x8]
000000000041cde8	add	x0, sp, #0x8
000000000041cdec	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
000000000041cdf0	add	x8, x19, #0x18
000000000041cdf4	str	x8, [sp, #0x8]
000000000041cdf8	add	x0, sp, #0x8
000000000041cdfc	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4EdgeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
000000000041ce00	str	x19, [sp, #0x8]
000000000041ce04	add	x0, sp, #0x8
000000000041ce08	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4NodeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
000000000041ce0c	add	sp, sp, #0x3d0
000000000041ce10	ldp	x29, x30, [sp, #0x20]
000000000041ce14	ldp	x20, x19, [sp, #0x10]
000000000041ce18	ldp	x22, x21, [sp], #0x30
000000000041ce1c	ret
000000000041ce20	mov	w0, #0x10
000000000041ce24	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000041ce28	mov	x20, x0
000000000041ce2c	adrp	x1, 534 ; 0x632000
000000000041ce30	add	x1, x1, #0xd4f ; literal pool for: "Automatic pairing is only possible with RNA or DNA sequences"
000000000041ce34	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000041ce38	b	0x41ce54
000000000041ce3c	mov	w0, #0x10
000000000041ce40	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000041ce44	mov	x20, x0
000000000041ce48	adrp	x1, 534 ; 0x632000
000000000041ce4c	add	x1, x1, #0xd8c ; literal pool for: "Automatic pairing is only possible with contracted base monomers"
000000000041ce50	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000041ce54	adrp	x1, 606 ; 0x67a000
000000000041ce58	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000041ce5c	adrp	x2, 606 ; 0x67a000
000000000041ce60	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000041ce64	mov	x0, x20
000000000041ce68	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000041ce6c	mov	w0, #0x20
000000000041ce70	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000041ce74	mov	x20, x0
000000000041ce78	adrp	x1, 534 ; 0x632000
000000000041ce7c	add	x1, x1, #0xdcd ; literal pool for: "!allObjects.empty()"
000000000041ce80	add	x0, sp, #0x8
000000000041ce84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000041ce88	adrp	x1, 534 ; 0x632000
000000000041ce8c	add	x1, x1, #0xde1 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequencePairer.cpp"
000000000041ce90	add	x0, sp, #0x260
000000000041ce94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000041ce98	mov	w21, #0x1
000000000041ce9c	add	x1, sp, #0x8
000000000041cea0	add	x2, sp, #0x260
000000000041cea4	mov	x0, x20
000000000041cea8	mov	w3, #0x1b6
000000000041ceac	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000041ceb0	mov	w21, #0x0
000000000041ceb4	adrp	x1, 606 ; 0x67a000
000000000041ceb8	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000041cebc	adrp	x2, 605 ; 0x679000
000000000041cec0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000041cec4	mov	x0, x20
000000000041cec8	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000041cecc	b	0x41cf30
000000000041ced0	mov	w0, #0x20
000000000041ced4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000041ced8	mov	x20, x0
000000000041cedc	adrp	x1, 534 ; 0x632000
000000000041cee0	add	x1, x1, #0xe52 ; literal pool for: "anyObject"
000000000041cee4	add	x0, sp, #0x8
000000000041cee8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000041ceec	adrp	x1, 534 ; 0x632000
000000000041cef0	add	x1, x1, #0xde1 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequencePairer.cpp"
000000000041cef4	add	x0, sp, #0x260
000000000041cef8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000041cefc	mov	w21, #0x1
000000000041cf00	add	x1, sp, #0x8
000000000041cf04	add	x2, sp, #0x260
000000000041cf08	mov	x0, x20
000000000041cf0c	mov	w3, #0x1b8
000000000041cf10	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000041cf14	mov	w21, #0x0
000000000041cf18	adrp	x1, 606 ; 0x67a000
000000000041cf1c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000041cf20	adrp	x2, 605 ; 0x679000
000000000041cf24	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000041cf28	mov	x0, x20
000000000041cf2c	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000041cf30	brk	#0x1
000000000041cf34	b	0x41cf3c
000000000041cf38	b	0x41cf70
000000000041cf3c	mov	x19, x0
000000000041cf40	ldrsb	w8, [sp, #0x277]
000000000041cf44	tbz	w8, #0x1f, 0x41cf50
000000000041cf48	ldr	x0, [sp, #0x260]
000000000041cf4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041cf50	ldrsb	w8, [sp, #0x1f]
000000000041cf54	tbz	w8, #0x1f, 0x41cf68
000000000041cf58	ldr	x0, [sp, #0x8]
000000000041cf5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041cf60	tbnz	w21, #0x0, 0x41cf90
000000000041cf64	b	0x41cfe8
000000000041cf68	cbnz	w21, 0x41cf90
000000000041cf6c	b	0x41cfe8
000000000041cf70	mov	x19, x0
000000000041cf74	ldrsb	w8, [sp, #0x1f]
000000000041cf78	tbz	w8, #0x1f, 0x41cf90
000000000041cf7c	ldr	x0, [sp, #0x8]
000000000041cf80	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041cf84	b	0x41cf90
000000000041cf88	b	0x41cf8c
000000000041cf8c	mov	x19, x0
000000000041cf90	mov	x0, x20
000000000041cf94	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000041cf98	b	0x41cfe8
000000000041cf9c	mov	x19, x0
000000000041cfa0	add	x0, sp, #0x8
000000000041cfa4	bl	__ZN14CdSetSelectionD1Ev
000000000041cfa8	b	0x41cfe8
000000000041cfac	b	0x41cfe4
000000000041cfb0	mov	x19, x0
000000000041cfb4	b	0x41cff4
000000000041cfb8	mov	x19, x0
000000000041cfbc	b	0x41d004
000000000041cfc0	mov	x19, x0
000000000041cfc4	b	0x41d014
000000000041cfc8	mov	x19, x0
000000000041cfcc	b	0x41d01c
000000000041cfd0	b	0x41cfd4
000000000041cfd4	mov	x19, x0
000000000041cfd8	mov	x0, x20
000000000041cfdc	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000041cfe0	b	0x41d024
000000000041cfe4	mov	x19, x0
000000000041cfe8	ldr	x1, [sp, #0x280]
000000000041cfec	add	x0, sp, #0x278
000000000041cff0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000041cff4	ldr	x0, [sp, #0x290]
000000000041cff8	cbz	x0, 0x41d004
000000000041cffc	str	x0, [sp, #0x298]
000000000041d000	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041d004	ldr	x0, [sp, #0x2a8]
000000000041d008	cbz	x0, 0x41d014
000000000041d00c	str	x0, [sp, #0x2b0]
; ... (truncated 7 instructions)
```

