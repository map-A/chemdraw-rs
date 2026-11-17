# 类反汇编规范：`ccDekek`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：33

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccDekek::ccDekek(ccDekekInfo&)` | 520 | Complex |
| `ccDekek::CreateEsvds() const` | 373 | Complex |
| `ccDekek::ccDekek(ccDekekInfo&)` | 1 | Trivial/Inline |
| `ccDekek::~ccDekek()` | 96 | Complex |
| `ccDekek::~ccDekek()` | 1 | Trivial/Inline |
| `ccDekek::Execute()` | 520 | Complex |
| `ccDekek::InitializeNextSystem(ccSet const&, ccErr**)` | 1792 | Complex |
| `ccDekek::TryEverything()` | 80 | Complex |
| `ccDekek::Dump(bool) const` | 620 | Complex |
| `ccDekek::BuildAnswer(ccMolecule&, State&)` | 79 | Complex |
| `ccDekek::BestBondFrom(ccSet const&)` | 104 | Complex |
| `ccDekek::AddToPath(int&, int, int, ccSet&)` | 114 | Complex |
| `ccDekek::TryOneMode(int)` | 161 | Complex |
| `ccDekek::Dispatcher()` | 153 | Complex |
| `ccDekek::AssessTime()` | 29 | Medium |
| `ccDekek::DoNextAtom(int, bool)` | 180 | Complex |
| `ccDekek::DoBond(int, int)` | 119 | Complex |
| `ccDekek::CheckFinalCyclicESVD(int)` | 72 | Complex |
| `ccDekek::AtomHasPiOrbital(int) const` | 76 | Complex |
| `ccDekek::AssignStateScore()` | 51 | Complex |
| `ccDekek::MakeBitmask(int) const` | 116 | Complex |
| `ccDekek::PossibleESVDs(int, unsigned int)` | 265 | Complex |
| `ccDekek::PenaltyOfProposedEsvd(int, int) const` | 127 | Complex |
| `ccDekek::QueueState(int, int, int)` | 60 | Complex |
| `ccDekek::ApplyESVD(int, int)` | 71 | Complex |
| `ccDekek::UnapplyESVD(int, int)` | 77 | Complex |
| `ccDekek::DepositBond(int, int, int)` | 40 | Complex |
| `ccDekek::Score_RingSystem() const` | 129 | Complex |
| `ccDekek::Score_Charge() const` | 79 | Complex |
| `ccDekek::Score_AlphaEffects() const` | 71 | Complex |
| `ccDekek::ScoreRing(ccSet const&) const` | 73 | Complex |
| `ccDekek::CountElectronsInRing(ccSet const&, bool*) const` | 81 | Complex |
| `ccDekek::CountNonMultiplyBondedHeteros(ccSet const&) const` | 33 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccDekek::InitializeNextSystem(ccSet const&, ccErr**)`

- **符号原名**：`__ZN7ccDekek20InitializeNextSystemERK5ccSetPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1792 行

```asm
00000000006a0608	stp	x28, x27, [sp, #-0x60]!
00000000006a060c	stp	x26, x25, [sp, #0x10]
00000000006a0610	stp	x24, x23, [sp, #0x20]
00000000006a0614	stp	x22, x21, [sp, #0x30]
00000000006a0618	stp	x20, x19, [sp, #0x40]
00000000006a061c	stp	x29, x30, [sp, #0x50]
00000000006a0620	add	x29, sp, #0x50
00000000006a0624	sub	sp, sp, #0x390
00000000006a0628	mov	x23, x2
00000000006a062c	mov	x19, x0
00000000006a0630	ldr	x8, [x0, #0xb0]
00000000006a0634	ldrb	w20, [x8, #0xda]
00000000006a0638	add	x21, x0, #0x1c8
00000000006a063c	mov	x0, x21
00000000006a0640	bl	__ZN5ccSetaSERKS_
00000000006a0644	ldr	x0, [x19, #0x8e8]
00000000006a0648	sub	x8, x29, #0xb0
00000000006a064c	str	x21, [sp, #0x50]
00000000006a0650	mov	x1, x21
00000000006a0654	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
00000000006a0658	add	x22, x19, #0x220
00000000006a065c	sub	x1, x29, #0xb0
00000000006a0660	mov	x0, x22
00000000006a0664	bl	__ZN5ccSetaSERKS_
00000000006a0668	str	x23, [sp, #0x58]
00000000006a066c	str	w20, [sp, #0x10]
00000000006a0670	sub	x0, x29, #0xb0
00000000006a0674	bl	__ZN5ccSetD1Ev
00000000006a0678	ldr	x8, [x19, #0x8d8]
00000000006a067c	add	x0, x8, #0x6b0
00000000006a0680	sub	x8, x29, #0xb0
00000000006a0684	mov	x1, x22
00000000006a0688	bl	__ZNK5ccSetanERKS_
00000000006a068c	add	x0, x19, #0x328
00000000006a0690	sub	x1, x29, #0xb0
00000000006a0694	str	x0, [sp, #0x48]
00000000006a0698	bl	__ZN5ccSetaSERKS_
00000000006a069c	sub	x0, x29, #0xb0
00000000006a06a0	bl	__ZN5ccSetD1Ev
00000000006a06a4	ldr	x8, [x19, #0x8d8]
00000000006a06a8	add	x1, x8, #0x340
00000000006a06ac	mov	x0, x22
00000000006a06b0	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a06b4	mov	x21, x0
00000000006a06b8	ldr	x8, [x19, #0x8d8]
00000000006a06bc	add	x1, x8, #0x3f0
00000000006a06c0	mov	x0, x22
00000000006a06c4	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a06c8	sub	w8, w21, w0
00000000006a06cc	str	w8, [x19, #0x808]
00000000006a06d0	ldr	x8, [x19, #0x8d8]
00000000006a06d4	add	x1, x8, #0x448
00000000006a06d8	mov	x0, x22
00000000006a06dc	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a06e0	str	w0, [x19, #0x80c]
00000000006a06e4	str	x22, [sp, #0x18]
00000000006a06e8	mov	x0, x22
00000000006a06ec	mov	w1, #-0x1
00000000006a06f0	bl	__ZNK5ccSet7NextMemEi
00000000006a06f4	stur	w0, [x29, #-0xb4]
00000000006a06f8	cmn	w0, #0x1
00000000006a06fc	b.eq	0x6a08ec
00000000006a0700	add	x21, x19, #0x810
00000000006a0704	mov	w24, #0x38
00000000006a0708	mov	w25, #0x4
00000000006a070c	ldr	x0, [x19, #0x8d0]
00000000006a0710	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000006a0714	ldursw	x1, [x29, #-0xb4]
00000000006a0718	ldr	x8, [x0, #0x60]
00000000006a071c	ldrb	w22, [x8, x1]
00000000006a0720	ldr	x0, [x19, #0x8d0]
00000000006a0724	ldr	x8, [x0]
00000000006a0728	ldr	x8, [x8, #0x190]
00000000006a072c	blr	x8
00000000006a0730	mov	x23, x0
00000000006a0734	ldrb	w8, [x19, #0xc5]
00000000006a0738	tbnz	w8, #0x3, 0x6a0760
00000000006a073c	ldr	x8, [x19, #0x8f0]
00000000006a0740	ldursw	x1, [x29, #-0xb4]
00000000006a0744	ldr	x8, [x8, #0x38]
00000000006a0748	smull	x9, w1, w24
00000000006a074c	ldr	w8, [x8, x9]
00000000006a0750	cmp	w8, #0x2
00000000006a0754	mov	w8, #0x2
00000000006a0758	csel	w26, w8, w25, gt
00000000006a075c	b	0x6a077c
00000000006a0760	cmp	w22, #0x10
00000000006a0764	mov	w8, #0x1
00000000006a0768	cinc	w8, w8, lo
00000000006a076c	ldr	w9, [x23, #0x14]
00000000006a0770	ccmp	w9, #0x6, #0x0, lo
00000000006a0774	csel	w26, w25, w8, eq
00000000006a0778	ldur	w1, [x29, #-0xb4]
00000000006a077c	ldr	x8, [x19, #0x8e8]
00000000006a0780	add	x0, x8, #0x70
00000000006a0784	bl	__ZNK10ccSetArrayixEi
00000000006a0788	ldr	x1, [sp, #0x50]
00000000006a078c	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a0790	ldursw	x8, [x29, #-0xb4]
00000000006a0794	ldr	x9, [x19, #0x780]
00000000006a0798	str	w0, [x9, x8, lsl #2]
00000000006a079c	ldursw	x8, [x29, #-0xb4]
00000000006a07a0	ldr	x9, [x19, #0x798]
00000000006a07a4	str	wzr, [x9, x8, lsl #2]
00000000006a07a8	ldr	x9, [x19, #0x8f0]
00000000006a07ac	ldursw	x8, [x29, #-0xb4]
00000000006a07b0	ldr	x9, [x9, #0x38]
00000000006a07b4	smull	x10, w8, w24
00000000006a07b8	ldr	w10, [x9, x10]
00000000006a07bc	cmp	w10, #0x1
00000000006a07c0	b.lt	0x6a083c
00000000006a07c4	mov	x20, #0x0
00000000006a07c8	madd	x8, x8, x24, x9
00000000006a07cc	ldr	x8, [x8, #0x30]
00000000006a07d0	ldr	w27, [x8, x20, lsl #2]
00000000006a07d4	ldr	x0, [sp, #0x50]
00000000006a07d8	mov	x1, x27
00000000006a07dc	bl	__ZNK5ccSet5IsMemEi
00000000006a07e0	tbnz	w0, #0x0, 0x6a081c
00000000006a07e4	ldr	x0, [x19, #0x8d0]
00000000006a07e8	ldr	x8, [x0]
00000000006a07ec	ldr	x8, [x8, #0x1a0]
00000000006a07f0	mov	x1, x27
00000000006a07f4	blr	x8
00000000006a07f8	ldr	w28, [x0, #0x1c]
00000000006a07fc	sub	w8, w28, #0x1
00000000006a0800	cmp	w8, #0x3
00000000006a0804	b.hi	0x6a0b4c
00000000006a0808	ldursw	x8, [x29, #-0xb4]
00000000006a080c	ldr	x9, [x19, #0x798]
00000000006a0810	ldr	w10, [x9, x8, lsl #2]
00000000006a0814	add	w10, w10, w28
00000000006a0818	str	w10, [x9, x8, lsl #2]
00000000006a081c	add	x20, x20, #0x1
00000000006a0820	ldr	x9, [x19, #0x8f0]
00000000006a0824	ldursw	x8, [x29, #-0xb4]
00000000006a0828	ldr	x9, [x9, #0x38]
00000000006a082c	smull	x10, w8, w24
00000000006a0830	ldrsw	x10, [x9, x10]
00000000006a0834	cmp	x20, x10
00000000006a0838	b.lt	0x6a07c8
00000000006a083c	lsr	w20, w22, #4
00000000006a0840	sub	x8, x29, #0xb4
00000000006a0844	stur	x8, [x29, #-0xb0]
00000000006a0848	sub	x1, x29, #0xb4
00000000006a084c	sub	x3, x29, #0xb0
00000000006a0850	add	x4, sp, #0x2d0
00000000006a0854	mov	x0, x21
00000000006a0858	adrp	x2, 772 ; 0x9a4000
00000000006a085c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006a0860	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006a0864	str	w20, [x0, #0x20]
00000000006a0868	ldursw	x8, [x29, #-0xb4]
00000000006a086c	ldr	x9, [x19, #0x798]
00000000006a0870	ldr	w10, [x9, x8, lsl #2]
00000000006a0874	add	w10, w10, w20
00000000006a0878	str	w10, [x9, x8, lsl #2]
00000000006a087c	cmp	w22, #0xf
00000000006a0880	b.hi	0x6a08c4
00000000006a0884	ldr	w8, [x23, #0x14]
00000000006a0888	cmp	w8, #0x34
00000000006a088c	b.hi	0x6a08b0
00000000006a0890	mov	w9, #0x1
00000000006a0894	lsl	x9, x9, x8
00000000006a0898	mov	x10, #0x100
00000000006a089c	movk	x10, #0x1, lsl #16
00000000006a08a0	movk	x10, #0x4, lsl #32
00000000006a08a4	movk	x10, #0x10, lsl #48
00000000006a08a8	tst	x9, x10
00000000006a08ac	b.ne	0x6a08b8
00000000006a08b0	cmp	w8, #0x54
00000000006a08b4	b.ne	0x6a08c4
00000000006a08b8	mov	w26, #0x2
00000000006a08bc	ldur	w1, [x29, #-0xb4]
00000000006a08c0	b	0x6a08d0
00000000006a08c4	ldur	w1, [x29, #-0xb4]
00000000006a08c8	ldrb	w8, [x19, #0xc5]
00000000006a08cc	tbz	w8, #0x4, 0x6a08d8
00000000006a08d0	ldr	x8, [x19, #0x7b0]
00000000006a08d4	str	w26, [x8, w1, sxtw #2]
00000000006a08d8	ldr	x0, [sp, #0x18]
00000000006a08dc	bl	__ZNK5ccSet7NextMemEi
00000000006a08e0	stur	w0, [x29, #-0xb4]
00000000006a08e4	cmn	w0, #0x1
00000000006a08e8	b.ne	0x6a070c
00000000006a08ec	ldr	x23, [sp, #0x18]
00000000006a08f0	mov	x0, x23
00000000006a08f4	mov	w1, #-0x1
00000000006a08f8	bl	__ZNK5ccSet7NextMemEi
00000000006a08fc	stur	w0, [x29, #-0xb4]
00000000006a0900	cmn	w0, #0x1
00000000006a0904	b.eq	0x6a09d8
00000000006a0908	mov	x1, x0
00000000006a090c	add	x20, x19, #0x278
00000000006a0910	add	x21, x19, #0x2d0
00000000006a0914	ldr	x0, [x19, #0x8d0]
00000000006a0918	ldr	x8, [x0]
00000000006a091c	ldr	x8, [x8, #0x190]
00000000006a0920	blr	x8
00000000006a0924	ldr	w8, [x0, #0x14]
00000000006a0928	cmp	w8, #0x6
00000000006a092c	b.ne	0x6a09bc
00000000006a0930	ldr	x8, [x19, #0x8e8]
00000000006a0934	ldur	w1, [x29, #-0xb4]
00000000006a0938	add	x0, x8, #0x70
00000000006a093c	bl	__ZNK10ccSetArrayixEi
00000000006a0940	ldr	x8, [x19, #0x8d8]
00000000006a0944	add	x1, x8, #0xa78
00000000006a0948	add	x8, sp, #0x2d0
00000000006a094c	bl	__ZNK5ccSetanERKS_
00000000006a0950	sub	x8, x29, #0xb0
00000000006a0954	add	x0, sp, #0x2d0
00000000006a0958	ldr	x1, [sp, #0x50]
00000000006a095c	bl	__ZNK5ccSetmiERKS_
00000000006a0960	ldur	w22, [x29, #-0x60]
00000000006a0964	sub	x0, x29, #0xb0
00000000006a0968	bl	__ZN5ccSetD1Ev
00000000006a096c	add	x0, sp, #0x2d0
00000000006a0970	bl	__ZN5ccSetD1Ev
00000000006a0974	cmn	w22, #0x1
00000000006a0978	b.eq	0x6a09bc
00000000006a097c	ldur	w1, [x29, #-0xb4]
00000000006a0980	mov	x0, x20
00000000006a0984	mov	w2, #0x1
00000000006a0988	bl	__ZN5ccSet6SetMemEib
00000000006a098c	ldr	x8, [x19, #0x8e8]
00000000006a0990	ldur	w1, [x29, #-0xb4]
00000000006a0994	add	x0, x8, #0x70
00000000006a0998	bl	__ZNK10ccSetArrayixEi
00000000006a099c	sub	x8, x29, #0xb0
00000000006a09a0	ldr	x1, [sp, #0x50]
00000000006a09a4	bl	__ZNK5ccSetanERKS_
00000000006a09a8	sub	x1, x29, #0xb0
00000000006a09ac	mov	x0, x21
00000000006a09b0	bl	__ZN5ccSetpLERKS_
00000000006a09b4	sub	x0, x29, #0xb0
00000000006a09b8	bl	__ZN5ccSetD1Ev
00000000006a09bc	ldur	w1, [x29, #-0xb4]
00000000006a09c0	mov	x0, x23
00000000006a09c4	bl	__ZNK5ccSet7NextMemEi
00000000006a09c8	mov	x1, x0
00000000006a09cc	stur	w0, [x29, #-0xb4]
00000000006a09d0	cmn	w0, #0x1
00000000006a09d4	b.ne	0x6a0914
00000000006a09d8	ldr	x0, [x19, #0x8d0]
00000000006a09dc	ldr	x8, [x0]
00000000006a09e0	ldr	x8, [x8, #0x130]
00000000006a09e4	blr	x8
00000000006a09e8	mov	x1, x0
00000000006a09ec	sub	x0, x29, #0xb0
; ... (truncated 1542 instructions)
```

### `ccDekek::Dump(bool) const`

- **符号原名**：`__ZNK7ccDekek4DumpEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：620 行

```asm
00000000006a2348	sub	sp, sp, #0x110
00000000006a234c	stp	x28, x27, [sp, #0xb0]
00000000006a2350	stp	x26, x25, [sp, #0xc0]
00000000006a2354	stp	x24, x23, [sp, #0xd0]
00000000006a2358	stp	x22, x21, [sp, #0xe0]
00000000006a235c	stp	x20, x19, [sp, #0xf0]
00000000006a2360	stp	x29, x30, [sp, #0x100]
00000000006a2364	add	x29, sp, #0x100
00000000006a2368	mov	x20, x1
00000000006a236c	mov	x19, x0
00000000006a2370	adrp	x21, 851 ; 0x9f5000
00000000006a2374	add	x21, x21, #0x968
00000000006a2378	adrp	x1, 665 ; 0x93b000
00000000006a237c	add	x1, x1, #0xe5b ; literal pool for: "Index  Action\n"
00000000006a2380	mov	x0, x21
00000000006a2384	bl	__ZN8ccOutputlsEPKc
00000000006a2388	ldrsw	x9, [x19, #0x398]
00000000006a238c	ldp	x10, x8, [x19, #0x1b0]
00000000006a2390	sub	x8, x8, x10
00000000006a2394	asr	x8, x8, #2
00000000006a2398	mov	x11, #-0x5555555555555556
00000000006a239c	movk	x11, #0xaaab
00000000006a23a0	mul	x8, x8, x11
00000000006a23a4	cmp	x8, x9
00000000006a23a8	cset	w11, eq
00000000006a23ac	subs	w9, w9, w11
00000000006a23b0	b.mi	0x6a23d8
00000000006a23b4	cmp	x8, w9, uxtw
00000000006a23b8	b.ls	0x6a23d8
00000000006a23bc	mov	w11, #0xc
00000000006a23c0	mul	x11, x9, x11
00000000006a23c4	ldr	w10, [x10, x11]
00000000006a23c8	cmp	w10, #0x7
00000000006a23cc	cset	w10, eq
00000000006a23d0	str	w10, [sp, #0x44]
00000000006a23d4	b	0x6a23dc
00000000006a23d8	str	wzr, [sp, #0x44]
00000000006a23dc	sub	w8, w8, #0x1
00000000006a23e0	cmp	w20, #0x0
00000000006a23e4	csel	w8, w8, w9, ne
00000000006a23e8	tbnz	w8, #0x1f, 0x6a2754
00000000006a23ec	mov	w22, #0x0
00000000006a23f0	mov	x27, #0x0
00000000006a23f4	add	x10, x19, #0x408
00000000006a23f8	add	x9, x19, #0x3b0
00000000006a23fc	stp	x9, x10, [sp, #0x30]
00000000006a2400	add	w8, w8, #0x1
00000000006a2404	mov	w9, #0xc
00000000006a2408	umull	x26, w8, w9
00000000006a240c	adrp	x25, 665 ; 0x93b000
00000000006a2410	add	x25, x25, #0xe6a ; literal pool for: "%3d:  "
00000000006a2414	adrp	x24, 711 ; 0x969000
00000000006a2418	add	x24, x24, #0xa60
00000000006a241c	add	x0, sp, #0x48
00000000006a2420	mov	x1, x25
00000000006a2424	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006a2428	add	x1, sp, #0x48
00000000006a242c	mov	x0, x21
00000000006a2430	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006a2434	mov	x0, x21
00000000006a2438	mov	x1, x22
00000000006a243c	bl	__ZN8ccOutputlsEi
00000000006a2440	ldrsb	w8, [sp, #0x5f]
00000000006a2444	tbz	w8, #0x1f, 0x6a2450
00000000006a2448	ldr	x0, [sp, #0x48]
00000000006a244c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a2450	ldr	x8, [x19, #0x1b0]
00000000006a2454	add	x9, x8, x27
00000000006a2458	ldr	w8, [x9]
00000000006a245c	cmp	w8, #0x7
00000000006a2460	b.hi	0x6a26e0
00000000006a2464	ldrsw	x28, [x9, #0x4]
00000000006a2468	adr	x9, #16
00000000006a246c	ldrb	w10, [x24, x8]
00000000006a2470	add	x9, x9, x10, lsl #2
00000000006a2474	br	x9
00000000006a2478	add	x0, sp, #0x48
00000000006a247c	adrp	x1, 665 ; 0x93b000
00000000006a2480	add	x1, x1, #0xeb9 ; literal pool for: "Bond %2d"
00000000006a2484	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006a2488	add	x1, sp, #0x48
00000000006a248c	mov	x0, x21
00000000006a2490	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006a2494	mov	x0, x21
00000000006a2498	mov	x1, x28
00000000006a249c	bl	__ZN8ccOutputlsEi
00000000006a24a0	ldrsb	w8, [sp, #0x5f]
00000000006a24a4	tbnz	w8, #0x1f, 0x6a266c
00000000006a24a8	tbz	w20, #0x0, 0x6a2678
00000000006a24ac	b	0x6a26e0
00000000006a24b0	add	x0, sp, #0x48
00000000006a24b4	adrp	x1, 665 ; 0x93b000
00000000006a24b8	add	x1, x1, #0xf0f ; literal pool for: "Verify starting acyclic terminal atom %d complete"
00000000006a24bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006a24c0	add	x1, sp, #0x48
00000000006a24c4	mov	x0, x21
00000000006a24c8	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006a24cc	mov	x0, x21
00000000006a24d0	mov	x1, x28
00000000006a24d4	bl	__ZN8ccOutputlsEi
00000000006a24d8	b	0x6a26d0
00000000006a24dc	add	x0, sp, #0x48
00000000006a24e0	adrp	x1, 665 ; 0x93b000
00000000006a24e4	add	x1, x1, #0xef0 ; literal pool for: "Verify cyclic atom %d complete"
00000000006a24e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006a24ec	add	x1, sp, #0x48
00000000006a24f0	mov	x0, x21
00000000006a24f4	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006a24f8	mov	x0, x21
00000000006a24fc	mov	x1, x28
00000000006a2500	bl	__ZN8ccOutputlsEi
00000000006a2504	b	0x6a26d0
00000000006a2508	add	x0, sp, #0x48
00000000006a250c	adrp	x1, 665 ; 0x93b000
00000000006a2510	add	x1, x1, #0xed0 ; literal pool for: "Verify acyclic atom %d complete"
00000000006a2514	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006a2518	add	x1, sp, #0x48
00000000006a251c	mov	x0, x21
00000000006a2520	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006a2524	mov	x0, x21
00000000006a2528	mov	x1, x28
00000000006a252c	bl	__ZN8ccOutputlsEi
00000000006a2530	b	0x6a26d0
00000000006a2534	mov	x0, x21
00000000006a2538	adrp	x1, 665 ; 0x93b000
00000000006a253c	add	x1, x1, #0xe71 ; literal pool for: "Unencountered terminal "
00000000006a2540	bl	__ZN8ccOutputlsEPKc
00000000006a2544	ldr	x8, [x19, #0x1b0]
00000000006a2548	ldr	w8, [x8, x27]
00000000006a254c	cmp	w8, #0x6
00000000006a2550	b.ne	0x6a2564
00000000006a2554	mov	x0, x21
00000000006a2558	adrp	x1, 665 ; 0x93b000
00000000006a255c	add	x1, x1, #0xe89 ; literal pool for: "Unassigned but brushed "
00000000006a2560	bl	__ZN8ccOutputlsEPKc
00000000006a2564	add	x0, sp, #0x48
00000000006a2568	adrp	x1, 665 ; 0x93b000
00000000006a256c	add	x1, x1, #0xea1 ; literal pool for: "Atom %2d"
00000000006a2570	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006a2574	add	x1, sp, #0x48
00000000006a2578	mov	x0, x21
00000000006a257c	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006a2580	mov	x0, x21
00000000006a2584	mov	x1, x28
00000000006a2588	bl	__ZN8ccOutputlsEi
00000000006a258c	ldrsb	w8, [sp, #0x5f]
00000000006a2590	tbnz	w8, #0x1f, 0x6a259c
00000000006a2594	tbz	w20, #0x0, 0x6a25a8
00000000006a2598	b	0x6a26e0
00000000006a259c	ldr	x0, [sp, #0x48]
00000000006a25a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a25a4	tbnz	w20, #0x0, 0x6a26e0
00000000006a25a8	ldr	x8, [x19, #0x570]
00000000006a25ac	ldrsw	x28, [x8, x28, lsl #2]
00000000006a25b0	add	x0, sp, #0x48
00000000006a25b4	adrp	x1, 665 ; 0x93b000
00000000006a25b8	add	x1, x1, #0xeaa ; literal pool for: "'s ESVD = %2d "
00000000006a25bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006a25c0	add	x1, sp, #0x48
00000000006a25c4	mov	x0, x21
00000000006a25c8	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006a25cc	mov	x0, x21
00000000006a25d0	mov	x1, x28
00000000006a25d4	bl	__ZN8ccOutputlsEi
00000000006a25d8	ldrsb	w8, [sp, #0x5f]
00000000006a25dc	tbz	w8, #0x1f, 0x6a25e8
00000000006a25e0	ldr	x0, [sp, #0x48]
00000000006a25e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a25e8	adrp	x0, 846 ; 0x9f0000
00000000006a25ec	add	x0, x0, #0xc38
00000000006a25f0	stur	x0, [x29, #-0x60]
00000000006a25f4	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000006a25f8	cmn	w28, #0x1
00000000006a25fc	b.eq	0x6a2630
00000000006a2600	adrp	x8, 846 ; 0x9f0000
00000000006a2604	ldr	x8, [x8, #0xcb8]
00000000006a2608	add	x0, x8, x28, lsl #5
00000000006a260c	add	x8, sp, #0x48
00000000006a2610	mov	w1, #0x1
00000000006a2614	bl	__ZNK9ESVD_Type4TextEb
00000000006a2618	b	0x6a2640
00000000006a261c	mov	x0, x21
00000000006a2620	adrp	x1, 665 ; 0x93b000
00000000006a2624	add	x1, x1, #0xf41 ; literal pool for: "Complete"
00000000006a2628	bl	__ZN8ccOutputlsEPKc
00000000006a262c	b	0x6a26e0
00000000006a2630	add	x0, sp, #0x48
00000000006a2634	adrp	x1, 666 ; 0x93c000
00000000006a2638	add	x1, x1, #0x16f ; literal pool for: "<undefined>"
00000000006a263c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006a2640	adrp	x0, 846 ; 0x9f0000
00000000006a2644	add	x0, x0, #0xc38
00000000006a2648	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000006a264c	ldrsb	w8, [sp, #0x5f]
00000000006a2650	ldr	x9, [sp, #0x48]
00000000006a2654	cmp	w8, #0x0
00000000006a2658	add	x8, sp, #0x48
00000000006a265c	csel	x1, x9, x8, lt
00000000006a2660	mov	x0, x21
00000000006a2664	bl	__ZN8ccOutputlsEPKc
00000000006a2668	b	0x6a26d0
00000000006a266c	ldr	x0, [sp, #0x48]
00000000006a2670	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a2674	tbnz	w20, #0x0, 0x6a26e0
00000000006a2678	ldr	x0, [sp, #0x38]
00000000006a267c	mov	x1, x28
00000000006a2680	bl	__ZNK5ccSet5IsMemEi
00000000006a2684	tbz	w0, #0x0, 0x6a2690
00000000006a2688	mov	w28, #0x1
00000000006a268c	b	0x6a26a8
00000000006a2690	ldr	x0, [sp, #0x30]
00000000006a2694	mov	x1, x28
00000000006a2698	bl	__ZNK5ccSet5IsMemEi
00000000006a269c	cmp	w0, #0x0
00000000006a26a0	mov	w8, #0x2
00000000006a26a4	csinv	w28, w8, wzr, ne
00000000006a26a8	add	x0, sp, #0x48
00000000006a26ac	adrp	x1, 665 ; 0x93b000
00000000006a26b0	add	x1, x1, #0xec2 ; literal pool for: "'s order = %d"
00000000006a26b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006a26b8	add	x1, sp, #0x48
00000000006a26bc	mov	x0, x21
00000000006a26c0	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006a26c4	mov	x0, x21
00000000006a26c8	mov	x1, x28
00000000006a26cc	bl	__ZN8ccOutputlsEi
00000000006a26d0	ldrsb	w8, [sp, #0x5f]
00000000006a26d4	tbz	w8, #0x1f, 0x6a26e0
00000000006a26d8	ldr	x0, [sp, #0x48]
00000000006a26dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a26e0	ldr	w8, [x21, #0x74]
00000000006a26e4	cbnz	w8, 0x6a2744
00000000006a26e8	mov	x8, x21
00000000006a26ec	ldr	x9, [x8, #0x78]!
00000000006a26f0	ldur	x9, [x9, #-0x18]
00000000006a26f4	add	x0, x8, x9
00000000006a26f8	add	x8, sp, #0x48
00000000006a26fc	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006a2700	add	x0, sp, #0x48
00000000006a2704	adrp	x1, 770 ; 0x9a4000
00000000006a2708	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006a270c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006a2710	ldr	x8, [x0]
00000000006a2714	ldr	x8, [x8, #0x38]
00000000006a2718	mov	w1, #0xa
00000000006a271c	blr	x8
00000000006a2720	mov	x28, x0
00000000006a2724	add	x0, sp, #0x48
00000000006a2728	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006a272c	add	x23, x21, #0x78
; ... (truncated 370 instructions)
```

### `ccDekek::ccDekek(ccDekekInfo&)`

- **符号原名**：`__ZN7ccDekekC2ER11ccDekekInfo`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：520 行

```asm
000000000069ee3c	stp	x28, x27, [sp, #-0x60]!
000000000069ee40	stp	x26, x25, [sp, #0x10]
000000000069ee44	stp	x24, x23, [sp, #0x20]
000000000069ee48	stp	x22, x21, [sp, #0x30]
000000000069ee4c	stp	x20, x19, [sp, #0x40]
000000000069ee50	stp	x29, x30, [sp, #0x50]
000000000069ee54	add	x29, sp, #0x50
000000000069ee58	sub	sp, sp, #0x1d0
000000000069ee5c	mov	x28, x1
000000000069ee60	mov	x19, x0
000000000069ee64	adrp	x8, 774 ; 0x9a4000
000000000069ee68	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000069ee6c	ldr	x8, [x8]
000000000069ee70	stur	x8, [x29, #-0x60]
000000000069ee74	mov	w1, #-0x1
000000000069ee78	bl	__ZN5ccSetC1Ei
000000000069ee7c	add	x24, x0, #0x58
000000000069ee80	mov	x0, x24
000000000069ee84	mov	w1, #-0x1
000000000069ee88	bl	__ZN5ccSetC1Ei
000000000069ee8c	stp	x28, xzr, [x19, #0xb0]
000000000069ee90	adrp	x8, 711 ; 0x965000
000000000069ee94	ldr	d0, [x8, #0xfd8]
000000000069ee98	str	d0, [x19, #0xc0]
000000000069ee9c	add	x21, x19, #0xc8
000000000069eea0	mov	x0, x21
000000000069eea4	mov	w1, #-0x1
000000000069eea8	bl	__ZN5ccSetC1Ei
000000000069eeac	ldr	x0, [x28]
000000000069eeb0	ldr	x8, [x0]
000000000069eeb4	ldr	x8, [x8, #0x138]
000000000069eeb8	blr	x8
000000000069eebc	mov	x1, x0
000000000069eec0	add	x22, x19, #0x120
000000000069eec4	mov	x0, x22
000000000069eec8	bl	__ZN5ccSetC1Ei
000000000069eecc	strh	wzr, [x19, #0x178]
000000000069eed0	add	x20, x19, #0x1c8
000000000069eed4	movi.2d	v0, #0000000000000000
000000000069eed8	stp	q0, q0, [x19, #0x180]
000000000069eedc	stp	q0, q0, [x19, #0x1a0]
000000000069eee0	str	xzr, [x19, #0x1c0]
000000000069eee4	mov	x0, x20
000000000069eee8	mov	w1, #-0x1
000000000069eeec	bl	__ZN5ccSetC1Ei
000000000069eef0	add	x23, x19, #0x220
000000000069eef4	mov	x0, x23
000000000069eef8	mov	w1, #-0x1
000000000069eefc	bl	__ZN5ccSetC1Ei
000000000069ef00	ldr	x0, [x28]
000000000069ef04	ldr	x8, [x0]
000000000069ef08	ldr	x8, [x8, #0x130]
000000000069ef0c	blr	x8
000000000069ef10	mov	x1, x0
000000000069ef14	add	x25, x19, #0x278
000000000069ef18	mov	x0, x25
000000000069ef1c	bl	__ZN5ccSetC1Ei
000000000069ef20	ldr	x0, [x28]
000000000069ef24	ldr	x8, [x0]
000000000069ef28	ldr	x8, [x8, #0x138]
000000000069ef2c	blr	x8
000000000069ef30	mov	x1, x0
000000000069ef34	add	x27, x19, #0x2d0
000000000069ef38	mov	x0, x27
000000000069ef3c	bl	__ZN5ccSetC1Ei
000000000069ef40	add	x26, x19, #0x328
000000000069ef44	mov	x0, x26
000000000069ef48	mov	w1, #-0x1
000000000069ef4c	bl	__ZN5ccSetC1Ei
000000000069ef50	add	x8, x19, #0x388
000000000069ef54	str	xzr, [x19, #0x390]
000000000069ef58	str	xzr, [x19, #0x388]
000000000069ef5c	str	x8, [x19, #0x380]
000000000069ef60	add	x0, x19, #0x398
000000000069ef64	str	x0, [sp, #0x50]
000000000069ef68	mov	w1, #0x0
000000000069ef6c	mov	w2, #0x0
000000000069ef70	mov	w3, #0x0
000000000069ef74	bl	__ZN5StateC2Eiii
000000000069ef78	add	x0, x19, #0x588
000000000069ef7c	str	x0, [sp, #0x48]
000000000069ef80	mov	w1, #0x0
000000000069ef84	mov	w2, #0x0
000000000069ef88	mov	w3, #0x0
000000000069ef8c	bl	__ZN5StateC2Eiii
000000000069ef90	str	wzr, [x19, #0x778]
000000000069ef94	ldr	x0, [x28]
000000000069ef98	ldr	x8, [x0]
000000000069ef9c	ldr	x8, [x8, #0x130]
000000000069efa0	blr	x8
000000000069efa4	add	x8, x19, #0x780
000000000069efa8	sxtw	x1, w0
000000000069efac	str	x8, [sp, #0x40]
000000000069efb0	mov	x0, x8
000000000069efb4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
000000000069efb8	ldr	x0, [x28]
000000000069efbc	ldr	x8, [x0]
000000000069efc0	ldr	x8, [x8, #0x130]
000000000069efc4	blr	x8
000000000069efc8	add	x8, x19, #0x798
000000000069efcc	sxtw	x1, w0
000000000069efd0	stur	wzr, [x29, #-0xc0]
000000000069efd4	sub	x2, x29, #0xc0
000000000069efd8	str	x8, [sp, #0x38]
000000000069efdc	mov	x0, x8
000000000069efe0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000069efe4	ldr	x0, [x28]
000000000069efe8	ldr	x8, [x0]
000000000069efec	ldr	x8, [x8, #0x130]
000000000069eff0	blr	x8
000000000069eff4	add	x8, x19, #0x7b0
000000000069eff8	sxtw	x1, w0
000000000069effc	stur	wzr, [x29, #-0xc0]
000000000069f000	sub	x2, x29, #0xc0
000000000069f004	stp	x8, x26, [sp, #0x28]
000000000069f008	mov	x0, x8
000000000069f00c	bl	__ZNSt3__16vectorI9HCategoryNS_9allocatorIS1_EEEC2EmRKS1_
000000000069f010	str	wzr, [x19, #0x7c8]
000000000069f014	ldr	x0, [x28]
000000000069f018	mov	w1, #0x0
000000000069f01c	stp	x25, x23, [sp, #0x18]
000000000069f020	str	x27, [sp, #0x10]
000000000069f024	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000069f028	mov	x26, x0
000000000069f02c	ldr	w2, [x0, #0x59c]
000000000069f030	tbz	w2, #0x1f, 0x69f044
000000000069f034	add	x0, x26, #0x548
000000000069f038	bl	__ZNK5ccSet14CountTotalBitsEv
000000000069f03c	mov	x2, x0
000000000069f040	str	w0, [x26, #0x59c]
000000000069f044	add	x26, x19, #0x7d0
000000000069f048	mov	x0, x26
000000000069f04c	mov	w1, #0x0
000000000069f050	bl	__ZN10ccSetArrayC1Eii
000000000069f054	stp	x20, x24, [sp]
000000000069f058	movi.2d	v0, #0000000000000000
000000000069f05c	str	d0, [x19, #0x808]
000000000069f060	add	x23, x19, #0x818
000000000069f064	str	xzr, [x19, #0x820]
000000000069f068	str	xzr, [x19, #0x818]
000000000069f06c	str	x23, [x19, #0x810]
000000000069f070	str	wzr, [x19, #0x828]
000000000069f074	add	x27, x19, #0x860
000000000069f078	str	q0, [x19, #0x830]
000000000069f07c	str	q0, [x19, #0x840]
000000000069f080	str	q0, [x19, #0x850]
000000000069f084	mov	x0, x27
000000000069f088	mov	w1, #-0x1
000000000069f08c	bl	__ZN5ccSetC1Ei
000000000069f090	add	x24, x19, #0x8b8
000000000069f094	str	xzr, [x19, #0x8c8]
000000000069f098	movi.2d	v0, #0000000000000000
000000000069f09c	str	q0, [x24]
000000000069f0a0	ldr	x8, [x28]
000000000069f0a4	str	x8, [x19, #0x8d0]
000000000069f0a8	ldr	x0, [x28]
000000000069f0ac	bl	__ZNK10ccMolecule5GetPDEv
000000000069f0b0	str	x0, [x19, #0x8d8]
000000000069f0b4	ldr	x0, [x28]
000000000069f0b8	mov	w1, #0x0
000000000069f0bc	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000069f0c0	str	x0, [x19, #0x8e0]
000000000069f0c4	ldr	x0, [x28]
000000000069f0c8	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000069f0cc	str	x0, [x19, #0x8e8]
000000000069f0d0	ldr	x0, [x28]
000000000069f0d4	mov	w1, #0x20
000000000069f0d8	mov	w2, #0x10
000000000069f0dc	mov	w3, #0x0
000000000069f0e0	mov	x4, #0x0
000000000069f0e4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000069f0e8	str	x0, [x19, #0x8f0]
000000000069f0ec	ldr	x20, [x19, #0xb0]
000000000069f0f0	ldr	x0, [x19, #0x8d0]
000000000069f0f4	ldr	x8, [x0]
000000000069f0f8	ldr	x8, [x8, #0x138]
000000000069f0fc	blr	x8
000000000069f100	mov	x1, x0
000000000069f104	add	x0, x20, #0x78
000000000069f108	bl	__ZN5ccSet14EmptyAndResizeEi
000000000069f10c	ldr	w8, [x28, #0x60]
000000000069f110	str	w8, [x19, #0xc4]
000000000069f114	mov	w9, #0x1
000000000069f118	bic	w9, w9, w8, lsr #9
000000000069f11c	strb	w9, [x19, #0x178]
000000000069f120	ubfx	w8, w8, #8, #1
000000000069f124	strb	w8, [x19, #0x179]
000000000069f128	ldr	x0, [x28]
000000000069f12c	bl	__ZNK10ccMolecule5GetPDEv
000000000069f130	add	x9, x28, #0x8
000000000069f134	add	x1, x0, #0xc30
000000000069f138	sub	x8, x29, #0xc0
000000000069f13c	mov	x0, x9
000000000069f140	bl	__ZNK5ccSetanERKS_
000000000069f144	sub	x1, x29, #0xc0
000000000069f148	mov	x0, x21
000000000069f14c	bl	__ZN5ccSetaSERKS_
000000000069f150	sub	x0, x29, #0xc0
000000000069f154	bl	__ZN5ccSetD1Ev
000000000069f158	ldrb	w8, [x19, #0xc4]
000000000069f15c	tbnz	w8, #0x1, 0x69f204
000000000069f160	ldr	x0, [x19, #0x8d0]
000000000069f164	sub	x8, x29, #0xc0
000000000069f168	mov	w1, #0xe6
000000000069f16c	mov	w2, #0x0
000000000069f170	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000069f174	sub	x0, x29, #0xc0
000000000069f178	mov	w1, #-0x1
000000000069f17c	bl	__ZNK5ccSet7NextMemEi
000000000069f180	mov	x28, x0
000000000069f184	mov	w25, #0x38
000000000069f188	cmn	w28, #0x1
000000000069f18c	b.eq	0x69f1fc
000000000069f190	ldr	x0, [x19, #0x8d0]
000000000069f194	mov	w1, #0x20
000000000069f198	mov	w2, #0x10
000000000069f19c	mov	w3, #0x0
000000000069f1a0	mov	x4, #0x0
000000000069f1a4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000069f1a8	ldr	x8, [x0, #0x38]
000000000069f1ac	smull	x9, w28, w25
000000000069f1b0	ldr	w8, [x8, x9]
000000000069f1b4	cbz	w8, 0x69f1e8
000000000069f1b8	ldr	x0, [x19, #0x8d0]
000000000069f1bc	ldr	x8, [x0]
000000000069f1c0	ldr	x8, [x8, #0x190]
000000000069f1c4	mov	x1, x28
000000000069f1c8	blr	x8
000000000069f1cc	add	x20, x0, #0x60
000000000069f1d0	mov	x0, x22
000000000069f1d4	mov	x1, x20
000000000069f1d8	bl	__ZN5ccSetpLERKS_
000000000069f1dc	mov	x0, x21
000000000069f1e0	mov	x1, x20
000000000069f1e4	bl	__ZN5ccSetmIERKS_
000000000069f1e8	sub	x0, x29, #0xc0
000000000069f1ec	mov	x1, x28
000000000069f1f0	bl	__ZNK5ccSet7NextMemEi
000000000069f1f4	mov	x28, x0
000000000069f1f8	b	0x69f188
000000000069f1fc	sub	x0, x29, #0xc0
000000000069f200	bl	__ZN5ccSetD1Ev
000000000069f204	bl	__ZNK7ccDekek11CreateEsvdsEv
000000000069f208	ldr	x0, [x19, #0x8d0]
000000000069f20c	ldr	x8, [x0]
000000000069f210	ldr	x8, [x8, #0x138]
000000000069f214	blr	x8
000000000069f218	mov	x1, x0
000000000069f21c	sub	x0, x29, #0xc0
000000000069f220	bl	__ZN5ccSetC1Ei
; ... (truncated 270 instructions)
```

### `ccDekek::Execute()`

- **符号原名**：`__ZN7ccDekek7ExecuteEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：520 行

```asm
000000000069fdb8	stp	x28, x27, [sp, #-0x60]!
000000000069fdbc	stp	x26, x25, [sp, #0x10]
000000000069fdc0	stp	x24, x23, [sp, #0x20]
000000000069fdc4	stp	x22, x21, [sp, #0x30]
000000000069fdc8	stp	x20, x19, [sp, #0x40]
000000000069fdcc	stp	x29, x30, [sp, #0x50]
000000000069fdd0	add	x29, sp, #0x50
000000000069fdd4	sub	sp, sp, #0x1a0
000000000069fdd8	mov	x19, x0
000000000069fddc	ldr	x8, [x0, #0xb0]
000000000069fde0	ldr	x0, [x8, #0xd0]
000000000069fde4	cbz	x0, 0x69fdfc
000000000069fde8	ldr	x8, [x0]
000000000069fdec	ldr	x8, [x8, #0x10]
000000000069fdf0	mov	w1, #0x1
000000000069fdf4	blr	x8
000000000069fdf8	ldr	x8, [x19, #0xb0]
000000000069fdfc	strb	wzr, [x8, #0x70]
000000000069fe00	ldrb	w26, [x8, #0xda]
000000000069fe04	cbz	w26, 0x6a0070
000000000069fe08	mov	w9, #0x1
000000000069fe0c	strb	w9, [x8, #0xda]
000000000069fe10	adrp	x0, 854 ; 0x9f5000
000000000069fe14	add	x0, x0, #0x968
000000000069fe18	adrp	x1, 651 ; 0x92a000
000000000069fe1c	add	x1, x1, #0xdef ; literal pool for: "Mode = "
000000000069fe20	bl	__ZN8ccOutputlsEPKc
000000000069fe24	mov	x20, x0
000000000069fe28	ldr	w8, [x19, #0xc4]
000000000069fe2c	str	w8, [sp, #0xd0]
000000000069fe30	adrp	x0, 850 ; 0x9f1000
000000000069fe34	add	x0, x0, #0x88
000000000069fe38	sub	x21, x29, #0xc8
000000000069fe3c	sub	x8, x29, #0xc8
000000000069fe40	add	x1, sp, #0xd0
000000000069fe44	mov	x2, #0x0
000000000069fe48	bl	__ZNK2cs19csCodeNamesMapFlags12GetFlagsTextERKjPKc
000000000069fe4c	ldursb	w8, [x29, #-0xb1]
000000000069fe50	ldur	x9, [x29, #-0xc8]
000000000069fe54	cmp	w8, #0x0
000000000069fe58	csel	x1, x9, x21, lt
000000000069fe5c	mov	x0, x20
000000000069fe60	bl	__ZN8ccOutputlsEPKc
000000000069fe64	mov	x20, x0
000000000069fe68	ldr	w8, [x0, #0x74]
000000000069fe6c	cbnz	w8, 0x69fec4
000000000069fe70	ldr	x8, [x20, #0x78]!
000000000069fe74	ldur	x8, [x8, #-0x18]
000000000069fe78	add	x0, x20, x8
000000000069fe7c	add	x8, sp, #0xd0
000000000069fe80	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000069fe84	adrp	x1, 773 ; 0x9a4000
000000000069fe88	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000069fe8c	add	x0, sp, #0xd0
000000000069fe90	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000069fe94	ldr	x8, [x0]
000000000069fe98	ldr	x8, [x8, #0x38]
000000000069fe9c	mov	w1, #0xa
000000000069fea0	blr	x8
000000000069fea4	mov	x21, x0
000000000069fea8	add	x0, sp, #0xd0
000000000069feac	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000069feb0	mov	x0, x20
000000000069feb4	mov	x1, x21
000000000069feb8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000069febc	mov	x0, x20
000000000069fec0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000069fec4	ldursb	w8, [x29, #-0xb1]
000000000069fec8	tbz	w8, #0x1f, 0x69fed4
000000000069fecc	ldur	x0, [x29, #-0xc8]
000000000069fed0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069fed4	ldrb	w8, [x19, #0xc5]
000000000069fed8	tbz	w8, #0x4, 0x69ff5c
000000000069fedc	adrp	x0, 854 ; 0x9f5000
000000000069fee0	add	x0, x0, #0x968
000000000069fee4	adrp	x1, 668 ; 0x93b000
000000000069fee8	add	x1, x1, #0xcf6 ; literal pool for: "#Impl H required = "
000000000069feec	bl	__ZN8ccOutputlsEPKc
000000000069fef0	ldr	x8, [x19, #0xb0]
000000000069fef4	ldr	w1, [x8, #0x64]
000000000069fef8	bl	__ZN8ccOutputlsEi
000000000069fefc	ldr	w8, [x0, #0x74]
000000000069ff00	cbnz	w8, 0x69ff5c
000000000069ff04	mov	x20, x0
000000000069ff08	ldr	x8, [x20, #0x78]!
000000000069ff0c	ldur	x8, [x8, #-0x18]
000000000069ff10	add	x0, x20, x8
000000000069ff14	sub	x8, x29, #0xc8
000000000069ff18	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000069ff1c	adrp	x1, 773 ; 0x9a4000
000000000069ff20	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000069ff24	sub	x0, x29, #0xc8
000000000069ff28	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000069ff2c	ldr	x8, [x0]
000000000069ff30	ldr	x8, [x8, #0x38]
000000000069ff34	mov	w1, #0xa
000000000069ff38	blr	x8
000000000069ff3c	mov	x21, x0
000000000069ff40	sub	x0, x29, #0xc8
000000000069ff44	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000069ff48	mov	x0, x20
000000000069ff4c	mov	x1, x21
000000000069ff50	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000069ff54	mov	x0, x20
000000000069ff58	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000069ff5c	adrp	x0, 854 ; 0x9f5000
000000000069ff60	add	x0, x0, #0x968
000000000069ff64	adrp	x1, 640 ; 0x91f000
000000000069ff68	add	x1, x1, #0xe05 ; literal pool for: "Timeout = "
000000000069ff6c	bl	__ZN8ccOutputlsEPKc
000000000069ff70	mov	x20, x0
000000000069ff74	ldr	x8, [x19, #0xb0]
000000000069ff78	ldr	x8, [x8, #0xd0]
000000000069ff7c	cbz	x8, 0x69ffb4
000000000069ff80	ldr	w0, [x8, #0x10]
000000000069ff84	cbz	w0, 0x69ffb4
000000000069ff88	adrp	x1, 668 ; 0x93b000
000000000069ff8c	add	x1, x1, #0xd0a ; literal pool for: "%d msec"
000000000069ff90	sub	x21, x29, #0x70
000000000069ff94	sub	x8, x29, #0x70
000000000069ff98	bl	__ZN2cs8NumToStrEiPKc
000000000069ff9c	ldursb	w8, [x29, #-0x59]
000000000069ffa0	ldur	x9, [x29, #-0x70]
000000000069ffa4	cmp	w8, #0x0
000000000069ffa8	csel	x1, x9, x21, lt
000000000069ffac	mov	w22, #0x1
000000000069ffb0	b	0x69ffc0
000000000069ffb4	mov	w22, #0x0
000000000069ffb8	adrp	x1, 635 ; 0x91a000
000000000069ffbc	add	x1, x1, #0x66d ; literal pool for: "<none>"
000000000069ffc0	mov	x0, x20
000000000069ffc4	bl	__ZN8ccOutputlsEPKc
000000000069ffc8	mov	x20, x0
000000000069ffcc	ldr	w8, [x0, #0x74]
000000000069ffd0	cbnz	w8, 0x6a0028
000000000069ffd4	ldr	x8, [x20, #0x78]!
000000000069ffd8	ldur	x8, [x8, #-0x18]
000000000069ffdc	add	x0, x20, x8
000000000069ffe0	sub	x8, x29, #0xc8
000000000069ffe4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000069ffe8	adrp	x1, 773 ; 0x9a4000
000000000069ffec	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000069fff0	sub	x0, x29, #0xc8
000000000069fff4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000069fff8	ldr	x8, [x0]
000000000069fffc	ldr	x8, [x8, #0x38]
00000000006a0000	mov	w1, #0xa
00000000006a0004	blr	x8
00000000006a0008	mov	x21, x0
00000000006a000c	sub	x0, x29, #0xc8
00000000006a0010	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006a0014	mov	x0, x20
00000000006a0018	mov	x1, x21
00000000006a001c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006a0020	mov	x0, x20
00000000006a0024	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006a0028	cbz	w22, 0x6a003c
00000000006a002c	ldursb	w8, [x29, #-0x59]
00000000006a0030	tbz	w8, #0x1f, 0x6a003c
00000000006a0034	ldur	x0, [x29, #-0x70]
00000000006a0038	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a003c	adrp	x1, 667 ; 0x93b000
00000000006a0040	add	x1, x1, #0xd12 ; literal pool for: "m_bsCantHandle"
00000000006a0044	sub	x0, x29, #0xc8
00000000006a0048	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006a004c	add	x0, x19, #0x120
00000000006a0050	sub	x1, x29, #0xc8
00000000006a0054	mov	w2, #0xc
00000000006a0058	bl	__ZNK5ccSet4WSNZERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000006a005c	ldursb	w8, [x29, #-0xb1]
00000000006a0060	tbz	w8, #0x1f, 0x6a006c
00000000006a0064	ldur	x0, [x29, #-0xc8]
00000000006a0068	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a006c	ldr	x8, [x19, #0xb0]
00000000006a0070	ldr	w27, [x19, #0x778]
00000000006a0074	strb	wzr, [x8, #0x71]
00000000006a0078	add	x1, x19, #0xc8
00000000006a007c	sub	x0, x29, #0xc8
00000000006a0080	bl	__ZN5ccSetC1ERKS_
00000000006a0084	ldur	w8, [x29, #-0x78]
00000000006a0088	cmn	w8, #0x1
00000000006a008c	b.eq	0x6a03dc
00000000006a0090	mov	w23, #0x0
00000000006a0094	mov	x20, #0x0
00000000006a0098	adrp	x21, 853 ; 0x9f5000
00000000006a009c	add	x21, x21, #0x968
00000000006a00a0	and	w8, w27, #0x1
00000000006a00a4	str	w8, [sp, #0x14]
00000000006a00a8	add	x22, x19, #0x120
00000000006a00ac	adrp	x8, 808 ; 0x9c8000
00000000006a00b0	add	x8, x8, #0xec0
00000000006a00b4	ldr	x9, [x8, #0x20]
00000000006a00b8	add	x8, x19, #0x398
00000000006a00bc	stp	x9, x8, [sp]
00000000006a00c0	mov	w28, #0x1
00000000006a00c4	ldr	x24, [x19, #0x8f0]
00000000006a00c8	sub	x0, x29, #0xc8
00000000006a00cc	mov	w1, #-0x1
00000000006a00d0	bl	__ZNK5ccSet7NextMemEi
00000000006a00d4	mov	x25, x0
00000000006a00d8	ldr	x8, [x19, #0x8d8]
00000000006a00dc	add	x0, x8, #0xc30
00000000006a00e0	add	x8, sp, #0x20
00000000006a00e4	bl	__ZNK5ccSetcoEv
00000000006a00e8	add	x8, sp, #0x78
00000000006a00ec	add	x0, sp, #0x20
00000000006a00f0	mov	x1, x22
00000000006a00f4	bl	__ZNK5ccSetorERKS_
00000000006a00f8	add	x8, sp, #0xd0
00000000006a00fc	add	x2, sp, #0x78
00000000006a0100	mov	x0, x24
00000000006a0104	mov	x1, x25
00000000006a0108	bl	__ZNK5ccAdj7Path_BBEiRK5ccSet
00000000006a010c	add	x0, sp, #0x78
00000000006a0110	bl	__ZN5ccSetD1Ev
00000000006a0114	add	x0, sp, #0x20
00000000006a0118	bl	__ZN5ccSetD1Ev
00000000006a011c	str	xzr, [sp, #0x18]
00000000006a0120	add	x1, sp, #0xd0
00000000006a0124	add	x2, sp, #0x18
00000000006a0128	mov	x0, x19
00000000006a012c	bl	__ZN7ccDekek20InitializeNextSystemERK5ccSetPP5ccErr
00000000006a0130	cbz	w0, 0x6a0218
00000000006a0134	mov	x0, x19
00000000006a0138	bl	__ZN7ccDekek13TryEverythingEv
00000000006a013c	tbz	w0, #0x0, 0x6a0218
00000000006a0140	cbz	w26, 0x6a01c0
00000000006a0144	ldr	w8, [x21, #0x1c]
00000000006a0148	neg	w1, w8
00000000006a014c	add	x0, sp, #0x78
00000000006a0150	mov	x2, x21
00000000006a0154	bl	__ZN10ccIndenterC1EiR8ccOutput
00000000006a0158	add	x0, sp, #0x20
00000000006a015c	adrp	x1, 667 ; 0x93b000
00000000006a0160	add	x1, x1, #0xd4e ; literal pool for: "Found solution to current system (score = %d; #passes = %d):\n"
00000000006a0164	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006a0168	add	x1, sp, #0x20
00000000006a016c	mov	x0, x21
00000000006a0170	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006a0174	ldr	w1, [x19, #0x568]
00000000006a0178	mov	x0, x21
00000000006a017c	bl	__ZN8ccOutputlsEi
00000000006a0180	ldr	x1, [x19, #0xb8]
00000000006a0184	bl	__ZN8ccOutputlsEm
00000000006a0188	ldrsb	w8, [sp, #0x37]
00000000006a018c	tbz	w8, #0x1f, 0x6a0198
00000000006a0190	ldr	x0, [sp, #0x20]
00000000006a0194	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a0198	mov	x0, x19
00000000006a019c	mov	w1, #0x0
; ... (truncated 270 instructions)
```

### `ccDekek::CreateEsvds() const`

- **符号原名**：`__ZNK7ccDekek11CreateEsvdsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：373 行

```asm
000000000069f65c	sub	sp, sp, #0xb0
000000000069f660	stp	x28, x27, [sp, #0x50]
000000000069f664	stp	x26, x25, [sp, #0x60]
000000000069f668	stp	x24, x23, [sp, #0x70]
000000000069f66c	stp	x22, x21, [sp, #0x80]
000000000069f670	stp	x20, x19, [sp, #0x90]
000000000069f674	stp	x29, x30, [sp, #0xa0]
000000000069f678	add	x29, sp, #0xa0
000000000069f67c	adrp	x19, 849 ; 0x9f0000
000000000069f680	add	x19, x19, #0xc38
000000000069f684	str	x19, [sp, #0x48]
000000000069f688	mov	x0, x19
000000000069f68c	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
000000000069f690	adrp	x8, 854 ; 0x9f5000
000000000069f694	ldrb	w9, [x8, #0xea0]
000000000069f698	cbnz	w9, 0x69fb8c
000000000069f69c	mov	x21, #0x0
000000000069f6a0	mov	w9, #0x1
000000000069f6a4	adrp	x20, 849 ; 0x9f0000
000000000069f6a8	add	x20, x20, #0xcd0
000000000069f6ac	strb	w9, [x8, #0xea0]
000000000069f6b0	movi.2d	v0, #0xffffffffffffffff
000000000069f6b4	stp	q0, q0, [x20]
000000000069f6b8	stp	q0, q0, [x20, #0x20]
000000000069f6bc	stp	q0, q0, [x20, #0x40]
000000000069f6c0	stp	q0, q0, [x20, #0x60]
000000000069f6c4	stp	q0, q0, [x20, #0x80]
000000000069f6c8	stp	q0, q0, [x20, #0xa0]
000000000069f6cc	stp	q0, q0, [x20, #0xc0]
000000000069f6d0	stp	q0, q0, [x20, #0xe0]
000000000069f6d4	stp	q0, q0, [x20, #0x100]
000000000069f6d8	stp	q0, q0, [x20, #0x120]
000000000069f6dc	stp	q0, q0, [x20, #0x140]
000000000069f6e0	stp	q0, q0, [x20, #0x160]
000000000069f6e4	stp	q0, q0, [x20, #0x180]
000000000069f6e8	stp	q0, q0, [x20, #0x1a0]
000000000069f6ec	str	q0, [x20, #0x1c0]
000000000069f6f0	mov	x8, #-0x1
000000000069f6f4	str	x8, [x20, #0x1d0]
000000000069f6f8	add	x8, sp, #0x30
000000000069f6fc	add	x8, x8, #0x10
000000000069f700	str	x8, [sp, #0x8]
000000000069f704	mov	x22, #0x7ffffffffffffff8
000000000069f708	stp	xzr, xzr, [sp, #0x30]
000000000069f70c	mov	x23, #0x1fffffffffffffff
000000000069f710	adrp	x24, 714 ; 0x969000
000000000069f714	add	x24, x24, #0xa7c
000000000069f718	str	xzr, [sp, #0x40]
000000000069f71c	ldp	x8, x9, [sp, #0x38]
000000000069f720	cmp	x8, x9
000000000069f724	b.eq	0x69f738
000000000069f728	ldr	x9, [x24, x21, lsl #3]
000000000069f72c	str	x9, [x8], #0x8
000000000069f730	str	x8, [sp, #0x38]
000000000069f734	b	0x69f7c0
000000000069f738	ldr	x9, [sp, #0x30]
000000000069f73c	sub	x8, x8, x9
000000000069f740	asr	x19, x8, #3
000000000069f744	add	x9, x19, #0x1
000000000069f748	lsr	x10, x9, #61
000000000069f74c	cbnz	x10, 0x69fbc0
000000000069f750	asr	x10, x8, #2
000000000069f754	cmp	x10, x9
000000000069f758	csel	x9, x10, x9, hi
000000000069f75c	cmp	x8, x22
000000000069f760	csel	x1, x9, x23, lo
000000000069f764	cbz	x1, 0x69f774
000000000069f768	ldr	x0, [sp, #0x8]
000000000069f76c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI11CompactTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000069f770	b	0x69f778
000000000069f774	mov	x0, #0x0
000000000069f778	add	x9, x0, x19, lsl #3
000000000069f77c	ldr	x8, [x24, x21, lsl #3]
000000000069f780	mov	x10, x9
000000000069f784	str	x8, [x10], #0x8
000000000069f788	ldp	x11, x8, [sp, #0x30]
000000000069f78c	cmp	x8, x11
000000000069f790	b.eq	0x69f7a8
000000000069f794	ldr	x12, [x8, #-0x8]!
000000000069f798	str	x12, [x9, #-0x8]!
000000000069f79c	cmp	x8, x11
000000000069f7a0	b.ne	0x69f794
000000000069f7a4	ldr	x8, [sp, #0x30]
000000000069f7a8	add	x11, x0, x1, lsl #3
000000000069f7ac	stp	x9, x10, [sp, #0x30]
000000000069f7b0	str	x11, [sp, #0x40]
000000000069f7b4	cbz	x8, 0x69f7c0
000000000069f7b8	mov	x0, x8
000000000069f7bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069f7c0	add	x21, x21, #0x1
000000000069f7c4	cmp	x21, #0x29
000000000069f7c8	b.ne	0x69f71c
000000000069f7cc	ldp	x0, x1, [sp, #0x30]
000000000069f7d0	subs	x8, x1, x0
000000000069f7d4	asr	x8, x8, #3
000000000069f7d8	clz	x8, x8
000000000069f7dc	mov	w9, #0x7e
000000000069f7e0	sub	x8, x9, x8, lsl #1
000000000069f7e4	cmp	x1, x0
000000000069f7e8	csel	x3, xzr, x8, eq
000000000069f7ec	add	x2, sp, #0x10
000000000069f7f0	mov	w4, #0x1
000000000069f7f4	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEP11CompactTypeLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
000000000069f7f8	add	x0, sp, #0x30
000000000069f7fc	bl	__ZL20BuildEsvdLookupTableRKNSt3__16vectorI11CompactTypeNS_9allocatorIS1_EEEE
000000000069f800	mov	x21, #0x0
000000000069f804	mov	x23, #0x7ffffffffffffff8
000000000069f808	mov	x24, #0x1fffffffffffffff
000000000069f80c	adrp	x25, 849 ; 0x9f0000
000000000069f810	add	x25, x25, #0xeac
000000000069f814	adrp	x8, 841 ; 0x9e8000
000000000069f818	add	x8, x8, #0x390
000000000069f81c	add	x26, x8, x21, lsl #3
000000000069f820	mov	x27, x26
000000000069f824	ldrsw	x10, [x27, #0x4]!
000000000069f828	ldr	w8, [x20, x10, lsl #2]
000000000069f82c	tbnz	w8, #0x1f, 0x69f938
000000000069f830	ldp	x9, x8, [sp, #0x30]
000000000069f834	sub	x8, x8, x9
000000000069f838	lsr	x9, x8, #3
000000000069f83c	ldrsw	x8, [x26]
000000000069f840	str	w9, [x20, x8, lsl #2]
000000000069f844	ldrsw	x28, [x20, x10, lsl #2]
000000000069f848	ldr	w10, [x25, x10, lsl #2]
000000000069f84c	cmp	w28, w10
000000000069f850	b.ge	0x69f92c
000000000069f854	ldr	w22, [x26]
000000000069f858	ldp	x8, x9, [sp, #0x30]
000000000069f85c	add	x10, x8, x28, lsl #3
000000000069f860	ldr	w20, [x10, #0x4]
000000000069f864	ldr	x10, [sp, #0x40]
000000000069f868	cmp	x9, x10
000000000069f86c	b.hs	0x69f880
000000000069f870	bfi	x22, x20, #32, #32
000000000069f874	str	x22, [x9], #0x8
000000000069f878	str	x9, [sp, #0x38]
000000000069f87c	b	0x69f908
000000000069f880	sub	x9, x9, x8
000000000069f884	asr	x19, x9, #3
000000000069f888	add	x9, x19, #0x1
000000000069f88c	lsr	x11, x9, #61
000000000069f890	cbnz	x11, 0x69fbb4
000000000069f894	sub	x8, x10, x8
000000000069f898	asr	x10, x8, #2
000000000069f89c	cmp	x10, x9
000000000069f8a0	csel	x9, x10, x9, hi
000000000069f8a4	cmp	x8, x23
000000000069f8a8	csel	x1, x9, x24, lo
000000000069f8ac	cbz	x1, 0x69f8bc
000000000069f8b0	ldr	x0, [sp, #0x8]
000000000069f8b4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI11CompactTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000069f8b8	b	0x69f8c0
000000000069f8bc	mov	x0, #0x0
000000000069f8c0	add	x9, x0, x19, lsl #3
000000000069f8c4	bfi	x22, x20, #32, #32
000000000069f8c8	mov	x10, x9
000000000069f8cc	str	x22, [x10], #0x8
000000000069f8d0	ldp	x11, x8, [sp, #0x30]
000000000069f8d4	cmp	x8, x11
000000000069f8d8	b.eq	0x69f8f0
000000000069f8dc	ldr	x12, [x8, #-0x8]!
000000000069f8e0	str	x12, [x9, #-0x8]!
000000000069f8e4	cmp	x8, x11
000000000069f8e8	b.ne	0x69f8dc
000000000069f8ec	ldr	x8, [sp, #0x30]
000000000069f8f0	add	x11, x0, x1, lsl #3
000000000069f8f4	stp	x9, x10, [sp, #0x30]
000000000069f8f8	str	x11, [sp, #0x40]
000000000069f8fc	cbz	x8, 0x69f908
000000000069f900	mov	x0, x8
000000000069f904	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069f908	add	x28, x28, #0x1
000000000069f90c	ldrsw	x8, [x27]
000000000069f910	ldrsw	x8, [x25, x8, lsl #2]
000000000069f914	cmp	x28, x8
000000000069f918	b.lt	0x69f854
000000000069f91c	ldp	x10, x9, [sp, #0x30]
000000000069f920	ldrsw	x8, [x26]
000000000069f924	sub	x9, x9, x10
000000000069f928	lsr	x9, x9, #3
000000000069f92c	str	w9, [x25, x8, lsl #2]
000000000069f930	adrp	x20, 849 ; 0x9f0000
000000000069f934	add	x20, x20, #0xcd0
000000000069f938	add	x21, x21, #0x1
000000000069f93c	cmp	x21, #0x10
000000000069f940	b.ne	0x69f814
000000000069f944	mov	x20, #0x0
000000000069f948	mov	x21, #0x7ffffffffffffff8
000000000069f94c	mov	x22, #0x1fffffffffffffff
000000000069f950	adrp	x23, 714 ; 0x969000
000000000069f954	add	x23, x23, #0xbc4
000000000069f958	ldp	x8, x9, [sp, #0x38]
000000000069f95c	cmp	x8, x9
000000000069f960	b.eq	0x69f974
000000000069f964	ldr	x9, [x23, x20, lsl #3]
000000000069f968	str	x9, [x8], #0x8
000000000069f96c	str	x8, [sp, #0x38]
000000000069f970	b	0x69f9fc
000000000069f974	ldr	x9, [sp, #0x30]
000000000069f978	sub	x8, x8, x9
000000000069f97c	asr	x19, x8, #3
000000000069f980	add	x9, x19, #0x1
000000000069f984	lsr	x10, x9, #61
000000000069f988	cbnz	x10, 0x69fbcc
000000000069f98c	asr	x10, x8, #2
000000000069f990	cmp	x10, x9
000000000069f994	csel	x9, x10, x9, hi
000000000069f998	cmp	x8, x21
000000000069f99c	csel	x1, x9, x22, lo
000000000069f9a0	cbz	x1, 0x69f9b0
000000000069f9a4	ldr	x0, [sp, #0x8]
000000000069f9a8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI11CompactTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000069f9ac	b	0x69f9b4
000000000069f9b0	mov	x0, #0x0
000000000069f9b4	add	x9, x0, x19, lsl #3
000000000069f9b8	ldr	x8, [x23, x20, lsl #3]
000000000069f9bc	mov	x10, x9
000000000069f9c0	str	x8, [x10], #0x8
000000000069f9c4	ldp	x11, x8, [sp, #0x30]
000000000069f9c8	cmp	x8, x11
000000000069f9cc	b.eq	0x69f9e4
000000000069f9d0	ldr	x12, [x8, #-0x8]!
000000000069f9d4	str	x12, [x9, #-0x8]!
000000000069f9d8	cmp	x8, x11
000000000069f9dc	b.ne	0x69f9d0
000000000069f9e0	ldr	x8, [sp, #0x30]
000000000069f9e4	add	x11, x0, x1, lsl #3
000000000069f9e8	stp	x9, x10, [sp, #0x30]
000000000069f9ec	str	x11, [sp, #0x40]
000000000069f9f0	cbz	x8, 0x69f9fc
000000000069f9f4	mov	x0, x8
000000000069f9f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069f9fc	add	x20, x20, #0x1
000000000069fa00	cmp	x20, #0x4
000000000069fa04	b.ne	0x69f958
000000000069fa08	ldp	x0, x1, [sp, #0x30]
000000000069fa0c	subs	x8, x1, x0
000000000069fa10	asr	x8, x8, #3
000000000069fa14	clz	x8, x8
000000000069fa18	mov	w9, #0x7e
000000000069fa1c	sub	x8, x9, x8, lsl #1
000000000069fa20	cmp	x1, x0
000000000069fa24	csel	x3, xzr, x8, eq
000000000069fa28	add	x2, sp, #0x10
000000000069fa2c	mov	w4, #0x1
000000000069fa30	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEP11CompactTypeLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
000000000069fa34	add	x0, sp, #0x30
000000000069fa38	bl	__ZL20BuildEsvdLookupTableRKNSt3__16vectorI11CompactTypeNS_9allocatorIS1_EEEE
000000000069fa3c	ldp	x9, x8, [sp, #0x30]
000000000069fa40	sub	x8, x8, x9
; ... (truncated 123 instructions)
```

### `ccDekek::PossibleESVDs(int, unsigned int)`

- **符号原名**：`__ZN7ccDekek13PossibleESVDsEij`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：265 行

```asm
00000000006a415c	sub	sp, sp, #0x110
00000000006a4160	stp	x28, x27, [sp, #0xb0]
00000000006a4164	stp	x26, x25, [sp, #0xc0]
00000000006a4168	stp	x24, x23, [sp, #0xd0]
00000000006a416c	stp	x22, x21, [sp, #0xe0]
00000000006a4170	stp	x20, x19, [sp, #0xf0]
00000000006a4174	stp	x29, x30, [sp, #0x100]
00000000006a4178	add	x29, sp, #0x100
00000000006a417c	mov	x22, x2
00000000006a4180	mov	x21, x1
00000000006a4184	mov	x20, x0
00000000006a4188	mov	x19, x8
00000000006a418c	stur	w1, [x29, #-0x64]
00000000006a4190	adrp	x0, 844 ; 0x9f0000
00000000006a4194	add	x0, x0, #0xc38
00000000006a4198	stur	x0, [x29, #-0x70]
00000000006a419c	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000006a41a0	adrp	x8, 844 ; 0x9f0000
00000000006a41a4	ldr	w1, [x8, #0xea8]
00000000006a41a8	str	x19, [sp, #0x18]
00000000006a41ac	mov	x0, x19
00000000006a41b0	bl	__ZN5ccSetC1Ei
00000000006a41b4	ldr	x0, [x20, #0x8d0]
00000000006a41b8	ldr	x8, [x0]
00000000006a41bc	ldr	x8, [x8, #0x190]
00000000006a41c0	mov	x1, x21
00000000006a41c4	blr	x8
00000000006a41c8	ldrsw	x25, [x0, #0x14]
00000000006a41cc	adrp	x8, 844 ; 0x9f0000
00000000006a41d0	add	x8, x8, #0xcd0
00000000006a41d4	ldrsw	x21, [x8, x25, lsl #2]
00000000006a41d8	cmn	w21, #0x1
00000000006a41dc	b.eq	0x6a4504
00000000006a41e0	ldursw	x8, [x29, #-0x64]
00000000006a41e4	ldr	x9, [x20, #0x780]
00000000006a41e8	ldr	w8, [x9, x8, lsl #2]
00000000006a41ec	cmp	w8, #0x2
00000000006a41f0	and	w8, w22, #0x6
00000000006a41f4	ccmp	w8, #0x2, #0x0, gt
00000000006a41f8	and	w8, w22, #0xfffffffd
00000000006a41fc	csel	w24, w8, w22, eq
00000000006a4200	adrp	x8, 844 ; 0x9f0000
00000000006a4204	add	x8, x8, #0xeac
00000000006a4208	ldr	w8, [x8, x25, lsl #2]
00000000006a420c	cmp	w21, w8
00000000006a4210	b.ge	0x6a4504
00000000006a4214	add	x9, x20, #0x278
00000000006a4218	add	x8, x20, #0x810
00000000006a421c	stp	x9, x8, [sp, #0x20]
00000000006a4220	add	x9, x20, #0xc8
00000000006a4224	add	x8, x20, #0x3b0
00000000006a4228	stp	x8, x9, [sp, #0x8]
00000000006a422c	lsl	x22, x21, #5
00000000006a4230	adrp	x8, 844 ; 0x9f0000
00000000006a4234	ldr	x19, [x8, #0xcb8]
00000000006a4238	add	x8, x19, x22
00000000006a423c	ldr	w8, [x8, #0x1c]
00000000006a4240	bics	wzr, w24, w8
00000000006a4244	b.ne	0x6a44d0
00000000006a4248	ldr	x0, [x20, #0x8d0]
00000000006a424c	ldur	w1, [x29, #-0x64]
00000000006a4250	ldr	x8, [x0]
00000000006a4254	ldr	x8, [x8, #0x190]
00000000006a4258	blr	x8
00000000006a425c	ldr	w28, [x0, #0x30]
00000000006a4260	add	x23, x19, x22
00000000006a4264	ldrb	w8, [x20, #0xc4]
00000000006a4268	tbz	w8, #0x4, 0x6a4278
00000000006a426c	ldr	w8, [x23, #0x4]
00000000006a4270	cmp	w8, w28
00000000006a4274	b.ne	0x6a44d0
00000000006a4278	ldr	x0, [x20, #0x8d0]
00000000006a427c	ldur	w1, [x29, #-0x64]
00000000006a4280	ldr	x8, [x0]
00000000006a4284	ldr	x8, [x8, #0x190]
00000000006a4288	blr	x8
00000000006a428c	ldr	w8, [x0, #0x34]
00000000006a4290	cbz	w8, 0x6a42b8
00000000006a4294	ldr	x0, [x20, #0x8d0]
00000000006a4298	ldur	w1, [x29, #-0x64]
00000000006a429c	ldr	x8, [x0]
00000000006a42a0	ldr	x8, [x8, #0x190]
00000000006a42a4	blr	x8
00000000006a42a8	ldr	w8, [x0, #0x34]
00000000006a42ac	cmp	w8, #0x1
00000000006a42b0	mov	w8, #0x1
00000000006a42b4	cinc	w8, w8, ne
00000000006a42b8	ldrb	w9, [x20, #0xc4]
00000000006a42bc	tbz	w9, #0x5, 0x6a42d0
00000000006a42c0	add	x9, x19, x22
00000000006a42c4	ldr	w9, [x9, #0x8]
00000000006a42c8	cmp	w9, w8
00000000006a42cc	b.ne	0x6a44d0
00000000006a42d0	ldur	w1, [x29, #-0x64]
00000000006a42d4	ldr	x0, [sp, #0x20]
00000000006a42d8	bl	__ZNK5ccSet5IsMemEi
00000000006a42dc	mov	x27, x0
00000000006a42e0	add	x8, x19, x22
00000000006a42e4	str	x8, [sp, #0x30]
00000000006a42e8	ldr	w26, [x8, #0x14]
00000000006a42ec	sub	x8, x29, #0x64
00000000006a42f0	str	x8, [sp, #0x38]
00000000006a42f4	sub	x1, x29, #0x64
00000000006a42f8	add	x3, sp, #0x38
00000000006a42fc	sub	x4, x29, #0x60
00000000006a4300	ldr	x0, [sp, #0x28]
00000000006a4304	adrp	x2, 768 ; 0x9a4000
00000000006a4308	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006a430c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006a4310	ldr	w8, [x0, #0x20]
00000000006a4314	ldr	w9, [x23, #0x4]
00000000006a4318	cmp	w26, w8
00000000006a431c	ccmp	w9, w28, #0x0, lt
00000000006a4320	b.eq	0x6a44d0
00000000006a4324	tbnz	w27, #0x0, 0x6a43b4
00000000006a4328	ldr	x8, [sp, #0x30]
00000000006a432c	ldr	w8, [x8, #0x14]
00000000006a4330	cmp	w8, #0x2
00000000006a4334	b.ne	0x6a43b4
00000000006a4338	ldr	x8, [x20, #0x8f0]
00000000006a433c	ldursw	x9, [x29, #-0x64]
00000000006a4340	ldr	x8, [x8, #0x38]
00000000006a4344	mov	w10, #0x38
00000000006a4348	smull	x9, w9, w10
00000000006a434c	ldr	w26, [x8, x9]
00000000006a4350	sub	x8, x29, #0x64
00000000006a4354	str	x8, [sp, #0x38]
00000000006a4358	sub	x1, x29, #0x64
00000000006a435c	add	x3, sp, #0x38
00000000006a4360	sub	x4, x29, #0x60
00000000006a4364	ldr	x0, [sp, #0x28]
00000000006a4368	adrp	x2, 768 ; 0x9a4000
00000000006a436c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006a4370	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006a4374	ldr	w8, [x0, #0x20]
00000000006a4378	add	w8, w8, w26
00000000006a437c	cmp	w8, #0x3
00000000006a4380	b.gt	0x6a43b4
00000000006a4384	ldr	x0, [x20, #0x8f0]
00000000006a4388	ldur	w1, [x29, #-0x64]
00000000006a438c	add	x8, sp, #0x38
00000000006a4390	bl	__ZNK5ccAdj8Alpha_ABEi
00000000006a4394	add	x0, sp, #0x38
00000000006a4398	ldr	x1, [sp, #0x10]
00000000006a439c	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a43a0	mov	x28, x0
00000000006a43a4	add	x0, sp, #0x38
00000000006a43a8	bl	__ZN5ccSetD1Ev
00000000006a43ac	cmp	w28, #0x2
00000000006a43b0	b.eq	0x6a44d0
00000000006a43b4	eor	w8, w27, #0x1
00000000006a43b8	ldr	x9, [sp, #0x30]
00000000006a43bc	ldr	w9, [x9, #0x14]
00000000006a43c0	cmp	w9, #0x2
00000000006a43c4	cset	w9, eq
00000000006a43c8	orr	w8, w8, w9
00000000006a43cc	cmp	w8, #0x1
00000000006a43d0	b.ne	0x6a44d0
00000000006a43d4	ldrb	w8, [x20, #0xc5]
00000000006a43d8	tbz	w8, #0x2, 0x6a4448
00000000006a43dc	add	x8, x19, x22
00000000006a43e0	ldr	w8, [x8, #0x10]
00000000006a43e4	cmp	w8, #0x1
00000000006a43e8	b.ne	0x6a4448
00000000006a43ec	ldr	x0, [x20, #0x8f0]
00000000006a43f0	ldur	w1, [x29, #-0x64]
00000000006a43f4	add	x8, sp, #0x38
00000000006a43f8	bl	__ZNK5ccAdj8Alpha_ABEi
00000000006a43fc	add	x1, sp, #0x38
00000000006a4400	ldr	x0, [sp, #0x8]
00000000006a4404	bl	__ZNK5ccSet10IntersectsERKS_
00000000006a4408	cbnz	w0, 0x6a4440
00000000006a440c	ldr	w8, [x19, x22]
00000000006a4410	ldr	w9, [x23, #0x4]
00000000006a4414	sub	w8, w8, w9
00000000006a4418	cmp	w8, #0x34
00000000006a441c	b.hi	0x6a44f0
00000000006a4420	mov	w9, #0x1
00000000006a4424	lsl	x9, x9, x8
00000000006a4428	mov	x10, #0x100
00000000006a442c	movk	x10, #0x1, lsl #16
00000000006a4430	movk	x10, #0x4, lsl #32
00000000006a4434	movk	x10, #0x10, lsl #48
00000000006a4438	tst	x9, x10
00000000006a443c	b.eq	0x6a44f0
00000000006a4440	add	x0, sp, #0x38
00000000006a4444	bl	__ZN5ccSetD1Ev
00000000006a4448	ldr	x8, [sp, #0x30]
00000000006a444c	ldr	w9, [x8, #0x14]
00000000006a4450	ldursw	x8, [x29, #-0x64]
00000000006a4454	ldr	x10, [x20, #0x798]
00000000006a4458	ldr	w10, [x10, x8, lsl #2]
00000000006a445c	cmp	w9, w10
00000000006a4460	b.ge	0x6a4474
00000000006a4464	ldr	x11, [x20, #0x780]
00000000006a4468	ldr	w11, [x11, x8, lsl #2]
00000000006a446c	cmp	w11, #0x1
00000000006a4470	b.gt	0x6a44d0
00000000006a4474	cmp	w9, #0x2
00000000006a4478	b.lt	0x6a4494
00000000006a447c	cmp	w9, w10
00000000006a4480	b.eq	0x6a4494
00000000006a4484	ldr	x10, [x20, #0x780]
00000000006a4488	ldr	w10, [x10, x8, lsl #2]
00000000006a448c	cmp	w10, #0x1
00000000006a4490	b.gt	0x6a44d0
00000000006a4494	tbz	w24, #0x5, 0x6a449c
00000000006a4498	cbnz	w9, 0x6a44d0
00000000006a449c	cbz	w9, 0x6a44c0
00000000006a44a0	ldr	x9, [x20, #0x7b0]
00000000006a44a4	ldr	w8, [x9, x8, lsl #2]
00000000006a44a8	mov	w9, #0x5
00000000006a44ac	tst	w8, w9
00000000006a44b0	b.eq	0x6a44c0
00000000006a44b4	ldr	w8, [x20, #0x3a8]
00000000006a44b8	cmp	w8, #0x1
00000000006a44bc	b.lt	0x6a44d0
00000000006a44c0	ldr	x0, [sp, #0x18]
00000000006a44c4	mov	x1, x21
00000000006a44c8	mov	w2, #0x1
00000000006a44cc	bl	__ZN5ccSet6SetMemEib
00000000006a44d0	add	x21, x21, #0x1
00000000006a44d4	adrp	x8, 844 ; 0x9f0000
00000000006a44d8	add	x8, x8, #0xeac
00000000006a44dc	ldrsw	x8, [x8, x25, lsl #2]
00000000006a44e0	add	x22, x22, #0x20
00000000006a44e4	cmp	x21, x8
00000000006a44e8	b.lt	0x6a4230
00000000006a44ec	b	0x6a4504
00000000006a44f0	cmp	w8, #0x54
00000000006a44f4	b.eq	0x6a4440
00000000006a44f8	add	x0, sp, #0x38
00000000006a44fc	bl	__ZN5ccSetD1Ev
00000000006a4500	b	0x6a44d0
00000000006a4504	adrp	x0, 844 ; 0x9f0000
00000000006a4508	add	x0, x0, #0xc38
00000000006a450c	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000006a4510	ldp	x29, x30, [sp, #0x100]
00000000006a4514	ldp	x20, x19, [sp, #0xf0]
00000000006a4518	ldp	x22, x21, [sp, #0xe0]
00000000006a451c	ldp	x24, x23, [sp, #0xd0]
00000000006a4520	ldp	x26, x25, [sp, #0xc0]
00000000006a4524	ldp	x28, x27, [sp, #0xb0]
00000000006a4528	add	sp, sp, #0x110
00000000006a452c	ret
00000000006a4530	b	0x6a4538
00000000006a4534	b	0x6a4564
00000000006a4538	mov	x20, x0
00000000006a453c	add	x0, sp, #0x38
00000000006a4540	bl	__ZN5ccSetD1Ev
; ... (truncated 15 instructions)
```

### `ccDekek::DoNextAtom(int, bool)`

- **符号原名**：`__ZN7ccDekek10DoNextAtomEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：180 行

```asm
00000000006a37c4	sub	sp, sp, #0x160
00000000006a37c8	stp	x28, x27, [sp, #0x110]
00000000006a37cc	stp	x24, x23, [sp, #0x120]
00000000006a37d0	stp	x22, x21, [sp, #0x130]
00000000006a37d4	stp	x20, x19, [sp, #0x140]
00000000006a37d8	stp	x29, x30, [sp, #0x150]
00000000006a37dc	add	x29, sp, #0x150
00000000006a37e0	mov	x19, x1
00000000006a37e4	mov	x20, x0
00000000006a37e8	adrp	x8, 769 ; 0x9a4000
00000000006a37ec	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006a37f0	ldr	x8, [x8]
00000000006a37f4	stur	x8, [x29, #-0x48]
00000000006a37f8	add	x0, sp, #0x8
00000000006a37fc	mov	w1, #-0x1
00000000006a3800	bl	__ZN5ccSetC1Ei
00000000006a3804	ldr	w1, [x20, #0x39c]
00000000006a3808	tbnz	w1, #0x1f, 0x6a381c
00000000006a380c	add	x0, sp, #0x8
00000000006a3810	mov	w2, #0x1
00000000006a3814	bl	__ZN5ccSet6SetMemEib
00000000006a3818	b	0x6a386c
00000000006a381c	mov	x0, x20
00000000006a3820	mov	x1, x19
00000000006a3824	bl	__ZNK7ccDekek11MakeBitmaskEi
00000000006a3828	mov	x2, x0
00000000006a382c	add	x8, sp, #0x60
00000000006a3830	mov	x0, x20
00000000006a3834	mov	x1, x19
00000000006a3838	bl	__ZN7ccDekek13PossibleESVDsEij
00000000006a383c	add	x0, sp, #0x8
00000000006a3840	add	x1, sp, #0x60
00000000006a3844	bl	__ZN5ccSetaSERKS_
00000000006a3848	add	x0, sp, #0x60
00000000006a384c	bl	__ZN5ccSetD1Ev
00000000006a3850	ldr	w8, [sp, #0x58]
00000000006a3854	cmn	w8, #0x1
00000000006a3858	b.ne	0x6a386c
00000000006a385c	add	x0, x20, #0x860
00000000006a3860	mov	x1, x19
00000000006a3864	bl	__ZNK5ccSet5IsMemEi
00000000006a3868	tbz	w0, #0x0, 0x6a3a0c
00000000006a386c	ldr	w0, [sp, #0x5c]
00000000006a3870	tbz	w0, #0x1f, 0x6a3880
00000000006a3874	add	x0, sp, #0x8
00000000006a3878	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006a387c	str	w0, [sp, #0x5c]
00000000006a3880	cmp	w0, #0x1
00000000006a3884	b.ne	0x6a38bc
00000000006a3888	add	x0, sp, #0x8
00000000006a388c	mov	w1, #-0x1
00000000006a3890	bl	__ZNK5ccSet7NextMemEi
00000000006a3894	mov	x21, x0
00000000006a3898	mov	x0, x20
00000000006a389c	mov	x1, x19
00000000006a38a0	mov	x2, x21
00000000006a38a4	bl	__ZN7ccDekek9ApplyESVDEii
00000000006a38a8	mov	x0, x20
00000000006a38ac	bl	__ZN7ccDekek10DispatcherEv
00000000006a38b0	tbz	w0, #0x0, 0x6a39fc
00000000006a38b4	mov	w19, #0x1
00000000006a38b8	b	0x6a3a10
00000000006a38bc	add	x8, sp, #0x60
00000000006a38c0	movi.2d	v0, #0000000000000000
00000000006a38c4	stp	q0, q0, [x8, #0x80]
00000000006a38c8	stp	q0, q0, [x8, #0x60]
00000000006a38cc	stp	q0, q0, [x8, #0x40]
00000000006a38d0	str	q0, [x8, #0x30]
00000000006a38d4	stp	q0, q0, [sp, #0x70]
00000000006a38d8	str	q0, [sp, #0x60]
00000000006a38dc	add	x0, sp, #0x8
00000000006a38e0	mov	w1, #-0x1
00000000006a38e4	bl	__ZNK5ccSet7NextMemEi
00000000006a38e8	mov	x21, x0
00000000006a38ec	cmn	w0, #0x1
00000000006a38f0	b.eq	0x6a39b4
00000000006a38f4	mov	x23, #0x0
00000000006a38f8	add	x8, sp, #0x60
00000000006a38fc	orr	x24, x8, #0x4
00000000006a3900	mov	w22, #-0x1
00000000006a3904	mov	x0, x20
00000000006a3908	mov	x1, x19
00000000006a390c	mov	x2, x21
00000000006a3910	bl	__ZNK7ccDekek21PenaltyOfProposedEsvdEii
00000000006a3914	stp	w0, w21, [x24, #-0x4]
00000000006a3918	add	x0, sp, #0x8
00000000006a391c	mov	x1, x21
00000000006a3920	bl	__ZNK5ccSet7NextMemEi
00000000006a3924	mov	x21, x0
00000000006a3928	add	x23, x23, #0x1
00000000006a392c	add	w22, w22, #0x1
00000000006a3930	add	x24, x24, #0x8
00000000006a3934	cmn	w0, #0x1
00000000006a3938	b.ne	0x6a3904
00000000006a393c	cmp	w23, #0x1
00000000006a3940	b.lt	0x6a39b4
00000000006a3944	sub	w8, w22, #0x1
00000000006a3948	and	x9, x23, #0xffffffff
00000000006a394c	add	x10, sp, #0x60
00000000006a3950	orr	x11, x10, #0x4
00000000006a3954	cmp	x9, #0x2
00000000006a3958	b.lo	0x6a39b4
00000000006a395c	add	x12, x11, w8, uxtw #3
00000000006a3960	sub	x9, x9, #0x1
00000000006a3964	add	x13, x10, w9, uxtw #3
00000000006a3968	orr	x14, x13, #0x4
00000000006a396c	mov	x15, x22
00000000006a3970	ldr	w16, [x13]
00000000006a3974	ldur	w17, [x12, #-0x4]
00000000006a3978	cmp	w16, w17
00000000006a397c	b.ge	0x6a3998
00000000006a3980	str	w17, [x13]
00000000006a3984	stur	w16, [x12, #-0x4]
00000000006a3988	ldr	w16, [x14]
00000000006a398c	ldr	w17, [x12]
00000000006a3990	str	w17, [x14]
00000000006a3994	str	w16, [x12]
00000000006a3998	sub	w15, w15, #0x1
00000000006a399c	sub	x12, x12, #0x8
00000000006a39a0	cmp	w15, #0x0
00000000006a39a4	b.gt	0x6a3970
00000000006a39a8	sub	w8, w8, #0x1
00000000006a39ac	sub	w22, w22, #0x1
00000000006a39b0	b	0x6a3954
00000000006a39b4	ldr	w21, [sp, #0x64]
00000000006a39b8	add	x8, sp, #0x60
00000000006a39bc	orr	x22, x8, #0xc
00000000006a39c0	mov	w23, #0x1
00000000006a39c4	ldr	w0, [sp, #0x5c]
00000000006a39c8	tbz	w0, #0x1f, 0x6a39d8
00000000006a39cc	add	x0, sp, #0x8
00000000006a39d0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006a39d4	str	w0, [sp, #0x5c]
00000000006a39d8	cmp	x23, w0, sxtw
00000000006a39dc	b.ge	0x6a3898
00000000006a39e0	ldp	w3, w2, [x22, #-0x4]
00000000006a39e4	mov	x0, x20
00000000006a39e8	mov	x1, x19
00000000006a39ec	bl	__ZN7ccDekek10QueueStateEiii
00000000006a39f0	add	x23, x23, #0x1
00000000006a39f4	add	x22, x22, #0x8
00000000006a39f8	b	0x6a39c4
00000000006a39fc	mov	x0, x20
00000000006a3a00	mov	x1, x19
00000000006a3a04	mov	x2, x21
00000000006a3a08	bl	__ZN7ccDekek11UnapplyESVDEii
00000000006a3a0c	mov	w19, #0x0
00000000006a3a10	add	x0, sp, #0x8
00000000006a3a14	bl	__ZN5ccSetD1Ev
00000000006a3a18	ldur	x8, [x29, #-0x48]
00000000006a3a1c	adrp	x9, 769 ; 0x9a4000
00000000006a3a20	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006a3a24	ldr	x9, [x9]
00000000006a3a28	cmp	x9, x8
00000000006a3a2c	b.ne	0x6a3a50
00000000006a3a30	mov	x0, x19
00000000006a3a34	ldp	x29, x30, [sp, #0x150]
00000000006a3a38	ldp	x20, x19, [sp, #0x140]
00000000006a3a3c	ldp	x22, x21, [sp, #0x130]
00000000006a3a40	ldp	x24, x23, [sp, #0x120]
00000000006a3a44	ldp	x28, x27, [sp, #0x110]
00000000006a3a48	add	sp, sp, #0x160
00000000006a3a4c	ret
00000000006a3a50	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000006a3a54	mov	x19, x0
00000000006a3a58	add	x0, sp, #0x60
00000000006a3a5c	bl	__ZN5ccSetD1Ev
00000000006a3a60	b	0x6a3a84
00000000006a3a64	b	0x6a3a80
00000000006a3a68	b	0x6a3a80
00000000006a3a6c	b	0x6a3a80
00000000006a3a70	b	0x6a3a80
00000000006a3a74	b	0x6a3a80
00000000006a3a78	b	0x6a3a80
00000000006a3a7c	b	0x6a3a80
00000000006a3a80	mov	x19, x0
00000000006a3a84	add	x0, sp, #0x8
00000000006a3a88	bl	__ZN5ccSetD1Ev
00000000006a3a8c	mov	x0, x19
00000000006a3a90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekek::TryOneMode(int)`

- **符号原名**：`__ZN7ccDekek10TryOneModeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：161 行

```asm
00000000006a31d8	stp	x28, x27, [sp, #-0x60]!
00000000006a31dc	stp	x26, x25, [sp, #0x10]
00000000006a31e0	stp	x24, x23, [sp, #0x20]
00000000006a31e4	stp	x22, x21, [sp, #0x30]
00000000006a31e8	stp	x20, x19, [sp, #0x40]
00000000006a31ec	stp	x29, x30, [sp, #0x50]
00000000006a31f0	add	x29, sp, #0x50
00000000006a31f4	sub	sp, sp, #0x220
00000000006a31f8	ldr	w8, [x0, #0xc4]
00000000006a31fc	mov	w9, #0x10cc
00000000006a3200	and	w8, w8, w9
00000000006a3204	orr	w8, w8, w1
00000000006a3208	str	w8, [x0, #0x778]
00000000006a320c	ldr	w8, [x0, #0x828]
00000000006a3210	cmp	w8, w1
00000000006a3214	b.ne	0x6a3220
00000000006a3218	mov	w19, #0x0
00000000006a321c	b	0x6a3410
00000000006a3220	mov	x19, x0
00000000006a3224	str	w1, [x0, #0x828]
00000000006a3228	add	x20, x0, #0x380
00000000006a322c	ldr	x8, [x19, #0x390]
00000000006a3230	cbz	x8, 0x6a3244
00000000006a3234	ldr	x1, [x19, #0x380]
00000000006a3238	mov	x0, x20
00000000006a323c	bl	__ZN10StateQueue6DeleteENSt3__114__map_iteratorINS0_15__tree_iteratorINS0_12__value_typeIiP5StateEEPNS0_11__tree_nodeIS6_PvEElEEEE
00000000006a3240	b	0x6a322c
00000000006a3244	ldr	w1, [x19, #0x808]
00000000006a3248	ldr	w2, [x19, #0x80c]
00000000006a324c	ldr	x8, [x19, #0xb0]
00000000006a3250	ldr	w3, [x8, #0x64]
00000000006a3254	add	x21, sp, #0x28
00000000006a3258	add	x0, sp, #0x28
00000000006a325c	bl	__ZN5StateC2Eiii
00000000006a3260	ldr	x0, [x19, #0x8d0]
00000000006a3264	ldr	x8, [x0]
00000000006a3268	ldr	x8, [x8, #0x130]
00000000006a326c	blr	x8
00000000006a3270	add	x8, x21, #0x1d8
00000000006a3274	sxtw	x1, w0
00000000006a3278	mov	x0, x8
00000000006a327c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000006a3280	mov	w0, #0x1f0
00000000006a3284	bl	0x889298 ; symbol stub for: __Znwm
00000000006a3288	mov	x21, x0
00000000006a328c	add	x1, sp, #0x28
00000000006a3290	bl	__ZN5StateC2ERKS_
00000000006a3294	mov	x0, x20
00000000006a3298	mov	w1, #0x0
00000000006a329c	mov	x2, x21
00000000006a32a0	bl	__ZN10StateQueue9AddIfRoomEiP5State
00000000006a32a4	add	x24, x19, #0x398
00000000006a32a8	add	x9, x19, #0x3b0
00000000006a32ac	add	x8, x19, #0x408
00000000006a32b0	stp	x8, x9, [sp, #0x18]
00000000006a32b4	add	x9, x19, #0x460
00000000006a32b8	add	x8, x19, #0x4b8
00000000006a32bc	stp	x8, x9, [sp, #0x8]
00000000006a32c0	add	x25, x19, #0x510
00000000006a32c4	add	x8, x19, #0x570
00000000006a32c8	str	x8, [sp]
00000000006a32cc	ldr	x8, [x19, #0x390]
00000000006a32d0	cbz	x8, 0x6a33d0
00000000006a32d4	ldr	w8, [x19, #0xc0]
00000000006a32d8	cbz	w8, 0x6a33d0
00000000006a32dc	ldr	x21, [x20]
00000000006a32e0	ldr	x27, [x21, #0x28]
00000000006a32e4	mov	x0, x20
00000000006a32e8	mov	x1, x21
00000000006a32ec	bl	__ZNSt3__16__treeINS_12__value_typeIiP5StateEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE21__remove_node_pointerEPNS_11__tree_nodeIS4_PvEE
00000000006a32f0	mov	x0, x21
00000000006a32f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a32f8	ldr	q0, [x27]
00000000006a32fc	ldr	w8, [x27, #0x10]
00000000006a3300	str	w8, [x24, #0x10]
00000000006a3304	str	q0, [x24]
00000000006a3308	add	x28, x27, #0x18
00000000006a330c	ldr	x0, [sp, #0x20]
00000000006a3310	mov	x1, x28
00000000006a3314	bl	__ZN5ccSetaSERKS_
00000000006a3318	add	x26, x27, #0x70
00000000006a331c	ldr	x0, [sp, #0x18]
00000000006a3320	mov	x1, x26
00000000006a3324	bl	__ZN5ccSetaSERKS_
00000000006a3328	add	x21, x27, #0xc8
00000000006a332c	ldr	x0, [sp, #0x10]
00000000006a3330	mov	x1, x21
00000000006a3334	bl	__ZN5ccSetaSERKS_
00000000006a3338	add	x22, x27, #0x120
00000000006a333c	ldr	x0, [sp, #0x8]
00000000006a3340	mov	x1, x22
00000000006a3344	bl	__ZN5ccSetaSERKS_
00000000006a3348	add	x23, x27, #0x178
00000000006a334c	mov	x0, x25
00000000006a3350	mov	x1, x23
00000000006a3354	bl	__ZN5ccSetaSERKS_
00000000006a3358	ldr	w8, [x27, #0x1d0]
00000000006a335c	str	w8, [x19, #0x568]
00000000006a3360	cmp	x24, x27
00000000006a3364	b.eq	0x6a337c
00000000006a3368	ldp	x1, x2, [x27, #0x1d8]
00000000006a336c	sub	x8, x2, x1
00000000006a3370	asr	x3, x8, #2
00000000006a3374	ldr	x0, [sp]
00000000006a3378	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000006a337c	ldr	x0, [x27, #0x1d8]
00000000006a3380	cbz	x0, 0x6a338c
00000000006a3384	str	x0, [x27, #0x1e0]
00000000006a3388	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a338c	mov	x0, x23
00000000006a3390	bl	__ZN5ccSetD1Ev
00000000006a3394	mov	x0, x22
00000000006a3398	bl	__ZN5ccSetD1Ev
00000000006a339c	mov	x0, x21
00000000006a33a0	bl	__ZN5ccSetD1Ev
00000000006a33a4	mov	x0, x26
00000000006a33a8	bl	__ZN5ccSetD1Ev
00000000006a33ac	mov	x0, x28
00000000006a33b0	bl	__ZN5ccSetD1Ev
00000000006a33b4	mov	x0, x27
00000000006a33b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a33bc	mov	x0, x19
00000000006a33c0	bl	__ZN7ccDekek10DispatcherEv
00000000006a33c4	cbz	w0, 0x6a32cc
00000000006a33c8	mov	w19, #0x1
00000000006a33cc	b	0x6a33d4
00000000006a33d0	mov	w19, #0x0
00000000006a33d4	ldr	x0, [sp, #0x200]
00000000006a33d8	cbz	x0, 0x6a33e4
00000000006a33dc	str	x0, [sp, #0x208]
00000000006a33e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a33e4	add	x20, sp, #0x28
00000000006a33e8	add	x0, x20, #0x178
00000000006a33ec	bl	__ZN5ccSetD1Ev
00000000006a33f0	add	x0, x20, #0x120
00000000006a33f4	bl	__ZN5ccSetD1Ev
00000000006a33f8	add	x0, x20, #0xc8
00000000006a33fc	bl	__ZN5ccSetD1Ev
00000000006a3400	add	x0, x20, #0x70
00000000006a3404	bl	__ZN5ccSetD1Ev
00000000006a3408	add	x0, x20, #0x18
00000000006a340c	bl	__ZN5ccSetD1Ev
00000000006a3410	mov	x0, x19
00000000006a3414	add	sp, sp, #0x220
00000000006a3418	ldp	x29, x30, [sp, #0x50]
00000000006a341c	ldp	x20, x19, [sp, #0x40]
00000000006a3420	ldp	x22, x21, [sp, #0x30]
00000000006a3424	ldp	x24, x23, [sp, #0x20]
00000000006a3428	ldp	x26, x25, [sp, #0x10]
00000000006a342c	ldp	x28, x27, [sp], #0x60
00000000006a3430	ret
00000000006a3434	mov	x19, x0
00000000006a3438	mov	x0, x21
00000000006a343c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a3440	b	0x6a344c
00000000006a3444	b	0x6a3448
00000000006a3448	mov	x19, x0
00000000006a344c	add	x0, sp, #0x28
00000000006a3450	bl	__ZN5StateD1Ev
00000000006a3454	mov	x0, x19
00000000006a3458	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekek::Dispatcher()`

- **符号原名**：`__ZN7ccDekek10DispatcherEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：153 行

```asm
00000000006a34ec	sub	sp, sp, #0x150
00000000006a34f0	stp	x28, x27, [sp, #0x120]
00000000006a34f4	stp	x20, x19, [sp, #0x130]
00000000006a34f8	stp	x29, x30, [sp, #0x140]
00000000006a34fc	add	x29, sp, #0x140
00000000006a3500	mov	x20, x0
00000000006a3504	adrp	x0, 845 ; 0x9f0000
00000000006a3508	add	x0, x0, #0xc38
00000000006a350c	stur	x0, [x29, #-0x28]
00000000006a3510	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000006a3514	ldr	x8, [x20, #0xb8]
00000000006a3518	add	x9, x8, #0x1
00000000006a351c	str	x9, [x20, #0xb8]
00000000006a3520	tst	x8, #0x7ff
00000000006a3524	b.ne	0x6a3530
00000000006a3528	mov	x0, x20
00000000006a352c	bl	__ZN7ccDekek10AssessTimeEv
00000000006a3530	ldr	w8, [x20, #0xc0]
00000000006a3534	cbz	w8, 0x6a3594
00000000006a3538	ldrsw	x8, [x20, #0x398]
00000000006a353c	add	x8, x8, #0x1
00000000006a3540	str	w8, [x20, #0x398]
00000000006a3544	ldr	x9, [x20, #0x1b0]
00000000006a3548	mov	w10, #0xc
00000000006a354c	mul	x10, x8, x10
00000000006a3550	ldr	w10, [x9, x10]
00000000006a3554	cmp	w10, #0x7
00000000006a3558	b.hi	0x6a363c
00000000006a355c	add	x19, x20, #0x398
00000000006a3560	adrp	x11, 710 ; 0x969000
00000000006a3564	add	x11, x11, #0xa68
00000000006a3568	adr	x12, #16
00000000006a356c	ldrb	w13, [x11, x10]
00000000006a3570	add	x12, x12, x13, lsl #2
00000000006a3574	br	x12
00000000006a3578	mov	w10, #0xc
00000000006a357c	madd	x8, x8, x10, x9
00000000006a3580	ldr	w1, [x8, #0x4]
00000000006a3584	mov	x0, x20
00000000006a3588	mov	w2, #0x0
00000000006a358c	bl	__ZN7ccDekek10DoNextAtomEib
00000000006a3590	b	0x6a3638
00000000006a3594	mov	w20, #0x0
00000000006a3598	b	0x6a36fc
00000000006a359c	mov	w10, #0xc
00000000006a35a0	madd	x8, x8, x10, x9
00000000006a35a4	ldr	w1, [x8, #0x4]
00000000006a35a8	mov	x0, x20
00000000006a35ac	mov	w2, #0x0
00000000006a35b0	bl	__ZN7ccDekek10DoNextAtomEib
00000000006a35b4	b	0x6a3638
00000000006a35b8	mov	w10, #0xc
00000000006a35bc	madd	x8, x8, x10, x9
00000000006a35c0	ldp	w1, w2, [x8, #0x4]
00000000006a35c4	mov	x0, x20
00000000006a35c8	bl	__ZN7ccDekek6DoBondEii
00000000006a35cc	b	0x6a3638
00000000006a35d0	mov	w10, #0xc
00000000006a35d4	madd	x8, x8, x10, x9
00000000006a35d8	ldr	w1, [x8, #0x4]
00000000006a35dc	mov	x0, x20
00000000006a35e0	bl	__ZN7ccDekek20CheckFinalCyclicESVDEi
00000000006a35e4	cbz	w0, 0x6a36ec
00000000006a35e8	mov	x0, x20
00000000006a35ec	bl	__ZN7ccDekek10DispatcherEv
00000000006a35f0	b	0x6a3638
00000000006a35f4	mov	w10, #0xc
00000000006a35f8	madd	x8, x8, x10, x9
00000000006a35fc	ldr	w1, [x8, #0x4]
00000000006a3600	mov	x0, x20
00000000006a3604	bl	__ZNK7ccDekek16AtomHasPiOrbitalEi
00000000006a3608	cbz	w0, 0x6a36ec
00000000006a360c	mov	x0, x20
00000000006a3610	bl	__ZN7ccDekek10DispatcherEv
00000000006a3614	b	0x6a3638
00000000006a3618	mov	w10, #0xc
00000000006a361c	madd	x8, x8, x10, x9
00000000006a3620	ldr	w1, [x8, #0x4]
00000000006a3624	mov	x0, x20
00000000006a3628	bl	__ZNK7ccDekek16AtomHasPiOrbitalEi
00000000006a362c	cbz	w0, 0x6a36ec
00000000006a3630	mov	x0, x20
00000000006a3634	bl	__ZN7ccDekek10DispatcherEv
00000000006a3638	tbz	w0, #0x0, 0x6a36ec
00000000006a363c	mov	w20, #0x1
00000000006a3640	b	0x6a36fc
00000000006a3644	ldr	w8, [x20, #0x3a4]
00000000006a3648	cbz	w8, 0x6a3660
00000000006a364c	ldrb	w8, [x20, #0xc4]
00000000006a3650	tbnz	w8, #0x3, 0x6a36ec
00000000006a3654	ldr	w8, [x20, #0x560]
00000000006a3658	cmn	w8, #0x1
00000000006a365c	cset	w8, eq
00000000006a3660	ldr	w9, [x20, #0x3a0]
00000000006a3664	cbnz	w9, 0x6a36ec
00000000006a3668	tbnz	w8, #0x0, 0x6a36ec
00000000006a366c	ldr	w8, [x20, #0x3a8]
00000000006a3670	cbz	w8, 0x6a367c
00000000006a3674	ldrb	w8, [x20, #0xc5]
00000000006a3678	tbnz	w8, #0x4, 0x6a36ec
00000000006a367c	mov	x0, x20
00000000006a3680	bl	__ZN7ccDekek16AssignStateScoreEv
00000000006a3684	ldr	x8, [x20, #0xb0]
00000000006a3688	ldr	x8, [x8, #0x68]
00000000006a368c	cbz	x8, 0x6a36c0
00000000006a3690	mov	x0, sp
00000000006a3694	bl	__ZN10ccMoleculeC1Ev
00000000006a3698	mov	x1, sp
00000000006a369c	mov	x0, x20
00000000006a36a0	mov	x2, x19
00000000006a36a4	bl	__ZN7ccDekek11BuildAnswerER10ccMoleculeR5State
00000000006a36a8	ldr	x8, [x20, #0xb0]
00000000006a36ac	ldr	x8, [x8, #0x68]
00000000006a36b0	mov	x0, sp
00000000006a36b4	blr	x8
00000000006a36b8	mov	x0, sp
00000000006a36bc	bl	__ZN10ccMoleculeD1Ev
00000000006a36c0	ldr	w8, [x20, #0x568]
00000000006a36c4	ldr	w9, [x20, #0x758]
00000000006a36c8	cmp	w8, w9
00000000006a36cc	b.le	0x6a36ec
00000000006a36d0	cbnz	w8, 0x6a36e0
00000000006a36d4	ldr	x8, [x20, #0xb0]
00000000006a36d8	ldr	x8, [x8, #0x68]
00000000006a36dc	cbz	x8, 0x6a363c
00000000006a36e0	add	x0, x20, #0x588
00000000006a36e4	mov	x1, x19
00000000006a36e8	bl	__ZN5StateaSERKS_
00000000006a36ec	mov	w20, #0x0
00000000006a36f0	ldr	w8, [x19]
00000000006a36f4	sub	w8, w8, #0x1
00000000006a36f8	str	w8, [x19]
00000000006a36fc	adrp	x0, 845 ; 0x9f0000
00000000006a3700	add	x0, x0, #0xc38
00000000006a3704	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000006a3708	mov	x0, x20
00000000006a370c	ldp	x29, x30, [sp, #0x140]
00000000006a3710	ldp	x20, x19, [sp, #0x130]
00000000006a3714	ldp	x28, x27, [sp, #0x120]
00000000006a3718	add	sp, sp, #0x150
00000000006a371c	ret
00000000006a3720	b	0x6a3738
00000000006a3724	mov	x19, x0
00000000006a3728	mov	x0, sp
00000000006a372c	bl	__ZN10ccMoleculeD1Ev
00000000006a3730	b	0x6a373c
00000000006a3734	b	0x6a3738
00000000006a3738	mov	x19, x0
00000000006a373c	sub	x0, x29, #0x28
00000000006a3740	bl	__ZN2cs21CriticalSectionLockerD1Ev
00000000006a3744	mov	x0, x19
00000000006a3748	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000006a374c	bl	___clang_call_terminate
```

### `ccDekek::Score_RingSystem() const`

- **符号原名**：`__ZNK7ccDekek16Score_RingSystemEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：129 行

```asm
00000000006a4be0	sub	sp, sp, #0x110
00000000006a4be4	stp	x28, x27, [sp, #0xb0]
00000000006a4be8	stp	x26, x25, [sp, #0xc0]
00000000006a4bec	stp	x24, x23, [sp, #0xd0]
00000000006a4bf0	stp	x22, x21, [sp, #0xe0]
00000000006a4bf4	stp	x20, x19, [sp, #0xf0]
00000000006a4bf8	stp	x29, x30, [sp, #0x100]
00000000006a4bfc	add	x29, sp, #0x100
00000000006a4c00	ldr	w8, [x0, #0x800]
00000000006a4c04	cmp	w8, #0x1
00000000006a4c08	b.lt	0x6a4d84
00000000006a4c0c	mov	x19, x0
00000000006a4c10	mov	w20, #0x0
00000000006a4c14	mov	w21, #0x0
00000000006a4c18	add	x22, x0, #0x7d0
00000000006a4c1c	add	x0, sp, #0x58
00000000006a4c20	mov	w1, #-0x1
00000000006a4c24	bl	__ZN5ccSetC1Ei
00000000006a4c28	mov	x0, x22
00000000006a4c2c	mov	x1, x21
00000000006a4c30	bl	__ZNK10ccSetArrayixEi
00000000006a4c34	mov	x23, x0
00000000006a4c38	mov	x0, x22
00000000006a4c3c	mov	x1, x21
00000000006a4c40	bl	__ZNK10ccSetArrayixEi
00000000006a4c44	mov	x0, x23
00000000006a4c48	mov	w1, #-0x1
00000000006a4c4c	bl	__ZNK5ccSet7NextMemEi
00000000006a4c50	mov	x23, x0
00000000006a4c54	cmn	w23, #0x1
00000000006a4c58	b.eq	0x6a4d2c
00000000006a4c5c	ldr	x8, [x19, #0x8e0]
00000000006a4c60	ldr	x8, [x8, #0x420]
00000000006a4c64	ldr	x8, [x8, w23, sxtw #3]
00000000006a4c68	add	x24, x8, #0x58
00000000006a4c6c	add	x0, sp, #0x58
00000000006a4c70	mov	x1, x24
00000000006a4c74	bl	__ZN5ccSeteOERKS_
00000000006a4c78	mov	x0, x19
00000000006a4c7c	mov	x1, x24
00000000006a4c80	bl	__ZNK7ccDekek9ScoreRingERK5ccSet
00000000006a4c84	mov	x26, x0
00000000006a4c88	mov	x0, x22
00000000006a4c8c	mov	x1, x21
00000000006a4c90	bl	__ZNK10ccSetArrayixEi
00000000006a4c94	mov	x1, x23
00000000006a4c98	bl	__ZNK5ccSet7NextMemEi
00000000006a4c9c	mov	x25, x0
00000000006a4ca0	add	w20, w20, w26, lsl #1
00000000006a4ca4	cmn	w25, #0x1
00000000006a4ca8	b.eq	0x6a4d10
00000000006a4cac	ldr	x8, [x19, #0x8e0]
00000000006a4cb0	ldr	x8, [x8, #0x420]
00000000006a4cb4	ldr	x8, [x8, w25, sxtw #3]
00000000006a4cb8	add	x26, x8, #0x58
00000000006a4cbc	mov	x0, x24
00000000006a4cc0	mov	x1, x26
00000000006a4cc4	bl	__ZNK5ccSet10IntersectsERKS_
00000000006a4cc8	cbz	w0, 0x6a4cf4
00000000006a4ccc	mov	x8, sp
00000000006a4cd0	mov	x0, x24
00000000006a4cd4	mov	x1, x26
00000000006a4cd8	bl	__ZNK5ccSeteoERKS_
00000000006a4cdc	mov	x1, sp
00000000006a4ce0	mov	x0, x19
00000000006a4ce4	bl	__ZNK7ccDekek9ScoreRingERK5ccSet
00000000006a4ce8	add	w20, w0, w20
00000000006a4cec	mov	x0, sp
00000000006a4cf0	bl	__ZN5ccSetD1Ev
00000000006a4cf4	mov	x0, x22
00000000006a4cf8	mov	x1, x21
00000000006a4cfc	bl	__ZNK10ccSetArrayixEi
00000000006a4d00	mov	x1, x25
00000000006a4d04	bl	__ZNK5ccSet7NextMemEi
00000000006a4d08	mov	x25, x0
00000000006a4d0c	b	0x6a4ca4
00000000006a4d10	mov	x0, x22
00000000006a4d14	mov	x1, x21
00000000006a4d18	bl	__ZNK10ccSetArrayixEi
00000000006a4d1c	mov	x1, x23
00000000006a4d20	bl	__ZNK5ccSet7NextMemEi
00000000006a4d24	mov	x23, x0
00000000006a4d28	b	0x6a4c54
00000000006a4d2c	mov	x0, x22
00000000006a4d30	mov	x1, x21
00000000006a4d34	bl	__ZNK10ccSetArrayixEi
00000000006a4d38	mov	x23, x0
00000000006a4d3c	ldr	w0, [x0, #0x54]
00000000006a4d40	tbz	w0, #0x1f, 0x6a4d50
00000000006a4d44	mov	x0, x23
00000000006a4d48	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006a4d4c	str	w0, [x23, #0x54]
00000000006a4d50	cmp	w0, #0x3
00000000006a4d54	b.lt	0x6a4d68
00000000006a4d58	add	x1, sp, #0x58
00000000006a4d5c	mov	x0, x19
00000000006a4d60	bl	__ZNK7ccDekek9ScoreRingERK5ccSet
00000000006a4d64	add	w20, w0, w20
00000000006a4d68	add	x0, sp, #0x58
00000000006a4d6c	bl	__ZN5ccSetD1Ev
00000000006a4d70	add	w21, w21, #0x1
00000000006a4d74	ldr	w8, [x19, #0x800]
00000000006a4d78	cmp	w21, w8
00000000006a4d7c	b.lt	0x6a4c1c
00000000006a4d80	b	0x6a4d88
00000000006a4d84	mov	w20, #0x0
00000000006a4d88	mov	x0, x20
00000000006a4d8c	ldp	x29, x30, [sp, #0x100]
00000000006a4d90	ldp	x20, x19, [sp, #0xf0]
00000000006a4d94	ldp	x22, x21, [sp, #0xe0]
00000000006a4d98	ldp	x24, x23, [sp, #0xd0]
00000000006a4d9c	ldp	x26, x25, [sp, #0xc0]
00000000006a4da0	ldp	x28, x27, [sp, #0xb0]
00000000006a4da4	add	sp, sp, #0x110
00000000006a4da8	ret
00000000006a4dac	b	0x6a4dd0
00000000006a4db0	b	0x6a4dd0
00000000006a4db4	b	0x6a4dd0
00000000006a4db8	mov	x19, x0
00000000006a4dbc	mov	x0, sp
00000000006a4dc0	bl	__ZN5ccSetD1Ev
00000000006a4dc4	b	0x6a4dd4
00000000006a4dc8	b	0x6a4dd0
00000000006a4dcc	b	0x6a4dd0
00000000006a4dd0	mov	x19, x0
00000000006a4dd4	add	x0, sp, #0x58
00000000006a4dd8	bl	__ZN5ccSetD1Ev
00000000006a4ddc	mov	x0, x19
00000000006a4de0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekek::PenaltyOfProposedEsvd(int, int) const`

- **符号原名**：`__ZNK7ccDekek21PenaltyOfProposedEsvdEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：127 行

```asm
00000000006a4580	sub	sp, sp, #0x60
00000000006a4584	stp	x26, x25, [sp, #0x10]
00000000006a4588	stp	x24, x23, [sp, #0x20]
00000000006a458c	stp	x22, x21, [sp, #0x30]
00000000006a4590	stp	x20, x19, [sp, #0x40]
00000000006a4594	stp	x29, x30, [sp, #0x50]
00000000006a4598	add	x29, sp, #0x50
00000000006a459c	mov	x22, x2
00000000006a45a0	mov	x19, x1
00000000006a45a4	mov	x20, x0
00000000006a45a8	adrp	x0, 844 ; 0x9f0000
00000000006a45ac	add	x0, x0, #0xc38
00000000006a45b0	str	x0, [sp, #0x8]
00000000006a45b4	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000006a45b8	adrp	x8, 844 ; 0x9f0000
00000000006a45bc	ldr	x23, [x8, #0xcb8]
00000000006a45c0	ldr	w21, [x20, #0x564]
00000000006a45c4	tbz	w21, #0x1f, 0x6a45d8
00000000006a45c8	add	x0, x20, #0x510
00000000006a45cc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006a45d0	mov	x21, x0
00000000006a45d4	str	w0, [x20, #0x564]
00000000006a45d8	sxtw	x22, w22
00000000006a45dc	add	x8, x23, x22, lsl #5
00000000006a45e0	ldr	w8, [x8, #0x8]
00000000006a45e4	cbz	w8, 0x6a4600
00000000006a45e8	ldr	w8, [x20, #0x3a4]
00000000006a45ec	mov	w9, #0x3
00000000006a45f0	cmp	w8, #0x0
00000000006a45f4	csel	w24, w9, wzr, eq
00000000006a45f8	add	w21, w21, #0x1
00000000006a45fc	b	0x6a4620
00000000006a4600	ldr	x0, [x20, #0x8d0]
00000000006a4604	ldr	x8, [x0]
00000000006a4608	ldr	x8, [x8, #0x190]
00000000006a460c	mov	x1, x19
00000000006a4610	blr	x8
00000000006a4614	ldr	w8, [x0, #0x34]
00000000006a4618	cmp	w8, #0x0
00000000006a461c	cset	w24, ne
00000000006a4620	lsl	w8, w21, #1
00000000006a4624	sub	w8, w8, #0x2
00000000006a4628	cmp	w21, #0x1
00000000006a462c	csel	w21, w8, wzr, gt
00000000006a4630	ldr	x0, [x20, #0x8d0]
00000000006a4634	ldr	x8, [x0]
00000000006a4638	ldr	x8, [x8, #0x190]
00000000006a463c	mov	x1, x19
00000000006a4640	blr	x8
00000000006a4644	add	w8, w21, w24
00000000006a4648	ldr	w24, [x0, #0x30]
00000000006a464c	add	x25, x23, x22, lsl #5
00000000006a4650	ldr	w9, [x25, #0x4]!
00000000006a4654	cbz	w9, 0x6a46b0
00000000006a4658	ldr	w10, [x20, #0x3a0]
00000000006a465c	mul	w9, w10, w9
00000000006a4660	tbnz	w9, #0x1f, 0x6a46d0
00000000006a4664	add	w9, w8, #0x2
00000000006a4668	cmp	w10, #0x0
00000000006a466c	csel	w21, w9, w8, eq
00000000006a4670	ldr	x0, [x20, #0x8d0]
00000000006a4674	ldr	x8, [x0]
00000000006a4678	ldr	x8, [x8, #0x190]
00000000006a467c	mov	x1, x19
00000000006a4680	blr	x8
00000000006a4684	ldr	w8, [x0, #0x14]
00000000006a4688	ldr	w9, [x25]
00000000006a468c	cmp	w9, #0x1
00000000006a4690	ccmp	w24, #0x1, #0x0, ge
00000000006a4694	b.lt	0x6a46a0
00000000006a4698	tbz	w9, #0x1f, 0x6a46b8
00000000006a469c	tbnz	w24, #0x1f, 0x6a46b8
00000000006a46a0	cmp	w8, #0x6
00000000006a46a4	b.ne	0x6a4700
00000000006a46a8	add	w21, w21, #0x1
00000000006a46ac	b	0x6a46b8
00000000006a46b0	cmp	w24, #0x0
00000000006a46b4	cinc	w21, w8, ne
00000000006a46b8	add	x8, x23, x22, lsl #5
00000000006a46bc	ldr	w8, [x8, #0x1c]
00000000006a46c0	mov	w9, #0x1
00000000006a46c4	bic	w8, w9, w8, lsr #2
00000000006a46c8	add	w19, w8, w21
00000000006a46cc	b	0x6a46d4
00000000006a46d0	mov	w19, #0x2710
00000000006a46d4	adrp	x0, 844 ; 0x9f0000
00000000006a46d8	add	x0, x0, #0xc38
00000000006a46dc	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000006a46e0	mov	x0, x19
00000000006a46e4	ldp	x29, x30, [sp, #0x50]
00000000006a46e8	ldp	x20, x19, [sp, #0x40]
00000000006a46ec	ldp	x22, x21, [sp, #0x30]
00000000006a46f0	ldp	x24, x23, [sp, #0x20]
00000000006a46f4	ldp	x26, x25, [sp, #0x10]
00000000006a46f8	add	sp, sp, #0x60
00000000006a46fc	ret
00000000006a4700	cmp	w9, #0x1
00000000006a4704	b.lt	0x6a46b8
00000000006a4708	cmp	w8, #0x34
00000000006a470c	mov	w9, #0x1
00000000006a4710	lsl	x9, x9, x8
00000000006a4714	mov	x10, #0x100
00000000006a4718	movk	x10, #0x1, lsl #16
00000000006a471c	movk	x10, #0x4, lsl #32
00000000006a4720	movk	x10, #0x10, lsl #48
00000000006a4724	and	x9, x9, x10
00000000006a4728	ccmp	x9, #0x0, #0x4, ls
00000000006a472c	b.ne	0x6a4738
00000000006a4730	cmp	w8, #0x54
00000000006a4734	b.ne	0x6a46b8
00000000006a4738	ldr	x0, [x20, #0x8d0]
00000000006a473c	ldr	x8, [x0]
00000000006a4740	ldr	x8, [x8, #0x190]
00000000006a4744	mov	x1, x19
00000000006a4748	blr	x8
00000000006a474c	ldr	w8, [x0, #0x30]
00000000006a4750	cmp	w8, #0x1
00000000006a4754	cinc	w21, w21, lt
00000000006a4758	b	0x6a46b8
00000000006a475c	b	0x6a4768
00000000006a4760	b	0x6a4768
00000000006a4764	bl	___clang_call_terminate
00000000006a4768	mov	x19, x0
00000000006a476c	add	x0, sp, #0x8
00000000006a4770	bl	__ZN2cs21CriticalSectionLockerD1Ev
00000000006a4774	mov	x0, x19
00000000006a4778	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekek::DoBond(int, int)`

- **符号原名**：`__ZN7ccDekek6DoBondEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：119 行

```asm
00000000006a3a94	sub	sp, sp, #0xc0
00000000006a3a98	stp	x28, x27, [sp, #0x60]
00000000006a3a9c	stp	x26, x25, [sp, #0x70]
00000000006a3aa0	stp	x24, x23, [sp, #0x80]
00000000006a3aa4	stp	x22, x21, [sp, #0x90]
00000000006a3aa8	stp	x20, x19, [sp, #0xa0]
00000000006a3aac	stp	x29, x30, [sp, #0xb0]
00000000006a3ab0	add	x29, sp, #0xb0
00000000006a3ab4	mov	x22, x2
00000000006a3ab8	str	w1, [sp, #0x4]
00000000006a3abc	mov	x20, x0
00000000006a3ac0	ldr	x8, [x0, #0x570]
00000000006a3ac4	ldrsw	x27, [x8, w2, sxtw #2]
00000000006a3ac8	adrp	x8, 845 ; 0x9f0000
00000000006a3acc	ldr	x28, [x8, #0xcb8]
00000000006a3ad0	mov	x1, x2
00000000006a3ad4	bl	__ZNK7ccDekek11MakeBitmaskEi
00000000006a3ad8	mov	x21, x0
00000000006a3adc	add	x8, x28, x27, lsl #5
00000000006a3ae0	ldr	w26, [x8, #0x1c]
00000000006a3ae4	ldr	x8, [x20, #0x780]
00000000006a3ae8	ldr	w8, [x8, w22, sxtw #2]
00000000006a3aec	str	w8, [sp]
00000000006a3af0	add	x25, x20, #0x408
00000000006a3af4	add	x23, x20, #0x3b0
00000000006a3af8	add	x8, sp, #0x8
00000000006a3afc	mov	x0, x25
00000000006a3b00	mov	x1, x23
00000000006a3b04	bl	__ZNK5ccSetorERKS_
00000000006a3b08	ldr	x8, [x20, #0x8e8]
00000000006a3b0c	add	x0, x8, #0x70
00000000006a3b10	mov	x1, x22
00000000006a3b14	bl	__ZNK10ccSetArrayixEi
00000000006a3b18	mov	x1, x0
00000000006a3b1c	add	x0, sp, #0x8
00000000006a3b20	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a3b24	mov	x24, x0
00000000006a3b28	sxtw	x19, w22
00000000006a3b2c	bic	w26, w26, w21
00000000006a3b30	add	x0, sp, #0x8
00000000006a3b34	bl	__ZN5ccSetD1Ev
00000000006a3b38	ldr	x8, [x20, #0x8e8]
00000000006a3b3c	add	x0, x8, #0x70
00000000006a3b40	mov	x1, x22
00000000006a3b44	bl	__ZNK10ccSetArrayixEi
00000000006a3b48	mov	x1, x25
00000000006a3b4c	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a3b50	mov	x25, x0
00000000006a3b54	ldr	x8, [x20, #0x8e8]
00000000006a3b58	add	x0, x8, #0x70
00000000006a3b5c	mov	x1, x22
00000000006a3b60	bl	__ZNK10ccSetArrayixEi
00000000006a3b64	mov	x1, x23
00000000006a3b68	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a3b6c	ldr	x8, [x20, #0x798]
00000000006a3b70	ldr	w8, [x8, x19, lsl #2]
00000000006a3b74	add	x9, x28, x27, lsl #5
00000000006a3b78	ldp	w10, w11, [x9, #0xc]
00000000006a3b7c	ldr	w9, [x9, #0x14]
00000000006a3b80	add	w8, w25, w8
00000000006a3b84	add	w8, w8, w0, lsl #1
00000000006a3b88	sub	w8, w10, w8
00000000006a3b8c	add	w8, w8, w11
00000000006a3b90	add	w9, w8, w9
00000000006a3b94	tst	w26, #0x3
00000000006a3b98	ccmp	w9, #0x0, #0x4, ne
00000000006a3b9c	cset	w8, gt
00000000006a3ba0	tst	w26, #0xc
00000000006a3ba4	cset	w10, ne
00000000006a3ba8	cmp	w9, #0x1
00000000006a3bac	cset	w9, gt
00000000006a3bb0	and	w22, w9, w10
00000000006a3bb4	b.lt	0x6a3bf0
00000000006a3bb8	ldr	w9, [sp]
00000000006a3bbc	sub	w9, w9, w24
00000000006a3bc0	ldr	x10, [x20, #0x780]
00000000006a3bc4	ldr	w10, [x10, x19, lsl #2]
00000000006a3bc8	cmp	w9, #0x1
00000000006a3bcc	cset	w9, hi
00000000006a3bd0	eor	w11, w22, #0x1
00000000006a3bd4	orr	w9, w11, w9
00000000006a3bd8	csel	w9, wzr, w9, lt
00000000006a3bdc	tst	w21, #0x10
00000000006a3be0	csel	w9, wzr, w9, eq
00000000006a3be4	cmp	w10, #0x3
00000000006a3be8	csel	w9, wzr, w9, lt
00000000006a3bec	b	0x6a3bf4
00000000006a3bf0	mov	w9, #0x0
00000000006a3bf4	orr	w8, w8, w9
00000000006a3bf8	tbz	w8, #0x0, 0x6a3c14
00000000006a3bfc	mov	w21, #0x1
00000000006a3c00	mov	x0, x20
00000000006a3c04	ldr	w1, [sp, #0x4]
00000000006a3c08	mov	w3, #0x1
00000000006a3c0c	bl	__ZN7ccDekek11DepositBondEiii
00000000006a3c10	tbnz	w0, #0x0, 0x6a3c38
00000000006a3c14	cbz	w22, 0x6a3c34
00000000006a3c18	mov	x0, x20
00000000006a3c1c	ldr	w1, [sp, #0x4]
00000000006a3c20	mov	w3, #0x2
00000000006a3c24	bl	__ZN7ccDekek11DepositBondEiii
00000000006a3c28	tbz	w0, #0x0, 0x6a3c34
00000000006a3c2c	mov	w21, #0x1
00000000006a3c30	b	0x6a3c38
00000000006a3c34	mov	w21, #0x0
00000000006a3c38	mov	x0, x21
00000000006a3c3c	ldp	x29, x30, [sp, #0xb0]
00000000006a3c40	ldp	x20, x19, [sp, #0xa0]
00000000006a3c44	ldp	x22, x21, [sp, #0x90]
00000000006a3c48	ldp	x24, x23, [sp, #0x80]
00000000006a3c4c	ldp	x26, x25, [sp, #0x70]
00000000006a3c50	ldp	x28, x27, [sp, #0x60]
00000000006a3c54	add	sp, sp, #0xc0
00000000006a3c58	ret
00000000006a3c5c	mov	x19, x0
00000000006a3c60	add	x0, sp, #0x8
00000000006a3c64	bl	__ZN5ccSetD1Ev
00000000006a3c68	mov	x0, x19
00000000006a3c6c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekek::MakeBitmask(int) const`

- **符号原名**：`__ZNK7ccDekek11MakeBitmaskEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：116 行

```asm
00000000006a3f8c	stp	x24, x23, [sp, #-0x40]!
00000000006a3f90	stp	x22, x21, [sp, #0x10]
00000000006a3f94	stp	x20, x19, [sp, #0x20]
00000000006a3f98	stp	x29, x30, [sp, #0x30]
00000000006a3f9c	add	x29, sp, #0x30
00000000006a3fa0	mov	x20, x1
00000000006a3fa4	mov	x19, x0
00000000006a3fa8	ldr	x0, [x0, #0x8d0]
00000000006a3fac	ldr	x8, [x0]
00000000006a3fb0	ldr	x8, [x8, #0x190]
00000000006a3fb4	blr	x8
00000000006a3fb8	ldr	w22, [x0, #0x14]
00000000006a3fbc	ldr	x8, [x19, #0x8e8]
00000000006a3fc0	add	x0, x8, #0x70
00000000006a3fc4	mov	x1, x20
00000000006a3fc8	bl	__ZNK10ccSetArrayixEi
00000000006a3fcc	add	x1, x19, #0x408
00000000006a3fd0	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a3fd4	mov	x21, x0
00000000006a3fd8	ldr	x8, [x19, #0x8e8]
00000000006a3fdc	add	x0, x8, #0x70
00000000006a3fe0	mov	x1, x20
00000000006a3fe4	bl	__ZNK10ccSetArrayixEi
00000000006a3fe8	add	x1, x19, #0x3b0
00000000006a3fec	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a3ff0	add	w8, w0, w21
00000000006a3ff4	cmp	w21, #0x0
00000000006a3ff8	ccmp	w8, #0x2, #0x4, gt
00000000006a3ffc	cset	w8, gt
00000000006a4000	sub	w8, w21, w8
00000000006a4004	cmp	w8, #0x1
00000000006a4008	mov	w9, #0x3
00000000006a400c	csinc	w9, w9, wzr, gt
00000000006a4010	cmp	w8, #0x0
00000000006a4014	csel	w8, wzr, w9, eq
00000000006a4018	mov	w9, #0x4
00000000006a401c	mov	w10, #0xc
00000000006a4020	cmp	w0, #0x1
00000000006a4024	csel	w9, w10, w9, gt
00000000006a4028	cmp	w0, #0x0
00000000006a402c	csel	w9, wzr, w9, eq
00000000006a4030	orr	w23, w8, w9
00000000006a4034	ldr	x8, [x19, #0x8f0]
00000000006a4038	sxtw	x21, w20
00000000006a403c	ldr	x8, [x8, #0x38]
00000000006a4040	mov	w9, #0x38
00000000006a4044	smull	x9, w20, w9
00000000006a4048	ldr	w8, [x8, x9]
00000000006a404c	cmp	w8, #0x2
00000000006a4050	b.gt	0x6a406c
00000000006a4054	ldr	x8, [x19, #0x7b0]
00000000006a4058	ldr	w8, [x8, x21, lsl #2]
00000000006a405c	cmp	w8, #0x2
00000000006a4060	b.eq	0x6a4074
00000000006a4064	cmp	w8, #0x1
00000000006a4068	b.ne	0x6a407c
00000000006a406c	orr	w23, w23, #0x10
00000000006a4070	b	0x6a4094
00000000006a4074	orr	w23, w23, #0x20
00000000006a4078	b	0x6a4094
00000000006a407c	ldrb	w8, [x19, #0xc5]
00000000006a4080	tbz	w8, #0x4, 0x6a4094
00000000006a4084	ldr	w8, [x19, #0x3a8]
00000000006a4088	orr	w9, w23, #0x20
00000000006a408c	cmp	w8, #0x1
00000000006a4090	csel	w23, w9, w23, lt
00000000006a4094	ldr	w8, [x19, #0x3a4]
00000000006a4098	cbnz	w8, 0x6a40b4
00000000006a409c	ldr	w8, [x19, #0x778]
00000000006a40a0	tbnz	w8, #0x3, 0x6a40b0
00000000006a40a4	tbz	w8, #0x7, 0x6a40b4
00000000006a40a8	cmp	w22, #0x6
00000000006a40ac	b.ne	0x6a40b4
00000000006a40b0	orr	w23, w23, #0x4000
00000000006a40b4	add	x0, x19, #0x4b8
00000000006a40b8	mov	x1, x20
00000000006a40bc	bl	__ZNK5ccSet5IsMemEi
00000000006a40c0	cbz	w0, 0x6a40cc
00000000006a40c4	orr	w0, w23, #0x1000
00000000006a40c8	b	0x6a4124
00000000006a40cc	add	x0, x19, #0x460
00000000006a40d0	mov	x1, x20
00000000006a40d4	bl	__ZNK5ccSet5IsMemEi
00000000006a40d8	cbz	w0, 0x6a40e4
00000000006a40dc	orr	w0, w23, #0x800
00000000006a40e0	b	0x6a4124
00000000006a40e4	ldr	w8, [x19, #0x778]
00000000006a40e8	tbz	w8, #0x2, 0x6a40f4
00000000006a40ec	ldr	w9, [x19, #0x3a0]
00000000006a40f0	cbz	w9, 0x6a4100
00000000006a40f4	tbz	w8, #0x6, 0x6a4108
00000000006a40f8	cmp	w22, #0x6
00000000006a40fc	b.ne	0x6a4108
00000000006a4100	orr	w0, w23, #0x1800
00000000006a4104	b	0x6a4124
00000000006a4108	ldr	w8, [x19, #0x3a0]
00000000006a410c	orr	w9, w23, #0x1000
00000000006a4110	cmp	w8, #0x0
00000000006a4114	csel	w9, w23, w9, eq
00000000006a4118	orr	w10, w23, #0x800
00000000006a411c	cmp	w8, #0x1
00000000006a4120	csel	w0, w9, w10, lt
00000000006a4124	ldr	x8, [x19, #0x7b0]
00000000006a4128	ldr	w8, [x8, x21, lsl #2]
00000000006a412c	mov	w9, #0x5
00000000006a4130	tst	w8, w9
00000000006a4134	b.eq	0x6a4148
00000000006a4138	ldr	w8, [x19, #0x3a8]
00000000006a413c	orr	w9, w0, #0x20
00000000006a4140	cmp	w8, #0x1
00000000006a4144	csel	w0, w9, w0, lt
00000000006a4148	ldp	x29, x30, [sp, #0x30]
00000000006a414c	ldp	x20, x19, [sp, #0x20]
00000000006a4150	ldp	x22, x21, [sp, #0x10]
00000000006a4154	ldp	x24, x23, [sp], #0x40
00000000006a4158	ret
```

### `ccDekek::AddToPath(int&, int, int, ccSet&)`

- **符号原名**：`__ZN7ccDekek9AddToPathERiiiR5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：114 行

```asm
00000000006a2fd4	sub	sp, sp, #0xa0
00000000006a2fd8	stp	x24, x23, [sp, #0x60]
00000000006a2fdc	stp	x22, x21, [sp, #0x70]
00000000006a2fe0	stp	x20, x19, [sp, #0x80]
00000000006a2fe4	stp	x29, x30, [sp, #0x90]
00000000006a2fe8	add	x29, sp, #0x90
00000000006a2fec	mov	x23, x4
00000000006a2ff0	mov	x22, x3
00000000006a2ff4	mov	x24, x1
00000000006a2ff8	mov	x19, x0
00000000006a2ffc	ldr	x8, [x0, #0x8e8]
00000000006a3000	add	x0, x8, #0xa8
00000000006a3004	mov	x1, x2
00000000006a3008	bl	__ZNK10ccSetArrayixEi
00000000006a300c	mov	x20, x0
00000000006a3010	ldr	x8, [x19, #0x8e8]
00000000006a3014	add	x0, x8, #0xa8
00000000006a3018	mov	x1, x22
00000000006a301c	bl	__ZNK10ccSetArrayixEi
00000000006a3020	mov	x1, x0
00000000006a3024	add	x8, sp, #0x8
00000000006a3028	mov	x0, x20
00000000006a302c	bl	__ZNK5ccSetanERKS_
00000000006a3030	add	x0, sp, #0x8
00000000006a3034	mov	w1, #-0x1
00000000006a3038	bl	__ZNK5ccSet7NextMemEi
00000000006a303c	mov	x21, x0
00000000006a3040	add	x0, sp, #0x8
00000000006a3044	bl	__ZN5ccSetD1Ev
00000000006a3048	ldr	x8, [x19, #0x8f0]
00000000006a304c	ldr	x0, [x8, #0x18]
00000000006a3050	ldr	x8, [x0]
00000000006a3054	ldr	x8, [x8, #0x1a8]
00000000006a3058	mov	x1, x22
00000000006a305c	blr	x8
00000000006a3060	ldr	w20, [x0, #0x14]
00000000006a3064	cmp	w20, w21
00000000006a3068	b.ne	0x6a3070
00000000006a306c	ldr	w20, [x0, #0x18]
00000000006a3070	ldrsw	x8, [x24]
00000000006a3074	ldr	x9, [x19, #0x180]
00000000006a3078	str	w21, [x9, x8, lsl #2]
00000000006a307c	ldrsw	x8, [x24]
00000000006a3080	ldr	x9, [x19, #0x198]
00000000006a3084	str	w22, [x9, x8, lsl #2]
00000000006a3088	ldrsw	x8, [x24]
00000000006a308c	ldr	x9, [x19, #0x8b8]
00000000006a3090	str	w20, [x9, x8, lsl #2]
00000000006a3094	ldr	w8, [x24]
00000000006a3098	add	w8, w8, #0x1
00000000006a309c	str	w8, [x24]
00000000006a30a0	mov	x0, x23
00000000006a30a4	mov	x1, x21
00000000006a30a8	mov	w2, #0x0
00000000006a30ac	bl	__ZN5ccSet6SetMemEib
00000000006a30b0	mov	x0, x23
00000000006a30b4	mov	x1, x20
00000000006a30b8	mov	w2, #0x1
00000000006a30bc	bl	__ZN5ccSet6SetMemEib
00000000006a30c0	add	x23, x19, #0x58
00000000006a30c4	mov	x0, x23
00000000006a30c8	mov	x1, x22
00000000006a30cc	mov	w2, #0x1
00000000006a30d0	bl	__ZN5ccSet6SetMemEib
00000000006a30d4	ldr	x8, [x19, #0x8e8]
00000000006a30d8	add	x0, x8, #0x70
00000000006a30dc	mov	x1, x21
00000000006a30e0	bl	__ZNK10ccSetArrayixEi
00000000006a30e4	add	x22, x19, #0x1c8
00000000006a30e8	add	x8, sp, #0x8
00000000006a30ec	mov	x1, x22
00000000006a30f0	bl	__ZNK5ccSetanERKS_
00000000006a30f4	add	x1, sp, #0x8
00000000006a30f8	mov	x0, x23
00000000006a30fc	bl	__ZNK5ccSet8ContainsERKS_
00000000006a3100	mov	x24, x0
00000000006a3104	add	x0, sp, #0x8
00000000006a3108	bl	__ZN5ccSetD1Ev
00000000006a310c	cbz	w24, 0x6a3120
00000000006a3110	mov	x0, x19
00000000006a3114	mov	x1, x21
00000000006a3118	mov	w2, #0x1
00000000006a311c	bl	__ZN5ccSet6SetMemEib
00000000006a3120	ldr	x8, [x19, #0x8e8]
00000000006a3124	add	x0, x8, #0x70
00000000006a3128	mov	x1, x20
00000000006a312c	bl	__ZNK10ccSetArrayixEi
00000000006a3130	add	x8, sp, #0x8
00000000006a3134	mov	x1, x22
00000000006a3138	bl	__ZNK5ccSetanERKS_
00000000006a313c	add	x1, sp, #0x8
00000000006a3140	mov	x0, x23
00000000006a3144	bl	__ZNK5ccSet8ContainsERKS_
00000000006a3148	mov	x21, x0
00000000006a314c	add	x0, sp, #0x8
00000000006a3150	bl	__ZN5ccSetD1Ev
00000000006a3154	cbz	w21, 0x6a3168
00000000006a3158	mov	x0, x19
00000000006a315c	mov	x1, x20
00000000006a3160	mov	w2, #0x1
00000000006a3164	bl	__ZN5ccSet6SetMemEib
00000000006a3168	ldp	x29, x30, [sp, #0x90]
00000000006a316c	ldp	x20, x19, [sp, #0x80]
00000000006a3170	ldp	x22, x21, [sp, #0x70]
00000000006a3174	ldp	x24, x23, [sp, #0x60]
00000000006a3178	add	sp, sp, #0xa0
00000000006a317c	ret
00000000006a3180	b	0x6a3188
00000000006a3184	b	0x6a3188
00000000006a3188	mov	x19, x0
00000000006a318c	add	x0, sp, #0x8
00000000006a3190	bl	__ZN5ccSetD1Ev
00000000006a3194	mov	x0, x19
00000000006a3198	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekek::BestBondFrom(ccSet const&)`

- **符号原名**：`__ZN7ccDekek12BestBondFromERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：104 行

```asm
00000000006a2e34	sub	sp, sp, #0x1f0
00000000006a2e38	stp	x28, x27, [sp, #0x1c0]
00000000006a2e3c	stp	x20, x19, [sp, #0x1d0]
00000000006a2e40	stp	x29, x30, [sp, #0x1e0]
00000000006a2e44	add	x29, sp, #0x1e0
00000000006a2e48	mov	x19, x1
00000000006a2e4c	mov	x20, x0
00000000006a2e50	add	x1, x0, #0x2d0
00000000006a2e54	sub	x8, x29, #0x78
00000000006a2e58	mov	x0, x19
00000000006a2e5c	bl	__ZNK5ccSetanERKS_
00000000006a2e60	ldur	w8, [x29, #-0x28]
00000000006a2e64	cmn	w8, #0x1
00000000006a2e68	b.eq	0x6a2e80
00000000006a2e6c	sub	x0, x29, #0x78
00000000006a2e70	mov	w1, #-0x1
00000000006a2e74	bl	__ZNK5ccSet7NextMemEi
00000000006a2e78	mov	x19, x0
00000000006a2e7c	b	0x6a2f40
00000000006a2e80	add	x0, x20, #0x220
00000000006a2e84	add	x1, x20, #0x328
00000000006a2e88	add	x8, sp, #0x60
00000000006a2e8c	bl	__ZNK5ccSetmiERKS_
00000000006a2e90	add	x8, sp, #0xb8
00000000006a2e94	add	x0, sp, #0x60
00000000006a2e98	mov	x1, x20
00000000006a2e9c	bl	__ZNK5ccSetmiERKS_
00000000006a2ea0	ldr	x0, [x20, #0x8e8]
00000000006a2ea4	add	x8, sp, #0x8
00000000006a2ea8	mov	x1, x19
00000000006a2eac	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
00000000006a2eb0	sub	x8, x29, #0xd0
00000000006a2eb4	add	x0, sp, #0xb8
00000000006a2eb8	add	x1, sp, #0x8
00000000006a2ebc	bl	__ZNK5ccSetanERKS_
00000000006a2ec0	add	x0, sp, #0x8
00000000006a2ec4	bl	__ZN5ccSetD1Ev
00000000006a2ec8	add	x0, sp, #0xb8
00000000006a2ecc	bl	__ZN5ccSetD1Ev
00000000006a2ed0	add	x0, sp, #0x60
00000000006a2ed4	bl	__ZN5ccSetD1Ev
00000000006a2ed8	ldur	w8, [x29, #-0x80]
00000000006a2edc	cmn	w8, #0x1
00000000006a2ee0	b.eq	0x6a2f28
00000000006a2ee4	ldr	x0, [x20, #0x8e8]
00000000006a2ee8	add	x8, sp, #0x60
00000000006a2eec	sub	x1, x29, #0xd0
00000000006a2ef0	bl	__ZNK5ccAlf8Alpha_ABERK5ccSet
00000000006a2ef4	add	x8, sp, #0xb8
00000000006a2ef8	add	x1, sp, #0x60
00000000006a2efc	mov	x0, x19
00000000006a2f00	bl	__ZNK5ccSetanERKS_
00000000006a2f04	add	x0, sp, #0x60
00000000006a2f08	bl	__ZN5ccSetD1Ev
00000000006a2f0c	add	x0, sp, #0xb8
00000000006a2f10	mov	w1, #-0x1
00000000006a2f14	bl	__ZNK5ccSet7NextMemEi
00000000006a2f18	mov	x19, x0
00000000006a2f1c	add	x0, sp, #0xb8
00000000006a2f20	bl	__ZN5ccSetD1Ev
00000000006a2f24	b	0x6a2f38
00000000006a2f28	mov	x0, x19
00000000006a2f2c	mov	w1, #-0x1
00000000006a2f30	bl	__ZNK5ccSet7NextMemEi
00000000006a2f34	mov	x19, x0
00000000006a2f38	sub	x0, x29, #0xd0
00000000006a2f3c	bl	__ZN5ccSetD1Ev
00000000006a2f40	sub	x0, x29, #0x78
00000000006a2f44	bl	__ZN5ccSetD1Ev
00000000006a2f48	mov	x0, x19
00000000006a2f4c	ldp	x29, x30, [sp, #0x1e0]
00000000006a2f50	ldp	x20, x19, [sp, #0x1d0]
00000000006a2f54	ldp	x28, x27, [sp, #0x1c0]
00000000006a2f58	add	sp, sp, #0x1f0
00000000006a2f5c	ret
00000000006a2f60	b	0x6a2f80
00000000006a2f64	mov	x19, x0
00000000006a2f68	add	x0, sp, #0xb8
00000000006a2f6c	b	0x6a2f78
00000000006a2f70	mov	x19, x0
00000000006a2f74	add	x0, sp, #0x60
00000000006a2f78	bl	__ZN5ccSetD1Ev
00000000006a2f7c	b	0x6a2f84
00000000006a2f80	mov	x19, x0
00000000006a2f84	sub	x0, x29, #0xd0
00000000006a2f88	b	0x6a2fb4
00000000006a2f8c	mov	x19, x0
00000000006a2f90	add	x0, sp, #0x8
00000000006a2f94	bl	__ZN5ccSetD1Ev
00000000006a2f98	b	0x6a2fa0
00000000006a2f9c	mov	x19, x0
00000000006a2fa0	add	x0, sp, #0xb8
00000000006a2fa4	bl	__ZN5ccSetD1Ev
00000000006a2fa8	b	0x6a2fb0
00000000006a2fac	mov	x19, x0
00000000006a2fb0	add	x0, sp, #0x60
00000000006a2fb4	bl	__ZN5ccSetD1Ev
00000000006a2fb8	b	0x6a2fc4
00000000006a2fbc	b	0x6a2fc0
00000000006a2fc0	mov	x19, x0
00000000006a2fc4	sub	x0, x29, #0x78
00000000006a2fc8	bl	__ZN5ccSetD1Ev
00000000006a2fcc	mov	x0, x19
00000000006a2fd0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekek::~ccDekek()`

- **符号原名**：`__ZN7ccDekekD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：96 行

```asm
000000000069fc34	stp	x20, x19, [sp, #-0x20]!
000000000069fc38	stp	x29, x30, [sp, #0x10]
000000000069fc3c	add	x29, sp, #0x10
000000000069fc40	mov	x19, x0
000000000069fc44	ldr	x0, [x0, #0x8b8]
000000000069fc48	cbz	x0, 0x69fc54
000000000069fc4c	str	x0, [x19, #0x8c0]
000000000069fc50	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069fc54	add	x0, x19, #0x860
000000000069fc58	bl	__ZN5ccSetD1Ev
000000000069fc5c	ldr	x0, [x19, #0x848]
000000000069fc60	cbz	x0, 0x69fc68
000000000069fc64	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069fc68	ldr	x0, [x19, #0x830]
000000000069fc6c	cbz	x0, 0x69fc78
000000000069fc70	str	x0, [x19, #0x838]
000000000069fc74	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069fc78	add	x0, x19, #0x810
000000000069fc7c	ldr	x1, [x19, #0x818]
000000000069fc80	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000069fc84	add	x0, x19, #0x7d0
000000000069fc88	bl	__ZN10ccSetArrayD1Ev
000000000069fc8c	ldr	x0, [x19, #0x7b0]
000000000069fc90	cbz	x0, 0x69fc9c
000000000069fc94	str	x0, [x19, #0x7b8]
000000000069fc98	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069fc9c	ldr	x0, [x19, #0x798]
000000000069fca0	cbz	x0, 0x69fcac
000000000069fca4	str	x0, [x19, #0x7a0]
000000000069fca8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069fcac	ldr	x0, [x19, #0x780]
000000000069fcb0	cbz	x0, 0x69fcbc
000000000069fcb4	str	x0, [x19, #0x788]
000000000069fcb8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069fcbc	ldr	x0, [x19, #0x760]
000000000069fcc0	cbz	x0, 0x69fccc
000000000069fcc4	str	x0, [x19, #0x768]
000000000069fcc8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069fccc	add	x0, x19, #0x700
000000000069fcd0	bl	__ZN5ccSetD1Ev
000000000069fcd4	add	x0, x19, #0x6a8
000000000069fcd8	bl	__ZN5ccSetD1Ev
000000000069fcdc	add	x0, x19, #0x650
000000000069fce0	bl	__ZN5ccSetD1Ev
000000000069fce4	add	x0, x19, #0x5f8
000000000069fce8	bl	__ZN5ccSetD1Ev
000000000069fcec	add	x0, x19, #0x5a0
000000000069fcf0	bl	__ZN5ccSetD1Ev
000000000069fcf4	ldr	x0, [x19, #0x570]
000000000069fcf8	cbz	x0, 0x69fd04
000000000069fcfc	str	x0, [x19, #0x578]
000000000069fd00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069fd04	add	x0, x19, #0x510
000000000069fd08	bl	__ZN5ccSetD1Ev
000000000069fd0c	add	x0, x19, #0x4b8
000000000069fd10	bl	__ZN5ccSetD1Ev
000000000069fd14	add	x0, x19, #0x460
000000000069fd18	bl	__ZN5ccSetD1Ev
000000000069fd1c	add	x0, x19, #0x408
000000000069fd20	bl	__ZN5ccSetD1Ev
000000000069fd24	add	x0, x19, #0x3b0
000000000069fd28	bl	__ZN5ccSetD1Ev
000000000069fd2c	add	x0, x19, #0x380
000000000069fd30	bl	__ZN10StateQueueD2Ev
000000000069fd34	add	x0, x19, #0x328
000000000069fd38	bl	__ZN5ccSetD1Ev
000000000069fd3c	add	x0, x19, #0x2d0
000000000069fd40	bl	__ZN5ccSetD1Ev
000000000069fd44	add	x0, x19, #0x278
000000000069fd48	bl	__ZN5ccSetD1Ev
000000000069fd4c	add	x0, x19, #0x220
000000000069fd50	bl	__ZN5ccSetD1Ev
000000000069fd54	add	x0, x19, #0x1c8
000000000069fd58	bl	__ZN5ccSetD1Ev
000000000069fd5c	ldr	x0, [x19, #0x1b0]
000000000069fd60	cbz	x0, 0x69fd6c
000000000069fd64	str	x0, [x19, #0x1b8]
000000000069fd68	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069fd6c	ldr	x0, [x19, #0x198]
000000000069fd70	cbz	x0, 0x69fd7c
000000000069fd74	str	x0, [x19, #0x1a0]
000000000069fd78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069fd7c	ldr	x0, [x19, #0x180]
000000000069fd80	cbz	x0, 0x69fd8c
000000000069fd84	str	x0, [x19, #0x188]
000000000069fd88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069fd8c	add	x0, x19, #0x120
000000000069fd90	bl	__ZN5ccSetD1Ev
000000000069fd94	add	x0, x19, #0xc8
000000000069fd98	bl	__ZN5ccSetD1Ev
000000000069fd9c	add	x0, x19, #0x58
000000000069fda0	bl	__ZN5ccSetD1Ev
000000000069fda4	mov	x0, x19
000000000069fda8	ldp	x29, x30, [sp, #0x10]
000000000069fdac	ldp	x20, x19, [sp], #0x20
000000000069fdb0	b	__ZN5ccSetD1Ev
```

### `ccDekek::CountElectronsInRing(ccSet const&, bool*) const`

- **符号原名**：`__ZNK7ccDekek20CountElectronsInRingERK5ccSetPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：81 行

```asm
00000000006a5160	stp	x28, x27, [sp, #-0x60]!
00000000006a5164	stp	x26, x25, [sp, #0x10]
00000000006a5168	stp	x24, x23, [sp, #0x20]
00000000006a516c	stp	x22, x21, [sp, #0x30]
00000000006a5170	stp	x20, x19, [sp, #0x40]
00000000006a5174	stp	x29, x30, [sp, #0x50]
00000000006a5178	add	x29, sp, #0x50
00000000006a517c	mov	x19, x2
00000000006a5180	mov	x20, x1
00000000006a5184	mov	x21, x0
00000000006a5188	mov	x0, x1
00000000006a518c	mov	w1, #-0x1
00000000006a5190	bl	__ZNK5ccSet7NextMemEi
00000000006a5194	cmn	w0, #0x1
00000000006a5198	b.eq	0x6a5284
00000000006a519c	mov	x22, x0
00000000006a51a0	mov	w23, #0x0
00000000006a51a4	adrp	x24, 843 ; 0x9f0000
00000000006a51a8	mov	w25, #0x1
00000000006a51ac	ldr	x8, [x21, #0x570]
00000000006a51b0	ldrsw	x28, [x8, w22, sxtw #2]
00000000006a51b4	ldr	x27, [x24, #0xcb8]
00000000006a51b8	add	x26, x27, x28, lsl #5
00000000006a51bc	cbz	x19, 0x6a521c
00000000006a51c0	ldp	w8, w9, [x26, #0xc]
00000000006a51c4	cmp	w8, #0x2
00000000006a51c8	ccmp	w9, #0x2, #0x0, eq
00000000006a51cc	b.ne	0x6a521c
00000000006a51d0	ldr	x0, [x21, #0x8d0]
00000000006a51d4	ldr	x8, [x0]
00000000006a51d8	ldr	x8, [x8, #0x190]
00000000006a51dc	mov	x1, x22
00000000006a51e0	blr	x8
00000000006a51e4	ldr	w8, [x0, #0x14]
00000000006a51e8	add	x9, x27, x28, lsl #5
00000000006a51ec	ldr	w9, [x9, #0x4]
00000000006a51f0	sub	w8, w8, w9
00000000006a51f4	sub	w9, w8, #0x22
00000000006a51f8	cmp	w9, #0x32
00000000006a51fc	lsl	x9, x25, x9
00000000006a5200	mov	x10, #0x4000000040000
00000000006a5204	movk	x10, #0x1
00000000006a5208	and	x9, x9, x10
00000000006a520c	ccmp	x9, #0x0, #0x4, ls
00000000006a5210	ccmp	w8, #0x10, #0x4, eq
00000000006a5214	b.ne	0x6a521c
00000000006a5218	strb	w25, [x19]
00000000006a521c	ldr	w8, [x26, #0x18]
00000000006a5220	cbnz	w8, 0x6a5260
00000000006a5224	ldr	w9, [x26]
00000000006a5228	add	x10, x27, x28, lsl #5
00000000006a522c	ldr	w10, [x10, #0x4]
00000000006a5230	sub	w9, w9, w10
00000000006a5234	mov	w0, #-0x1
00000000006a5238	cmp	w9, #0x32
00000000006a523c	lsl	x10, x25, x9
00000000006a5240	mov	x11, #0x4040
00000000006a5244	movk	x11, #0x1, lsl #32
00000000006a5248	movk	x11, #0x4, lsl #48
00000000006a524c	and	x10, x10, x11
00000000006a5250	ccmp	x10, #0x0, #0x4, ls
00000000006a5254	b.ne	0x6a5288
00000000006a5258	cmp	w9, #0x52
00000000006a525c	b.eq	0x6a5288
00000000006a5260	add	w23, w8, w23
00000000006a5264	mov	x0, x20
00000000006a5268	mov	x1, x22
00000000006a526c	bl	__ZNK5ccSet7NextMemEi
00000000006a5270	mov	x22, x0
00000000006a5274	mov	x0, x23
00000000006a5278	cmn	w22, #0x1
00000000006a527c	b.ne	0x6a51ac
00000000006a5280	b	0x6a5288
00000000006a5284	mov	w0, #0x0
00000000006a5288	ldp	x29, x30, [sp, #0x50]
00000000006a528c	ldp	x20, x19, [sp, #0x40]
00000000006a5290	ldp	x22, x21, [sp, #0x30]
00000000006a5294	ldp	x24, x23, [sp, #0x20]
00000000006a5298	ldp	x26, x25, [sp, #0x10]
00000000006a529c	ldp	x28, x27, [sp], #0x60
00000000006a52a0	ret
```

### `ccDekek::TryEverything()`

- **符号原名**：`__ZN7ccDekek13TryEverythingEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000006a2208	stp	x20, x19, [sp, #-0x20]!
00000000006a220c	stp	x29, x30, [sp, #0x10]
00000000006a2210	add	x29, sp, #0x10
00000000006a2214	mov	x19, x0
00000000006a2218	add	x0, x0, #0x220
00000000006a221c	ldr	x8, [x19, #0x8d8]
00000000006a2220	add	x1, x8, #0x6b0
00000000006a2224	bl	__ZNK5ccSet10IntersectsERKS_
00000000006a2228	ldr	w20, [x19, #0xc4]
00000000006a222c	tbz	w0, #0x0, 0x6a2264
00000000006a2230	mov	w8, #-0x1
00000000006a2234	str	w8, [x19, #0x828]
00000000006a2238	mov	x0, x19
00000000006a223c	mov	w1, #0xcc
00000000006a2240	bl	__ZN7ccDekek10TryOneModeEi
00000000006a2244	tbnz	w0, #0x0, 0x6a2330
00000000006a2248	ldr	w8, [x19, #0x808]
00000000006a224c	cbz	w8, 0x6a2254
00000000006a2250	tbz	w20, #0x6, 0x6a2274
00000000006a2254	ldr	w8, [x19, #0x80c]
00000000006a2258	cbz	w8, 0x6a2284
00000000006a225c	tbz	w20, #0x7, 0x6a2274
00000000006a2260	b	0x6a2284
00000000006a2264	and	w20, w20, #0xffffff3f
00000000006a2268	str	w20, [x19, #0xc4]
00000000006a226c	mov	w8, #-0x1
00000000006a2270	str	w8, [x19, #0x828]
00000000006a2274	mov	x0, x19
00000000006a2278	mov	w1, #0xc
00000000006a227c	bl	__ZN7ccDekek10TryOneModeEi
00000000006a2280	tbnz	w0, #0x0, 0x6a2330
00000000006a2284	mov	w8, #0xc
00000000006a2288	bics	wzr, w8, w20
00000000006a228c	b.eq	0x6a22a0
00000000006a2290	mov	x0, x19
00000000006a2294	mov	w1, #0x0
00000000006a2298	bl	__ZN7ccDekek10TryOneModeEi
00000000006a229c	tbnz	w0, #0x0, 0x6a2330
00000000006a22a0	ldr	w8, [x19, #0x758]
00000000006a22a4	mov	w9, #-0x270f
00000000006a22a8	cmp	w8, w9
00000000006a22ac	b.lt	0x6a2340
00000000006a22b0	add	x8, x19, #0x588
00000000006a22b4	add	x9, x19, #0x398
00000000006a22b8	ldr	w10, [x19, #0x598]
00000000006a22bc	str	w10, [x19, #0x3a8]
00000000006a22c0	ldr	q0, [x8]
00000000006a22c4	str	q0, [x9]
00000000006a22c8	add	x0, x19, #0x3b0
00000000006a22cc	add	x1, x19, #0x5a0
00000000006a22d0	bl	__ZN5ccSetaSERKS_
00000000006a22d4	add	x0, x19, #0x408
00000000006a22d8	add	x1, x19, #0x5f8
00000000006a22dc	bl	__ZN5ccSetaSERKS_
00000000006a22e0	add	x0, x19, #0x460
00000000006a22e4	add	x1, x19, #0x650
00000000006a22e8	bl	__ZN5ccSetaSERKS_
00000000006a22ec	add	x0, x19, #0x4b8
00000000006a22f0	add	x1, x19, #0x6a8
00000000006a22f4	bl	__ZN5ccSetaSERKS_
00000000006a22f8	add	x0, x19, #0x510
00000000006a22fc	add	x1, x19, #0x700
00000000006a2300	bl	__ZN5ccSetaSERKS_
00000000006a2304	ldr	w8, [x19, #0x758]
00000000006a2308	str	w8, [x19, #0x568]
00000000006a230c	add	x0, x19, #0x570
00000000006a2310	ldr	x1, [x19, #0x760]
00000000006a2314	ldr	x2, [x19, #0x768]
00000000006a2318	sub	x8, x2, x1
00000000006a231c	asr	x3, x8, #2
00000000006a2320	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000006a2324	mov	w8, #0x6980
00000000006a2328	movk	w8, #0xff67, lsl #16
00000000006a232c	str	w8, [x19, #0x758]
00000000006a2330	mov	w0, #0x1
00000000006a2334	ldp	x29, x30, [sp, #0x10]
00000000006a2338	ldp	x20, x19, [sp], #0x20
00000000006a233c	ret
00000000006a2340	mov	w0, #0x0
00000000006a2344	b	0x6a2334
```

### `ccDekek::BuildAnswer(ccMolecule&, State&)`

- **符号原名**：`__ZN7ccDekek11BuildAnswerER10ccMoleculeR5State`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
00000000006a2cf8	stp	x28, x27, [sp, #-0x60]!
00000000006a2cfc	stp	x26, x25, [sp, #0x10]
00000000006a2d00	stp	x24, x23, [sp, #0x20]
00000000006a2d04	stp	x22, x21, [sp, #0x30]
00000000006a2d08	stp	x20, x19, [sp, #0x40]
00000000006a2d0c	stp	x29, x30, [sp, #0x50]
00000000006a2d10	add	x29, sp, #0x50
00000000006a2d14	mov	x20, x2
00000000006a2d18	mov	x19, x1
00000000006a2d1c	mov	x21, x0
00000000006a2d20	add	x22, x0, #0x220
00000000006a2d24	mov	x0, x22
00000000006a2d28	mov	w1, #-0x1
00000000006a2d2c	bl	__ZNK5ccSet7NextMemEi
00000000006a2d30	cmn	w0, #0x1
00000000006a2d34	b.eq	0x6a2db0
00000000006a2d38	mov	x23, x0
00000000006a2d3c	add	x24, x20, #0x178
00000000006a2d40	add	x25, x20, #0x120
00000000006a2d44	add	x26, x20, #0xc8
00000000006a2d48	mov	x0, x24
00000000006a2d4c	mov	x1, x23
00000000006a2d50	bl	__ZNK5ccSet5IsMemEi
00000000006a2d54	mov	x27, x0
00000000006a2d58	mov	x0, x25
00000000006a2d5c	mov	x1, x23
00000000006a2d60	bl	__ZNK5ccSet5IsMemEi
00000000006a2d64	tbz	w0, #0x0, 0x6a2d70
00000000006a2d68	mov	w28, #-0x1
00000000006a2d6c	b	0x6a2d80
00000000006a2d70	mov	x0, x26
00000000006a2d74	mov	x1, x23
00000000006a2d78	bl	__ZNK5ccSet5IsMemEi
00000000006a2d7c	mov	x28, x0
00000000006a2d80	ldr	x8, [x19]
00000000006a2d84	ldr	x8, [x8, #0x190]
00000000006a2d88	mov	x0, x19
00000000006a2d8c	mov	x1, x23
00000000006a2d90	blr	x8
00000000006a2d94	stp	w28, w27, [x0, #0x30]
00000000006a2d98	mov	x0, x22
00000000006a2d9c	mov	x1, x23
00000000006a2da0	bl	__ZNK5ccSet7NextMemEi
00000000006a2da4	mov	x23, x0
00000000006a2da8	cmn	w0, #0x1
00000000006a2dac	b.ne	0x6a2d48
00000000006a2db0	add	x21, x21, #0x1c8
00000000006a2db4	mov	x0, x21
00000000006a2db8	mov	w1, #-0x1
00000000006a2dbc	bl	__ZNK5ccSet7NextMemEi
00000000006a2dc0	cmn	w0, #0x1
00000000006a2dc4	b.eq	0x6a2e18
00000000006a2dc8	mov	x22, x0
00000000006a2dcc	add	x20, x20, #0x18
00000000006a2dd0	mov	w23, #0x1
00000000006a2dd4	mov	x0, x20
00000000006a2dd8	mov	x1, x22
00000000006a2ddc	bl	__ZNK5ccSet5IsMemEi
00000000006a2de0	cmp	w0, #0x0
00000000006a2de4	cinc	w24, w23, ne
00000000006a2de8	ldr	x8, [x19]
00000000006a2dec	ldr	x8, [x8, #0x1a0]
00000000006a2df0	mov	x0, x19
00000000006a2df4	mov	x1, x22
00000000006a2df8	blr	x8
00000000006a2dfc	str	w24, [x0, #0x1c]
00000000006a2e00	mov	x0, x21
00000000006a2e04	mov	x1, x22
00000000006a2e08	bl	__ZNK5ccSet7NextMemEi
00000000006a2e0c	mov	x22, x0
00000000006a2e10	cmn	w0, #0x1
00000000006a2e14	b.ne	0x6a2dd4
00000000006a2e18	ldp	x29, x30, [sp, #0x50]
00000000006a2e1c	ldp	x20, x19, [sp, #0x40]
00000000006a2e20	ldp	x22, x21, [sp, #0x30]
00000000006a2e24	ldp	x24, x23, [sp, #0x20]
00000000006a2e28	ldp	x26, x25, [sp, #0x10]
00000000006a2e2c	ldp	x28, x27, [sp], #0x60
00000000006a2e30	ret
```

### `ccDekek::Score_Charge() const`

- **符号原名**：`__ZNK7ccDekek12Score_ChargeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
00000000006a4de4	sub	sp, sp, #0x100
00000000006a4de8	stp	x26, x25, [sp, #0xb0]
00000000006a4dec	stp	x24, x23, [sp, #0xc0]
00000000006a4df0	stp	x22, x21, [sp, #0xd0]
00000000006a4df4	stp	x20, x19, [sp, #0xe0]
00000000006a4df8	stp	x29, x30, [sp, #0xf0]
00000000006a4dfc	add	x29, sp, #0xf0
00000000006a4e00	mov	x22, x0
00000000006a4e04	add	x21, x0, #0x460
00000000006a4e08	ldr	w19, [x0, #0x4b4]
00000000006a4e0c	tbz	w19, #0x1f, 0x6a4e20
00000000006a4e10	mov	x0, x21
00000000006a4e14	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006a4e18	mov	x19, x0
00000000006a4e1c	str	w0, [x22, #0x4b4]
00000000006a4e20	add	x24, x22, #0x4b8
00000000006a4e24	ldr	w20, [x22, #0x50c]
00000000006a4e28	tbz	w20, #0x1f, 0x6a4e3c
00000000006a4e2c	mov	x0, x24
00000000006a4e30	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006a4e34	mov	x20, x0
00000000006a4e38	str	w0, [x22, #0x50c]
00000000006a4e3c	ldr	w25, [x22, #0x808]
00000000006a4e40	ldr	x8, [x22, #0x8d8]
00000000006a4e44	add	x23, x8, #0x658
00000000006a4e48	add	x8, sp, #0x58
00000000006a4e4c	mov	x0, x24
00000000006a4e50	mov	x1, x21
00000000006a4e54	bl	__ZNK5ccSetorERKS_
00000000006a4e58	add	x1, sp, #0x58
00000000006a4e5c	mov	x0, x23
00000000006a4e60	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a4e64	mov	x23, x0
00000000006a4e68	add	x0, sp, #0x58
00000000006a4e6c	bl	__ZN5ccSetD1Ev
00000000006a4e70	ldr	x22, [x22, #0x8d8]
00000000006a4e74	mov	x8, sp
00000000006a4e78	mov	x0, x24
00000000006a4e7c	mov	x1, x21
00000000006a4e80	bl	__ZNK5ccSetorERKS_
00000000006a4e84	add	x8, sp, #0x58
00000000006a4e88	mov	x0, sp
00000000006a4e8c	bl	__ZNK5ccSetcoEv
00000000006a4e90	add	x0, x22, #0x6b0
00000000006a4e94	add	x1, sp, #0x58
00000000006a4e98	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a4e9c	mov	x21, x0
00000000006a4ea0	cmp	w25, #0x0
00000000006a4ea4	cneg	w8, w25, mi
00000000006a4ea8	add	w9, w20, w19
00000000006a4eac	sub	w8, w8, w9
00000000006a4eb0	lsl	w19, w8, #3
00000000006a4eb4	add	x0, sp, #0x58
00000000006a4eb8	bl	__ZN5ccSetD1Ev
00000000006a4ebc	mov	x0, sp
00000000006a4ec0	bl	__ZN5ccSetD1Ev
00000000006a4ec4	sub	w8, w23, w21
00000000006a4ec8	cmp	w8, #0x0
00000000006a4ecc	csel	w8, w8, wzr, gt
00000000006a4ed0	sub	w0, w19, w8
00000000006a4ed4	ldp	x29, x30, [sp, #0xf0]
00000000006a4ed8	ldp	x20, x19, [sp, #0xe0]
00000000006a4edc	ldp	x22, x21, [sp, #0xd0]
00000000006a4ee0	ldp	x24, x23, [sp, #0xc0]
00000000006a4ee4	ldp	x26, x25, [sp, #0xb0]
00000000006a4ee8	add	sp, sp, #0x100
00000000006a4eec	ret
00000000006a4ef0	mov	x19, x0
00000000006a4ef4	add	x0, sp, #0x58
00000000006a4ef8	bl	__ZN5ccSetD1Ev
00000000006a4efc	b	0x6a4f04
00000000006a4f00	mov	x19, x0
00000000006a4f04	mov	x0, sp
00000000006a4f08	b	0x6a4f14
00000000006a4f0c	mov	x19, x0
00000000006a4f10	add	x0, sp, #0x58
00000000006a4f14	bl	__ZN5ccSetD1Ev
00000000006a4f18	mov	x0, x19
00000000006a4f1c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekek::UnapplyESVD(int, int)`

- **符号原名**：`__ZN7ccDekek11UnapplyESVDEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000006a4988	sub	sp, sp, #0x50
00000000006a498c	stp	x24, x23, [sp, #0x10]
00000000006a4990	stp	x22, x21, [sp, #0x20]
00000000006a4994	stp	x20, x19, [sp, #0x30]
00000000006a4998	stp	x29, x30, [sp, #0x40]
00000000006a499c	add	x29, sp, #0x40
00000000006a49a0	mov	x21, x2
00000000006a49a4	mov	x20, x1
00000000006a49a8	mov	x19, x0
00000000006a49ac	adrp	x0, 844 ; 0x9f0000
00000000006a49b0	add	x0, x0, #0xc38
00000000006a49b4	str	x0, [sp, #0x8]
00000000006a49b8	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000006a49bc	sxtw	x21, w21
00000000006a49c0	adrp	x8, 844 ; 0x9f0000
00000000006a49c4	ldr	x22, [x8, #0xcb8]
00000000006a49c8	add	x23, x22, x21, lsl #5
00000000006a49cc	ldr	w8, [x23, #0x4]!
00000000006a49d0	ldr	w9, [x19, #0x3a0]
00000000006a49d4	add	w9, w9, w8
00000000006a49d8	str	w9, [x19, #0x3a0]
00000000006a49dc	ldr	w9, [x23, #0x4]
00000000006a49e0	cbz	w9, 0x6a4a08
00000000006a49e4	ldr	w8, [x19, #0x3a4]
00000000006a49e8	mov	w9, #0x1
00000000006a49ec	sub	w8, w9, w8
00000000006a49f0	str	w8, [x19, #0x3a4]
00000000006a49f4	add	x0, x19, #0x510
00000000006a49f8	mov	x1, x20
00000000006a49fc	mov	w2, #0x0
00000000006a4a00	bl	__ZN5ccSet6SetMemEib
00000000006a4a04	ldr	w8, [x23]
00000000006a4a08	cmp	w8, #0x1
00000000006a4a0c	b.ne	0x6a4a24
00000000006a4a10	add	x0, x19, #0x460
00000000006a4a14	mov	x1, x20
00000000006a4a18	mov	w2, #0x0
00000000006a4a1c	bl	__ZN5ccSet6SetMemEib
00000000006a4a20	ldr	w8, [x23]
00000000006a4a24	cmn	w8, #0x1
00000000006a4a28	b.ne	0x6a4a3c
00000000006a4a2c	add	x0, x19, #0x4b8
00000000006a4a30	mov	x1, x20
00000000006a4a34	mov	w2, #0x0
00000000006a4a38	bl	__ZN5ccSet6SetMemEib
00000000006a4a3c	add	x8, x22, x21, lsl #5
00000000006a4a40	ldr	w8, [x8, #0x14]
00000000006a4a44	cbz	w8, 0x6a4a70
00000000006a4a48	sxtw	x8, w20
00000000006a4a4c	ldr	x9, [x19, #0x7b0]
00000000006a4a50	ldr	w9, [x9, w20, sxtw #2]
00000000006a4a54	mov	w10, #0x5
00000000006a4a58	tst	w9, w10
00000000006a4a5c	b.eq	0x6a4a74
00000000006a4a60	ldr	w9, [x19, #0x3a8]
00000000006a4a64	add	w9, w9, #0x1
00000000006a4a68	str	w9, [x19, #0x3a8]
00000000006a4a6c	b	0x6a4a74
00000000006a4a70	sxtw	x8, w20
00000000006a4a74	ldr	x9, [x19, #0x570]
00000000006a4a78	mov	w10, #-0x1
00000000006a4a7c	str	w10, [x9, x8, lsl #2]
00000000006a4a80	adrp	x0, 844 ; 0x9f0000
00000000006a4a84	add	x0, x0, #0xc38
00000000006a4a88	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000006a4a8c	ldp	x29, x30, [sp, #0x40]
00000000006a4a90	ldp	x20, x19, [sp, #0x30]
00000000006a4a94	ldp	x22, x21, [sp, #0x20]
00000000006a4a98	ldp	x24, x23, [sp, #0x10]
00000000006a4a9c	add	sp, sp, #0x50
00000000006a4aa0	ret
00000000006a4aa4	bl	___clang_call_terminate
00000000006a4aa8	mov	x19, x0
00000000006a4aac	add	x0, sp, #0x8
00000000006a4ab0	bl	__ZN2cs21CriticalSectionLockerD1Ev
00000000006a4ab4	mov	x0, x19
00000000006a4ab8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekek::AtomHasPiOrbital(int) const`

- **符号原名**：`__ZNK7ccDekek16AtomHasPiOrbitalEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
00000000006a3d90	stp	x24, x23, [sp, #-0x40]!
00000000006a3d94	stp	x22, x21, [sp, #0x10]
00000000006a3d98	stp	x20, x19, [sp, #0x20]
00000000006a3d9c	stp	x29, x30, [sp, #0x30]
00000000006a3da0	add	x29, sp, #0x30
00000000006a3da4	mov	x20, x1
00000000006a3da8	mov	x19, x0
00000000006a3dac	add	x0, x0, #0x460
00000000006a3db0	bl	__ZNK5ccSet5IsMemEi
00000000006a3db4	tbnz	w0, #0x0, 0x6a3e04
00000000006a3db8	add	x0, x19, #0x4b8
00000000006a3dbc	mov	x1, x20
00000000006a3dc0	bl	__ZNK5ccSet5IsMemEi
00000000006a3dc4	tbnz	w0, #0x0, 0x6a3e04
00000000006a3dc8	ldr	x8, [x19, #0x8e8]
00000000006a3dcc	add	x0, x8, #0x70
00000000006a3dd0	mov	x1, x20
00000000006a3dd4	bl	__ZNK10ccSetArrayixEi
00000000006a3dd8	add	x1, x19, #0x3b0
00000000006a3ddc	bl	__ZNK5ccSet10IntersectsERKS_
00000000006a3de0	tbnz	w0, #0x0, 0x6a3e04
00000000006a3de4	ldr	x8, [x19, #0x570]
00000000006a3de8	ldrsw	x8, [x8, w20, sxtw #2]
00000000006a3dec	adrp	x9, 845 ; 0x9f0000
00000000006a3df0	ldr	x9, [x9, #0xcb8]
00000000006a3df4	add	x8, x9, x8, lsl #5
00000000006a3df8	ldr	w9, [x8, #0x18]
00000000006a3dfc	cmp	w9, #0x2
00000000006a3e00	b.ne	0x6a3e1c
00000000006a3e04	mov	w0, #0x1
00000000006a3e08	ldp	x29, x30, [sp, #0x30]
00000000006a3e0c	ldp	x20, x19, [sp, #0x20]
00000000006a3e10	ldp	x22, x21, [sp, #0x10]
00000000006a3e14	ldp	x24, x23, [sp], #0x40
00000000006a3e18	ret
00000000006a3e1c	ldr	w8, [x8, #0x14]
00000000006a3e20	cmp	w8, #0x2
00000000006a3e24	b.lt	0x6a3eb8
00000000006a3e28	sxtw	x22, w20
00000000006a3e2c	ldr	x8, [x19, #0x8f0]
00000000006a3e30	ldr	x8, [x8, #0x38]
00000000006a3e34	mov	w9, #0x38
00000000006a3e38	smull	x9, w22, w9
00000000006a3e3c	ldr	w9, [x8, x9]
00000000006a3e40	cmp	w9, #0x1
00000000006a3e44	b.lt	0x6a3eb8
00000000006a3e48	mov	x23, #0x0
00000000006a3e4c	add	x20, x19, #0x1c8
00000000006a3e50	mov	w24, #0x38
00000000006a3e54	smaddl	x8, w22, w24, x8
00000000006a3e58	ldr	x8, [x8, #0x30]
00000000006a3e5c	ldr	w21, [x8, x23, lsl #2]
00000000006a3e60	mov	x0, x20
00000000006a3e64	mov	x1, x21
00000000006a3e68	bl	__ZNK5ccSet5IsMemEi
00000000006a3e6c	tbnz	w0, #0x0, 0x6a3e94
00000000006a3e70	ldr	x0, [x19, #0x8d0]
00000000006a3e74	ldr	x8, [x0]
00000000006a3e78	ldr	x8, [x8, #0x1a0]
00000000006a3e7c	mov	x1, x21
00000000006a3e80	blr	x8
00000000006a3e84	ldr	w8, [x0, #0x1c]
00000000006a3e88	sub	w8, w8, #0x2
00000000006a3e8c	cmp	w8, #0x3
00000000006a3e90	b.lo	0x6a3e04
00000000006a3e94	mov	w0, #0x0
00000000006a3e98	add	x23, x23, #0x1
00000000006a3e9c	ldr	x8, [x19, #0x8f0]
00000000006a3ea0	ldr	x8, [x8, #0x38]
00000000006a3ea4	smull	x9, w22, w24
00000000006a3ea8	ldrsw	x9, [x8, x9]
00000000006a3eac	cmp	x23, x9
00000000006a3eb0	b.lt	0x6a3e54
00000000006a3eb4	b	0x6a3e08
00000000006a3eb8	mov	w0, #0x0
00000000006a3ebc	b	0x6a3e08
```

### `ccDekek::ScoreRing(ccSet const&) const`

- **符号原名**：`__ZNK7ccDekek9ScoreRingERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
00000000006a503c	sub	sp, sp, #0xa0
00000000006a5040	stp	x24, x23, [sp, #0x60]
00000000006a5044	stp	x22, x21, [sp, #0x70]
00000000006a5048	stp	x20, x19, [sp, #0x80]
00000000006a504c	stp	x29, x30, [sp, #0x90]
00000000006a5050	add	x29, sp, #0x90
00000000006a5054	mov	x22, x1
00000000006a5058	mov	x21, x0
00000000006a505c	ldr	x0, [x0, #0x8e8]
00000000006a5060	add	x8, sp, #0x8
00000000006a5064	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
00000000006a5068	strb	wzr, [sp, #0x7]
00000000006a506c	add	x1, sp, #0x8
00000000006a5070	add	x2, sp, #0x7
00000000006a5074	mov	x0, x21
00000000006a5078	bl	__ZNK7ccDekek20CountElectronsInRingERK5ccSetPb
00000000006a507c	ldrb	w8, [sp, #0x7]
00000000006a5080	mov	w9, #-0xa
00000000006a5084	cmp	w8, #0x0
00000000006a5088	csel	w19, wzr, w9, eq
00000000006a508c	ldrb	w8, [x21, #0x178]
00000000006a5090	cbz	w8, 0x6a5128
00000000006a5094	mov	x20, x0
00000000006a5098	tbnz	w0, #0x1f, 0x6a5128
00000000006a509c	and	w24, w20, #0x3
00000000006a50a0	cmp	w24, #0x2
00000000006a50a4	b.eq	0x6a5110
00000000006a50a8	ldr	w0, [x22, #0x54]
00000000006a50ac	tbnz	w0, #0x1f, 0x6a50b8
00000000006a50b0	tbz	w0, #0x0, 0x6a50c8
00000000006a50b4	b	0x6a5110
00000000006a50b8	mov	x0, x22
00000000006a50bc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006a50c0	str	w0, [x22, #0x54]
00000000006a50c4	tbnz	w0, #0x0, 0x6a5110
00000000006a50c8	add	x1, x21, #0x3b0
00000000006a50cc	mov	x0, x22
00000000006a50d0	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a50d4	mov	x23, x0
00000000006a50d8	ldr	w0, [x22, #0x54]
00000000006a50dc	tbz	w0, #0x1f, 0x6a50ec
00000000006a50e0	mov	x0, x22
00000000006a50e4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006a50e8	str	w0, [x22, #0x54]
00000000006a50ec	cmp	w0, #0x0
00000000006a50f0	cinc	w8, w0, lt
00000000006a50f4	cmp	w23, w8, asr #1
00000000006a50f8	b.ne	0x6a5110
00000000006a50fc	add	x0, x21, #0x408
00000000006a5100	ldr	x8, [x21, #0x8e0]
00000000006a5104	add	x1, x8, #0x1b8
00000000006a5108	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a510c	sub	w19, w19, w0
00000000006a5110	sub	w8, w19, #0x2
00000000006a5114	cmp	w24, #0x0
00000000006a5118	csel	w8, w8, w19, eq
00000000006a511c	sub	w9, w19, #0x1
00000000006a5120	tst	w20, #0x1
00000000006a5124	csel	w19, w8, w9, eq
00000000006a5128	add	x0, sp, #0x8
00000000006a512c	bl	__ZN5ccSetD1Ev
00000000006a5130	mov	x0, x19
00000000006a5134	ldp	x29, x30, [sp, #0x90]
00000000006a5138	ldp	x20, x19, [sp, #0x80]
00000000006a513c	ldp	x22, x21, [sp, #0x70]
00000000006a5140	ldp	x24, x23, [sp, #0x60]
00000000006a5144	add	sp, sp, #0xa0
00000000006a5148	ret
00000000006a514c	mov	x19, x0
00000000006a5150	add	x0, sp, #0x8
00000000006a5154	bl	__ZN5ccSetD1Ev
00000000006a5158	mov	x0, x19
00000000006a515c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekek::CheckFinalCyclicESVD(int)`

- **符号原名**：`__ZN7ccDekek20CheckFinalCyclicESVDEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
00000000006a3c70	sub	sp, sp, #0x50
00000000006a3c74	stp	x24, x23, [sp, #0x10]
00000000006a3c78	stp	x22, x21, [sp, #0x20]
00000000006a3c7c	stp	x20, x19, [sp, #0x30]
00000000006a3c80	stp	x29, x30, [sp, #0x40]
00000000006a3c84	add	x29, sp, #0x40
00000000006a3c88	mov	x20, x1
00000000006a3c8c	mov	x19, x0
00000000006a3c90	adrp	x0, 845 ; 0x9f0000
00000000006a3c94	add	x0, x0, #0xc38
00000000006a3c98	str	x0, [sp, #0x8]
00000000006a3c9c	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000006a3ca0	ldr	x8, [x19, #0x570]
00000000006a3ca4	ldrsw	x22, [x8, w20, sxtw #2]
00000000006a3ca8	adrp	x8, 845 ; 0x9f0000
00000000006a3cac	ldr	x23, [x8, #0xcb8]
00000000006a3cb0	add	x8, x23, x22, lsl #5
00000000006a3cb4	ldr	w21, [x8, #0x1c]
00000000006a3cb8	mov	x0, x19
00000000006a3cbc	mov	x1, x20
00000000006a3cc0	bl	__ZNK7ccDekek11MakeBitmaskEi
00000000006a3cc4	and	w8, w21, #0xf
00000000006a3cc8	and	w9, w0, #0xf
00000000006a3ccc	mov	w10, #0x5
00000000006a3cd0	cmp	w9, #0x7
00000000006a3cd4	csel	w9, w10, w9, eq
00000000006a3cd8	cmp	w8, w9
00000000006a3cdc	b.ne	0x6a3d48
00000000006a3ce0	ldr	x8, [x19, #0x8e8]
00000000006a3ce4	add	x0, x8, #0x70
00000000006a3ce8	mov	x1, x20
00000000006a3cec	bl	__ZNK10ccSetArrayixEi
00000000006a3cf0	add	x1, x19, #0x408
00000000006a3cf4	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a3cf8	mov	x21, x0
00000000006a3cfc	ldr	x8, [x19, #0x8e8]
00000000006a3d00	add	x0, x8, #0x70
00000000006a3d04	mov	x1, x20
00000000006a3d08	bl	__ZNK10ccSetArrayixEi
00000000006a3d0c	add	x1, x19, #0x3b0
00000000006a3d10	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006a3d14	sxtw	x8, w20
00000000006a3d18	add	w9, w21, w0, lsl #1
00000000006a3d1c	ldr	x10, [x19, #0x798]
00000000006a3d20	ldr	w8, [x10, x8, lsl #2]
00000000006a3d24	add	x10, x23, x22, lsl #5
00000000006a3d28	ldp	w11, w12, [x10, #0xc]
00000000006a3d2c	ldr	w10, [x10, #0x14]
00000000006a3d30	add	w11, w12, w11
00000000006a3d34	add	w10, w11, w10
00000000006a3d38	add	w8, w9, w8
00000000006a3d3c	cmp	w10, w8
00000000006a3d40	cset	w19, ge
00000000006a3d44	b	0x6a3d4c
00000000006a3d48	mov	w19, #0x0
00000000006a3d4c	adrp	x0, 845 ; 0x9f0000
00000000006a3d50	add	x0, x0, #0xc38
00000000006a3d54	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000006a3d58	mov	x0, x19
00000000006a3d5c	ldp	x29, x30, [sp, #0x40]
00000000006a3d60	ldp	x20, x19, [sp, #0x30]
00000000006a3d64	ldp	x22, x21, [sp, #0x20]
00000000006a3d68	ldp	x24, x23, [sp, #0x10]
00000000006a3d6c	add	sp, sp, #0x50
00000000006a3d70	ret
00000000006a3d74	bl	___clang_call_terminate
00000000006a3d78	b	0x6a3d7c
00000000006a3d7c	mov	x19, x0
00000000006a3d80	add	x0, sp, #0x8
00000000006a3d84	bl	__ZN2cs21CriticalSectionLockerD1Ev
00000000006a3d88	mov	x0, x19
00000000006a3d8c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekek::ApplyESVD(int, int)`

- **符号原名**：`__ZN7ccDekek9ApplyESVDEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
00000000006a486c	sub	sp, sp, #0x50
00000000006a4870	stp	x24, x23, [sp, #0x10]
00000000006a4874	stp	x22, x21, [sp, #0x20]
00000000006a4878	stp	x20, x19, [sp, #0x30]
00000000006a487c	stp	x29, x30, [sp, #0x40]
00000000006a4880	add	x29, sp, #0x40
00000000006a4884	mov	x21, x2
00000000006a4888	mov	x20, x1
00000000006a488c	mov	x19, x0
00000000006a4890	adrp	x0, 844 ; 0x9f0000
00000000006a4894	add	x0, x0, #0xc38
00000000006a4898	str	x0, [sp, #0x8]
00000000006a489c	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000006a48a0	sxtw	x22, w21
00000000006a48a4	adrp	x8, 844 ; 0x9f0000
00000000006a48a8	ldr	x23, [x8, #0xcb8]
00000000006a48ac	ldr	x8, [x19, #0x570]
00000000006a48b0	str	w21, [x8, w20, sxtw #2]
00000000006a48b4	add	x21, x23, x22, lsl #5
00000000006a48b8	ldr	w8, [x21, #0x4]!
00000000006a48bc	ldr	w9, [x19, #0x3a0]
00000000006a48c0	sub	w9, w9, w8
00000000006a48c4	str	w9, [x19, #0x3a0]
00000000006a48c8	ldr	w9, [x21, #0x4]
00000000006a48cc	cbz	w9, 0x6a48f4
00000000006a48d0	ldr	w8, [x19, #0x3a4]
00000000006a48d4	mov	w9, #0x1
00000000006a48d8	sub	w8, w9, w8
00000000006a48dc	str	w8, [x19, #0x3a4]
00000000006a48e0	add	x0, x19, #0x510
00000000006a48e4	mov	x1, x20
00000000006a48e8	mov	w2, #0x1
00000000006a48ec	bl	__ZN5ccSet6SetMemEib
00000000006a48f0	ldr	w8, [x21]
00000000006a48f4	cmn	w8, #0x1
00000000006a48f8	b.eq	0x6a490c
00000000006a48fc	cmp	w8, #0x1
00000000006a4900	b.ne	0x6a491c
00000000006a4904	add	x0, x19, #0x460
00000000006a4908	b	0x6a4910
00000000006a490c	add	x0, x19, #0x4b8
00000000006a4910	mov	x1, x20
00000000006a4914	mov	w2, #0x1
00000000006a4918	bl	__ZN5ccSet6SetMemEib
00000000006a491c	add	x8, x23, x22, lsl #5
00000000006a4920	ldr	w8, [x8, #0x14]
00000000006a4924	cbz	w8, 0x6a494c
00000000006a4928	sxtw	x8, w20
00000000006a492c	ldr	x9, [x19, #0x7b0]
00000000006a4930	ldr	w8, [x9, x8, lsl #2]
00000000006a4934	mov	w9, #0x5
00000000006a4938	tst	w8, w9
00000000006a493c	b.eq	0x6a494c
00000000006a4940	ldr	w8, [x19, #0x3a8]
00000000006a4944	sub	w8, w8, #0x1
00000000006a4948	str	w8, [x19, #0x3a8]
00000000006a494c	adrp	x0, 844 ; 0x9f0000
00000000006a4950	add	x0, x0, #0xc38
00000000006a4954	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000006a4958	ldp	x29, x30, [sp, #0x40]
00000000006a495c	ldp	x20, x19, [sp, #0x30]
00000000006a4960	ldp	x22, x21, [sp, #0x20]
00000000006a4964	ldp	x24, x23, [sp, #0x10]
00000000006a4968	add	sp, sp, #0x50
00000000006a496c	ret
00000000006a4970	bl	___clang_call_terminate
00000000006a4974	mov	x19, x0
00000000006a4978	add	x0, sp, #0x8
00000000006a497c	bl	__ZN2cs21CriticalSectionLockerD1Ev
00000000006a4980	mov	x0, x19
00000000006a4984	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekek::Score_AlphaEffects() const`

- **符号原名**：`__ZNK7ccDekek18Score_AlphaEffectsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
00000000006a4f20	sub	sp, sp, #0xa0
00000000006a4f24	stp	x24, x23, [sp, #0x60]
00000000006a4f28	stp	x22, x21, [sp, #0x70]
00000000006a4f2c	stp	x20, x19, [sp, #0x80]
00000000006a4f30	stp	x29, x30, [sp, #0x90]
00000000006a4f34	add	x29, sp, #0x90
00000000006a4f38	mov	x19, x0
00000000006a4f3c	add	x20, x0, #0x220
00000000006a4f40	mov	x0, x20
00000000006a4f44	mov	w1, #-0x1
00000000006a4f48	bl	__ZNK5ccSet7NextMemEi
00000000006a4f4c	cmn	w0, #0x1
00000000006a4f50	b.eq	0x6a5004
00000000006a4f54	mov	x22, x0
00000000006a4f58	mov	w21, #0x0
00000000006a4f5c	adrp	x23, 844 ; 0x9f0000
00000000006a4f60	ldr	x8, [x19, #0x570]
00000000006a4f64	ldrsw	x8, [x8, w22, sxtw #2]
00000000006a4f68	ldr	x9, [x23, #0xcb8]
00000000006a4f6c	add	x8, x9, x8, lsl #5
00000000006a4f70	ldr	w24, [x8, #0x18]
00000000006a4f74	cmp	w24, #0x1
00000000006a4f78	b.eq	0x6a4fe8
00000000006a4f7c	ldr	x8, [x19, #0x8e8]
00000000006a4f80	add	x0, x8, #0x38
00000000006a4f84	mov	x1, x22
00000000006a4f88	bl	__ZNK10ccSetArrayixEi
00000000006a4f8c	add	x8, sp, #0x8
00000000006a4f90	mov	x1, x20
00000000006a4f94	bl	__ZNK5ccSetanERKS_
00000000006a4f98	add	x0, sp, #0x8
00000000006a4f9c	mov	x1, x22
00000000006a4fa0	bl	__ZNK5ccSet7NextMemEi
00000000006a4fa4	mov	x1, x0
00000000006a4fa8	cmn	w1, #0x1
00000000006a4fac	b.eq	0x6a4fe0
00000000006a4fb0	ldr	x8, [x19, #0x570]
00000000006a4fb4	ldrsw	x8, [x8, w1, sxtw #2]
00000000006a4fb8	ldr	x9, [x23, #0xcb8]
00000000006a4fbc	add	x8, x9, x8, lsl #5
00000000006a4fc0	ldr	w8, [x8, #0x18]
00000000006a4fc4	sub	w9, w21, #0x5
00000000006a4fc8	cmp	w8, w24
00000000006a4fcc	csel	w21, w9, w21, eq
00000000006a4fd0	add	x0, sp, #0x8
00000000006a4fd4	bl	__ZNK5ccSet7NextMemEi
00000000006a4fd8	mov	x1, x0
00000000006a4fdc	b	0x6a4fa8
00000000006a4fe0	add	x0, sp, #0x8
00000000006a4fe4	bl	__ZN5ccSetD1Ev
00000000006a4fe8	mov	x0, x20
00000000006a4fec	mov	x1, x22
00000000006a4ff0	bl	__ZNK5ccSet7NextMemEi
00000000006a4ff4	mov	x22, x0
00000000006a4ff8	cmn	w0, #0x1
00000000006a4ffc	b.ne	0x6a4f60
00000000006a5000	b	0x6a5008
00000000006a5004	mov	w21, #0x0
00000000006a5008	mov	x0, x21
00000000006a500c	ldp	x29, x30, [sp, #0x90]
00000000006a5010	ldp	x20, x19, [sp, #0x80]
00000000006a5014	ldp	x22, x21, [sp, #0x70]
00000000006a5018	ldp	x24, x23, [sp, #0x60]
00000000006a501c	add	sp, sp, #0xa0
00000000006a5020	ret
00000000006a5024	b	0x6a5028
00000000006a5028	mov	x19, x0
00000000006a502c	add	x0, sp, #0x8
00000000006a5030	bl	__ZN5ccSetD1Ev
00000000006a5034	mov	x0, x19
00000000006a5038	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekek::QueueState(int, int, int)`

- **符号原名**：`__ZN7ccDekek10QueueStateEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
00000000006a477c	stp	x22, x21, [sp, #-0x30]!
00000000006a4780	stp	x20, x19, [sp, #0x10]
00000000006a4784	stp	x29, x30, [sp, #0x20]
00000000006a4788	add	x29, sp, #0x20
00000000006a478c	ldr	w8, [x0, #0xc0]
00000000006a4790	cbz	w8, 0x6a47c4
00000000006a4794	mov	x20, x3
00000000006a4798	mov	x19, x2
00000000006a479c	mov	x21, x0
00000000006a47a0	cmn	w3, #0x1
00000000006a47a4	b.ne	0x6a47b8
00000000006a47a8	mov	x0, x21
00000000006a47ac	mov	x2, x19
00000000006a47b0	bl	__ZNK7ccDekek21PenaltyOfProposedEsvdEii
00000000006a47b4	mov	x20, x0
00000000006a47b8	mov	w8, #0x270f
00000000006a47bc	cmp	w20, w8
00000000006a47c0	b.le	0x6a47d4
00000000006a47c4	ldp	x29, x30, [sp, #0x20]
00000000006a47c8	ldp	x20, x19, [sp, #0x10]
00000000006a47cc	ldp	x22, x21, [sp], #0x30
00000000006a47d0	ret
00000000006a47d4	ldr	x8, [x21, #0x390]
00000000006a47d8	cmp	x8, #0x14
00000000006a47dc	b.lo	0x6a481c
00000000006a47e0	ldr	x9, [x21, #0x388]
00000000006a47e4	cbz	x9, 0x6a47f8
00000000006a47e8	mov	x8, x9
00000000006a47ec	ldr	x9, [x9, #0x8]
00000000006a47f0	cbnz	x9, 0x6a47e8
00000000006a47f4	b	0x6a4810
00000000006a47f8	add	x9, x21, #0x388
00000000006a47fc	ldr	x8, [x9, #0x10]
00000000006a4800	ldr	x10, [x8]
00000000006a4804	cmp	x10, x9
00000000006a4808	mov	x9, x8
00000000006a480c	b.eq	0x6a47fc
00000000006a4810	ldr	w8, [x8, #0x20]
00000000006a4814	cmp	w8, w20
00000000006a4818	b.le	0x6a47c4
00000000006a481c	mov	w0, #0x1f0
00000000006a4820	bl	0x889298 ; symbol stub for: __Znwm
00000000006a4824	mov	x22, x0
00000000006a4828	add	x1, x21, #0x398
00000000006a482c	bl	__ZN5StateC2ERKS_
00000000006a4830	add	x0, x21, #0x380
00000000006a4834	ldr	w8, [x22]
00000000006a4838	sub	w8, w8, #0x1
00000000006a483c	stp	w8, w19, [x22]
00000000006a4840	mov	x1, x20
00000000006a4844	mov	x2, x22
00000000006a4848	ldp	x29, x30, [sp, #0x20]
00000000006a484c	ldp	x20, x19, [sp, #0x10]
00000000006a4850	ldp	x22, x21, [sp], #0x30
00000000006a4854	b	__ZN10StateQueue9AddIfRoomEiP5State
00000000006a4858	mov	x19, x0
00000000006a485c	mov	x0, x22
00000000006a4860	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a4864	mov	x0, x19
00000000006a4868	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDekek::AssignStateScore()`

- **符号原名**：`__ZN7ccDekek16AssignStateScoreEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000006a3ec0	stp	x20, x19, [sp, #-0x20]!
00000000006a3ec4	stp	x29, x30, [sp, #0x10]
00000000006a3ec8	add	x29, sp, #0x10
00000000006a3ecc	mov	x19, x0
00000000006a3ed0	str	wzr, [x0, #0x568]
00000000006a3ed4	bl	__ZNK7ccDekek16Score_RingSystemEv
00000000006a3ed8	ldr	w8, [x19, #0x568]
00000000006a3edc	add	w8, w8, w0
00000000006a3ee0	str	w8, [x19, #0x568]
00000000006a3ee4	ldr	w0, [x19, #0x564]
00000000006a3ee8	tbz	w0, #0x1f, 0x6a3efc
00000000006a3eec	add	x0, x19, #0x510
00000000006a3ef0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006a3ef4	str	w0, [x19, #0x564]
00000000006a3ef8	ldr	w8, [x19, #0x568]
00000000006a3efc	ldr	w9, [x19, #0x80c]
00000000006a3f00	sub	w9, w0, w9
00000000006a3f04	mov	w10, #-0xc
00000000006a3f08	madd	w8, w9, w10, w8
00000000006a3f0c	str	w8, [x19, #0x568]
00000000006a3f10	mov	x0, x19
00000000006a3f14	bl	__ZNK7ccDekek12Score_ChargeEv
00000000006a3f18	ldr	w8, [x19, #0x568]
00000000006a3f1c	add	w8, w8, w0
00000000006a3f20	str	w8, [x19, #0x568]
00000000006a3f24	mov	x0, x19
00000000006a3f28	bl	__ZNK7ccDekek18Score_AlphaEffectsEv
00000000006a3f2c	ldr	w8, [x19, #0x568]
00000000006a3f30	add	w8, w8, w0
00000000006a3f34	str	w8, [x19, #0x568]
00000000006a3f38	ldrb	w9, [x19, #0x179]
00000000006a3f3c	cbz	w9, 0x6a3f78
00000000006a3f40	ldr	w9, [x19, #0x378]
00000000006a3f44	cmn	w9, #0x1
00000000006a3f48	b.eq	0x6a3f74
00000000006a3f4c	add	x1, x19, #0x328
00000000006a3f50	mov	x0, x19
00000000006a3f54	bl	__ZNK7ccDekek29CountNonMultiplyBondedHeterosERK5ccSet
00000000006a3f58	mov	w8, #-0x6
00000000006a3f5c	mov	w9, #0x6
00000000006a3f60	madd	w8, w0, w8, w9
00000000006a3f64	cmp	w0, #0x1
00000000006a3f68	csel	w9, w8, wzr, gt
00000000006a3f6c	ldr	w8, [x19, #0x568]
00000000006a3f70	b	0x6a3f78
00000000006a3f74	mov	w9, #0x0
00000000006a3f78	add	w8, w8, w9
00000000006a3f7c	str	w8, [x19, #0x568]
00000000006a3f80	ldp	x29, x30, [sp, #0x10]
00000000006a3f84	ldp	x20, x19, [sp], #0x20
00000000006a3f88	ret
```

### `ccDekek::DepositBond(int, int, int)`

- **符号原名**：`__ZN7ccDekek11DepositBondEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000006a4abc	stp	x22, x21, [sp, #-0x30]!
00000000006a4ac0	stp	x20, x19, [sp, #0x10]
00000000006a4ac4	stp	x29, x30, [sp, #0x20]
00000000006a4ac8	add	x29, sp, #0x20
00000000006a4acc	mov	x19, x1
00000000006a4ad0	mov	x22, x0
00000000006a4ad4	cmp	w3, #0x1
00000000006a4ad8	b.eq	0x6a4aec
00000000006a4adc	cmp	w3, #0x2
00000000006a4ae0	b.ne	0x6a4b40
00000000006a4ae4	add	x20, x22, #0x3b0
00000000006a4ae8	b	0x6a4af0
00000000006a4aec	add	x20, x22, #0x408
00000000006a4af0	mov	w21, #0x1
00000000006a4af4	mov	x0, x20
00000000006a4af8	mov	x1, x19
00000000006a4afc	mov	w2, #0x1
00000000006a4b00	bl	__ZN5ccSet6SetMemEib
00000000006a4b04	mov	w8, #-0x1
00000000006a4b08	str	w8, [x22, #0x39c]
00000000006a4b0c	mov	x0, x22
00000000006a4b10	bl	__ZN7ccDekek10DispatcherEv
00000000006a4b14	tbnz	w0, #0x0, 0x6a4b2c
00000000006a4b18	mov	x0, x20
00000000006a4b1c	mov	x1, x19
00000000006a4b20	mov	w2, #0x0
00000000006a4b24	bl	__ZN5ccSet6SetMemEib
00000000006a4b28	mov	w21, #0x0
00000000006a4b2c	mov	x0, x21
00000000006a4b30	ldp	x29, x30, [sp, #0x20]
00000000006a4b34	ldp	x20, x19, [sp, #0x10]
00000000006a4b38	ldp	x22, x21, [sp], #0x30
00000000006a4b3c	ret
00000000006a4b40	mov	w8, #-0x1
00000000006a4b44	str	w8, [x22, #0x39c]
00000000006a4b48	mov	x0, x22
00000000006a4b4c	ldp	x29, x30, [sp, #0x20]
00000000006a4b50	ldp	x20, x19, [sp, #0x10]
00000000006a4b54	ldp	x22, x21, [sp], #0x30
00000000006a4b58	b	__ZN7ccDekek10DispatcherEv
```

### `ccDekek::CountNonMultiplyBondedHeteros(ccSet const&) const`

- **符号原名**：`__ZNK7ccDekek29CountNonMultiplyBondedHeterosERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000006a52a4	stp	x22, x21, [sp, #-0x30]!
00000000006a52a8	stp	x20, x19, [sp, #0x10]
00000000006a52ac	stp	x29, x30, [sp, #0x20]
00000000006a52b0	add	x29, sp, #0x20
00000000006a52b4	mov	x19, x1
00000000006a52b8	mov	x20, x0
00000000006a52bc	mov	x0, x1
00000000006a52c0	mov	w1, #-0x1
00000000006a52c4	bl	__ZNK5ccSet7NextMemEi
00000000006a52c8	cmn	w0, #0x1
00000000006a52cc	b.eq	0x6a5310
00000000006a52d0	mov	x1, x0
00000000006a52d4	mov	w21, #0x0
00000000006a52d8	adrp	x22, 843 ; 0x9f0000
00000000006a52dc	ldr	x8, [x20, #0x570]
00000000006a52e0	ldrsw	x8, [x8, w1, sxtw #2]
00000000006a52e4	ldr	x9, [x22, #0xcb8]
00000000006a52e8	add	x8, x9, x8, lsl #5
00000000006a52ec	ldr	w8, [x8, #0x10]
00000000006a52f0	cmp	w8, #0x1
00000000006a52f4	cinc	w21, w21, eq
00000000006a52f8	mov	x0, x19
00000000006a52fc	bl	__ZNK5ccSet7NextMemEi
00000000006a5300	mov	x1, x0
00000000006a5304	cmn	w0, #0x1
00000000006a5308	b.ne	0x6a52dc
00000000006a530c	b	0x6a5314
00000000006a5310	mov	w21, #0x0
00000000006a5314	mov	x0, x21
00000000006a5318	ldp	x29, x30, [sp, #0x20]
00000000006a531c	ldp	x20, x19, [sp, #0x10]
00000000006a5320	ldp	x22, x21, [sp], #0x30
00000000006a5324	ret
```

### `ccDekek::AssessTime()`

- **符号原名**：`__ZN7ccDekek10AssessTimeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000006a3750	stp	x20, x19, [sp, #-0x20]!
00000000006a3754	stp	x29, x30, [sp, #0x10]
00000000006a3758	add	x29, sp, #0x10
00000000006a375c	mov	x19, x0
00000000006a3760	ldr	x8, [x0, #0xb0]
00000000006a3764	ldr	x0, [x8, #0xd0]
00000000006a3768	cbz	x0, 0x6a3794
00000000006a376c	mov	w1, #0x0
00000000006a3770	bl	__ZN14csTimeout_Base9KeepGoingEb
00000000006a3774	tbz	w0, #0x0, 0x6a37b4
00000000006a3778	ldr	x8, [x19, #0xb0]
00000000006a377c	ldr	x0, [x8, #0xd0]
00000000006a3780	bl	__ZNK14csTimeout_Base16FractionConsumedEv
00000000006a3784	adrp	x8, 693 ; 0x958000
00000000006a3788	ldr	d1, [x8, #0x8b0]
00000000006a378c	fcmp	d0, d1
00000000006a3790	b.pl	0x6a37a0
00000000006a3794	mov	w8, #0x2
00000000006a3798	str	w8, [x19, #0xc0]
00000000006a379c	b	0x6a37b8
00000000006a37a0	fmov	d1, #1.00000000
00000000006a37a4	fcmp	d0, d1
00000000006a37a8	b.pl	0x6a37b4
00000000006a37ac	mov	w8, #0x1
00000000006a37b0	b	0x6a3798
00000000006a37b4	str	wzr, [x19, #0xc0]
00000000006a37b8	ldp	x29, x30, [sp, #0x10]
00000000006a37bc	ldp	x20, x19, [sp], #0x20
00000000006a37c0	ret
```

