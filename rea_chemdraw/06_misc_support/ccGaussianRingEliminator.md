# 类反汇编规范：`ccGaussianRingEliminator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：19

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccGaussianRingEliminator::ccGaussianRingEliminator(ccRingInfo const&, ccSet const*, bool)` | 1 | Trivial/Inline |
| `ccGaussianRingEliminator::FindComposingRings(ccSet const&, ccSet&)` | 10 | Medium |
| `ccGaussianRingEliminator::ccGaussianRingEliminator(bool)` | 4 | Trivial/Inline |
| `ccGaussianRingEliminator::ccGaussianRingEliminator(bool)` | 4 | Trivial/Inline |
| `ccGaussianRingEliminator::ccGaussianRingEliminator(ccRingInfo const&, ccSet const*, bool)` | 57 | Complex |
| `ccGaussianRingEliminator::AddRing(int, ccSet const&)` | 5 | Medium |
| `ccGaussianRingEliminator::RBPair::RBPair(ccSet const&, ccSet const&)` | 31 | Medium |
| `ccGaussianRingEliminator::RBPair::RBPair(ccSet const&, ccSet const&)` | 1 | Trivial/Inline |
| `ccGaussianRingEliminator::RBPair::operator^=(ccGaussianRingEliminator::RBPair const&)` | 22 | Medium |
| `ccGaussianRingEliminator::RBPair::RemoveRing(int, ccSet const&)` | 23 | Medium |
| `ccGaussianRingEliminator::RBPair::OnChangeRingNumber(int, int)` | 14 | Medium |
| `ccGaussianRingEliminator::DoEverything(bool, int, ccSet const&, ccSet*)` | 119 | Complex |
| `ccGaussianRingEliminator::TidyOneLine(int)` | 66 | Complex |
| `ccGaussianRingEliminator::FindOrAddRing(int, ccSet const&, ccSet&)` | 5 | Medium |
| `ccGaussianRingEliminator::RemoveRing(int, ccSet const&)` | 41 | Complex |
| `ccGaussianRingEliminator::NormalizeAndDeleteEmpties()` | 96 | Complex |
| `ccGaussianRingEliminator::OnChangeRingNumber(int, int)` | 46 | Complex |
| `ccGaussianRingEliminator::MakeTidy()` | 27 | Medium |
| `ccGaussianRingEliminator::RBPair* std::__1::__uninitialized_allocator_move_if_noexcept[abi:ue170006]<std::__1::allocator<ccGaussianRingEliminator::RBPair>, ccGaussianRingEliminator::RBPair*, ccGaussianRingEliminator::RBPair*, ccGaussianRingEliminator::RBPair*>(std::__1::allocator<ccGaussianRingEliminator::RBPair>&, ccGaussianRingEliminator::RBPair*, ccGaussianRingEliminator::RBPair*, ccGaussianRingEliminator::RBPair*)` | 42 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccGaussianRingEliminator::DoEverything(bool, int, ccSet const&, ccSet*)`

- **符号原名**：`__ZN24ccGaussianRingEliminator12DoEverythingEbiRK5ccSetPS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：119 行

```asm
000000000061542c	sub	sp, sp, #0x1c0
0000000000615430	stp	x28, x27, [sp, #0x170]
0000000000615434	stp	x24, x23, [sp, #0x180]
0000000000615438	stp	x22, x21, [sp, #0x190]
000000000061543c	stp	x20, x19, [sp, #0x1a0]
0000000000615440	stp	x29, x30, [sp, #0x1b0]
0000000000615444	add	x29, sp, #0x1b0
0000000000615448	mov	x21, x4
000000000061544c	mov	x20, x2
0000000000615450	mov	x22, x1
0000000000615454	mov	x19, x0
0000000000615458	sub	x0, x29, #0x98
000000000061545c	mov	x1, x3
0000000000615460	bl	__ZN5ccSetC1ERKS_
0000000000615464	add	x23, sp, #0xc0
0000000000615468	add	x0, sp, #0xc0
000000000061546c	mov	w1, #-0x1
0000000000615470	bl	__ZN5ccSetC1Ei
0000000000615474	cmp	x21, #0x0
0000000000615478	csel	x21, x23, x21, eq
000000000061547c	ldp	x9, x8, [x19]
0000000000615480	sub	x8, x8, x9
0000000000615484	lsr	x8, x8, #3
0000000000615488	mov	w9, #0x37a7
000000000061548c	movk	w9, #0xe9bd, lsl #16
0000000000615490	mul	w1, w8, w9
0000000000615494	mov	x0, x21
0000000000615498	bl	__ZN5ccSet14EmptyAndResizeEi
000000000061549c	sub	x0, x29, #0x98
00000000006154a0	mov	w1, #-0x1
00000000006154a4	bl	__ZNK5ccSet7NextMemEi
00000000006154a8	ldp	x24, x9, [x19]
00000000006154ac	cmp	x24, x9
00000000006154b0	b.eq	0x615518
00000000006154b4	mov	x8, x0
00000000006154b8	mov	w23, #0x0
00000000006154bc	ldr	w10, [x24]
00000000006154c0	cmp	w8, w10
00000000006154c4	b.gt	0x615500
00000000006154c8	b.lt	0x615510
00000000006154cc	add	x1, x24, #0x60
00000000006154d0	sub	x0, x29, #0x98
00000000006154d4	bl	__ZN5ccSeteOERKS_
00000000006154d8	add	x1, x24, #0x8
00000000006154dc	mov	x0, x21
00000000006154e0	bl	__ZN5ccSeteOERKS_
00000000006154e4	sub	x0, x29, #0x98
00000000006154e8	mov	w1, #-0x1
00000000006154ec	bl	__ZNK5ccSet7NextMemEi
00000000006154f0	mov	x8, x0
00000000006154f4	cmn	w0, #0x1
00000000006154f8	b.eq	0x6155b4
00000000006154fc	ldr	x9, [x19, #0x8]
0000000000615500	add	x24, x24, #0xb8
0000000000615504	add	w23, w23, #0x1
0000000000615508	cmp	x24, x9
000000000061550c	b.ne	0x6154bc
0000000000615510	cbnz	w22, 0x615520
0000000000615514	b	0x615580
0000000000615518	mov	w23, #0x0
000000000061551c	cbz	w22, 0x615580
0000000000615520	mov	x0, x21
0000000000615524	mov	x1, x20
0000000000615528	mov	w2, #0x1
000000000061552c	bl	__ZN5ccSet6SetMemEib
0000000000615530	ldr	x20, [x19]
0000000000615534	add	x0, sp, #0x8
0000000000615538	sub	x2, x29, #0x98
000000000061553c	mov	x1, x21
0000000000615540	bl	__ZN24ccGaussianRingEliminator6RBPairC2ERK5ccSetS3_
0000000000615544	mov	w8, #0xb8
0000000000615548	umaddl	x1, w23, w8, x20
000000000061554c	add	x20, sp, #0x8
0000000000615550	add	x2, sp, #0x8
0000000000615554	mov	x0, x19
0000000000615558	bl	__ZNSt3__16vectorIN24ccGaussianRingEliminator6RBPairENS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EEOS2_
000000000061555c	add	x0, x20, #0x60
0000000000615560	bl	__ZN5ccSetD1Ev
0000000000615564	add	x0, x20, #0x8
0000000000615568	bl	__ZN5ccSetD1Ev
000000000061556c	ldrb	w8, [x19, #0x18]
0000000000615570	cbz	w8, 0x615580
0000000000615574	mov	x0, x19
0000000000615578	mov	x1, x23
000000000061557c	bl	__ZN24ccGaussianRingEliminator11TidyOneLineEi
0000000000615580	mov	w19, #0x1
0000000000615584	add	x0, sp, #0xc0
0000000000615588	bl	__ZN5ccSetD1Ev
000000000061558c	sub	x0, x29, #0x98
0000000000615590	bl	__ZN5ccSetD1Ev
0000000000615594	mov	x0, x19
0000000000615598	ldp	x29, x30, [sp, #0x1b0]
000000000061559c	ldp	x20, x19, [sp, #0x1a0]
00000000006155a0	ldp	x22, x21, [sp, #0x190]
00000000006155a4	ldp	x24, x23, [sp, #0x180]
00000000006155a8	ldp	x28, x27, [sp, #0x170]
00000000006155ac	add	sp, sp, #0x1c0
00000000006155b0	ret
00000000006155b4	mov	w19, #0x0
00000000006155b8	b	0x615584
00000000006155bc	mov	x19, x0
00000000006155c0	add	x0, x20, #0x60
00000000006155c4	bl	__ZN5ccSetD1Ev
00000000006155c8	add	x0, x20, #0x8
00000000006155cc	bl	__ZN5ccSetD1Ev
00000000006155d0	b	0x6155f0
00000000006155d4	b	0x6155ec
00000000006155d8	b	0x6155ec
00000000006155dc	b	0x6155ec
00000000006155e0	b	0x6155ec
00000000006155e4	mov	x19, x0
00000000006155e8	b	0x6155f8
00000000006155ec	mov	x19, x0
00000000006155f0	add	x0, sp, #0xc0
00000000006155f4	bl	__ZN5ccSetD1Ev
00000000006155f8	sub	x0, x29, #0x98
00000000006155fc	bl	__ZN5ccSetD1Ev
0000000000615600	mov	x0, x19
0000000000615604	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGaussianRingEliminator::NormalizeAndDeleteEmpties()`

- **符号原名**：`__ZN24ccGaussianRingEliminator25NormalizeAndDeleteEmptiesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：96 行

```asm
0000000000615970	sub	sp, sp, #0x70
0000000000615974	stp	x28, x27, [sp, #0x10]
0000000000615978	stp	x26, x25, [sp, #0x20]
000000000061597c	stp	x24, x23, [sp, #0x30]
0000000000615980	stp	x22, x21, [sp, #0x40]
0000000000615984	stp	x20, x19, [sp, #0x50]
0000000000615988	stp	x29, x30, [sp, #0x60]
000000000061598c	add	x29, sp, #0x60
0000000000615990	mov	x19, x0
0000000000615994	ldp	x8, x2, [x0]
0000000000615998	cmp	x2, x8
000000000061599c	b.eq	0x615ab8
00000000006159a0	mov	x26, #0x0
00000000006159a4	mov	w20, #0x0
00000000006159a8	mov	w22, #0x0
00000000006159ac	mov	w23, #0xb8
00000000006159b0	mov	x24, #0x37a7
00000000006159b4	movk	x24, #0xe9bd, lsl #16
00000000006159b8	movk	x24, #0x6f4d, lsl #32
00000000006159bc	movk	x24, #0xd37a, lsl #48
00000000006159c0	madd	x3, x26, x23, x8
00000000006159c4	ldr	w9, [x3, #0xb0]
00000000006159c8	cmn	w9, #0x1
00000000006159cc	b.eq	0x615a78
00000000006159d0	add	w22, w22, #0x1
00000000006159d4	sxtw	x25, w22
00000000006159d8	sub	x9, x2, x8
00000000006159dc	asr	x9, x9, #3
00000000006159e0	mul	x9, x9, x24
00000000006159e4	cmp	x9, w22, sxtw
00000000006159e8	b.ls	0x615aa8
00000000006159ec	str	w20, [sp, #0x4]
00000000006159f0	ldr	w20, [x3]
00000000006159f4	smull	x27, w25, w23
00000000006159f8	mov	x28, x25
00000000006159fc	add	x8, x8, x27
0000000000615a00	ldr	w9, [x8, #0xb0]
0000000000615a04	cmn	w9, #0x1
0000000000615a08	b.eq	0x615a50
0000000000615a0c	add	x0, x8, #0x60
0000000000615a10	mov	w1, #-0x1
0000000000615a14	bl	__ZNK5ccSet7NextMemEi
0000000000615a18	cmp	w0, w20
0000000000615a1c	b.ge	0x615a3c
0000000000615a20	mov	x21, x0
0000000000615a24	ldr	x8, [x19]
0000000000615a28	madd	x0, x26, x23, x8
0000000000615a2c	add	x1, x8, x27
0000000000615a30	bl	__ZNSt3__14swapB8ue170006IN24ccGaussianRingEliminator6RBPairEEENS_9enable_ifIXaasr21is_move_constructibleIT_EE5valuesr18is_move_assignableIS4_EE5valueEvE4typeERS4_S7_
0000000000615a34	mov	x20, x21
0000000000615a38	b	0x615a50
0000000000615a3c	b.ne	0x615a50
0000000000615a40	ldr	x8, [x19]
0000000000615a44	madd	x1, x26, x23, x8
0000000000615a48	add	x0, x8, x27
0000000000615a4c	bl	__ZN24ccGaussianRingEliminator6RBPaireOERKS0_
0000000000615a50	add	x28, x28, #0x1
0000000000615a54	ldp	x8, x2, [x19]
0000000000615a58	sub	x9, x2, x8
0000000000615a5c	asr	x9, x9, #3
0000000000615a60	mul	x9, x9, x24
0000000000615a64	add	x27, x27, #0xb8
0000000000615a68	cmp	x9, x28
0000000000615a6c	b.hi	0x6159fc
0000000000615a70	ldr	w20, [sp, #0x4]
0000000000615a74	b	0x615aa8
0000000000615a78	add	w20, w20, #0x1
0000000000615a7c	add	x1, x3, #0xb8
0000000000615a80	add	x0, sp, #0x8
0000000000615a84	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IPN24ccGaussianRingEliminator6RBPairES6_S6_EENS_4pairIT_T1_EES8_T0_S9_
0000000000615a88	mov	x0, x19
0000000000615a8c	bl	__ZNSt3__16vectorIN24ccGaussianRingEliminator6RBPairENS_9allocatorIS2_EEE22__base_destruct_at_endB8ue170006EPS2_
0000000000615a90	ldp	x8, x2, [x19]
0000000000615a94	mov	x9, x22
0000000000615a98	sxtw	x25, w9
0000000000615a9c	sub	x9, x2, x8
0000000000615aa0	asr	x9, x9, #3
0000000000615aa4	mul	x9, x9, x24
0000000000615aa8	mov	x26, x25
0000000000615aac	cmp	x9, x25
0000000000615ab0	b.hi	0x6159c0
0000000000615ab4	b	0x615abc
0000000000615ab8	mov	w20, #0x0
0000000000615abc	ldrb	w8, [x19, #0x18]
0000000000615ac0	cbz	w8, 0x615acc
0000000000615ac4	mov	x0, x19
0000000000615ac8	bl	__ZN24ccGaussianRingEliminator8MakeTidyEv
0000000000615acc	mov	x0, x20
0000000000615ad0	ldp	x29, x30, [sp, #0x60]
0000000000615ad4	ldp	x20, x19, [sp, #0x50]
0000000000615ad8	ldp	x22, x21, [sp, #0x40]
0000000000615adc	ldp	x24, x23, [sp, #0x30]
0000000000615ae0	ldp	x26, x25, [sp, #0x20]
0000000000615ae4	ldp	x28, x27, [sp, #0x10]
0000000000615ae8	add	sp, sp, #0x70
0000000000615aec	ret
```

### `ccGaussianRingEliminator::TidyOneLine(int)`

- **符号原名**：`__ZN24ccGaussianRingEliminator11TidyOneLineEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000006157b0	stp	x26, x25, [sp, #-0x50]!
00000000006157b4	stp	x24, x23, [sp, #0x10]
00000000006157b8	stp	x22, x21, [sp, #0x20]
00000000006157bc	stp	x20, x19, [sp, #0x30]
00000000006157c0	stp	x29, x30, [sp, #0x40]
00000000006157c4	add	x29, sp, #0x40
00000000006157c8	mov	x21, x1
00000000006157cc	mov	x19, x0
00000000006157d0	sxtw	x22, w21
00000000006157d4	mov	w8, #0xb8
00000000006157d8	smull	x9, w1, w8
00000000006157dc	ldp	x8, x10, [x0]
00000000006157e0	ldr	w20, [x8, x9]
00000000006157e4	add	w9, w1, #0x1
00000000006157e8	sub	x10, x10, x8
00000000006157ec	lsr	x10, x10, #3
00000000006157f0	mov	w23, #0x37a7
00000000006157f4	movk	w23, #0xe9bd, lsl #16
00000000006157f8	mul	w10, w10, w23
00000000006157fc	cmp	w9, w10
0000000000615800	b.ge	0x615858
0000000000615804	add	x24, x22, #0x1
0000000000615808	mov	w25, #0xb8
000000000061580c	smull	x9, w22, w25
0000000000615810	add	x26, x9, #0xb8
0000000000615814	ldr	w1, [x8, x26]
0000000000615818	smaddl	x8, w22, w25, x8
000000000061581c	add	x0, x8, #0x60
0000000000615820	bl	__ZNK5ccSet5IsMemEi
0000000000615824	cbz	w0, 0x615838
0000000000615828	ldr	x8, [x19]
000000000061582c	add	x1, x8, x26
0000000000615830	smaddl	x0, w22, w25, x8
0000000000615834	bl	__ZN24ccGaussianRingEliminator6RBPaireOERKS0_
0000000000615838	add	x24, x24, #0x1
000000000061583c	ldp	x8, x9, [x19]
0000000000615840	sub	x9, x9, x8
0000000000615844	lsr	x9, x9, #3
0000000000615848	mul	w9, w9, w23
000000000061584c	add	x26, x26, #0xb8
0000000000615850	cmp	x24, w9, sxtw
0000000000615854	b.lt	0x615814
0000000000615858	cmp	w21, #0x1
000000000061585c	b.lt	0x6158a0
0000000000615860	mov	x23, #0x0
0000000000615864	mov	w24, #0xb8
0000000000615868	umull	x21, w21, w24
000000000061586c	ldr	x8, [x19]
0000000000615870	add	x8, x8, x23
0000000000615874	add	x0, x8, #0x60
0000000000615878	mov	x1, x20
000000000061587c	bl	__ZNK5ccSet5IsMemEi
0000000000615880	cbz	w0, 0x615894
0000000000615884	ldr	x8, [x19]
0000000000615888	smaddl	x1, w22, w24, x8
000000000061588c	add	x0, x8, x23
0000000000615890	bl	__ZN24ccGaussianRingEliminator6RBPaireOERKS0_
0000000000615894	add	x23, x23, #0xb8
0000000000615898	cmp	x21, x23
000000000061589c	b.ne	0x61586c
00000000006158a0	ldp	x29, x30, [sp, #0x40]
00000000006158a4	ldp	x20, x19, [sp, #0x30]
00000000006158a8	ldp	x22, x21, [sp, #0x20]
00000000006158ac	ldp	x24, x23, [sp, #0x10]
00000000006158b0	ldp	x26, x25, [sp], #0x50
00000000006158b4	ret
```

### `ccGaussianRingEliminator::ccGaussianRingEliminator(ccRingInfo const&, ccSet const*, bool)`

- **符号原名**：`__ZN24ccGaussianRingEliminatorC2ERK10ccRingInfoPK5ccSetb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
00000000006151c8	sub	sp, sp, #0x90
00000000006151cc	stp	x22, x21, [sp, #0x60]
00000000006151d0	stp	x20, x19, [sp, #0x70]
00000000006151d4	stp	x29, x30, [sp, #0x80]
00000000006151d8	add	x29, sp, #0x80
00000000006151dc	mov	x21, x2
00000000006151e0	mov	x20, x1
00000000006151e4	mov	x19, x0
00000000006151e8	stp	xzr, xzr, [x0]
00000000006151ec	str	xzr, [x0, #0x10]
00000000006151f0	strb	w3, [x0, #0x18]
00000000006151f4	add	x1, x1, #0x548
00000000006151f8	add	x0, sp, #0x8
00000000006151fc	bl	__ZN5ccSetC1ERKS_
0000000000615200	cbz	x21, 0x615210
0000000000615204	add	x0, sp, #0x8
0000000000615208	mov	x1, x21
000000000061520c	bl	__ZN5ccSetaSERKS_
0000000000615210	add	x0, sp, #0x8
0000000000615214	mov	w1, #-0x1
0000000000615218	bl	__ZNK5ccSet7NextMemEi
000000000061521c	mov	x21, x0
0000000000615220	cmn	w21, #0x1
0000000000615224	b.eq	0x61525c
0000000000615228	ldr	x8, [x20, #0x420]
000000000061522c	ldr	x8, [x8, w21, sxtw #3]
0000000000615230	add	x3, x8, #0x58
0000000000615234	mov	x0, x19
0000000000615238	mov	w1, #0x1
000000000061523c	mov	x2, x21
0000000000615240	mov	x4, #0x0
0000000000615244	bl	__ZN24ccGaussianRingEliminator12DoEverythingEbiRK5ccSetPS0_
0000000000615248	add	x0, sp, #0x8
000000000061524c	mov	x1, x21
0000000000615250	bl	__ZNK5ccSet7NextMemEi
0000000000615254	mov	x21, x0
0000000000615258	b	0x615220
000000000061525c	add	x0, sp, #0x8
0000000000615260	bl	__ZN5ccSetD1Ev
0000000000615264	mov	x0, x19
0000000000615268	ldp	x29, x30, [sp, #0x80]
000000000061526c	ldp	x20, x19, [sp, #0x70]
0000000000615270	ldp	x22, x21, [sp, #0x60]
0000000000615274	add	sp, sp, #0x90
0000000000615278	ret
000000000061527c	b	0x61528c
0000000000615280	b	0x61528c
0000000000615284	mov	x20, x0
0000000000615288	b	0x615298
000000000061528c	mov	x20, x0
0000000000615290	add	x0, sp, #0x8
0000000000615294	bl	__ZN5ccSetD1Ev
0000000000615298	str	x19, [sp, #0x8]
000000000061529c	add	x0, sp, #0x8
00000000006152a0	bl	__ZNSt3__16vectorIN24ccGaussianRingEliminator6RBPairENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000006152a4	mov	x0, x20
00000000006152a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGaussianRingEliminator::OnChangeRingNumber(int, int)`

- **符号原名**：`__ZN24ccGaussianRingEliminator18OnChangeRingNumberEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
0000000000615af0	stp	x26, x25, [sp, #-0x50]!
0000000000615af4	stp	x24, x23, [sp, #0x10]
0000000000615af8	stp	x22, x21, [sp, #0x20]
0000000000615afc	stp	x20, x19, [sp, #0x30]
0000000000615b00	stp	x29, x30, [sp, #0x40]
0000000000615b04	add	x29, sp, #0x40
0000000000615b08	ldp	x8, x9, [x0]
0000000000615b0c	cmp	x9, x8
0000000000615b10	b.eq	0x615b90
0000000000615b14	mov	x19, x2
0000000000615b18	mov	x20, x1
0000000000615b1c	mov	x21, x0
0000000000615b20	mov	x23, #0x0
0000000000615b24	mov	w24, #0x8
0000000000615b28	mov	x25, #0x37a7
0000000000615b2c	movk	x25, #0xe9bd, lsl #16
0000000000615b30	movk	x25, #0x6f4d, lsl #32
0000000000615b34	movk	x25, #0xd37a, lsl #48
0000000000615b38	add	x0, x8, x24
0000000000615b3c	mov	x1, x20
0000000000615b40	bl	__ZNK5ccSet5IsMemEi
0000000000615b44	cbz	w0, 0x615b70
0000000000615b48	ldr	x8, [x21]
0000000000615b4c	add	x22, x8, x24
0000000000615b50	mov	x0, x22
0000000000615b54	mov	x1, x20
0000000000615b58	mov	w2, #0x0
0000000000615b5c	bl	__ZN5ccSet6SetMemEib
0000000000615b60	mov	x0, x22
0000000000615b64	mov	x1, x19
0000000000615b68	mov	w2, #0x1
0000000000615b6c	bl	__ZN5ccSet6SetMemEib
0000000000615b70	add	x23, x23, #0x1
0000000000615b74	ldp	x8, x9, [x21]
0000000000615b78	sub	x9, x9, x8
0000000000615b7c	asr	x9, x9, #3
0000000000615b80	mul	x9, x9, x25
0000000000615b84	add	x24, x24, #0xb8
0000000000615b88	cmp	x9, x23
0000000000615b8c	b.hi	0x615b38
0000000000615b90	ldp	x29, x30, [sp, #0x40]
0000000000615b94	ldp	x20, x19, [sp, #0x30]
0000000000615b98	ldp	x22, x21, [sp, #0x20]
0000000000615b9c	ldp	x24, x23, [sp, #0x10]
0000000000615ba0	ldp	x26, x25, [sp], #0x50
0000000000615ba4	ret
```

### `ccGaussianRingEliminator::RBPair* std::__1::__uninitialized_allocator_move_if_noexcept[abi:ue170006]<std::__1::allocator<ccGaussianRingEliminator::RBPair>, ccGaussianRingEliminator::RBPair*, ccGaussianRingEliminator::RBPair*, ccGaussianRingEliminator::RBPair*>(std::__1::allocator<ccGaussianRingEliminator::RBPair>&, ccGaussianRingEliminator::RBPair*, ccGaussianRingEliminator::RBPair*, ccGaussianRingEliminator::RBPair*)`

- **符号原名**：`__ZNSt3__142__uninitialized_allocator_move_if_noexceptB8ue170006INS_9allocatorIN24ccGaussianRingEliminator6RBPairEEEPS3_S5_S5_EET2_RT_T0_T1_S6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000061a090	sub	sp, sp, #0x60
000000000061a094	stp	x22, x21, [sp, #0x30]
000000000061a098	stp	x20, x19, [sp, #0x40]
000000000061a09c	stp	x29, x30, [sp, #0x50]
000000000061a0a0	add	x29, sp, #0x50
000000000061a0a4	mov	x19, x3
000000000061a0a8	stp	x3, x3, [sp, #0x20]
000000000061a0ac	add	x8, sp, #0x20
000000000061a0b0	stp	x0, x8, [sp]
000000000061a0b4	add	x8, sp, #0x28
000000000061a0b8	str	x8, [sp, #0x10]
000000000061a0bc	strb	wzr, [sp, #0x18]
000000000061a0c0	cmp	x1, x2
000000000061a0c4	b.eq	0x61a0fc
000000000061a0c8	mov	x20, x2
000000000061a0cc	mov	x21, x1
000000000061a0d0	mov	x22, x0
000000000061a0d4	mov	x0, x22
000000000061a0d8	mov	x1, x19
000000000061a0dc	mov	x2, x21
000000000061a0e0	bl	__ZNSt3__19allocatorIN24ccGaussianRingEliminator6RBPairEE9constructB8ue170006IS2_JRKS2_EEEvPT_DpOT0_
000000000061a0e4	add	x21, x21, #0xb8
000000000061a0e8	ldr	x8, [sp, #0x28]
000000000061a0ec	add	x19, x8, #0xb8
000000000061a0f0	str	x19, [sp, #0x28]
000000000061a0f4	cmp	x21, x20
000000000061a0f8	b.ne	0x61a0d4
000000000061a0fc	mov	w8, #0x1
000000000061a100	strb	w8, [sp, #0x18]
000000000061a104	mov	x0, sp
000000000061a108	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN24ccGaussianRingEliminator6RBPairEEEPS4_EEED2B8ue170006Ev
000000000061a10c	mov	x0, x19
000000000061a110	ldp	x29, x30, [sp, #0x50]
000000000061a114	ldp	x20, x19, [sp, #0x40]
000000000061a118	ldp	x22, x21, [sp, #0x30]
000000000061a11c	add	sp, sp, #0x60
000000000061a120	ret
000000000061a124	mov	x19, x0
000000000061a128	mov	x0, sp
000000000061a12c	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN24ccGaussianRingEliminator6RBPairEEEPS4_EEED2B8ue170006Ev
000000000061a130	mov	x0, x19
000000000061a134	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGaussianRingEliminator::RemoveRing(int, ccSet const&)`

- **符号原名**：`__ZN24ccGaussianRingEliminator10RemoveRingEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000006158cc	stp	x24, x23, [sp, #-0x40]!
00000000006158d0	stp	x22, x21, [sp, #0x10]
00000000006158d4	stp	x20, x19, [sp, #0x20]
00000000006158d8	stp	x29, x30, [sp, #0x30]
00000000006158dc	add	x29, sp, #0x30
00000000006158e0	mov	x20, x0
00000000006158e4	ldp	x8, x9, [x0]
00000000006158e8	cmp	x9, x8
00000000006158ec	b.eq	0x615958
00000000006158f0	mov	x19, x2
00000000006158f4	mov	x21, x1
00000000006158f8	mov	x22, #0x0
00000000006158fc	mov	w23, #0x8
0000000000615900	mov	x24, #0x37a7
0000000000615904	movk	x24, #0xe9bd, lsl #16
0000000000615908	movk	x24, #0x6f4d, lsl #32
000000000061590c	movk	x24, #0xd37a, lsl #48
0000000000615910	add	x0, x8, x23
0000000000615914	mov	x1, x21
0000000000615918	bl	__ZNK5ccSet5IsMemEi
000000000061591c	cbz	w0, 0x615938
0000000000615920	ldr	x8, [x20]
0000000000615924	add	x8, x8, x23
0000000000615928	sub	x0, x8, #0x8
000000000061592c	mov	x1, x21
0000000000615930	mov	x2, x19
0000000000615934	bl	__ZN24ccGaussianRingEliminator6RBPair10RemoveRingEiRK5ccSet
0000000000615938	add	x22, x22, #0x1
000000000061593c	ldp	x8, x9, [x20]
0000000000615940	sub	x9, x9, x8
0000000000615944	asr	x9, x9, #3
0000000000615948	mul	x9, x9, x24
000000000061594c	add	x23, x23, #0xb8
0000000000615950	cmp	x9, x22
0000000000615954	b.hi	0x615910
0000000000615958	mov	x0, x20
000000000061595c	ldp	x29, x30, [sp, #0x30]
0000000000615960	ldp	x20, x19, [sp, #0x20]
0000000000615964	ldp	x22, x21, [sp, #0x10]
0000000000615968	ldp	x24, x23, [sp], #0x40
000000000061596c	b	__ZN24ccGaussianRingEliminator25NormalizeAndDeleteEmptiesEv
```

### `ccGaussianRingEliminator::RBPair::RBPair(ccSet const&, ccSet const&)`

- **符号原名**：`__ZN24ccGaussianRingEliminator6RBPairC2ERK5ccSetS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000006152c0	stp	x22, x21, [sp, #-0x30]!
00000000006152c4	stp	x20, x19, [sp, #0x10]
00000000006152c8	stp	x29, x30, [sp, #0x20]
00000000006152cc	add	x29, sp, #0x20
00000000006152d0	mov	x22, x2
00000000006152d4	mov	x20, x0
00000000006152d8	add	x19, x0, #0x8
00000000006152dc	mov	x0, x19
00000000006152e0	bl	__ZN5ccSetC1ERKS_
00000000006152e4	add	x21, x20, #0x60
00000000006152e8	mov	x0, x21
00000000006152ec	mov	x1, x22
00000000006152f0	bl	__ZN5ccSetC1ERKS_
00000000006152f4	mov	x0, x22
00000000006152f8	mov	w1, #-0x1
00000000006152fc	bl	__ZNK5ccSet7NextMemEi
0000000000615300	str	w0, [x20]
0000000000615304	mov	x0, x20
0000000000615308	ldp	x29, x30, [sp, #0x20]
000000000061530c	ldp	x20, x19, [sp, #0x10]
0000000000615310	ldp	x22, x21, [sp], #0x30
0000000000615314	ret
0000000000615318	mov	x20, x0
000000000061531c	mov	x0, x21
0000000000615320	bl	__ZN5ccSetD1Ev
0000000000615324	b	0x61532c
0000000000615328	mov	x20, x0
000000000061532c	mov	x0, x19
0000000000615330	bl	__ZN5ccSetD1Ev
0000000000615334	mov	x0, x20
0000000000615338	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGaussianRingEliminator::MakeTidy()`

- **符号原名**：`__ZN24ccGaussianRingEliminator8MakeTidyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
0000000000615c98	stp	x22, x21, [sp, #-0x30]!
0000000000615c9c	stp	x20, x19, [sp, #0x10]
0000000000615ca0	stp	x29, x30, [sp, #0x20]
0000000000615ca4	add	x29, sp, #0x20
0000000000615ca8	ldp	x9, x8, [x0]
0000000000615cac	cmp	x8, x9
0000000000615cb0	b.eq	0x615cf4
0000000000615cb4	mov	x19, x0
0000000000615cb8	mov	x20, #0x0
0000000000615cbc	mov	x21, #0x37a7
0000000000615cc0	movk	x21, #0xe9bd, lsl #16
0000000000615cc4	movk	x21, #0x6f4d, lsl #32
0000000000615cc8	movk	x21, #0xd37a, lsl #48
0000000000615ccc	mov	x0, x19
0000000000615cd0	mov	x1, x20
0000000000615cd4	bl	__ZN24ccGaussianRingEliminator11TidyOneLineEi
0000000000615cd8	add	x20, x20, #0x1
0000000000615cdc	ldp	x9, x8, [x19]
0000000000615ce0	sub	x8, x8, x9
0000000000615ce4	asr	x8, x8, #3
0000000000615ce8	mul	x8, x8, x21
0000000000615cec	cmp	x8, x20
0000000000615cf0	b.hi	0x615ccc
0000000000615cf4	ldp	x29, x30, [sp, #0x20]
0000000000615cf8	ldp	x20, x19, [sp, #0x10]
0000000000615cfc	ldp	x22, x21, [sp], #0x30
0000000000615d00	ret
```

### `ccGaussianRingEliminator::RBPair::RemoveRing(int, ccSet const&)`

- **符号原名**：`__ZN24ccGaussianRingEliminator6RBPair10RemoveRingEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000615398	stp	x22, x21, [sp, #-0x30]!
000000000061539c	stp	x20, x19, [sp, #0x10]
00000000006153a0	stp	x29, x30, [sp, #0x20]
00000000006153a4	add	x29, sp, #0x20
00000000006153a8	mov	x19, x1
00000000006153ac	mov	x20, x0
00000000006153b0	add	x21, x0, #0x60
00000000006153b4	mov	x0, x21
00000000006153b8	mov	x1, x2
00000000006153bc	bl	__ZN5ccSeteOERKS_
00000000006153c0	add	x0, x20, #0x8
00000000006153c4	mov	x1, x19
00000000006153c8	mov	w2, #0x0
00000000006153cc	bl	__ZN5ccSet6SetMemEib
00000000006153d0	mov	x0, x21
00000000006153d4	mov	w1, #-0x1
00000000006153d8	bl	__ZNK5ccSet7NextMemEi
00000000006153dc	str	w0, [x20]
00000000006153e0	mov	x0, x20
00000000006153e4	ldp	x29, x30, [sp, #0x20]
00000000006153e8	ldp	x20, x19, [sp, #0x10]
00000000006153ec	ldp	x22, x21, [sp], #0x30
00000000006153f0	ret
```

### `ccGaussianRingEliminator::RBPair::operator^=(ccGaussianRingEliminator::RBPair const&)`

- **符号原名**：`__ZN24ccGaussianRingEliminator6RBPaireOERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000615340	stp	x22, x21, [sp, #-0x30]!
0000000000615344	stp	x20, x19, [sp, #0x10]
0000000000615348	stp	x29, x30, [sp, #0x20]
000000000061534c	add	x29, sp, #0x20
0000000000615350	mov	x19, x1
0000000000615354	mov	x20, x0
0000000000615358	add	x1, x1, #0x60
000000000061535c	add	x21, x0, #0x60
0000000000615360	mov	x0, x21
0000000000615364	bl	__ZN5ccSeteOERKS_
0000000000615368	add	x1, x19, #0x8
000000000061536c	add	x0, x20, #0x8
0000000000615370	bl	__ZN5ccSeteOERKS_
0000000000615374	mov	x0, x21
0000000000615378	mov	w1, #-0x1
000000000061537c	bl	__ZNK5ccSet7NextMemEi
0000000000615380	str	w0, [x20]
0000000000615384	mov	x0, x20
0000000000615388	ldp	x29, x30, [sp, #0x20]
000000000061538c	ldp	x20, x19, [sp, #0x10]
0000000000615390	ldp	x22, x21, [sp], #0x30
0000000000615394	ret
```

### `ccGaussianRingEliminator::RBPair::OnChangeRingNumber(int, int)`

- **符号原名**：`__ZN24ccGaussianRingEliminator6RBPair18OnChangeRingNumberEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000006153f4	stp	x20, x19, [sp, #-0x20]!
00000000006153f8	stp	x29, x30, [sp, #0x10]
00000000006153fc	add	x29, sp, #0x10
0000000000615400	mov	x19, x2
0000000000615404	add	x20, x0, #0x8
0000000000615408	mov	x0, x20
000000000061540c	mov	w2, #0x0
0000000000615410	bl	__ZN5ccSet6SetMemEib
0000000000615414	mov	x0, x20
0000000000615418	mov	x1, x19
000000000061541c	mov	w2, #0x1
0000000000615420	ldp	x29, x30, [sp, #0x10]
0000000000615424	ldp	x20, x19, [sp], #0x20
0000000000615428	b	__ZN5ccSet6SetMemEib
```

### `ccGaussianRingEliminator::FindComposingRings(ccSet const&, ccSet&)`

- **符号原名**：`__ZN24ccGaussianRingEliminator18FindComposingRingsERK5ccSetRS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000613258	stp	x29, x30, [sp, #-0x10]!
000000000061325c	mov	x29, sp
0000000000613260	mov	x4, x2
0000000000613264	mov	x3, x1
0000000000613268	mov	w1, #0x0
000000000061326c	mov	w2, #-0x1
0000000000613270	bl	__ZN24ccGaussianRingEliminator12DoEverythingEbiRK5ccSetPS0_
0000000000613274	eor	w0, w0, #0x1
0000000000613278	ldp	x29, x30, [sp], #0x10
000000000061327c	ret
```

### `ccGaussianRingEliminator::AddRing(int, ccSet const&)`

- **符号原名**：`__ZN24ccGaussianRingEliminator7AddRingEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006152ac	mov	x3, x2
00000000006152b0	mov	x2, x1
00000000006152b4	mov	w1, #0x1
00000000006152b8	mov	x4, #0x0
00000000006152bc	b	__ZN24ccGaussianRingEliminator12DoEverythingEbiRK5ccSetPS0_
```

### `ccGaussianRingEliminator::FindOrAddRing(int, ccSet const&, ccSet&)`

- **符号原名**：`__ZN24ccGaussianRingEliminator13FindOrAddRingEiRK5ccSetRS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006158b8	mov	x4, x3
00000000006158bc	mov	x3, x2
00000000006158c0	mov	x2, x1
00000000006158c4	mov	w1, #0x1
00000000006158c8	b	__ZN24ccGaussianRingEliminator12DoEverythingEbiRK5ccSetPS0_
```

