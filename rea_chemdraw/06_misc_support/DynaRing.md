# 类反汇编规范：`DynaRing`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DynaRing::DynaRing(SDG&, ccSet const&, ccSet const&)` | 122 | Complex |
| `DynaRing::SetMode(unsigned int, bool)` | 25 | Medium |
| `DynaRing::DynaRing(SDG&, ccSet const&, ccSet const&)` | 1 | Trivial/Inline |
| `DynaRing::Perceive()` | 576 | Complex |
| `DynaRing::~DynaRing()` | 41 | Complex |
| `DynaRing::~DynaRing()` | 1 | Trivial/Inline |
| `DynaRing::ComputeAtomGeometries()` | 125 | Complex |
| `DynaRing::AnalyzeBondLength_Adjacent(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&)` | 119 | Complex |
| `DynaRing::AnalyzeBondLength_External(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&)` | 89 | Complex |
| `DynaRing::ABL_S_AdjustAtomsBondLength(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&, int, int, int, double const&)` | 43 | Complex |
| `DynaRing::AnalyzeBondLength_Symmetry(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&)` | 123 | Complex |
| `DynaRing::RegisterDesiredAngle(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&, int, int, int, double const&, double const&, double const&, char const*)` | 154 | Complex |
| `DynaRing::AnalyzeBondAngle(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&)` | 233 | Complex |
| `DynaRing::AnalyzeBondAngle_Symmetry(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&)` | 90 | Complex |
| `DynaRing::AnalyzeAtomAtomOverlap(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&)` | 186 | Complex |
| `DynaRing::AnalyzeAtomBondOverlap(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&)` | 1 | Trivial/Inline |
| `DynaRing::AnalyzeSiblingBondOverlap(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&)` | 1 | Trivial/Inline |
| `DynaRing::CalculateForcesAndTotalEnergy(SystemState&)` | 54 | Complex |
| `DynaRing::MoveAtoms(SystemState&)` | 137 | Complex |
| `DynaRing::Execute()` | 142 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DynaRing::Perceive()`

- **符号原名**：`__ZN8DynaRing8PerceiveEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：576 行

```asm
00000000004ea1e8	stp	x28, x27, [sp, #-0x60]!
00000000004ea1ec	stp	x26, x25, [sp, #0x10]
00000000004ea1f0	stp	x24, x23, [sp, #0x20]
00000000004ea1f4	stp	x22, x21, [sp, #0x30]
00000000004ea1f8	stp	x20, x19, [sp, #0x40]
00000000004ea1fc	stp	x29, x30, [sp, #0x50]
00000000004ea200	add	x29, sp, #0x50
00000000004ea204	sub	sp, sp, #0x220
00000000004ea208	mov	x19, x0
00000000004ea20c	add	x21, x0, #0x60
00000000004ea210	ldr	x0, [x0, #0x268]
00000000004ea214	add	x8, sp, #0x168
00000000004ea218	mov	x1, x21
00000000004ea21c	bl	__ZNK5ccAlf8Alpha_BBERK5ccSet
00000000004ea220	sub	x8, x29, #0xb0
00000000004ea224	add	x1, sp, #0x168
00000000004ea228	mov	x0, x21
00000000004ea22c	bl	__ZNK5ccSetorERKS_
00000000004ea230	add	x20, x19, #0x1b0
00000000004ea234	sub	x1, x29, #0xb0
00000000004ea238	mov	x0, x20
00000000004ea23c	bl	__ZN5ccSetaSERKS_
00000000004ea240	sub	x0, x29, #0xb0
00000000004ea244	bl	__ZN5ccSetD1Ev
00000000004ea248	add	x0, sp, #0x168
00000000004ea24c	bl	__ZN5ccSetD1Ev
00000000004ea250	add	x22, x19, #0x208
00000000004ea254	mov	x0, x20
00000000004ea258	bl	__ZNK5ccSet7LastMemEv
00000000004ea25c	add	w8, w0, #0x1
00000000004ea260	sxtw	x1, w8
00000000004ea264	mov	x0, x22
00000000004ea268	bl	__ZNSt3__16vectorI9ccPoint2DNS_9allocatorIS1_EEE6resizeEm
00000000004ea26c	mov	w0, #0x20
00000000004ea270	bl	0x889298 ; symbol stub for: __Znwm
00000000004ea274	mov	x22, x0
00000000004ea278	ldr	x1, [x19, #0x258]
00000000004ea27c	mov	w8, #0x67f
00000000004ea280	stur	w8, [x29, #-0xb0]
00000000004ea284	add	x3, x19, #0x8
00000000004ea288	sub	x2, x29, #0xb0
00000000004ea28c	str	x3, [sp, #0x40]
00000000004ea290	mov	x4, x21
00000000004ea294	mov	w5, #0x0
00000000004ea298	mov	x6, #0x0
00000000004ea29c	mov	x7, #0x0
00000000004ea2a0	bl	__ZN10ccSymmetryC1ERK10ccMoleculeRKjPK5ccSetS7_tPK14ccColoringDataSA_
00000000004ea2a4	str	x22, [x19, #0x1a0]
00000000004ea2a8	mov	x0, x22
00000000004ea2ac	mov	w1, #0x0
00000000004ea2b0	bl	__ZNK10ccSymmetry8PerceiveEb
00000000004ea2b4	ldr	x8, [x19]
00000000004ea2b8	ldr	w1, [x8, #0x18]
00000000004ea2bc	sub	x0, x29, #0xb0
00000000004ea2c0	bl	__ZN5ccSetC1Ei
00000000004ea2c4	ldr	x8, [x19, #0x270]
00000000004ea2c8	add	x0, x8, #0x548
00000000004ea2cc	mov	w1, #-0x1
00000000004ea2d0	bl	__ZNK5ccSet7NextMemEi
00000000004ea2d4	mov	x21, x0
00000000004ea2d8	add	x9, x19, #0x110
00000000004ea2dc	add	x8, x19, #0xb8
00000000004ea2e0	str	x8, [sp, #0x20]
00000000004ea2e4	mov	x8, #0x1
00000000004ea2e8	stp	x8, x9, [sp, #0x28]
00000000004ea2ec	cmn	w21, #0x1
00000000004ea2f0	b.eq	0x4ea4fc
00000000004ea2f4	ldr	x8, [x19, #0x270]
00000000004ea2f8	ldr	x8, [x8, #0x420]
00000000004ea2fc	ldr	x0, [x8, w21, sxtw #3]
00000000004ea300	ldr	x1, [sp, #0x40]
00000000004ea304	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000004ea308	mov	x27, x0
00000000004ea30c	cmp	w0, #0x3
00000000004ea310	b.lt	0x4ea4e4
00000000004ea314	sxtw	x8, w21
00000000004ea318	ldr	x9, [x19, #0x270]
00000000004ea31c	ldr	x9, [x9, #0x420]
00000000004ea320	ldr	x25, [x9, x8, lsl #3]
00000000004ea324	ldr	w24, [x25, #0x54]
00000000004ea328	tbz	w24, #0x1f, 0x4ea33c
00000000004ea32c	mov	x0, x25
00000000004ea330	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004ea334	mov	x24, x0
00000000004ea338	str	w0, [x25, #0x54]
00000000004ea33c	ldp	x9, x8, [x19, #0x110]
00000000004ea340	sub	x8, x8, x9
00000000004ea344	asr	x8, x8, #3
00000000004ea348	mov	x9, #-0x1111111111111112
00000000004ea34c	movk	x9, #0xeeef
00000000004ea350	ldp	x10, x0, [sp, #0x28]
00000000004ea354	madd	x1, x8, x9, x10
00000000004ea358	bl	__ZNSt3__16vectorI13BondAnglePathNS_9allocatorIS1_EEE6resizeEm
00000000004ea35c	ldr	x20, [x19, #0x118]
00000000004ea360	sub	x26, x20, #0x78
00000000004ea364	sxtw	x1, w24
00000000004ea368	mov	x0, x26
00000000004ea36c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000004ea370	sub	x25, x20, #0x60
00000000004ea374	mov	x0, x25
00000000004ea378	mov	x1, x24
00000000004ea37c	bl	__ZN5ccSet4FillEi
00000000004ea380	ldr	x0, [x19, #0x258]
00000000004ea384	ldp	x8, x9, [x20, #-0x78]
00000000004ea388	cmp	x8, x9
00000000004ea38c	csel	x2, xzr, x8, eq
00000000004ea390	mov	x1, x21
00000000004ea394	mov	w3, #0x0
00000000004ea398	mov	w4, #0x0
00000000004ea39c	bl	__Z10ccCCW_RingRK10ccMoleculeiPi16ccAtomOrBondEnumN2cs8CW_SenseE
00000000004ea3a0	str	x20, [sp, #0x38]
00000000004ea3a4	cmp	w27, w24
00000000004ea3a8	b.eq	0x4ea47c
00000000004ea3ac	cmp	w24, #0x1
00000000004ea3b0	b.lt	0x4ea3ec
00000000004ea3b4	mov	x27, #0x0
00000000004ea3b8	mov	w20, w24
00000000004ea3bc	ldr	x8, [x26]
00000000004ea3c0	ldr	w1, [x8, x27, lsl #2]
00000000004ea3c4	ldr	x0, [sp, #0x40]
00000000004ea3c8	bl	__ZNK5ccSet5IsMemEi
00000000004ea3cc	tbnz	w0, #0x0, 0x4ea3e0
00000000004ea3d0	mov	x0, x25
00000000004ea3d4	mov	x1, x27
00000000004ea3d8	mov	w2, #0x0
00000000004ea3dc	bl	__ZN5ccSet6SetMemEib
00000000004ea3e0	add	x27, x27, #0x1
00000000004ea3e4	cmp	x20, x27
00000000004ea3e8	b.ne	0x4ea3bc
00000000004ea3ec	subs	w20, w24, #0x1
00000000004ea3f0	b.lt	0x4ea47c
00000000004ea3f4	mov	w22, #0x0
00000000004ea3f8	mov	w23, #0x0
00000000004ea3fc	cset	w28, lt
00000000004ea400	add	w26, w23, #0x1
00000000004ea404	cmp	w26, w24
00000000004ea408	csinc	w27, wzr, w23, eq
00000000004ea40c	add	w8, w20, w23
00000000004ea410	sdiv	w9, w8, w24
00000000004ea414	msub	w1, w9, w24, w8
00000000004ea418	mov	x0, x25
00000000004ea41c	bl	__ZNK5ccSet5IsMemEi
00000000004ea420	tbnz	w0, #0x0, 0x4ea458
00000000004ea424	mov	x0, x25
00000000004ea428	mov	x1, x27
00000000004ea42c	bl	__ZNK5ccSet5IsMemEi
00000000004ea430	tbnz	w0, #0x0, 0x4ea458
00000000004ea434	mov	x0, x25
00000000004ea438	mov	x1, x23
00000000004ea43c	bl	__ZNK5ccSet5IsMemEi
00000000004ea440	cbz	w0, 0x4ea458
00000000004ea444	mov	x0, x25
00000000004ea448	mov	x1, x23
00000000004ea44c	mov	w2, #0x0
00000000004ea450	bl	__ZN5ccSet6SetMemEib
00000000004ea454	mov	w22, #0x1
00000000004ea458	mov	x23, x26
00000000004ea45c	cmp	w26, w24
00000000004ea460	b.ne	0x4ea400
00000000004ea464	mov	w23, #0x0
00000000004ea468	tst	w22, #0x1
00000000004ea46c	cset	w8, eq
00000000004ea470	orr	w8, w8, w28
00000000004ea474	mov	w22, #0x0
00000000004ea478	tbz	w8, #0x0, 0x4ea400
00000000004ea47c	ldr	x20, [sp, #0x38]
00000000004ea480	ldur	w0, [x20, #-0xc]
00000000004ea484	tbz	w0, #0x1f, 0x4ea494
00000000004ea488	mov	x0, x25
00000000004ea48c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004ea490	stur	w0, [x20, #-0xc]
00000000004ea494	cmp	w0, #0x3
00000000004ea498	b.lt	0x4ea4c0
00000000004ea49c	ldr	x0, [sp, #0x20]
00000000004ea4a0	mov	x1, x21
00000000004ea4a4	mov	w2, #0x1
00000000004ea4a8	bl	__ZN5ccSet6SetMemEib
00000000004ea4ac	stur	w21, [x20, #-0x8]
00000000004ea4b0	sub	x0, x29, #0xb0
00000000004ea4b4	mov	x1, x25
00000000004ea4b8	bl	__ZN5ccSetpLERKS_
00000000004ea4bc	b	0x4ea4e4
00000000004ea4c0	ldp	x9, x8, [x19, #0x110]
00000000004ea4c4	sub	x8, x8, x9
00000000004ea4c8	asr	x8, x8, #3
00000000004ea4cc	mov	x9, #-0x1
00000000004ea4d0	mov	x10, #-0x1111111111111112
00000000004ea4d4	movk	x10, #0xeeef
00000000004ea4d8	madd	x1, x8, x10, x9
00000000004ea4dc	ldr	x0, [sp, #0x30]
00000000004ea4e0	bl	__ZNSt3__16vectorI13BondAnglePathNS_9allocatorIS1_EEE6resizeEm
00000000004ea4e4	ldr	x8, [x19, #0x270]
00000000004ea4e8	add	x0, x8, #0x548
00000000004ea4ec	mov	x1, x21
00000000004ea4f0	bl	__ZNK5ccSet7NextMemEi
00000000004ea4f4	mov	x21, x0
00000000004ea4f8	b	0x4ea2ec
00000000004ea4fc	add	x8, sp, #0x168
00000000004ea500	sub	x1, x29, #0xb0
00000000004ea504	ldr	x0, [sp, #0x40]
00000000004ea508	bl	__ZNK5ccSetmiERKS_
00000000004ea50c	add	x0, x19, #0x128
00000000004ea510	add	x1, sp, #0x168
00000000004ea514	bl	__ZN5ccSetaSERKS_
00000000004ea518	add	x0, sp, #0x168
00000000004ea51c	bl	__ZN5ccSetD1Ev
00000000004ea520	ldr	x0, [x19, #0x1a0]
00000000004ea524	bl	__ZNK10ccSymmetry15EquivalentAtomsEv
00000000004ea528	mov	x20, x0
00000000004ea52c	ldr	w8, [x0, #0x30]
00000000004ea530	cmp	w8, #0x1
00000000004ea534	b.lt	0x4ea9a4
00000000004ea538	mov	w21, #0x0
00000000004ea53c	add	x8, sp, #0x150
00000000004ea540	add	x8, x8, #0x10
00000000004ea544	str	x8, [sp, #0x38]
00000000004ea548	add	x8, x19, #0x238
00000000004ea54c	stp	x20, x8, [sp, #0x8]
00000000004ea550	mov	w26, #0xc
00000000004ea554	mov	x0, x20
00000000004ea558	mov	x1, x21
00000000004ea55c	bl	__ZNK10ccSetArrayixEi
00000000004ea560	mov	x25, x0
00000000004ea564	mov	w1, #-0x1
00000000004ea568	bl	__ZNK5ccSet7NextMemEi
00000000004ea56c	mov	x23, x0
00000000004ea570	str	w21, [sp, #0x1c]
00000000004ea574	ldr	x8, [x19, #0x268]
00000000004ea578	add	x0, x8, #0x38
00000000004ea57c	mov	x1, x23
00000000004ea580	bl	__ZNK10ccSetArrayixEi
00000000004ea584	ldr	x1, [sp, #0x40]
00000000004ea588	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000004ea58c	and	w8, w0, #0xfffffffe
00000000004ea590	cmp	w8, #0x2
00000000004ea594	b.ne	0x4ea98c
00000000004ea598	ldr	x8, [x19, #0x260]
00000000004ea59c	sxtw	x9, w23
00000000004ea5a0	str	x9, [sp, #0x30]
00000000004ea5a4	ldr	x8, [x8, #0x38]
00000000004ea5a8	mov	w9, #0x38
00000000004ea5ac	smull	x9, w23, w9
00000000004ea5b0	ldr	w8, [x8, x9]
00000000004ea5b4	cmp	w8, #0x3
00000000004ea5b8	b.lt	0x4ea654
00000000004ea5bc	ldr	x0, [x19, #0x258]
00000000004ea5c0	mov	w1, #0x20000
00000000004ea5c4	mov	w2, #0x0
00000000004ea5c8	bl	__ZNK10ccMolecule11GetSymmetryEjt
00000000004ea5cc	mov	x21, x0
; ... (truncated 326 instructions)
```

### `DynaRing::AnalyzeBondAngle(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&)`

- **符号原名**：`__ZN8DynaRing16AnalyzeBondAngleERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：233 行

```asm
00000000004eb654	sub	sp, sp, #0xf0
00000000004eb658	stp	d13, d12, [sp, #0x60]
00000000004eb65c	stp	d11, d10, [sp, #0x70]
00000000004eb660	stp	d9, d8, [sp, #0x80]
00000000004eb664	stp	x28, x27, [sp, #0x90]
00000000004eb668	stp	x26, x25, [sp, #0xa0]
00000000004eb66c	stp	x24, x23, [sp, #0xb0]
00000000004eb670	stp	x22, x21, [sp, #0xc0]
00000000004eb674	stp	x20, x19, [sp, #0xd0]
00000000004eb678	stp	x29, x30, [sp, #0xe0]
00000000004eb67c	add	x29, sp, #0xe0
00000000004eb680	str	x1, [sp, #0x18]
00000000004eb684	ldp	x19, x8, [x0, #0x110]
00000000004eb688	cmp	x8, x19
00000000004eb68c	b.eq	0x4eb9a0
00000000004eb690	mov	x27, x0
00000000004eb694	mov	x9, #0x0
00000000004eb698	adrp	x8, 1137 ; 0x95c000
00000000004eb69c	ldr	d8, [x8, #0x820]
00000000004eb6a0	adrp	x8, 1133 ; 0x958000
00000000004eb6a4	ldr	d9, [x8, #0x3d0]
00000000004eb6a8	fmov	d10, #3.00000000
00000000004eb6ac	adrp	x8, 1133 ; 0x958000
00000000004eb6b0	ldr	d11, [x8, #0x3c8]
00000000004eb6b4	adrp	x8, 1133 ; 0x958000
00000000004eb6b8	ldr	d12, [x8, #0x3d8]
00000000004eb6bc	str	x9, [sp, #0x8]
00000000004eb6c0	mov	w8, #0x78
00000000004eb6c4	madd	x28, x9, x8, x19
00000000004eb6c8	ldr	x8, [x27, #0x270]
00000000004eb6cc	ldrsw	x9, [x28, #0x70]
00000000004eb6d0	ldr	x8, [x8, #0x420]
00000000004eb6d4	ldr	x22, [x8, x9, lsl #3]
00000000004eb6d8	ldr	w21, [x22, #0x54]
00000000004eb6dc	tbz	w21, #0x1f, 0x4eb6f0
00000000004eb6e0	mov	x0, x22
00000000004eb6e4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004eb6e8	mov	x21, x0
00000000004eb6ec	str	w0, [x22, #0x54]
00000000004eb6f0	sxtw	x1, w21
00000000004eb6f4	add	x0, sp, #0x48
00000000004eb6f8	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEEC2Em
00000000004eb6fc	ldp	x9, x8, [x28]
00000000004eb700	cmp	x8, x9
00000000004eb704	b.eq	0x4eb968
00000000004eb708	mov	x23, #0x0
00000000004eb70c	ldr	x8, [sp, #0x8]
00000000004eb710	mov	w9, #0x78
00000000004eb714	madd	x8, x8, x9, x19
00000000004eb718	add	x22, x8, #0x18
00000000004eb71c	add	x24, x8, #0x6c
00000000004eb720	sub	w25, w21, #0x1
00000000004eb724	mov	w19, #0x28
00000000004eb728	ldr	w0, [x24]
00000000004eb72c	tbz	w0, #0x1f, 0x4eb73c
00000000004eb730	mov	x0, x22
00000000004eb734	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004eb738	str	w0, [x24]
00000000004eb73c	cmp	w0, w21
00000000004eb740	b.eq	0x4eb754
00000000004eb744	mov	x0, x22
00000000004eb748	mov	x1, x23
00000000004eb74c	bl	__ZNK5ccSet5IsMemEi
00000000004eb750	tbz	w0, #0x0, 0x4eb79c
00000000004eb754	add	w8, w25, w23
00000000004eb758	sdiv	w9, w8, w21
00000000004eb75c	msub	w8, w9, w21, w8
00000000004eb760	add	x20, x23, #0x1
00000000004eb764	sdiv	w9, w20, w21
00000000004eb768	msub	w9, w9, w21, w20
00000000004eb76c	ldr	x10, [x28]
00000000004eb770	ldrsw	x11, [x10, x23, lsl #2]
00000000004eb774	ldr	w1, [x10, w8, sxtw #2]
00000000004eb778	ldr	w2, [x10, w9, uxtw #2]
00000000004eb77c	ldr	x8, [x27, #0x220]
00000000004eb780	smaddl	x0, w11, w19, x8
00000000004eb784	mov	w3, #0x1
00000000004eb788	bl	__ZNK31ccCircularlyOrderedSubstituents10SeparationEiib
00000000004eb78c	ldr	x8, [sp, #0x48]
00000000004eb790	str	d0, [x8, x23, lsl #3]
00000000004eb794	mov	x23, x20
00000000004eb798	b	0x4eb7a0
00000000004eb79c	add	x23, x23, #0x1
00000000004eb7a0	ldp	x9, x8, [x28]
00000000004eb7a4	sub	x10, x8, x9
00000000004eb7a8	cmp	x23, x10, asr #2
00000000004eb7ac	b.lo	0x4eb728
00000000004eb7b0	cmp	x8, x9
00000000004eb7b4	b.eq	0x4eb968
00000000004eb7b8	mov	x26, #0x0
00000000004eb7bc	stp	x24, x22, [sp, #0x28]
00000000004eb7c0	str	w25, [sp, #0x24]
00000000004eb7c4	ldr	w0, [x24]
00000000004eb7c8	tbz	w0, #0x1f, 0x4eb7d8
00000000004eb7cc	mov	x0, x22
00000000004eb7d0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004eb7d4	str	w0, [x24]
00000000004eb7d8	cmp	w0, w21
00000000004eb7dc	b.eq	0x4eb7f0
00000000004eb7e0	mov	x0, x22
00000000004eb7e4	mov	x1, x26
00000000004eb7e8	bl	__ZNK5ccSet5IsMemEi
00000000004eb7ec	tbz	w0, #0x0, 0x4eb954
00000000004eb7f0	add	w8, w25, w26
00000000004eb7f4	sdiv	w9, w8, w21
00000000004eb7f8	msub	w25, w9, w21, w8
00000000004eb7fc	add	x22, x26, #0x1
00000000004eb800	sdiv	w8, w22, w21
00000000004eb804	msub	w10, w8, w21, w22
00000000004eb808	ldr	x8, [x28]
00000000004eb80c	ldr	w2, [x8, x26, lsl #2]
00000000004eb810	ldr	w3, [x8, w25, sxtw #2]
00000000004eb814	ldr	w4, [x8, w10, uxtw #2]
00000000004eb818	ldr	x8, [sp, #0x48]
00000000004eb81c	add	x5, x8, x26, lsl #3
00000000004eb820	mov	x9, #0x3ff0000000000000
00000000004eb824	str	x9, [sp, #0x40]
00000000004eb828	ldr	d0, [x5]
00000000004eb82c	fcmp	d0, d8
00000000004eb830	b.le	0x4eb8f8
00000000004eb834	str	x10, [sp, #0x10]
00000000004eb838	mov	x20, x5
00000000004eb83c	mov	x24, x4
00000000004eb840	mov	x8, x27
00000000004eb844	ldr	x27, [x27, #0x258]
00000000004eb848	mov	x19, x8
00000000004eb84c	ldr	x0, [x8, #0x260]
00000000004eb850	mov	x26, x2
00000000004eb854	mov	x1, x2
00000000004eb858	mov	x23, x3
00000000004eb85c	mov	x2, x3
00000000004eb860	bl	__ZNK5ccAdj8FindBondEii
00000000004eb864	mov	x1, x0
00000000004eb868	ldr	x8, [x27]
00000000004eb86c	ldr	x8, [x8, #0x1a0]
00000000004eb870	mov	x0, x27
00000000004eb874	blr	x8
00000000004eb878	ldr	w8, [x0, #0x1c]
00000000004eb87c	fmov	d0, d9
00000000004eb880	cmp	w8, #0x1
00000000004eb884	mov	x27, x19
00000000004eb888	mov	x4, x24
00000000004eb88c	mov	x3, x23
00000000004eb890	mov	x2, x26
00000000004eb894	mov	x5, x20
00000000004eb898	b.gt	0x4eb92c
00000000004eb89c	mov	x8, x27
00000000004eb8a0	ldr	x27, [x27, #0x258]
00000000004eb8a4	ldr	x0, [x8, #0x260]
00000000004eb8a8	mov	x1, x2
00000000004eb8ac	mov	x2, x4
00000000004eb8b0	bl	__ZNK5ccAdj8FindBondEii
00000000004eb8b4	mov	x1, x0
00000000004eb8b8	ldr	x8, [x27]
00000000004eb8bc	ldr	x8, [x8, #0x1a0]
00000000004eb8c0	mov	x0, x27
00000000004eb8c4	blr	x8
00000000004eb8c8	ldr	w8, [x0, #0x1c]
00000000004eb8cc	fmov	d0, d9
00000000004eb8d0	cmp	w8, #0x1
00000000004eb8d4	mov	x27, x19
00000000004eb8d8	mov	x4, x24
00000000004eb8dc	mov	x3, x23
00000000004eb8e0	mov	x2, x26
00000000004eb8e4	mov	x5, x20
00000000004eb8e8	b.gt	0x4eb92c
00000000004eb8ec	ldr	d0, [x5]
00000000004eb8f0	ldr	x8, [sp, #0x48]
00000000004eb8f4	ldr	x10, [sp, #0x10]
00000000004eb8f8	sxtw	x9, w25
00000000004eb8fc	ldr	d1, [x8, x9, lsl #3]
00000000004eb900	fadd	d0, d0, d1
00000000004eb904	ldr	d1, [x8, x10, lsl #3]
00000000004eb908	fadd	d0, d0, d1
00000000004eb90c	fdiv	d0, d0, d10
00000000004eb910	fcmp	d0, d11
00000000004eb914	b.lt	0x4eb924
00000000004eb918	fadd	d0, d0, d12
00000000004eb91c	b	0x4eb910
00000000004eb920	fadd	d0, d0, d11
00000000004eb924	fcmp	d0, #0.0
00000000004eb928	b.mi	0x4eb920
00000000004eb92c	str	d0, [sp, #0x38]
00000000004eb930	add	x6, sp, #0x38
00000000004eb934	add	x7, sp, #0x40
00000000004eb938	mov	x0, x27
00000000004eb93c	ldr	x1, [sp, #0x18]
00000000004eb940	bl	__ZN8DynaRing20RegisterDesiredAngleERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEEiiiRKdS8_S8_PKc
00000000004eb944	mov	x26, x22
00000000004eb948	ldp	x24, x22, [sp, #0x28]
00000000004eb94c	ldr	w25, [sp, #0x24]
00000000004eb950	b	0x4eb958
00000000004eb954	add	x26, x26, #0x1
00000000004eb958	ldp	x9, x8, [x28]
00000000004eb95c	sub	x8, x8, x9
00000000004eb960	cmp	x26, x8, asr #2
00000000004eb964	b.lo	0x4eb7c4
00000000004eb968	ldr	x0, [sp, #0x48]
00000000004eb96c	cbz	x0, 0x4eb978
00000000004eb970	str	x0, [sp, #0x50]
00000000004eb974	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004eb978	ldr	x9, [sp, #0x8]
00000000004eb97c	add	x9, x9, #0x1
00000000004eb980	ldp	x19, x8, [x27, #0x110]
00000000004eb984	sub	x8, x8, x19
00000000004eb988	asr	x8, x8, #3
00000000004eb98c	mov	x10, #-0x1111111111111112
00000000004eb990	movk	x10, #0xeeef
00000000004eb994	mul	x8, x8, x10
00000000004eb998	cmp	x8, x9
00000000004eb99c	b.hi	0x4eb6bc
00000000004eb9a0	ldp	x29, x30, [sp, #0xe0]
00000000004eb9a4	ldp	x20, x19, [sp, #0xd0]
00000000004eb9a8	ldp	x22, x21, [sp, #0xc0]
00000000004eb9ac	ldp	x24, x23, [sp, #0xb0]
00000000004eb9b0	ldp	x26, x25, [sp, #0xa0]
00000000004eb9b4	ldp	x28, x27, [sp, #0x90]
00000000004eb9b8	ldp	d9, d8, [sp, #0x80]
00000000004eb9bc	ldp	d11, d10, [sp, #0x70]
00000000004eb9c0	ldp	d13, d12, [sp, #0x60]
00000000004eb9c4	add	sp, sp, #0xf0
00000000004eb9c8	ret
00000000004eb9cc	b	0x4eb9dc
00000000004eb9d0	b	0x4eb9dc
00000000004eb9d4	b	0x4eb9dc
00000000004eb9d8	b	0x4eb9dc
00000000004eb9dc	mov	x19, x0
00000000004eb9e0	ldr	x0, [sp, #0x48]
00000000004eb9e4	cbz	x0, 0x4eb9f0
00000000004eb9e8	str	x0, [sp, #0x50]
00000000004eb9ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004eb9f0	mov	x0, x19
00000000004eb9f4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `DynaRing::AnalyzeAtomAtomOverlap(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&)`

- **符号原名**：`__ZN8DynaRing22AnalyzeAtomAtomOverlapERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：186 行

```asm
00000000004ebb60	sub	sp, sp, #0xb0
00000000004ebb64	stp	d11, d10, [sp, #0x30]
00000000004ebb68	stp	d9, d8, [sp, #0x40]
00000000004ebb6c	stp	x28, x27, [sp, #0x50]
00000000004ebb70	stp	x26, x25, [sp, #0x60]
00000000004ebb74	stp	x24, x23, [sp, #0x70]
00000000004ebb78	stp	x22, x21, [sp, #0x80]
00000000004ebb7c	stp	x20, x19, [sp, #0x90]
00000000004ebb80	stp	x29, x30, [sp, #0xa0]
00000000004ebb84	add	x29, sp, #0xa0
00000000004ebb88	mov	x19, x1
00000000004ebb8c	mov	x20, x0
00000000004ebb90	ldr	x8, [x0]
00000000004ebb94	ldr	d8, [x8, #0x78]
00000000004ebb98	ldp	x23, x22, [x1]
00000000004ebb9c	add	x21, x0, #0x8
00000000004ebba0	ldr	w0, [x0, #0x5c]
00000000004ebba4	tbz	w0, #0x1f, 0x4ebbb4
00000000004ebba8	mov	x0, x21
00000000004ebbac	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004ebbb0	str	w0, [x20, #0x5c]
00000000004ebbb4	sxtw	x1, w0
00000000004ebbb8	add	x0, sp, #0x18
00000000004ebbbc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
00000000004ebbc0	mov	x0, x21
00000000004ebbc4	mov	w1, #-0x1
00000000004ebbc8	bl	__ZNK5ccSet7NextMemEi
00000000004ebbcc	mov	x1, x0
00000000004ebbd0	cmn	w1, #0x1
00000000004ebbd4	b.eq	0x4ebbfc
00000000004ebbd8	mov	x24, #0x0
00000000004ebbdc	ldr	x8, [sp, #0x18]
00000000004ebbe0	str	w1, [x8, x24]
00000000004ebbe4	mov	x0, x21
00000000004ebbe8	bl	__ZNK5ccSet7NextMemEi
00000000004ebbec	mov	x1, x0
00000000004ebbf0	add	x24, x24, #0x4
00000000004ebbf4	cmn	w1, #0x1
00000000004ebbf8	b.ne	0x4ebbdc
00000000004ebbfc	ldp	x21, x8, [sp, #0x18]
00000000004ebc00	cmp	x21, x8
00000000004ebc04	b.hs	0x4ebc88
00000000004ebc08	mov	x24, x21
00000000004ebc0c	add	x21, x21, #0x4
00000000004ebc10	cmp	x21, x8
00000000004ebc14	b.hs	0x4ebc7c
00000000004ebc18	mov	x25, x21
00000000004ebc1c	ldr	x8, [x20]
00000000004ebc20	ldr	w1, [x25]
00000000004ebc24	ldr	x0, [x8, #0x28]
00000000004ebc28	ldr	x8, [x0]
00000000004ebc2c	ldr	x8, [x8, #0x198]
00000000004ebc30	blr	x8
00000000004ebc34	ldr	d9, [x0, #0x18]
00000000004ebc38	ldr	x8, [x20]
00000000004ebc3c	ldr	w1, [x24]
00000000004ebc40	ldr	x0, [x8, #0x28]
00000000004ebc44	ldr	x8, [x0]
00000000004ebc48	ldr	x8, [x8, #0x198]
00000000004ebc4c	blr	x8
00000000004ebc50	ldr	d0, [x0, #0x18]
00000000004ebc54	fcmp	d9, d0
00000000004ebc58	b.pl	0x4ebc6c
00000000004ebc5c	ldr	w8, [x24]
00000000004ebc60	ldr	w9, [x25]
00000000004ebc64	str	w9, [x24]
00000000004ebc68	str	w8, [x25]
00000000004ebc6c	add	x25, x25, #0x4
00000000004ebc70	ldr	x8, [sp, #0x20]
00000000004ebc74	cmp	x25, x8
00000000004ebc78	b.lo	0x4ebc1c
00000000004ebc7c	cmp	x21, x8
00000000004ebc80	b.lo	0x4ebc08
00000000004ebc84	ldr	x21, [sp, #0x18]
00000000004ebc88	cmp	x21, x8
00000000004ebc8c	b.hs	0x4ebde0
00000000004ebc90	sub	x9, x22, x23
00000000004ebc94	fmov	d0, #0.25000000
00000000004ebc98	lsr	x9, x9, #4
00000000004ebc9c	fmul	d8, d8, d0
00000000004ebca0	mov	w10, #0x8e39
00000000004ebca4	movk	w10, #0x38e3, lsl #16
00000000004ebca8	fmul	d9, d8, d8
00000000004ebcac	mul	w24, w9, w10
00000000004ebcb0	adrp	x9, 1140 ; 0x95f000
00000000004ebcb4	ldr	d10, [x9, #0x370]
00000000004ebcb8	mov	w25, #0x38
00000000004ebcbc	mov	w26, #0x90
00000000004ebcc0	ldrsw	x22, [x21], #0x4
00000000004ebcc4	cmp	x21, x8
00000000004ebcc8	b.hs	0x4ebdd4
00000000004ebccc	mov	x27, x21
00000000004ebcd0	ldr	w23, [x27]
00000000004ebcd4	ldr	x8, [x20]
00000000004ebcd8	ldr	x0, [x8, #0x28]
00000000004ebcdc	ldr	x8, [x0]
00000000004ebce0	ldr	x8, [x8, #0x198]
00000000004ebce4	mov	x1, x23
00000000004ebce8	blr	x8
00000000004ebcec	ldur	q0, [x0, #0x18]
00000000004ebcf0	str	q0, [sp]
00000000004ebcf4	ldr	x8, [x20]
00000000004ebcf8	ldr	x0, [x8, #0x28]
00000000004ebcfc	ldr	x8, [x0]
00000000004ebd00	ldr	x8, [x8, #0x198]
00000000004ebd04	mov	x1, x22
00000000004ebd08	blr	x8
00000000004ebd0c	ldur	q0, [x0, #0x18]
00000000004ebd10	ldr	q1, [sp]
00000000004ebd14	fsub.2d	v0, v1, v0
00000000004ebd18	fcmp	d0, d8
00000000004ebd1c	b.gt	0x4ebdc4
00000000004ebd20	fmul.2d	v1, v0, v0
00000000004ebd24	mov	d1, v1[1]
00000000004ebd28	fmadd	d1, d0, d0, d1
00000000004ebd2c	fcmp	d1, d9
00000000004ebd30	b.gt	0x4ebdc4
00000000004ebd34	fsqrt	d1, d1
00000000004ebd38	fcmp	d1, #0.0
00000000004ebd3c	b.le	0x4ebd48
00000000004ebd40	dup.2d	v2, v1[0]
00000000004ebd44	fdiv.2d	v0, v0, v2
00000000004ebd48	cmp	w22, w24
00000000004ebd4c	b.ge	0x4ebdc4
00000000004ebd50	sxtw	x8, w23
00000000004ebd54	cmp	w8, w24
00000000004ebd58	b.ge	0x4ebdc4
00000000004ebd5c	ldr	x9, [x20]
00000000004ebd60	ldr	d2, [x9, #0x78]
00000000004ebd64	fadd	d1, d1, d10
00000000004ebd68	ldr	x9, [x20, #0x260]
00000000004ebd6c	ldr	x9, [x9, #0x38]
00000000004ebd70	smull	x10, w22, w25
00000000004ebd74	ldr	w10, [x9, x10]
00000000004ebd78	fdiv	d1, d2, d1
00000000004ebd7c	scvtf	d2, w10
00000000004ebd80	ldr	x10, [x19]
00000000004ebd84	smaddl	x11, w22, w26, x10
00000000004ebd88	smull	x12, w8, w25
00000000004ebd8c	ldr	w9, [x9, x12]
00000000004ebd90	scvtf	d3, w9
00000000004ebd94	smaddl	x8, w8, w26, x10
00000000004ebd98	fmul.2d	v0, v0, v1[0]
00000000004ebd9c	ldr	q1, [x11, #0x50]
00000000004ebda0	dup.2d	v2, v2[0]
00000000004ebda4	fdiv.2d	v2, v0, v2
00000000004ebda8	fadd.2d	v1, v2, v1
00000000004ebdac	str	q1, [x11, #0x50]
00000000004ebdb0	dup.2d	v1, v3[0]
00000000004ebdb4	fdiv.2d	v0, v0, v1
00000000004ebdb8	ldr	q1, [x8, #0x50]
00000000004ebdbc	fsub.2d	v0, v1, v0
00000000004ebdc0	str	q0, [x8, #0x50]
00000000004ebdc4	add	x27, x27, #0x4
00000000004ebdc8	ldr	x8, [sp, #0x20]
00000000004ebdcc	cmp	x27, x8
00000000004ebdd0	b.lo	0x4ebcd0
00000000004ebdd4	cmp	x21, x8
00000000004ebdd8	b.lo	0x4ebcc0
00000000004ebddc	ldr	x21, [sp, #0x18]
00000000004ebde0	cbz	x21, 0x4ebdf0
00000000004ebde4	str	x21, [sp, #0x20]
00000000004ebde8	mov	x0, x21
00000000004ebdec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ebdf0	ldp	x29, x30, [sp, #0xa0]
00000000004ebdf4	ldp	x20, x19, [sp, #0x90]
00000000004ebdf8	ldp	x22, x21, [sp, #0x80]
00000000004ebdfc	ldp	x24, x23, [sp, #0x70]
00000000004ebe00	ldp	x26, x25, [sp, #0x60]
00000000004ebe04	ldp	x28, x27, [sp, #0x50]
00000000004ebe08	ldp	d9, d8, [sp, #0x40]
00000000004ebe0c	ldp	d11, d10, [sp, #0x30]
00000000004ebe10	add	sp, sp, #0xb0
00000000004ebe14	ret
00000000004ebe18	b	0x4ebe2c
00000000004ebe1c	b	0x4ebe2c
00000000004ebe20	b	0x4ebe2c
00000000004ebe24	b	0x4ebe2c
00000000004ebe28	b	0x4ebe2c
00000000004ebe2c	mov	x19, x0
00000000004ebe30	ldr	x0, [sp, #0x18]
00000000004ebe34	cbz	x0, 0x4ebe40
00000000004ebe38	str	x0, [sp, #0x20]
00000000004ebe3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ebe40	mov	x0, x19
00000000004ebe44	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `DynaRing::RegisterDesiredAngle(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&, int, int, int, double const&, double const&, double const&, char const*)`

- **符号原名**：`__ZN8DynaRing20RegisterDesiredAngleERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEEiiiRKdS8_S8_PKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：154 行

```asm
00000000004eb3ec	sub	sp, sp, #0xf0
00000000004eb3f0	stp	d11, d10, [sp, #0x70]
00000000004eb3f4	stp	d9, d8, [sp, #0x80]
00000000004eb3f8	stp	x28, x27, [sp, #0x90]
00000000004eb3fc	stp	x26, x25, [sp, #0xa0]
00000000004eb400	stp	x24, x23, [sp, #0xb0]
00000000004eb404	stp	x22, x21, [sp, #0xc0]
00000000004eb408	stp	x20, x19, [sp, #0xd0]
00000000004eb40c	stp	x29, x30, [sp, #0xe0]
00000000004eb410	add	x29, sp, #0xe0
00000000004eb414	ldp	x9, x8, [x1]
00000000004eb418	sub	x8, x8, x9
00000000004eb41c	lsr	x8, x8, #4
00000000004eb420	mov	w9, #0x8e39
00000000004eb424	movk	w9, #0x38e3, lsl #16
00000000004eb428	mul	w8, w8, w9
00000000004eb42c	cmp	w8, w2
00000000004eb430	b.le	0x4eb62c
00000000004eb434	mov	x21, x7
00000000004eb438	mov	x26, x6
00000000004eb43c	mov	x22, x5
00000000004eb440	mov	x23, x4
00000000004eb444	mov	x24, x3
00000000004eb448	mov	x25, x2
00000000004eb44c	mov	x19, x1
00000000004eb450	mov	x20, x0
00000000004eb454	ldr	d0, [x6]
00000000004eb458	str	d0, [sp, #0x68]
00000000004eb45c	ldrb	w8, [x0, #0x1a8]
00000000004eb460	cbz	w8, 0x4eb4a0
00000000004eb464	fmov	d1, #15.00000000
00000000004eb468	fmov	d2, #1.00000000
00000000004eb46c	add	x0, sp, #0x68
00000000004eb470	bl	__ZN3SDG8AAlignedEdddPd
00000000004eb474	ldr	d0, [x26]
00000000004eb478	fmov	d1, #30.00000000
00000000004eb47c	fmov	d2, #2.00000000
00000000004eb480	add	x0, sp, #0x68
00000000004eb484	bl	__ZN3SDG8AAlignedEdddPd
00000000004eb488	ldr	d0, [x26]
00000000004eb48c	adrp	x8, 1140 ; 0x95f000
00000000004eb490	ldr	d1, [x8, #0x380]
00000000004eb494	fmov	d2, #3.00000000
00000000004eb498	add	x0, sp, #0x68
00000000004eb49c	bl	__ZN3SDG8AAlignedEdddPd
00000000004eb4a0	sxtw	x27, w25
00000000004eb4a4	ldr	x8, [x20, #0x220]
00000000004eb4a8	mov	w9, #0x28
00000000004eb4ac	smaddl	x26, w25, w9, x8
00000000004eb4b0	ldr	x0, [x20, #0x258]
00000000004eb4b4	ldr	x8, [x0]
00000000004eb4b8	ldr	x8, [x8, #0x198]
00000000004eb4bc	mov	x1, x24
00000000004eb4c0	blr	x8
00000000004eb4c4	ldur	q0, [x0, #0x18]
00000000004eb4c8	str	q0, [sp, #0x50]
00000000004eb4cc	ldr	x0, [x20, #0x258]
00000000004eb4d0	ldr	x8, [x0]
00000000004eb4d4	ldr	x8, [x8, #0x198]
00000000004eb4d8	mov	x1, x25
00000000004eb4dc	blr	x8
00000000004eb4e0	ldur	q0, [x0, #0x18]
00000000004eb4e4	str	q0, [sp, #0x40]
00000000004eb4e8	stp	xzr, xzr, [sp, #0x30]
00000000004eb4ec	add	x8, sp, #0x10
00000000004eb4f0	mov	x0, x26
00000000004eb4f4	mov	x1, x24
00000000004eb4f8	mov	x2, x23
00000000004eb4fc	bl	__ZNK31ccCircularlyOrderedSubstituents12Bisector_VecEii
00000000004eb500	ldr	q0, [sp, #0x10]
00000000004eb504	fneg.2d	v0, v0
00000000004eb508	str	q0, [sp, #0x20]
00000000004eb50c	add	x8, sp, #0x10
00000000004eb510	add	x0, sp, #0x50
00000000004eb514	add	x1, sp, #0x40
00000000004eb518	add	x2, sp, #0x20
00000000004eb51c	add	x3, sp, #0x30
00000000004eb520	add	x4, sp, #0x8
00000000004eb524	mov	x5, sp
00000000004eb528	bl	__Z13ccPointToLineRK9ccPoint2DS1_S1_RS_RdS3_
00000000004eb52c	ldr	d0, [sp, #0x68]
00000000004eb530	adrp	x8, 1137 ; 0x95c000
00000000004eb534	ldr	d1, [x8, #0x858]
00000000004eb538	fcmp	d0, d1
00000000004eb53c	b.mi	0x4eb54c
00000000004eb540	ldr	d8, [x22]
00000000004eb544	fcmp	d8, d1
00000000004eb548	b.pl	0x4eb568
00000000004eb54c	mov	x8, #0x9d39
00000000004eb550	movk	x8, #0xa252, lsl #16
00000000004eb554	movk	x8, #0xdf46, lsl #32
00000000004eb558	movk	x8, #0x3f91, lsl #48
00000000004eb55c	str	x8, [sp, #0x68]
00000000004eb560	fmov	d0, d1
00000000004eb564	fmov	d8, d1
00000000004eb568	ldp	d1, d2, [sp, #0x30]
00000000004eb56c	ldp	d3, d4, [sp, #0x50]
00000000004eb570	fsub	d1, d1, d3
00000000004eb574	fsub	d2, d2, d4
00000000004eb578	fmul	d2, d2, d2
00000000004eb57c	fmadd	d1, d1, d1, d2
00000000004eb580	fsqrt	d9, d1
00000000004eb584	fmov	d10, #0.50000000
00000000004eb588	fmul	d0, d0, d10
00000000004eb58c	bl	0x889c40 ; symbol stub for: _tan
00000000004eb590	fmov	d11, #1.00000000
00000000004eb594	fmul	d1, d8, d10
00000000004eb598	fdiv	d8, d11, d0
00000000004eb59c	fmov	d0, d1
00000000004eb5a0	bl	0x889c40 ; symbol stub for: _tan
00000000004eb5a4	fdiv	d0, d11, d0
00000000004eb5a8	fsub	d0, d8, d0
00000000004eb5ac	fmul	d0, d9, d0
00000000004eb5b0	ldr	d1, [x21]
00000000004eb5b4	fmul	d1, d1, d0
00000000004eb5b8	fcmp	d1, #0.0
00000000004eb5bc	b.pl	0x4eb5d4
00000000004eb5c0	fneg	d1, d1
00000000004eb5c4	ldr	q0, [sp, #0x20]
00000000004eb5c8	fneg.2d	v0, v0
00000000004eb5cc	str	q0, [sp, #0x20]
00000000004eb5d0	b	0x4eb5d8
00000000004eb5d4	ldr	q0, [sp, #0x20]
00000000004eb5d8	ldr	x8, [x20]
00000000004eb5dc	ldr	d2, [x8, #0x78]
00000000004eb5e0	fmov	d3, #6.00000000
00000000004eb5e4	fdiv	d2, d2, d3
00000000004eb5e8	fcmp	d2, d1
00000000004eb5ec	fcsel	d1, d2, d1, mi
00000000004eb5f0	ldr	x8, [x20, #0x260]
00000000004eb5f4	ldr	x8, [x8, #0x38]
00000000004eb5f8	mov	w9, #0x38
00000000004eb5fc	smull	x9, w27, w9
00000000004eb600	ldr	w8, [x8, x9]
00000000004eb604	scvtf	d2, w8
00000000004eb608	ldr	x8, [x19]
00000000004eb60c	mov	w9, #0x90
00000000004eb610	smaddl	x8, w27, w9, x8
00000000004eb614	fmul.2d	v0, v0, v1[0]
00000000004eb618	dup.2d	v1, v2[0]
00000000004eb61c	fdiv.2d	v0, v0, v1
00000000004eb620	ldr	q1, [x8, #0x30]
00000000004eb624	fadd.2d	v0, v0, v1
00000000004eb628	str	q0, [x8, #0x30]
00000000004eb62c	ldp	x29, x30, [sp, #0xe0]
00000000004eb630	ldp	x20, x19, [sp, #0xd0]
00000000004eb634	ldp	x22, x21, [sp, #0xc0]
00000000004eb638	ldp	x24, x23, [sp, #0xb0]
00000000004eb63c	ldp	x26, x25, [sp, #0xa0]
00000000004eb640	ldp	x28, x27, [sp, #0x90]
00000000004eb644	ldp	d9, d8, [sp, #0x80]
00000000004eb648	ldp	d11, d10, [sp, #0x70]
00000000004eb64c	add	sp, sp, #0xf0
00000000004eb650	ret
```

### `DynaRing::Execute()`

- **符号原名**：`__ZN8DynaRing7ExecuteEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：142 行

```asm
00000000004ec21c	sub	sp, sp, #0x110
00000000004ec220	stp	d15, d14, [sp, #0x80]
00000000004ec224	stp	d13, d12, [sp, #0x90]
00000000004ec228	stp	d11, d10, [sp, #0xa0]
00000000004ec22c	stp	d9, d8, [sp, #0xb0]
00000000004ec230	stp	x26, x25, [sp, #0xc0]
00000000004ec234	stp	x24, x23, [sp, #0xd0]
00000000004ec238	stp	x22, x21, [sp, #0xe0]
00000000004ec23c	stp	x20, x19, [sp, #0xf0]
00000000004ec240	stp	x29, x30, [sp, #0x100]
00000000004ec244	add	x29, sp, #0x100
00000000004ec248	mov	x19, x0
00000000004ec24c	stp	xzr, xzr, [sp, #0x68]
00000000004ec250	str	xzr, [sp, #0x78]
00000000004ec254	movi.2d	v0, #0000000000000000
00000000004ec258	stp	q0, q0, [sp, #0x40]
00000000004ec25c	stp	q0, q0, [sp, #0x20]
00000000004ec260	stp	q0, q0, [sp]
00000000004ec264	add	x1, sp, #0x30
00000000004ec268	bl	__ZN8DynaRing29CalculateForcesAndTotalEnergyER11SystemState
00000000004ec26c	mov	x20, x19
00000000004ec270	ldr	x0, [x20], #0x8
00000000004ec274	add	x2, sp, #0x68
00000000004ec278	mov	x1, x20
00000000004ec27c	bl	__ZNK3SDG15SaveCoordinatesERK5ccSetRNSt3__16vectorI9ccPoint2DNS3_9allocatorIS5_EEEE
00000000004ec280	mov	x8, sp
00000000004ec284	add	x21, x8, #0x18
00000000004ec288	add	x8, sp, #0x30
00000000004ec28c	add	x22, x8, #0x18
00000000004ec290	mov	w25, #0x1
00000000004ec294	fmov	d9, #0.25000000
00000000004ec298	adrp	x8, 1135 ; 0x95b000
00000000004ec29c	ldr	d8, [x8, #0xbc8]
00000000004ec2a0	fmov	d10, #1.25000000
00000000004ec2a4	mov	x23, #0x8e39
00000000004ec2a8	movk	x23, #0x38e3, lsl #16
00000000004ec2ac	movk	x23, #0xe38e, lsl #32
00000000004ec2b0	movk	x23, #0x8e38, lsl #48
00000000004ec2b4	add	x1, sp, #0x30
00000000004ec2b8	mov	x0, x19
00000000004ec2bc	bl	__ZN8DynaRing9MoveAtomsER11SystemState
00000000004ec2c0	mov	x1, sp
00000000004ec2c4	mov	x0, x19
00000000004ec2c8	bl	__ZN8DynaRing29CalculateForcesAndTotalEnergyER11SystemState
00000000004ec2cc	ldr	d0, [sp, #0x48]
00000000004ec2d0	ldp	d1, d11, [sp, #0x18]
00000000004ec2d4	fsub	d1, d1, d0
00000000004ec2d8	ldp	d14, d13, [x19, #0x188]
00000000004ec2dc	ldr	x0, [x19]
00000000004ec2e0	ldr	d12, [x0, #0x78]
00000000004ec2e4	fcmp	d1, #0.0
00000000004ec2e8	b.le	0x4ec314
00000000004ec2ec	add	x2, sp, #0x68
00000000004ec2f0	mov	x1, x20
00000000004ec2f4	bl	__ZN3SDG18RestoreCoordinatesERK5ccSetRKNSt3__16vectorI9ccPoint2DNS3_9allocatorIS5_EEEE
00000000004ec2f8	fcmp	d13, d14
00000000004ec2fc	b.mi	0x4ec3a8
00000000004ec300	ldr	d0, [x19, #0x180]
00000000004ec304	fmul	d0, d0, d9
00000000004ec308	str	d0, [x19, #0x180]
00000000004ec30c	mov	w25, #0x1
00000000004ec310	b	0x4ec2b4
00000000004ec314	fneg	d1, d1
00000000004ec318	fdiv	d0, d1, d0
00000000004ec31c	fcmp	d0, d8
00000000004ec320	cset	w24, gt
00000000004ec324	fcmp	d13, d14
00000000004ec328	b.mi	0x4ec3a8
00000000004ec32c	orr	w8, w25, w24
00000000004ec330	tbz	w8, #0x0, 0x4ec3a8
00000000004ec334	ldr	d0, [x19, #0x180]
00000000004ec338	fmul	d0, d0, d10
00000000004ec33c	str	d0, [x19, #0x180]
00000000004ec340	ldrb	w8, [x19, #0x1a8]
00000000004ec344	cbnz	w8, 0x4ec368
00000000004ec348	ldr	w8, [x19, #0x250]
00000000004ec34c	cmp	w8, #0x5
00000000004ec350	b.lt	0x4ec368
00000000004ec354	mov	w24, #0x1
00000000004ec358	strb	w24, [x19, #0x1a8]
00000000004ec35c	mov	x1, sp
00000000004ec360	mov	x0, x19
00000000004ec364	bl	__ZN8DynaRing29CalculateForcesAndTotalEnergyER11SystemState
00000000004ec368	ldp	x1, x2, [sp]
00000000004ec36c	sub	x8, x2, x1
00000000004ec370	asr	x8, x8, #4
00000000004ec374	mul	x3, x8, x23
00000000004ec378	add	x0, sp, #0x30
00000000004ec37c	bl	__ZNSt3__16vectorI9AtomStateNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000004ec380	ldr	q0, [x21]
00000000004ec384	str	q0, [x22]
00000000004ec388	ldr	x8, [x21, #0x10]
00000000004ec38c	str	x8, [x22, #0x10]
00000000004ec390	ldr	x0, [x19]
00000000004ec394	add	x2, sp, #0x68
00000000004ec398	mov	x1, x20
00000000004ec39c	bl	__ZNK3SDG15SaveCoordinatesERK5ccSetRNSt3__16vectorI9ccPoint2DNS3_9allocatorIS5_EEEE
00000000004ec3a0	mov	x25, x24
00000000004ec3a4	b	0x4ec2b4
00000000004ec3a8	ldr	x0, [sp]
00000000004ec3ac	cbz	x0, 0x4ec3b8
00000000004ec3b0	str	x0, [sp, #0x8]
00000000004ec3b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ec3b8	ldr	x0, [sp, #0x30]
00000000004ec3bc	cbz	x0, 0x4ec3c8
00000000004ec3c0	str	x0, [sp, #0x38]
00000000004ec3c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ec3c8	ldr	x0, [sp, #0x68]
00000000004ec3cc	cbz	x0, 0x4ec3d8
00000000004ec3d0	str	x0, [sp, #0x70]
00000000004ec3d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ec3d8	fmul	d0, d12, d8
00000000004ec3dc	fcmp	d11, d0
00000000004ec3e0	cset	w0, mi
00000000004ec3e4	ldp	x29, x30, [sp, #0x100]
00000000004ec3e8	ldp	x20, x19, [sp, #0xf0]
00000000004ec3ec	ldp	x22, x21, [sp, #0xe0]
00000000004ec3f0	ldp	x24, x23, [sp, #0xd0]
00000000004ec3f4	ldp	x26, x25, [sp, #0xc0]
00000000004ec3f8	ldp	d9, d8, [sp, #0xb0]
00000000004ec3fc	ldp	d11, d10, [sp, #0xa0]
00000000004ec400	ldp	d13, d12, [sp, #0x90]
00000000004ec404	ldp	d15, d14, [sp, #0x80]
00000000004ec408	add	sp, sp, #0x110
00000000004ec40c	ret
00000000004ec410	b	0x4ec418
00000000004ec414	b	0x4ec418
00000000004ec418	mov	x19, x0
00000000004ec41c	ldr	x0, [sp]
00000000004ec420	cbz	x0, 0x4ec42c
00000000004ec424	str	x0, [sp, #0x8]
00000000004ec428	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ec42c	ldr	x0, [sp, #0x30]
00000000004ec430	cbz	x0, 0x4ec43c
00000000004ec434	str	x0, [sp, #0x38]
00000000004ec438	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ec43c	ldr	x0, [sp, #0x68]
00000000004ec440	cbz	x0, 0x4ec44c
00000000004ec444	str	x0, [sp, #0x70]
00000000004ec448	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ec44c	mov	x0, x19
00000000004ec450	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `DynaRing::MoveAtoms(SystemState&)`

- **符号原名**：`__ZN8DynaRing9MoveAtomsER11SystemState`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：137 行

```asm
00000000004ebff8	stp	d13, d12, [sp, #-0x80]!
00000000004ebffc	stp	d11, d10, [sp, #0x10]
00000000004ec000	stp	d9, d8, [sp, #0x20]
00000000004ec004	stp	x28, x27, [sp, #0x30]
00000000004ec008	stp	x24, x23, [sp, #0x40]
00000000004ec00c	stp	x22, x21, [sp, #0x50]
00000000004ec010	stp	x20, x19, [sp, #0x60]
00000000004ec014	stp	x29, x30, [sp, #0x70]
00000000004ec018	add	x29, sp, #0x70
00000000004ec01c	sub	sp, sp, #0x1c0
00000000004ec020	mov	x20, x1
00000000004ec024	mov	x19, x0
00000000004ec028	add	x21, x0, #0x8
00000000004ec02c	mov	x0, x21
00000000004ec030	mov	w1, #-0x1
00000000004ec034	bl	__ZNK5ccSet7NextMemEi
00000000004ec038	cmn	w0, #0x1
00000000004ec03c	b.eq	0x4ec190
00000000004ec040	mov	x22, x0
00000000004ec044	movi	d8, #0000000000000000
00000000004ec048	mov	w23, #0x90
00000000004ec04c	fmov	d9, #0.50000000
00000000004ec050	ldr	x24, [x20]
00000000004ec054	ldr	x8, [x19]
00000000004ec058	ldr	x0, [x8, #0x28]
00000000004ec05c	ldr	x8, [x0]
00000000004ec060	ldr	x8, [x8, #0x198]
00000000004ec064	mov	x1, x22
00000000004ec068	blr	x8
00000000004ec06c	ldp	d10, d11, [x0, #0x18]
00000000004ec070	smaddl	x8, w22, w23, x24
00000000004ec074	ldr	d0, [x19, #0x180]
00000000004ec078	ldp	d1, d2, [x8, #0x80]
00000000004ec07c	fmul	d12, d1, d0
00000000004ec080	fmul	d13, d0, d2
00000000004ec084	ldr	x8, [x19, #0x268]
00000000004ec088	add	x0, x8, #0x38
00000000004ec08c	mov	x1, x22
00000000004ec090	bl	__ZNK10ccSetArrayixEi
00000000004ec094	sub	x8, x29, #0xc8
00000000004ec098	mov	x1, x21
00000000004ec09c	bl	__ZNK5ccSetmiERKS_
00000000004ec0a0	ldur	w8, [x29, #-0x78]
00000000004ec0a4	cmn	w8, #0x1
00000000004ec0a8	b.eq	0x4ec138
00000000004ec0ac	add	x0, sp, #0x110
00000000004ec0b0	mov	x1, x21
00000000004ec0b4	bl	__ZN5ccSetC1ERKS_
00000000004ec0b8	add	x0, sp, #0x110
00000000004ec0bc	mov	x1, x22
00000000004ec0c0	mov	w2, #0x0
00000000004ec0c4	bl	__ZN5ccSet6SetMemEib
00000000004ec0c8	ldr	x0, [x19, #0x260]
00000000004ec0cc	add	x8, sp, #0x60
00000000004ec0d0	add	x2, sp, #0x110
00000000004ec0d4	mov	x1, x22
00000000004ec0d8	bl	__ZNK5ccAdj7Path_AAEiRK5ccSet
00000000004ec0dc	add	x8, sp, #0x8
00000000004ec0e0	mov	x0, x22
00000000004ec0e4	bl	__Z9ccMakeSeti
00000000004ec0e8	add	x8, sp, #0xb8
00000000004ec0ec	add	x0, sp, #0x60
00000000004ec0f0	add	x1, sp, #0x8
00000000004ec0f4	bl	__ZNK5ccSetmiERKS_
00000000004ec0f8	fmul	d12, d12, d9
00000000004ec0fc	fmul	d13, d13, d9
00000000004ec100	add	x0, sp, #0x8
00000000004ec104	bl	__ZN5ccSetD1Ev
00000000004ec108	add	x0, sp, #0x60
00000000004ec10c	bl	__ZN5ccSetD1Ev
00000000004ec110	stp	d12, d13, [sp, #0x60]
00000000004ec114	str	xzr, [sp, #0x70]
00000000004ec118	ldr	x0, [x19, #0x258]
00000000004ec11c	add	x1, sp, #0x60
00000000004ec120	add	x2, sp, #0xb8
00000000004ec124	bl	__Z11ccTranslateR10ccMoleculeRK9ccPoint3DPK5ccSet
00000000004ec128	add	x0, sp, #0xb8
00000000004ec12c	bl	__ZN5ccSetD1Ev
00000000004ec130	add	x0, sp, #0x110
00000000004ec134	bl	__ZN5ccSetD1Ev
00000000004ec138	ldr	x8, [x19]
00000000004ec13c	ldr	x0, [x8, #0x28]
00000000004ec140	ldr	x8, [x0]
00000000004ec144	ldr	x8, [x8, #0x190]
00000000004ec148	mov	x1, x22
00000000004ec14c	blr	x8
00000000004ec150	fadd	d0, d11, d13
00000000004ec154	fadd	d1, d10, d12
00000000004ec158	stp	d1, d0, [x0, #0x18]
00000000004ec15c	fmul	d0, d13, d13
00000000004ec160	fmadd	d0, d12, d12, d0
00000000004ec164	fcmp	d8, d0
00000000004ec168	fcsel	d8, d0, d8, mi
00000000004ec16c	sub	x0, x29, #0xc8
00000000004ec170	bl	__ZN5ccSetD1Ev
00000000004ec174	mov	x0, x21
00000000004ec178	mov	x1, x22
00000000004ec17c	bl	__ZNK5ccSet7NextMemEi
00000000004ec180	mov	x22, x0
00000000004ec184	cmn	w0, #0x1
00000000004ec188	b.ne	0x4ec050
00000000004ec18c	b	0x4ec194
00000000004ec190	movi	d8, #0000000000000000
00000000004ec194	fsqrt	d0, d8
00000000004ec198	str	d0, [x19, #0x190]
00000000004ec19c	add	sp, sp, #0x1c0
00000000004ec1a0	ldp	x29, x30, [sp, #0x70]
00000000004ec1a4	ldp	x20, x19, [sp, #0x60]
00000000004ec1a8	ldp	x22, x21, [sp, #0x50]
00000000004ec1ac	ldp	x24, x23, [sp, #0x40]
00000000004ec1b0	ldp	x28, x27, [sp, #0x30]
00000000004ec1b4	ldp	d9, d8, [sp, #0x20]
00000000004ec1b8	ldp	d11, d10, [sp, #0x10]
00000000004ec1bc	ldp	d13, d12, [sp], #0x80
00000000004ec1c0	ret
00000000004ec1c4	mov	x19, x0
00000000004ec1c8	add	x0, sp, #0xb8
00000000004ec1cc	b	0x4ec1e8
00000000004ec1d0	mov	x19, x0
00000000004ec1d4	add	x0, sp, #0x8
00000000004ec1d8	bl	__ZN5ccSetD1Ev
00000000004ec1dc	b	0x4ec1e4
00000000004ec1e0	mov	x19, x0
00000000004ec1e4	add	x0, sp, #0x60
00000000004ec1e8	bl	__ZN5ccSetD1Ev
00000000004ec1ec	b	0x4ec1f8
00000000004ec1f0	b	0x4ec1f4
00000000004ec1f4	mov	x19, x0
00000000004ec1f8	add	x0, sp, #0x110
00000000004ec1fc	bl	__ZN5ccSetD1Ev
00000000004ec200	b	0x4ec20c
00000000004ec204	b	0x4ec208
00000000004ec208	mov	x19, x0
00000000004ec20c	sub	x0, x29, #0xc8
00000000004ec210	bl	__ZN5ccSetD1Ev
00000000004ec214	mov	x0, x19
00000000004ec218	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `DynaRing::ComputeAtomGeometries()`

- **符号原名**：`__ZN8DynaRing21ComputeAtomGeometriesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：125 行

```asm
00000000004eac20	sub	sp, sp, #0xe0
00000000004eac24	stp	x26, x25, [sp, #0x90]
00000000004eac28	stp	x24, x23, [sp, #0xa0]
00000000004eac2c	stp	x22, x21, [sp, #0xb0]
00000000004eac30	stp	x20, x19, [sp, #0xc0]
00000000004eac34	stp	x29, x30, [sp, #0xd0]
00000000004eac38	add	x29, sp, #0xd0
00000000004eac3c	mov	x19, x0
00000000004eac40	add	x20, x0, #0x8
00000000004eac44	mov	x0, x20
00000000004eac48	mov	w1, #-0x1
00000000004eac4c	bl	__ZNK5ccSet7NextMemEi
00000000004eac50	cmn	w0, #0x1
00000000004eac54	b.eq	0x4ead38
00000000004eac58	mov	x21, x0
00000000004eac5c	add	x8, sp, #0x10
00000000004eac60	add	x22, x8, #0x8
00000000004eac64	add	x23, x8, #0x20
00000000004eac68	mov	w24, #0x28
00000000004eac6c	ldr	x8, [x19, #0x268]
00000000004eac70	add	x0, x8, #0x38
00000000004eac74	mov	x1, x21
00000000004eac78	bl	__ZNK10ccSetArrayixEi
00000000004eac7c	add	x8, sp, #0x38
00000000004eac80	mov	x1, x20
00000000004eac84	bl	__ZNK5ccSetanERKS_
00000000004eac88	ldr	x25, [x19, #0x220]
00000000004eac8c	ldr	x1, [x19, #0x258]
00000000004eac90	add	x0, sp, #0x10
00000000004eac94	mov	x2, x21
00000000004eac98	mov	w3, #0x1
00000000004eac9c	mov	x4, #0x0
00000000004eaca0	bl	__ZN31ccCircularlyOrderedSubstituentsC2ERK10ccMoleculeiN2cs8CW_SenseEPK5ccSet
00000000004eaca4	sxtw	x21, w21
00000000004eaca8	smaddl	x26, w21, w24, x25
00000000004eacac	smull	x8, w21, w24
00000000004eacb0	ldr	w9, [sp, #0x10]
00000000004eacb4	str	w9, [x25, x8]
00000000004eacb8	ldr	x0, [x26, #0x8]!
00000000004eacbc	cbz	x0, 0x4eacd4
00000000004eacc0	smaddl	x8, w21, w24, x25
00000000004eacc4	str	x0, [x8, #0x10]
00000000004eacc8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004eaccc	stp	xzr, xzr, [x26]
00000000004eacd0	str	xzr, [x26, #0x10]
00000000004eacd4	ldr	x8, [sp, #0x18]
00000000004eacd8	str	x8, [x26]
00000000004eacdc	ldr	x8, [sp, #0x20]
00000000004eace0	smaddl	x9, w21, w24, x25
00000000004eace4	str	x8, [x9, #0x10]
00000000004eace8	ldr	x8, [sp, #0x28]
00000000004eacec	str	x8, [x9, #0x18]
00000000004eacf0	stp	xzr, xzr, [x22, #0x8]
00000000004eacf4	str	xzr, [x22]
00000000004eacf8	ldr	w8, [x23]
00000000004eacfc	ldrb	w10, [x23, #0x4]
00000000004ead00	strb	w10, [x9, #0x24]
00000000004ead04	str	w8, [x9, #0x20]
00000000004ead08	ldr	x0, [sp, #0x18]
00000000004ead0c	cbz	x0, 0x4ead18
00000000004ead10	str	x0, [sp, #0x20]
00000000004ead14	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ead18	add	x0, sp, #0x38
00000000004ead1c	bl	__ZN5ccSetD1Ev
00000000004ead20	mov	x0, x20
00000000004ead24	mov	x1, x21
00000000004ead28	bl	__ZNK5ccSet7NextMemEi
00000000004ead2c	mov	x21, x0
00000000004ead30	cmn	w0, #0x1
00000000004ead34	b.ne	0x4eac6c
00000000004ead38	ldr	x22, [x19, #0x210]
00000000004ead3c	ldr	x23, [x19, #0x208]
00000000004ead40	add	x20, x19, #0x1b0
00000000004ead44	mov	x0, x20
00000000004ead48	mov	w1, #-0x1
00000000004ead4c	bl	__ZNK5ccSet7NextMemEi
00000000004ead50	cmn	w0, #0x1
00000000004ead54	b.eq	0x4eade4
00000000004ead58	mov	x21, x0
00000000004ead5c	sub	x8, x22, x23
00000000004ead60	lsr	x23, x8, #4
00000000004ead64	ldr	x8, [x19, #0x260]
00000000004ead68	ldr	x0, [x8, #0x18]
00000000004ead6c	ldr	x8, [x0]
00000000004ead70	ldr	x8, [x8, #0x1a8]
00000000004ead74	mov	x1, x21
00000000004ead78	blr	x8
00000000004ead7c	cmp	w21, w23
00000000004ead80	b.ge	0x4eadcc
00000000004ead84	ldp	w22, w1, [x0, #0x14]
00000000004ead88	ldr	x0, [x19, #0x258]
00000000004ead8c	ldr	x8, [x0]
00000000004ead90	ldr	x8, [x8, #0x190]
00000000004ead94	blr	x8
00000000004ead98	ldr	x8, [x19, #0x258]
00000000004ead9c	ldr	x9, [x8]
00000000004eada0	ldr	x9, [x9, #0x190]
00000000004eada4	ldur	q0, [x0, #0x18]
00000000004eada8	str	q0, [sp]
00000000004eadac	mov	x0, x8
00000000004eadb0	mov	x1, x22
00000000004eadb4	blr	x9
00000000004eadb8	ldur	q0, [x0, #0x18]
00000000004eadbc	ldr	q1, [sp]
00000000004eadc0	fsub.2d	v0, v1, v0
00000000004eadc4	ldr	x8, [x19, #0x208]
00000000004eadc8	str	q0, [x8, w21, sxtw #4]
00000000004eadcc	mov	x0, x20
00000000004eadd0	mov	x1, x21
00000000004eadd4	bl	__ZNK5ccSet7NextMemEi
00000000004eadd8	mov	x21, x0
00000000004eaddc	cmn	w0, #0x1
00000000004eade0	b.ne	0x4ead64
00000000004eade4	ldp	x29, x30, [sp, #0xd0]
00000000004eade8	ldp	x20, x19, [sp, #0xc0]
00000000004eadec	ldp	x22, x21, [sp, #0xb0]
00000000004eadf0	ldp	x24, x23, [sp, #0xa0]
00000000004eadf4	ldp	x26, x25, [sp, #0x90]
00000000004eadf8	add	sp, sp, #0xe0
00000000004eadfc	ret
00000000004eae00	mov	x19, x0
00000000004eae04	add	x0, sp, #0x38
00000000004eae08	bl	__ZN5ccSetD1Ev
00000000004eae0c	mov	x0, x19
00000000004eae10	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `DynaRing::AnalyzeBondLength_Symmetry(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&)`

- **符号原名**：`__ZN8DynaRing26AnalyzeBondLength_SymmetryERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：123 行

```asm
00000000004eb200	sub	sp, sp, #0xd0
00000000004eb204	stp	d9, d8, [sp, #0x60]
00000000004eb208	stp	x28, x27, [sp, #0x70]
00000000004eb20c	stp	x26, x25, [sp, #0x80]
00000000004eb210	stp	x24, x23, [sp, #0x90]
00000000004eb214	stp	x22, x21, [sp, #0xa0]
00000000004eb218	stp	x20, x19, [sp, #0xb0]
00000000004eb21c	stp	x29, x30, [sp, #0xc0]
00000000004eb220	add	x29, sp, #0xc0
00000000004eb224	mov	x19, x1
00000000004eb228	mov	x20, x0
00000000004eb22c	ldr	x0, [x0, #0x1a0]
00000000004eb230	bl	__ZNK10ccSymmetry15EquivalentBondsEv
00000000004eb234	ldr	w8, [x0, #0x30]
00000000004eb238	cmp	w8, #0x1
00000000004eb23c	b.lt	0x4eb3ac
00000000004eb240	mov	x21, x0
00000000004eb244	mov	w22, #0x0
00000000004eb248	ldp	x9, x8, [x19]
00000000004eb24c	sub	x8, x8, x9
00000000004eb250	lsr	x8, x8, #4
00000000004eb254	mov	w9, #0x8e39
00000000004eb258	movk	w9, #0x38e3, lsl #16
00000000004eb25c	mul	w27, w8, w9
00000000004eb260	add	x23, x20, #0x60
00000000004eb264	mov	x0, x21
00000000004eb268	mov	x1, x22
00000000004eb26c	bl	__ZNK10ccSetArrayixEi
00000000004eb270	mov	x24, x0
00000000004eb274	mov	x0, x23
00000000004eb278	mov	x1, x24
00000000004eb27c	bl	__ZNK5ccSet10IntersectsERKS_
00000000004eb280	cbz	w0, 0x4eb39c
00000000004eb284	mov	x0, x24
00000000004eb288	mov	w1, #-0x1
00000000004eb28c	bl	__ZNK5ccSet7NextMemEi
00000000004eb290	cmn	w0, #0x1
00000000004eb294	b.eq	0x4eb2d4
00000000004eb298	mov	x1, x0
00000000004eb29c	movi	d8, #0000000000000000
00000000004eb2a0	ldr	x8, [x20, #0x208]
00000000004eb2a4	add	x8, x8, w1, sxtw #4
00000000004eb2a8	ldp	d0, d1, [x8]
00000000004eb2ac	fmul	d1, d1, d1
00000000004eb2b0	fmadd	d0, d0, d0, d1
00000000004eb2b4	fsqrt	d0, d0
00000000004eb2b8	fadd	d8, d8, d0
00000000004eb2bc	mov	x0, x24
00000000004eb2c0	bl	__ZNK5ccSet7NextMemEi
00000000004eb2c4	mov	x1, x0
00000000004eb2c8	cmn	w0, #0x1
00000000004eb2cc	b.ne	0x4eb2a0
00000000004eb2d0	b	0x4eb2d8
00000000004eb2d4	movi	d8, #0000000000000000
00000000004eb2d8	ldr	w0, [x24, #0x54]
00000000004eb2dc	tbz	w0, #0x1f, 0x4eb2ec
00000000004eb2e0	mov	x0, x24
00000000004eb2e4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004eb2e8	str	w0, [x24, #0x54]
00000000004eb2ec	scvtf	d0, w0
00000000004eb2f0	fdiv	d0, d8, d0
00000000004eb2f4	str	d0, [sp, #0x58]
00000000004eb2f8	mov	x8, sp
00000000004eb2fc	mov	x0, x24
00000000004eb300	mov	x1, x23
00000000004eb304	bl	__ZNK5ccSetanERKS_
00000000004eb308	mov	x0, sp
00000000004eb30c	mov	w1, #-0x1
00000000004eb310	bl	__ZNK5ccSet7NextMemEi
00000000004eb314	mov	x24, x0
00000000004eb318	cmn	w24, #0x1
00000000004eb31c	b.eq	0x4eb394
00000000004eb320	ldr	x8, [x20, #0x260]
00000000004eb324	ldr	x0, [x8, #0x18]
00000000004eb328	ldr	x8, [x0]
00000000004eb32c	ldr	x8, [x8, #0x1a8]
00000000004eb330	mov	x1, x24
00000000004eb334	blr	x8
00000000004eb338	ldp	w25, w26, [x0, #0x14]
00000000004eb33c	cmp	w25, w27
00000000004eb340	ccmp	w26, w27, #0x0, lt
00000000004eb344	b.ge	0x4eb380
00000000004eb348	add	x5, sp, #0x58
00000000004eb34c	mov	x0, x20
00000000004eb350	mov	x1, x19
00000000004eb354	mov	x2, x25
00000000004eb358	mov	x3, x26
00000000004eb35c	mov	x4, x24
00000000004eb360	bl	__ZN8DynaRing27ABL_S_AdjustAtomsBondLengthERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEEiiiRKd
00000000004eb364	add	x5, sp, #0x58
00000000004eb368	mov	x0, x20
00000000004eb36c	mov	x1, x19
00000000004eb370	mov	x2, x26
00000000004eb374	mov	x3, x25
00000000004eb378	mov	x4, x24
00000000004eb37c	bl	__ZN8DynaRing27ABL_S_AdjustAtomsBondLengthERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEEiiiRKd
00000000004eb380	mov	x0, sp
00000000004eb384	mov	x1, x24
00000000004eb388	bl	__ZNK5ccSet7NextMemEi
00000000004eb38c	mov	x24, x0
00000000004eb390	b	0x4eb318
00000000004eb394	mov	x0, sp
00000000004eb398	bl	__ZN5ccSetD1Ev
00000000004eb39c	add	w22, w22, #0x1
00000000004eb3a0	ldr	w8, [x21, #0x30]
00000000004eb3a4	cmp	w22, w8
00000000004eb3a8	b.lt	0x4eb264
00000000004eb3ac	ldp	x29, x30, [sp, #0xc0]
00000000004eb3b0	ldp	x20, x19, [sp, #0xb0]
00000000004eb3b4	ldp	x22, x21, [sp, #0xa0]
00000000004eb3b8	ldp	x24, x23, [sp, #0x90]
00000000004eb3bc	ldp	x26, x25, [sp, #0x80]
00000000004eb3c0	ldp	x28, x27, [sp, #0x70]
00000000004eb3c4	ldp	d9, d8, [sp, #0x60]
00000000004eb3c8	add	sp, sp, #0xd0
00000000004eb3cc	ret
00000000004eb3d0	b	0x4eb3d8
00000000004eb3d4	b	0x4eb3d8
00000000004eb3d8	mov	x19, x0
00000000004eb3dc	mov	x0, sp
00000000004eb3e0	bl	__ZN5ccSetD1Ev
00000000004eb3e4	mov	x0, x19
00000000004eb3e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `DynaRing::DynaRing(SDG&, ccSet const&, ccSet const&)`

- **符号原名**：`__ZN8DynaRingC2ER3SDGRK5ccSetS4_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：122 行

```asm
00000000004e9f98	sub	sp, sp, #0x70
00000000004e9f9c	stp	x28, x27, [sp, #0x10]
00000000004e9fa0	stp	x26, x25, [sp, #0x20]
00000000004e9fa4	stp	x24, x23, [sp, #0x30]
00000000004e9fa8	stp	x22, x21, [sp, #0x40]
00000000004e9fac	stp	x20, x19, [sp, #0x50]
00000000004e9fb0	stp	x29, x30, [sp, #0x60]
00000000004e9fb4	add	x29, sp, #0x60
00000000004e9fb8	mov	x22, x3
00000000004e9fbc	mov	x25, x2
00000000004e9fc0	mov	x23, x1
00000000004e9fc4	mov	x19, x0
00000000004e9fc8	mov	x21, x0
00000000004e9fcc	str	x1, [x21], #0x60
00000000004e9fd0	add	x20, x0, #0x8
00000000004e9fd4	mov	x0, x20
00000000004e9fd8	mov	x1, x2
00000000004e9fdc	bl	__ZN5ccSetC1ERKS_
00000000004e9fe0	mov	x0, x21
00000000004e9fe4	mov	x1, x22
00000000004e9fe8	bl	__ZN5ccSetC1ERKS_
00000000004e9fec	add	x22, x19, #0xb8
00000000004e9ff0	ldr	w1, [x23, #0x20]
00000000004e9ff4	mov	x0, x22
00000000004e9ff8	bl	__ZN5ccSetC1Ei
00000000004e9ffc	stp	xzr, xzr, [x19, #0x110]
00000000004ea000	add	x24, x19, #0x128
00000000004ea004	str	xzr, [x19, #0x120]
00000000004ea008	mov	x0, x24
00000000004ea00c	mov	w1, #-0x1
00000000004ea010	bl	__ZN5ccSetC1Ei
00000000004ea014	mov	x8, #0x3fe0000000000000
00000000004ea018	str	x8, [x19, #0x180]
00000000004ea01c	str	xzr, [x19, #0x190]
00000000004ea020	str	xzr, [x19, #0x1a0]
00000000004ea024	strb	wzr, [x19, #0x1a8]
00000000004ea028	add	x26, x19, #0x1b0
00000000004ea02c	mov	x0, x26
00000000004ea030	mov	w1, #-0x1
00000000004ea034	bl	__ZN5ccSetC1Ei
00000000004ea038	add	x27, x19, #0x208
00000000004ea03c	str	xzr, [x19, #0x218]
00000000004ea040	movi.2d	v0, #0000000000000000
00000000004ea044	str	q0, [x27]
00000000004ea048	mov	x0, x25
00000000004ea04c	bl	__ZNK5ccSet7LastMemEv
00000000004ea050	add	x8, x19, #0x220
00000000004ea054	add	w9, w0, #0x1
00000000004ea058	sxtw	x1, w9
00000000004ea05c	mov	x0, x8
00000000004ea060	bl	__ZNSt3__16vectorI31ccCircularlyOrderedSubstituentsNS_9allocatorIS1_EEEC2Em
00000000004ea064	mov	x8, #0x0
00000000004ea068	add	x9, x19, #0x238
00000000004ea06c	str	wzr, [x19, #0x250]
00000000004ea070	str	xzr, [x19, #0x248]
00000000004ea074	movi.2d	v0, #0000000000000000
00000000004ea078	str	q0, [x9]
00000000004ea07c	ldr	x9, [x23, #0x28]
00000000004ea080	str	x9, [x19, #0x258]
00000000004ea084	ldr	x9, [x23, #0x30]
00000000004ea088	str	x9, [x19, #0x260]
00000000004ea08c	ldr	x9, [x23, #0x38]
00000000004ea090	str	x9, [x19, #0x268]
00000000004ea094	ldr	x9, [x23, #0x58]
00000000004ea098	str	x9, [x19, #0x270]
00000000004ea09c	mov	w9, #-0x1
00000000004ea0a0	str	w9, [x19, #0x198]
00000000004ea0a4	adrp	x9, 1291 ; 0x9f5000
00000000004ea0a8	str	xzr, [x9, #0xc78]
00000000004ea0ac	movi	d0, #0000000000000000
00000000004ea0b0	adrp	x10, 1149 ; 0x967000
00000000004ea0b4	add	x10, x10, #0xc68
00000000004ea0b8	ldr	d1, [x10, x8]
00000000004ea0bc	fadd	d0, d0, d1
00000000004ea0c0	add	x8, x8, #0x8
00000000004ea0c4	cmp	x8, #0x40
00000000004ea0c8	b.ne	0x4ea0b8
00000000004ea0cc	str	d0, [x9, #0xc78]
00000000004ea0d0	ldr	x8, [x19]
00000000004ea0d4	ldr	d0, [x8, #0x78]
00000000004ea0d8	adrp	x8, 1149 ; 0x967000
00000000004ea0dc	ldr	d1, [x8, #0xc50]
00000000004ea0e0	fmul	d0, d0, d1
00000000004ea0e4	str	d0, [x19, #0x188]
00000000004ea0e8	mov	x0, x19
00000000004ea0ec	ldp	x29, x30, [sp, #0x60]
00000000004ea0f0	ldp	x20, x19, [sp, #0x50]
00000000004ea0f4	ldp	x22, x21, [sp, #0x40]
00000000004ea0f8	ldp	x24, x23, [sp, #0x30]
00000000004ea0fc	ldp	x26, x25, [sp, #0x20]
00000000004ea100	ldp	x28, x27, [sp, #0x10]
00000000004ea104	add	sp, sp, #0x70
00000000004ea108	ret
00000000004ea10c	mov	x23, x0
00000000004ea110	b	0x4ea148
00000000004ea114	mov	x23, x0
00000000004ea118	b	0x4ea150
00000000004ea11c	mov	x23, x0
00000000004ea120	b	0x4ea168
00000000004ea124	mov	x23, x0
00000000004ea128	b	0x4ea170
00000000004ea12c	mov	x23, x0
00000000004ea130	ldr	x0, [x27]
00000000004ea134	cbz	x0, 0x4ea140
00000000004ea138	str	x0, [x19, #0x210]
00000000004ea13c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ea140	mov	x0, x26
00000000004ea144	bl	__ZN5ccSetD1Ev
00000000004ea148	mov	x0, x24
00000000004ea14c	bl	__ZN5ccSetD1Ev
00000000004ea150	add	x8, x19, #0x110
00000000004ea154	str	x8, [sp, #0x8]
00000000004ea158	add	x0, sp, #0x8
00000000004ea15c	bl	__ZNSt3__16vectorI13BondAnglePathNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004ea160	mov	x0, x22
00000000004ea164	bl	__ZN5ccSetD1Ev
00000000004ea168	mov	x0, x21
00000000004ea16c	bl	__ZN5ccSetD1Ev
00000000004ea170	mov	x0, x20
00000000004ea174	bl	__ZN5ccSetD1Ev
00000000004ea178	mov	x0, x23
00000000004ea17c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `DynaRing::AnalyzeBondLength_Adjacent(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&)`

- **符号原名**：`__ZN8DynaRing26AnalyzeBondLength_AdjacentERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：119 行

```asm
00000000004eae14	sub	sp, sp, #0x80
00000000004eae18	stp	d9, d8, [sp, #0x10]
00000000004eae1c	stp	x28, x27, [sp, #0x20]
00000000004eae20	stp	x26, x25, [sp, #0x30]
00000000004eae24	stp	x24, x23, [sp, #0x40]
00000000004eae28	stp	x22, x21, [sp, #0x50]
00000000004eae2c	stp	x20, x19, [sp, #0x60]
00000000004eae30	stp	x29, x30, [sp, #0x70]
00000000004eae34	add	x29, sp, #0x70
00000000004eae38	mov	x19, x1
00000000004eae3c	mov	x20, x0
00000000004eae40	ldp	x24, x23, [x1]
00000000004eae44	ldr	x21, [x0, #0x210]
00000000004eae48	ldr	x22, [x0, #0x208]
00000000004eae4c	add	x0, x0, #0x8
00000000004eae50	str	x0, [sp, #0x8]
00000000004eae54	mov	w1, #-0x1
00000000004eae58	bl	__ZNK5ccSet7NextMemEi
00000000004eae5c	cmn	w0, #0x1
00000000004eae60	b.eq	0x4eafcc
00000000004eae64	sub	x8, x23, x24
00000000004eae68	lsr	x8, x8, #4
00000000004eae6c	mov	w9, #0x8e39
00000000004eae70	movk	w9, #0x38e3, lsl #16
00000000004eae74	mul	w25, w8, w9
00000000004eae78	sub	x8, x21, x22
00000000004eae7c	lsr	x26, x8, #4
00000000004eae80	add	x22, x20, #0x60
00000000004eae84	mov	w27, #0x38
00000000004eae88	ldr	x8, [x20, #0x260]
00000000004eae8c	sxtw	x23, w0
00000000004eae90	ldr	x9, [x8, #0x38]
00000000004eae94	smull	x8, w0, w27
00000000004eae98	ldr	w8, [x9, x8]
00000000004eae9c	cmp	w8, #0x1
00000000004eaea0	b.lt	0x4eafb8
00000000004eaea4	smaddl	x9, w23, w27, x9
00000000004eaea8	ldr	x9, [x9, #0x30]
00000000004eaeac	movi	d0, #0000000000000000
00000000004eaeb0	mov	x10, x8
00000000004eaeb4	ldrsw	x11, [x9]
00000000004eaeb8	cmp	w11, w26
00000000004eaebc	b.ge	0x4eaedc
00000000004eaec0	ldr	x12, [x20, #0x208]
00000000004eaec4	add	x11, x12, x11, lsl #4
00000000004eaec8	ldp	d1, d2, [x11]
00000000004eaecc	fmul	d2, d2, d2
00000000004eaed0	fmadd	d1, d1, d1, d2
00000000004eaed4	fsqrt	d1, d1
00000000004eaed8	fadd	d0, d0, d1
00000000004eaedc	add	x9, x9, #0x4
00000000004eaee0	subs	x10, x10, #0x1
00000000004eaee4	b.ne	0x4eaeb4
00000000004eaee8	mov	x21, #0x0
00000000004eaeec	scvtf	d8, w8
00000000004eaef0	fdiv	d9, d0, d8
00000000004eaef4	lsl	x28, x8, #2
00000000004eaef8	ldr	x8, [x20, #0x260]
00000000004eaefc	ldr	x8, [x8, #0x38]
00000000004eaf00	smaddl	x8, w23, w27, x8
00000000004eaf04	ldr	x8, [x8, #0x30]
00000000004eaf08	ldr	w24, [x8, x21]
00000000004eaf0c	mov	x0, x22
00000000004eaf10	mov	x1, x24
00000000004eaf14	bl	__ZNK5ccSet5IsMemEi
00000000004eaf18	cbz	w0, 0x4eafac
00000000004eaf1c	sxtw	x8, w24
00000000004eaf20	ldr	x9, [x20, #0x208]
00000000004eaf24	ldr	q0, [x9, x8, lsl #4]
00000000004eaf28	fmul.2d	v1, v0, v0
00000000004eaf2c	mov	d1, v1[1]
00000000004eaf30	fmla.d	d1, d0, v0[0]
00000000004eaf34	fsqrt	d1, d1
00000000004eaf38	fcmp	d1, #0.0
00000000004eaf3c	b.le	0x4eaf48
00000000004eaf40	dup.2d	v2, v1[0]
00000000004eaf44	fdiv.2d	v0, v0, v2
00000000004eaf48	cmp	w23, w25
00000000004eaf4c	b.ge	0x4eafac
00000000004eaf50	ldr	x8, [x20, #0x260]
00000000004eaf54	ldr	x8, [x8, #0x38]
00000000004eaf58	smaddl	x8, w23, w27, x8
00000000004eaf5c	ldr	x8, [x8, #0x28]
00000000004eaf60	ldr	w8, [x8, x21]
00000000004eaf64	fsub	d1, d9, d1
00000000004eaf68	fdiv	d1, d1, d8
00000000004eaf6c	cmp	w8, w23
00000000004eaf70	cset	w8, gt
00000000004eaf74	fneg.2d	v2, v0
00000000004eaf78	fdiv	d1, d1, d8
00000000004eaf7c	ldr	x9, [x19]
00000000004eaf80	mov	w10, #0x90
00000000004eaf84	smull	x10, w23, w10
00000000004eaf88	dup.2s	v3, w8
00000000004eaf8c	ushll.2d	v3, v3, #0x0
00000000004eaf90	shl.2d	v3, v3, #0x3f
00000000004eaf94	cmlt.2d	v3, v3, #0
00000000004eaf98	bit.16b	v0, v2, v3
00000000004eaf9c	fmul.2d	v0, v0, v1[0]
00000000004eafa0	ldr	q1, [x9, x10]
00000000004eafa4	fadd.2d	v0, v0, v1
00000000004eafa8	str	q0, [x9, x10]
00000000004eafac	add	x21, x21, #0x4
00000000004eafb0	cmp	x28, x21
00000000004eafb4	b.ne	0x4eaef8
00000000004eafb8	ldr	x0, [sp, #0x8]
00000000004eafbc	mov	x1, x23
00000000004eafc0	bl	__ZNK5ccSet7NextMemEi
00000000004eafc4	cmn	w0, #0x1
00000000004eafc8	b.ne	0x4eae88
00000000004eafcc	ldp	x29, x30, [sp, #0x70]
00000000004eafd0	ldp	x20, x19, [sp, #0x60]
00000000004eafd4	ldp	x22, x21, [sp, #0x50]
00000000004eafd8	ldp	x24, x23, [sp, #0x40]
00000000004eafdc	ldp	x26, x25, [sp, #0x30]
00000000004eafe0	ldp	x28, x27, [sp, #0x20]
00000000004eafe4	ldp	d9, d8, [sp, #0x10]
00000000004eafe8	add	sp, sp, #0x80
00000000004eafec	ret
```

### `DynaRing::AnalyzeBondAngle_Symmetry(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&)`

- **符号原名**：`__ZN8DynaRing25AnalyzeBondAngle_SymmetryERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
00000000004eb9f8	sub	sp, sp, #0x90
00000000004eb9fc	stp	d9, d8, [sp, #0x20]
00000000004eba00	stp	x28, x27, [sp, #0x30]
00000000004eba04	stp	x26, x25, [sp, #0x40]
00000000004eba08	stp	x24, x23, [sp, #0x50]
00000000004eba0c	stp	x22, x21, [sp, #0x60]
00000000004eba10	stp	x20, x19, [sp, #0x70]
00000000004eba14	stp	x29, x30, [sp, #0x80]
00000000004eba18	add	x29, sp, #0x80
00000000004eba1c	ldr	x9, [x0, #0x240]
00000000004eba20	ldr	x8, [x0, #0x238]
00000000004eba24	cmp	x9, x8
00000000004eba28	b.eq	0x4ebb3c
00000000004eba2c	mov	x19, x1
00000000004eba30	mov	x20, x0
00000000004eba34	mov	x21, #0x0
00000000004eba38	mov	x23, #-0x5555555555555556
00000000004eba3c	movk	x23, #0xaaab
00000000004eba40	mov	w24, #0x28
00000000004eba44	mov	x25, #0x3ff0000000000000
00000000004eba48	mov	w9, #0x18
00000000004eba4c	madd	x28, x21, x9, x8
00000000004eba50	ldr	x27, [x28]
00000000004eba54	mov	x26, x28
00000000004eba58	ldr	x8, [x26, #0x8]!
00000000004eba5c	cmp	x27, x8
00000000004eba60	b.eq	0x4ebb1c
00000000004eba64	neg	x22, x27
00000000004eba68	movi	d8, #0000000000000000
00000000004eba6c	ldr	x8, [x20, #0x220]
00000000004eba70	ldp	w9, w1, [x27]
00000000004eba74	sxtw	x9, w9
00000000004eba78	smaddl	x0, w9, w24, x8
00000000004eba7c	ldr	w2, [x27, #0x8]
00000000004eba80	mov	w3, #0x1
00000000004eba84	bl	__ZNK31ccCircularlyOrderedSubstituents10SeparationEiib
00000000004eba88	fadd	d8, d8, d0
00000000004eba8c	add	x27, x27, #0xc
00000000004eba90	ldr	x8, [x26]
00000000004eba94	sub	x22, x22, #0xc
00000000004eba98	cmp	x27, x8
00000000004eba9c	b.ne	0x4eba6c
00000000004ebaa0	ldr	x28, [x28]
00000000004ebaa4	neg	x8, x22
00000000004ebaa8	sub	x8, x8, x28
00000000004ebaac	asr	x8, x8, #2
00000000004ebab0	mul	x8, x8, x23
00000000004ebab4	ucvtf	d0, x8
00000000004ebab8	fdiv	d0, d8, d0
00000000004ebabc	str	d0, [sp, #0x18]
00000000004ebac0	cmp	x27, x28
00000000004ebac4	b.eq	0x4ebb1c
00000000004ebac8	ldr	x8, [x20, #0x220]
00000000004ebacc	ldp	w9, w1, [x28]
00000000004ebad0	sxtw	x9, w9
00000000004ebad4	smaddl	x0, w9, w24, x8
00000000004ebad8	ldr	w2, [x28, #0x8]
00000000004ebadc	mov	w3, #0x1
00000000004ebae0	bl	__ZNK31ccCircularlyOrderedSubstituents10SeparationEiib
00000000004ebae4	str	d0, [sp, #0x10]
00000000004ebae8	ldp	w2, w3, [x28]
00000000004ebaec	ldr	w4, [x28, #0x8]
00000000004ebaf0	str	x25, [sp, #0x8]
00000000004ebaf4	add	x5, sp, #0x10
00000000004ebaf8	add	x6, sp, #0x18
00000000004ebafc	add	x7, sp, #0x8
00000000004ebb00	mov	x0, x20
00000000004ebb04	mov	x1, x19
00000000004ebb08	bl	__ZN8DynaRing20RegisterDesiredAngleERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEEiiiRKdS8_S8_PKc
00000000004ebb0c	ldr	x8, [x26]
00000000004ebb10	add	x28, x28, #0xc
00000000004ebb14	cmp	x28, x8
00000000004ebb18	b.ne	0x4ebac8
00000000004ebb1c	add	x21, x21, #0x1
00000000004ebb20	ldr	x9, [x20, #0x240]
00000000004ebb24	ldr	x8, [x20, #0x238]
00000000004ebb28	sub	x9, x9, x8
00000000004ebb2c	asr	x9, x9, #3
00000000004ebb30	mul	x9, x9, x23
00000000004ebb34	cmp	x9, x21
00000000004ebb38	b.hi	0x4eba48
00000000004ebb3c	ldp	x29, x30, [sp, #0x80]
00000000004ebb40	ldp	x20, x19, [sp, #0x70]
00000000004ebb44	ldp	x22, x21, [sp, #0x60]
00000000004ebb48	ldp	x24, x23, [sp, #0x50]
00000000004ebb4c	ldp	x26, x25, [sp, #0x40]
00000000004ebb50	ldp	x28, x27, [sp, #0x30]
00000000004ebb54	ldp	d9, d8, [sp, #0x20]
00000000004ebb58	add	sp, sp, #0x90
00000000004ebb5c	ret
```

### `DynaRing::AnalyzeBondLength_External(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&)`

- **符号原名**：`__ZN8DynaRing26AnalyzeBondLength_ExternalERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：89 行

```asm
00000000004eaff0	stp	d11, d10, [sp, #-0x70]!
00000000004eaff4	stp	d9, d8, [sp, #0x10]
00000000004eaff8	stp	x26, x25, [sp, #0x20]
00000000004eaffc	stp	x24, x23, [sp, #0x30]
00000000004eb000	stp	x22, x21, [sp, #0x40]
00000000004eb004	stp	x20, x19, [sp, #0x50]
00000000004eb008	stp	x29, x30, [sp, #0x60]
00000000004eb00c	add	x29, sp, #0x60
00000000004eb010	mov	x19, x1
00000000004eb014	mov	x20, x0
00000000004eb018	ldp	x24, x23, [x1]
00000000004eb01c	add	x21, x0, #0x60
00000000004eb020	mov	x0, x21
00000000004eb024	mov	w1, #-0x1
00000000004eb028	bl	__ZNK5ccSet7NextMemEi
00000000004eb02c	cmn	w0, #0x1
00000000004eb030	b.eq	0x4eb134
00000000004eb034	mov	x22, x0
00000000004eb038	sub	x8, x23, x24
00000000004eb03c	lsr	x8, x8, #4
00000000004eb040	mov	w9, #0x8e39
00000000004eb044	movk	w9, #0x38e3, lsl #16
00000000004eb048	mul	w23, w8, w9
00000000004eb04c	mov	w24, #0x38
00000000004eb050	mov	w25, #0x90
00000000004eb054	ldr	x8, [x20, #0x208]
00000000004eb058	add	x8, x8, w22, sxtw #4
00000000004eb05c	ldp	d8, d10, [x8]
00000000004eb060	ldr	x8, [x20]
00000000004eb064	ldr	d9, [x8, #0x78]
00000000004eb068	ldr	x8, [x20, #0x260]
00000000004eb06c	ldr	x0, [x8, #0x18]
00000000004eb070	ldr	x8, [x0]
00000000004eb074	ldr	x8, [x8, #0x1a8]
00000000004eb078	mov	x1, x22
00000000004eb07c	blr	x8
00000000004eb080	ldr	x8, [x20, #0x208]
00000000004eb084	ldr	q0, [x8, w22, sxtw #4]
00000000004eb088	fmul.2d	v1, v0, v0
00000000004eb08c	mov	d1, v1[1]
00000000004eb090	fmla.d	d1, d0, v0[0]
00000000004eb094	fsqrt	d1, d1
00000000004eb098	fcmp	d1, #0.0
00000000004eb09c	b.le	0x4eb0a8
00000000004eb0a0	dup.2d	v1, v1[0]
00000000004eb0a4	fdiv.2d	v0, v0, v1
00000000004eb0a8	ldpsw	x9, x8, [x0, #0x14]
00000000004eb0ac	cmp	w9, w23
00000000004eb0b0	ccmp	w8, w23, #0x0, lt
00000000004eb0b4	b.ge	0x4eb11c
00000000004eb0b8	fmul	d1, d10, d10
00000000004eb0bc	fmadd	d1, d8, d8, d1
00000000004eb0c0	fsqrt	d1, d1
00000000004eb0c4	fsub	d1, d1, d9
00000000004eb0c8	ldr	x10, [x20, #0x260]
00000000004eb0cc	ldr	x10, [x10, #0x38]
00000000004eb0d0	smull	x11, w9, w24
00000000004eb0d4	ldr	w11, [x10, x11]
00000000004eb0d8	scvtf	d2, w11
00000000004eb0dc	fdiv	d2, d1, d2
00000000004eb0e0	ldr	x11, [x19]
00000000004eb0e4	smaddl	x9, w9, w25, x11
00000000004eb0e8	fmul.2d	v2, v0, v2[0]
00000000004eb0ec	ldr	q3, [x9, #0x10]
00000000004eb0f0	fadd.2d	v2, v3, v2
00000000004eb0f4	str	q2, [x9, #0x10]
00000000004eb0f8	smull	x9, w8, w24
00000000004eb0fc	ldr	w9, [x10, x9]
00000000004eb100	scvtf	d2, w9
00000000004eb104	fdiv	d1, d1, d2
00000000004eb108	smaddl	x8, w8, w25, x11
00000000004eb10c	fmul.2d	v0, v0, v1[0]
00000000004eb110	ldr	q1, [x8, #0x10]
00000000004eb114	fsub.2d	v0, v1, v0
00000000004eb118	str	q0, [x8, #0x10]
00000000004eb11c	mov	x0, x21
00000000004eb120	mov	x1, x22
00000000004eb124	bl	__ZNK5ccSet7NextMemEi
00000000004eb128	mov	x22, x0
00000000004eb12c	cmn	w0, #0x1
00000000004eb130	b.ne	0x4eb054
00000000004eb134	ldp	x29, x30, [sp, #0x60]
00000000004eb138	ldp	x20, x19, [sp, #0x50]
00000000004eb13c	ldp	x22, x21, [sp, #0x40]
00000000004eb140	ldp	x24, x23, [sp, #0x30]
00000000004eb144	ldp	x26, x25, [sp, #0x20]
00000000004eb148	ldp	d9, d8, [sp, #0x10]
00000000004eb14c	ldp	d11, d10, [sp], #0x70
00000000004eb150	ret
```

### `DynaRing::CalculateForcesAndTotalEnergy(SystemState&)`

- **符号原名**：`__ZN8DynaRing29CalculateForcesAndTotalEnergyER11SystemState`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
00000000004ebf20	stp	x22, x21, [sp, #-0x30]!
00000000004ebf24	stp	x20, x19, [sp, #0x10]
00000000004ebf28	stp	x29, x30, [sp, #0x20]
00000000004ebf2c	add	x29, sp, #0x20
00000000004ebf30	mov	x19, x1
00000000004ebf34	mov	x21, x0
00000000004ebf38	add	x20, x0, #0x8
00000000004ebf3c	mov	x0, x1
00000000004ebf40	mov	x1, x20
00000000004ebf44	bl	__ZN11SystemState10InitializeERK5ccSet
00000000004ebf48	mov	x0, x21
00000000004ebf4c	bl	__ZN8DynaRing21ComputeAtomGeometriesEv
00000000004ebf50	ldr	w8, [x21, #0x198]
00000000004ebf54	tbnz	w8, #0x0, 0x4ebf90
00000000004ebf58	tbnz	w8, #0x1, 0x4ebfa4
00000000004ebf5c	tbnz	w8, #0x2, 0x4ebfb8
00000000004ebf60	tbnz	w8, #0x3, 0x4ebfcc
00000000004ebf64	tbnz	w8, #0x4, 0x4ebfe0
00000000004ebf68	tbz	w8, #0x5, 0x4ebf78
00000000004ebf6c	mov	x0, x21
00000000004ebf70	mov	x1, x19
00000000004ebf74	bl	__ZN8DynaRing22AnalyzeAtomAtomOverlapERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEE
00000000004ebf78	mov	x0, x19
00000000004ebf7c	mov	x1, x20
00000000004ebf80	ldp	x29, x30, [sp, #0x20]
00000000004ebf84	ldp	x20, x19, [sp, #0x10]
00000000004ebf88	ldp	x22, x21, [sp], #0x30
00000000004ebf8c	b	__ZN11SystemState15CalcTotalEnergyERK5ccSet
00000000004ebf90	mov	x0, x21
00000000004ebf94	mov	x1, x19
00000000004ebf98	bl	__ZN8DynaRing26AnalyzeBondLength_AdjacentERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEE
00000000004ebf9c	ldr	w8, [x21, #0x198]
00000000004ebfa0	tbz	w8, #0x1, 0x4ebf5c
00000000004ebfa4	mov	x0, x21
00000000004ebfa8	mov	x1, x19
00000000004ebfac	bl	__ZN8DynaRing26AnalyzeBondLength_ExternalERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEE
00000000004ebfb0	ldr	w8, [x21, #0x198]
00000000004ebfb4	tbz	w8, #0x2, 0x4ebf60
00000000004ebfb8	mov	x0, x21
00000000004ebfbc	mov	x1, x19
00000000004ebfc0	bl	__ZN8DynaRing26AnalyzeBondLength_SymmetryERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEE
00000000004ebfc4	ldr	w8, [x21, #0x198]
00000000004ebfc8	tbz	w8, #0x3, 0x4ebf64
00000000004ebfcc	mov	x0, x21
00000000004ebfd0	mov	x1, x19
00000000004ebfd4	bl	__ZN8DynaRing16AnalyzeBondAngleERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEE
00000000004ebfd8	ldr	w8, [x21, #0x198]
00000000004ebfdc	tbz	w8, #0x4, 0x4ebf68
00000000004ebfe0	mov	x0, x21
00000000004ebfe4	mov	x1, x19
00000000004ebfe8	bl	__ZN8DynaRing25AnalyzeBondAngle_SymmetryERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEE
00000000004ebfec	ldr	w8, [x21, #0x198]
00000000004ebff0	tbnz	w8, #0x5, 0x4ebf6c
00000000004ebff4	b	0x4ebf78
```

### `DynaRing::ABL_S_AdjustAtomsBondLength(std::__1::vector<AtomState, std::__1::allocator<AtomState>>&, int, int, int, double const&)`

- **符号原名**：`__ZN8DynaRing27ABL_S_AdjustAtomsBondLengthERNSt3__16vectorI9AtomStateNS0_9allocatorIS2_EEEEiiiRKd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
00000000004eb154	ldr	x8, [x0, #0x208]
00000000004eb158	cmp	w3, w2
00000000004eb15c	cset	w9, lt
00000000004eb160	ldr	q0, [x8, w4, sxtw #4]
00000000004eb164	fneg.2d	v1, v0
00000000004eb168	dup.2s	v2, w9
00000000004eb16c	ushll.2d	v2, v2, #0x0
00000000004eb170	shl.2d	v2, v2, #0x3f
00000000004eb174	cmlt.2d	v2, v2, #0
00000000004eb178	bit.16b	v0, v1, v2
00000000004eb17c	fmul.2d	v1, v0, v0
00000000004eb180	mov	d1, v1[1]
00000000004eb184	fmla.d	d1, d0, v0[0]
00000000004eb188	fsqrt	d1, d1
00000000004eb18c	fcmp	d1, #0.0
00000000004eb190	b.le	0x4eb19c
00000000004eb194	dup.2d	v2, v1[0]
00000000004eb198	fdiv.2d	v0, v0, v2
00000000004eb19c	ldp	x8, x9, [x1]
00000000004eb1a0	sub	x9, x9, x8
00000000004eb1a4	lsr	x9, x9, #4
00000000004eb1a8	mov	w10, #0x8e39
00000000004eb1ac	movk	w10, #0x38e3, lsl #16
00000000004eb1b0	mul	w9, w9, w10
00000000004eb1b4	cmp	w9, w2
00000000004eb1b8	b.le	0x4eb1fc
00000000004eb1bc	ldr	d2, [x5]
00000000004eb1c0	ldr	x9, [x0, #0x260]
00000000004eb1c4	ldr	x9, [x9, #0x38]
00000000004eb1c8	mov	w10, #0x38
00000000004eb1cc	smull	x10, w2, w10
00000000004eb1d0	ldr	w9, [x9, x10]
00000000004eb1d4	fsub	d1, d1, d2
00000000004eb1d8	scvtf	d2, w9
00000000004eb1dc	mov	w9, #0x90
00000000004eb1e0	smaddl	x8, w2, w9, x8
00000000004eb1e4	fmul.2d	v0, v0, v1[0]
00000000004eb1e8	dup.2d	v1, v2[0]
00000000004eb1ec	fdiv.2d	v0, v0, v1
00000000004eb1f0	ldr	q1, [x8, #0x20]
00000000004eb1f4	fadd.2d	v0, v1, v0
00000000004eb1f8	str	q0, [x8, #0x20]
00000000004eb1fc	ret
```

### `DynaRing::~DynaRing()`

- **符号原名**：`__ZN8DynaRingD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000004eab78	sub	sp, sp, #0x30
00000000004eab7c	stp	x20, x19, [sp, #0x10]
00000000004eab80	stp	x29, x30, [sp, #0x20]
00000000004eab84	add	x29, sp, #0x20
00000000004eab88	mov	x19, x0
00000000004eab8c	ldr	x0, [x0, #0x1a0]
00000000004eab90	cbz	x0, 0x4eaba0
00000000004eab94	ldr	x8, [x0]
00000000004eab98	ldr	x8, [x8, #0x8]
00000000004eab9c	blr	x8
00000000004eaba0	add	x8, x19, #0x238
00000000004eaba4	str	x8, [sp, #0x8]
00000000004eaba8	add	x0, sp, #0x8
00000000004eabac	bl	__ZNSt3__16vectorINS0_IN8DynaRing6SymEnvENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
00000000004eabb0	add	x8, x19, #0x220
00000000004eabb4	str	x8, [sp, #0x8]
00000000004eabb8	add	x0, sp, #0x8
00000000004eabbc	bl	__ZNSt3__16vectorI31ccCircularlyOrderedSubstituentsNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004eabc0	ldr	x0, [x19, #0x208]
00000000004eabc4	cbz	x0, 0x4eabd0
00000000004eabc8	str	x0, [x19, #0x210]
00000000004eabcc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004eabd0	add	x0, x19, #0x1b0
00000000004eabd4	bl	__ZN5ccSetD1Ev
00000000004eabd8	add	x0, x19, #0x128
00000000004eabdc	bl	__ZN5ccSetD1Ev
00000000004eabe0	add	x8, x19, #0x110
00000000004eabe4	str	x8, [sp, #0x8]
00000000004eabe8	add	x0, sp, #0x8
00000000004eabec	bl	__ZNSt3__16vectorI13BondAnglePathNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004eabf0	add	x0, x19, #0xb8
00000000004eabf4	bl	__ZN5ccSetD1Ev
00000000004eabf8	add	x0, x19, #0x60
00000000004eabfc	bl	__ZN5ccSetD1Ev
00000000004eac00	add	x0, x19, #0x8
00000000004eac04	bl	__ZN5ccSetD1Ev
00000000004eac08	mov	x0, x19
00000000004eac0c	ldp	x29, x30, [sp, #0x20]
00000000004eac10	ldp	x20, x19, [sp, #0x10]
00000000004eac14	add	sp, sp, #0x30
00000000004eac18	ret
```

### `DynaRing::SetMode(unsigned int, bool)`

- **符号原名**：`__ZN8DynaRing7SetModeEjb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000004ea180	mov	x8, #0x0
00000000004ea184	str	w1, [x0, #0x198]
00000000004ea188	adrp	x9, 1291 ; 0x9f5000
00000000004ea18c	str	xzr, [x9, #0xc78]
00000000004ea190	movi	d0, #0000000000000000
00000000004ea194	adrp	x10, 1149 ; 0x967000
00000000004ea198	add	x10, x10, #0xc68
00000000004ea19c	lsr	w11, w1, w8
00000000004ea1a0	tbz	w11, #0x0, 0x4ea1b0
00000000004ea1a4	ldr	d1, [x10, x8, lsl #3]
00000000004ea1a8	fadd	d0, d1, d0
00000000004ea1ac	str	d0, [x9, #0xc78]
00000000004ea1b0	add	x8, x8, #0x1
00000000004ea1b4	cmp	x8, #0x8
00000000004ea1b8	b.ne	0x4ea19c
00000000004ea1bc	ldr	x8, [x0]
00000000004ea1c0	ldr	d0, [x8, #0x78]
00000000004ea1c4	cmp	w2, #0x0
00000000004ea1c8	adrp	x8, 1149 ; 0x967000
00000000004ea1cc	ldr	d1, [x8, #0xc50]
00000000004ea1d0	fmov	d2, #1.00000000
00000000004ea1d4	fcsel	d1, d2, d1, ne
00000000004ea1d8	fmul	d0, d1, d0
00000000004ea1dc	str	d0, [x0, #0x188]
00000000004ea1e0	ret
```

