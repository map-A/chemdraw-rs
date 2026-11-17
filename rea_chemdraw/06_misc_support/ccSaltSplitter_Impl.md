# 类反汇编规范：`ccSaltSplitter_Impl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccSaltSplitter_Impl::ccSaltSplitter_Impl(ccIdentifyIncidentalFragments const*)` | 31 | Medium |
| `ccSaltSplitter_Impl::ccSaltSplitter_Impl(ccIdentifyIncidentalFragments const*)` | 1 | Trivial/Inline |
| `ccSaltSplitter_Impl::~ccSaltSplitter_Impl()` | 15 | Medium |
| `ccSaltSplitter_Impl::~ccSaltSplitter_Impl()` | 15 | Medium |
| `ccSaltSplitter_Impl::SplitSalt(ccMolecule const&, ccMolecule&, ccMolecule&, unsigned int, ccIdentifyIncidentalFragments::FragmentClassification*)` | 58 | Complex |
| `ccSaltSplitter_Impl::MoveIons(ccIdentifyIncidentalFragments::FragmentClassification*)` | 192 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccSaltSplitter_Impl::MoveIons(ccIdentifyIncidentalFragments::FragmentClassification*)`

- **符号原名**：`__ZN19ccSaltSplitter_Impl8MoveIonsEPN29ccIdentifyIncidentalFragments22FragmentClassificationE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：192 行

```asm
00000000004d9300	stp	x28, x27, [sp, #-0x60]!
00000000004d9304	stp	x26, x25, [sp, #0x10]
00000000004d9308	stp	x24, x23, [sp, #0x20]
00000000004d930c	stp	x22, x21, [sp, #0x30]
00000000004d9310	stp	x20, x19, [sp, #0x40]
00000000004d9314	stp	x29, x30, [sp, #0x50]
00000000004d9318	add	x29, sp, #0x50
00000000004d931c	sub	sp, sp, #0x3a0
00000000004d9320	mov	x25, x1
00000000004d9324	mov	x21, x0
00000000004d9328	str	xzr, [sp, #0x230]
00000000004d932c	str	xzr, [sp, #0x228]
00000000004d9330	str	xzr, [sp, #0x238]
00000000004d9334	add	x20, sp, #0x228
00000000004d9338	add	x19, x20, #0x18
00000000004d933c	mov	x0, x19
00000000004d9340	mov	w1, #-0x1
00000000004d9344	bl	__ZN5ccSetC1Ei
00000000004d9348	add	x20, x20, #0x70
00000000004d934c	mov	x0, x20
00000000004d9350	mov	w1, #-0x1
00000000004d9354	bl	__ZN5ccSetC1Ei
00000000004d9358	add	x23, sp, #0x228
00000000004d935c	add	x22, x23, #0xc8
00000000004d9360	mov	x0, x22
00000000004d9364	mov	w1, #-0x1
00000000004d9368	bl	__ZN5ccSetC1Ei
00000000004d936c	add	x23, x23, #0x120
00000000004d9370	mov	x0, x23
00000000004d9374	mov	w1, #-0x1
00000000004d9378	bl	__ZN5ccSetC1Ei
00000000004d937c	add	x8, sp, #0x228
00000000004d9380	cmp	x25, #0x0
00000000004d9384	csel	x27, x8, x25, eq
00000000004d9388	ldr	x24, [x21, #0x8]
00000000004d938c	cbz	x24, 0x4d9500
00000000004d9390	mov	x0, x24
00000000004d9394	mov	w1, #0x20
00000000004d9398	mov	w2, #0x10
00000000004d939c	mov	w3, #0x0
00000000004d93a0	mov	x4, #0x0
00000000004d93a4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000004d93a8	mov	x26, x0
00000000004d93ac	ldr	x8, [x21, #0x20]
00000000004d93b0	ldr	x0, [x8, #0x8]
00000000004d93b4	add	x8, sp, #0x8
00000000004d93b8	mov	x1, x24
00000000004d93bc	mov	x2, #0x0
00000000004d93c0	mov	x3, x27
00000000004d93c4	bl	__ZNK34ccIdentifyIncidentalFragments_Impl8IdentifyERK10ccMoleculePKjPN29ccIdentifyIncidentalFragments22FragmentClassificationE
00000000004d93c8	add	x8, x25, #0x120
00000000004d93cc	cmp	x25, #0x0
00000000004d93d0	csel	x25, x23, x8, eq
00000000004d93d4	add	x8, sp, #0x1d0
00000000004d93d8	add	x0, sp, #0x8
00000000004d93dc	mov	x1, x25
00000000004d93e0	bl	__ZNK5ccSetorERKS_
00000000004d93e4	add	x0, sp, #0x8
00000000004d93e8	bl	__ZN5ccSetD1Ev
00000000004d93ec	mov	x0, x26
00000000004d93f0	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004d93f4	add	x0, x0, #0x18
00000000004d93f8	add	x8, sp, #0x178
00000000004d93fc	add	x1, sp, #0x1d0
00000000004d9400	bl	__ZNK10ccSetArray11UnionOfSetsERK5ccSet
00000000004d9404	mov	x0, x26
00000000004d9408	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004d940c	add	x0, x0, #0x18
00000000004d9410	add	x8, sp, #0x120
00000000004d9414	mov	x1, x25
00000000004d9418	bl	__ZNK10ccSetArray11UnionOfSetsERK5ccSet
00000000004d941c	ldr	w25, [sp, #0x1c8]
00000000004d9420	cmn	w25, #0x1
00000000004d9424	b.eq	0x4d9470
00000000004d9428	mov	w8, #0x1
00000000004d942c	strb	w8, [sp]
00000000004d9430	add	x0, sp, #0x8
00000000004d9434	add	x2, sp, #0x178
00000000004d9438	mov	x1, x24
00000000004d943c	mov	x3, #0x0
00000000004d9440	mov	x4, #0x0
00000000004d9444	mov	x5, #0x0
00000000004d9448	mov	x6, #0x0
00000000004d944c	mov	x7, #0x0
00000000004d9450	bl	__ZN10ccMoleculeC1ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b
00000000004d9454	ldr	x0, [x21, #0x10]
00000000004d9458	ldr	x8, [x0]
00000000004d945c	ldr	x8, [x8, #0x148]
00000000004d9460	add	x1, sp, #0x8
00000000004d9464	blr	x8
00000000004d9468	add	x0, sp, #0x8
00000000004d946c	bl	__ZN10ccMoleculeD1Ev
00000000004d9470	cmn	w25, #0x1
00000000004d9474	cset	w25, ne
00000000004d9478	ldrb	w8, [x21]
00000000004d947c	tbnz	w8, #0x3, 0x4d94cc
00000000004d9480	mov	x0, x24
00000000004d9484	bl	__ZNK10ccMolecule16HasStoichiometryEv
00000000004d9488	cbz	w0, 0x4d9498
00000000004d948c	mov	x0, x24
00000000004d9490	bl	__ZN10ccMolecule18ClearStoichiometryEv
00000000004d9494	mov	w25, #0x1
00000000004d9498	ldr	w8, [sp, #0x170]
00000000004d949c	cmn	w8, #0x1
00000000004d94a0	b.eq	0x4d94cc
00000000004d94a4	adrp	x2, 1308 ; 0x9f5000
00000000004d94a8	add	x2, x2, #0xca0
00000000004d94ac	add	x1, sp, #0x120
00000000004d94b0	mov	x0, x24
00000000004d94b4	mov	w3, #0x1
00000000004d94b8	mov	w4, #0x0
00000000004d94bc	mov	x5, #0x0
00000000004d94c0	mov	x6, #0x0
00000000004d94c4	bl	__ZN10ccMolecule8DeleteABERK5ccSetS2_N20ccMoleculeOrReaction22AdjacentBondsDirectiveENS3_20CompressionDirectiveEPNSt3__16vectorIiNS6_9allocatorIiEEEESB_
00000000004d94c8	b	0x4d94d0
00000000004d94cc	cbz	w25, 0x4d94e8
00000000004d94d0	mov	x0, x24
00000000004d94d4	mov	x1, #0x0
00000000004d94d8	mov	x2, #0x0
00000000004d94dc	bl	__ZN10ccMolecule8CompressEPNSt3__16vectorIiNS0_9allocatorIiEEEES5_
00000000004d94e0	mov	w8, #0x1
00000000004d94e4	strb	w8, [x21, #0x18]
00000000004d94e8	add	x0, sp, #0x120
00000000004d94ec	bl	__ZN5ccSetD1Ev
00000000004d94f0	add	x0, sp, #0x178
00000000004d94f4	bl	__ZN5ccSetD1Ev
00000000004d94f8	add	x0, sp, #0x1d0
00000000004d94fc	bl	__ZN5ccSetD1Ev
00000000004d9500	mov	x0, x23
00000000004d9504	bl	__ZN5ccSetD1Ev
00000000004d9508	mov	x0, x22
00000000004d950c	bl	__ZN5ccSetD1Ev
00000000004d9510	mov	x0, x20
00000000004d9514	bl	__ZN5ccSetD1Ev
00000000004d9518	mov	x0, x19
00000000004d951c	bl	__ZN5ccSetD1Ev
00000000004d9520	ldr	x0, [sp, #0x228]
00000000004d9524	cbz	x0, 0x4d9530
00000000004d9528	str	x0, [sp, #0x230]
00000000004d952c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d9530	add	sp, sp, #0x3a0
00000000004d9534	ldp	x29, x30, [sp, #0x50]
00000000004d9538	ldp	x20, x19, [sp, #0x40]
00000000004d953c	ldp	x22, x21, [sp, #0x30]
00000000004d9540	ldp	x24, x23, [sp, #0x20]
00000000004d9544	ldp	x26, x25, [sp, #0x10]
00000000004d9548	ldp	x28, x27, [sp], #0x60
00000000004d954c	ret
00000000004d9550	mov	x21, x0
00000000004d9554	add	x0, sp, #0x8
00000000004d9558	bl	__ZN10ccMoleculeD1Ev
00000000004d955c	b	0x4d95c8
00000000004d9560	b	0x4d95c4
00000000004d9564	mov	x21, x0
00000000004d9568	add	x0, sp, #0x8
00000000004d956c	b	0x4d95ec
00000000004d9570	b	0x4d9574
00000000004d9574	mov	x21, x0
00000000004d9578	b	0x4d95f0
00000000004d957c	mov	x21, x0
00000000004d9580	mov	x0, x22
00000000004d9584	bl	__ZN5ccSetD1Ev
00000000004d9588	b	0x4d9590
00000000004d958c	mov	x21, x0
00000000004d9590	mov	x0, x20
00000000004d9594	bl	__ZN5ccSetD1Ev
00000000004d9598	b	0x4d95a0
00000000004d959c	mov	x21, x0
00000000004d95a0	mov	x0, x19
00000000004d95a4	bl	__ZN5ccSetD1Ev
00000000004d95a8	b	0x4d95b0
00000000004d95ac	mov	x21, x0
00000000004d95b0	ldr	x0, [sp, #0x228]
00000000004d95b4	cbz	x0, 0x4d95f8
00000000004d95b8	str	x0, [sp, #0x230]
00000000004d95bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d95c0	b	0x4d95f8
00000000004d95c4	mov	x21, x0
00000000004d95c8	add	x0, sp, #0x120
00000000004d95cc	bl	__ZN5ccSetD1Ev
00000000004d95d0	b	0x4d95d8
00000000004d95d4	mov	x21, x0
00000000004d95d8	add	x0, sp, #0x178
00000000004d95dc	bl	__ZN5ccSetD1Ev
00000000004d95e0	b	0x4d95e8
00000000004d95e4	mov	x21, x0
00000000004d95e8	add	x0, sp, #0x1d0
00000000004d95ec	bl	__ZN5ccSetD1Ev
00000000004d95f0	add	x0, sp, #0x228
00000000004d95f4	bl	__ZN29ccIdentifyIncidentalFragments22FragmentClassificationD1Ev
00000000004d95f8	mov	x0, x21
00000000004d95fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSaltSplitter_Impl::SplitSalt(ccMolecule const&, ccMolecule&, ccMolecule&, unsigned int, ccIdentifyIncidentalFragments::FragmentClassification*)`

- **符号原名**：`__ZN19ccSaltSplitter_Impl9SplitSaltERK10ccMoleculeRS0_S3_jPN29ccIdentifyIncidentalFragments22FragmentClassificationE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
00000000004d9218	stp	x24, x23, [sp, #-0x40]!
00000000004d921c	stp	x22, x21, [sp, #0x10]
00000000004d9220	stp	x20, x19, [sp, #0x20]
00000000004d9224	stp	x29, x30, [sp, #0x30]
00000000004d9228	add	x29, sp, #0x30
00000000004d922c	mov	x20, x5
00000000004d9230	mov	x21, x3
00000000004d9234	mov	x22, x2
00000000004d9238	mov	x23, x1
00000000004d923c	mov	x19, x0
00000000004d9240	str	w4, [x0]
00000000004d9244	ldr	x8, [x2]
00000000004d9248	ldr	x8, [x8, #0x148]
00000000004d924c	mov	x0, x2
00000000004d9250	blr	x8
00000000004d9254	ldr	x8, [x21]
00000000004d9258	ldr	x8, [x8, #0x140]
00000000004d925c	mov	x0, x21
00000000004d9260	blr	x8
00000000004d9264	ldr	x8, [x23]
00000000004d9268	ldr	x8, [x8, #0x128]
00000000004d926c	mov	x0, x23
00000000004d9270	blr	x8
00000000004d9274	tbz	w0, #0x0, 0x4d9280
00000000004d9278	mov	w0, #0x0
00000000004d927c	b	0x4d92ec
00000000004d9280	stp	x22, x21, [x19, #0x8]
00000000004d9284	strb	wzr, [x19, #0x18]
00000000004d9288	ldr	w8, [x19]
00000000004d928c	tbnz	w8, #0x0, 0x4d92a0
00000000004d9290	tbnz	w8, #0x1, 0x4d92b4
00000000004d9294	tbnz	w8, #0x2, 0x4d92d0
00000000004d9298	ldrb	w8, [x19, #0x18]
00000000004d929c	b	0x4d92e4
00000000004d92a0	mov	x0, x19
00000000004d92a4	mov	x1, x20
00000000004d92a8	bl	__ZN19ccSaltSplitter_Impl8MoveIonsEPN29ccIdentifyIncidentalFragments22FragmentClassificationE
00000000004d92ac	ldr	w8, [x19]
00000000004d92b0	tbz	w8, #0x1, 0x4d9294
00000000004d92b4	ldr	x0, [x19, #0x8]
00000000004d92b8	bl	__Z12ccNeutralizeR20ccMoleculeOrReaction
00000000004d92bc	ldrb	w8, [x19, #0x18]
00000000004d92c0	orr	w8, w8, w0
00000000004d92c4	strb	w8, [x19, #0x18]
00000000004d92c8	ldr	w8, [x19]
00000000004d92cc	tbz	w8, #0x2, 0x4d9298
00000000004d92d0	ldr	x0, [x19, #0x10]
00000000004d92d4	bl	__Z12ccNeutralizeR20ccMoleculeOrReaction
00000000004d92d8	ldrb	w8, [x19, #0x18]
00000000004d92dc	orr	w8, w8, w0
00000000004d92e0	strb	w8, [x19, #0x18]
00000000004d92e4	tst	w8, #0xff
00000000004d92e8	cset	w0, ne
00000000004d92ec	ldp	x29, x30, [sp, #0x30]
00000000004d92f0	ldp	x20, x19, [sp, #0x20]
00000000004d92f4	ldp	x22, x21, [sp, #0x10]
00000000004d92f8	ldp	x24, x23, [sp], #0x40
00000000004d92fc	ret
```

### `ccSaltSplitter_Impl::ccSaltSplitter_Impl(ccIdentifyIncidentalFragments const*)`

- **符号原名**：`__ZN19ccSaltSplitter_ImplC2EPK29ccIdentifyIncidentalFragments`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000004d9120	stp	x22, x21, [sp, #-0x30]!
00000000004d9124	stp	x20, x19, [sp, #0x10]
00000000004d9128	stp	x29, x30, [sp, #0x20]
00000000004d912c	add	x29, sp, #0x20
00000000004d9130	mov	x20, x1
00000000004d9134	mov	x19, x0
00000000004d9138	str	wzr, [x0]
00000000004d913c	stp	xzr, xzr, [x0, #0x8]
00000000004d9140	strb	wzr, [x0, #0x18]
00000000004d9144	mov	x21, x1
00000000004d9148	cbnz	x1, 0x4d9164
00000000004d914c	mov	w0, #0x10
00000000004d9150	bl	0x889298 ; symbol stub for: __Znwm
00000000004d9154	mov	x21, x0
00000000004d9158	mov	w1, #0x1
00000000004d915c	mov	w2, #0x0
00000000004d9160	bl	__ZN29ccIdentifyIncidentalFragmentsC2Ebj
00000000004d9164	cmp	x20, #0x0
00000000004d9168	cset	w8, eq
00000000004d916c	str	x21, [x19, #0x20]
00000000004d9170	strb	w8, [x19, #0x28]
00000000004d9174	mov	x0, x19
00000000004d9178	ldp	x29, x30, [sp, #0x20]
00000000004d917c	ldp	x20, x19, [sp, #0x10]
00000000004d9180	ldp	x22, x21, [sp], #0x30
00000000004d9184	ret
00000000004d9188	mov	x19, x0
00000000004d918c	mov	x0, x21
00000000004d9190	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d9194	mov	x0, x19
00000000004d9198	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSaltSplitter_Impl::~ccSaltSplitter_Impl()`

- **符号原名**：`__ZN19ccSaltSplitter_ImplD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000004d91a0	stp	x20, x19, [sp, #-0x20]!
00000000004d91a4	stp	x29, x30, [sp, #0x10]
00000000004d91a8	add	x29, sp, #0x10
00000000004d91ac	mov	x19, x0
00000000004d91b0	ldrb	w8, [x0, #0x28]
00000000004d91b4	cbz	w8, 0x4d91cc
00000000004d91b8	ldr	x0, [x19, #0x20]
00000000004d91bc	cbz	x0, 0x4d91cc
00000000004d91c0	ldr	x8, [x0]
00000000004d91c4	ldr	x8, [x8, #0x8]
00000000004d91c8	blr	x8
00000000004d91cc	mov	x0, x19
00000000004d91d0	ldp	x29, x30, [sp, #0x10]
00000000004d91d4	ldp	x20, x19, [sp], #0x20
00000000004d91d8	ret
```

### `ccSaltSplitter_Impl::~ccSaltSplitter_Impl()`

- **符号原名**：`__ZN19ccSaltSplitter_ImplD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000004d91dc	stp	x20, x19, [sp, #-0x20]!
00000000004d91e0	stp	x29, x30, [sp, #0x10]
00000000004d91e4	add	x29, sp, #0x10
00000000004d91e8	mov	x19, x0
00000000004d91ec	ldrb	w8, [x0, #0x28]
00000000004d91f0	cbz	w8, 0x4d9208
00000000004d91f4	ldr	x0, [x19, #0x20]
00000000004d91f8	cbz	x0, 0x4d9208
00000000004d91fc	ldr	x8, [x0]
00000000004d9200	ldr	x8, [x8, #0x8]
00000000004d9204	blr	x8
00000000004d9208	mov	x0, x19
00000000004d920c	ldp	x29, x30, [sp, #0x10]
00000000004d9210	ldp	x20, x19, [sp], #0x20
00000000004d9214	ret
```

