# 类反汇编规范：`LineMoleculeCCGenerator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LineMoleculeCCGenerator::operator()(LineNotationAtom const&)` | 164 | Complex |
| `LineMoleculeCCGenerator::operator()(LineNotationBond const&)` | 115 | Complex |
| `LineMoleculeCCGenerator::ValidateHydrogenCounts(bool, int, int)` | 97 | Complex |
| `LineMoleculeCCGenerator::~LineMoleculeCCGenerator()` | 16 | Medium |
| `LineMoleculeCCGenerator::LineMoleculeCCGenerator(LineNotationMol const&, ccMolecule*, int*, int*, int, int, int)` | 60 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LineMoleculeCCGenerator::operator()(LineNotationAtom const&)`

- **符号原名**：`__ZN23LineMoleculeCCGeneratorclERK16LineNotationAtom`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：164 行

```asm
00000000005abfd4	sub	sp, sp, #0xf0
00000000005abfd8	stp	x24, x23, [sp, #0xb0]
00000000005abfdc	stp	x22, x21, [sp, #0xc0]
00000000005abfe0	stp	x20, x19, [sp, #0xd0]
00000000005abfe4	stp	x29, x30, [sp, #0xe0]
00000000005abfe8	add	x29, sp, #0xe0
00000000005abfec	mov	x19, x1
00000000005abff0	mov	x21, x0
00000000005abff4	movi	d0, #0000000000000000
00000000005abff8	movi	d1, #0000000000000000
00000000005abffc	movi	d2, #0000000000000000
00000000005ac000	mov	w0, #0x6
00000000005ac004	bl	__ZN10ccMolecule8MakeAtomEiddd
00000000005ac008	mov	x20, x0
00000000005ac00c	ldr	w22, [x19]
00000000005ac010	ldr	x0, [x21]
00000000005ac014	ldr	x8, [x0]
00000000005ac018	ldr	x8, [x8, #0x130]
00000000005ac01c	blr	x8
00000000005ac020	ldr	w8, [x21, #0x50]
00000000005ac024	sub	w9, w22, w8
00000000005ac028	ldr	x8, [x21, #0x8]
00000000005ac02c	str	w0, [x8, w9, sxtw #2]
00000000005ac030	ldr	x9, [x21, #0x40]
00000000005ac034	cbz	x9, 0x5ac050
00000000005ac038	ldr	w10, [x19, #0xe0]
00000000005ac03c	ldr	w11, [x19]
00000000005ac040	ldr	w12, [x21, #0x50]
00000000005ac044	sub	w11, w11, w12
00000000005ac048	ldrsw	x11, [x8, w11, sxtw #2]
00000000005ac04c	str	w10, [x9, x11, lsl #2]
00000000005ac050	ldr	x9, [x21, #0x48]
00000000005ac054	cbz	x9, 0x5ac070
00000000005ac058	ldr	w10, [x19]
00000000005ac05c	ldr	w11, [x21, #0x50]
00000000005ac060	sub	w10, w10, w11
00000000005ac064	ldr	w8, [x8, w10, sxtw #2]
00000000005ac068	ldrsw	x10, [x19, #0xe0]
00000000005ac06c	str	w8, [x9, x10, lsl #2]
00000000005ac070	ldr	x0, [x21]
00000000005ac074	mov	x1, x20
00000000005ac078	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
00000000005ac07c	ldr	w8, [x19, #0x88]
00000000005ac080	cmn	w8, #0x1
00000000005ac084	b.eq	0x5ac0b8
00000000005ac088	ldr	w8, [x19]
00000000005ac08c	ldr	w9, [x21, #0x50]
00000000005ac090	sub	w8, w8, w9
00000000005ac094	ldp	x0, x9, [x21]
00000000005ac098	ldr	w1, [x9, w8, sxtw #2]
00000000005ac09c	bl	__ZN10ccMolecule18ConvertToQueryAtomEi
00000000005ac0a0	mov	x20, x0
00000000005ac0a4	mov	w8, #0x1
00000000005ac0a8	str	w8, [x0, #0x60]
00000000005ac0ac	add	x8, x19, #0x88
00000000005ac0b0	ld1r.2s	{ v0 }, [x8]
00000000005ac0b4	str	d0, [x0, #0x130]
00000000005ac0b8	ldr	w8, [x19, #0x8]
00000000005ac0bc	cbz	w8, 0x5ac0ec
00000000005ac0c0	str	w8, [x20, #0x14]
00000000005ac0c4	ldr	w8, [x19, #0x4]
00000000005ac0c8	str	w8, [x20, #0x38]
00000000005ac0cc	ldr	w8, [x19, #0x48]
00000000005ac0d0	str	w8, [x20, #0x30]
00000000005ac0d4	ldp	x29, x30, [sp, #0xe0]
00000000005ac0d8	ldp	x20, x19, [sp, #0xd0]
00000000005ac0dc	ldp	x22, x21, [sp, #0xc0]
00000000005ac0e0	ldp	x24, x23, [sp, #0xb0]
00000000005ac0e4	add	sp, sp, #0xf0
00000000005ac0e8	ret
00000000005ac0ec	add	x22, x19, #0x10
00000000005ac0f0	ldrsb	w9, [x19, #0x27]
00000000005ac0f4	tbnz	w9, #0x1f, 0x5ac108
00000000005ac0f8	mov	x8, x22
00000000005ac0fc	cmp	w9, #0x1
00000000005ac100	b.eq	0x5ac118
00000000005ac104	b	0x5ac12c
00000000005ac108	ldr	x8, [x19, #0x18]
00000000005ac10c	cmp	x8, #0x1
00000000005ac110	b.ne	0x5ac12c
00000000005ac114	ldr	x8, [x22]
00000000005ac118	ldrb	w8, [x8]
00000000005ac11c	cmp	w8, #0x41
00000000005ac120	b.ne	0x5ac12c
00000000005ac124	mov	w8, #0xdc
00000000005ac128	b	0x5ac0c0
00000000005ac12c	adrp	x0, 1097 ; 0x9f5000
00000000005ac130	add	x0, x0, #0x780
00000000005ac134	mov	x1, x22
00000000005ac138	bl	__ZNK15ccPeriodicTable11GetAtomicNoERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000005ac13c	cbz	w0, 0x5ac148
00000000005ac140	str	w0, [x20, #0x14]
00000000005ac144	b	0x5ac0c4
00000000005ac148	mov	x23, x19
00000000005ac14c	ldp	x8, x9, [x23, #0x90]!
00000000005ac150	cmp	x8, x9
00000000005ac154	b.eq	0x5ac220
00000000005ac158	add	x0, sp, #0x58
00000000005ac15c	mov	w1, #0xdb
00000000005ac160	bl	__ZN5ccSetC1Ei
00000000005ac164	add	x1, sp, #0x58
00000000005ac168	mov	x0, x23
00000000005ac16c	bl	__Z18ccContainer_To_SetINSt3__16vectorIsNS0_9allocatorIsEEEEEvRKT_R5ccSet
00000000005ac170	ldrb	w8, [x19, #0xa8]
00000000005ac174	cbz	w8, 0x5ac198
00000000005ac178	mov	x8, sp
00000000005ac17c	add	x0, sp, #0x58
00000000005ac180	bl	__Z18ccYesListToNotListRK5ccSet
00000000005ac184	add	x0, sp, #0x58
00000000005ac188	mov	x1, sp
00000000005ac18c	bl	__ZN5ccSetaSERKS_
00000000005ac190	mov	x0, sp
00000000005ac194	bl	__ZN5ccSetD1Ev
00000000005ac198	ldr	w8, [sp, #0xa8]
00000000005ac19c	cmn	w8, #0x1
00000000005ac1a0	b.eq	0x5ac1c8
00000000005ac1a4	add	x0, sp, #0x58
00000000005ac1a8	mov	w1, #-0x1
00000000005ac1ac	bl	__ZNK5ccSet7NextMemEi
00000000005ac1b0	cmp	w0, #0x1
00000000005ac1b4	b.lt	0x5ac1c8
00000000005ac1b8	add	x0, sp, #0x58
00000000005ac1bc	bl	__ZNK5ccSet7LastMemEv
00000000005ac1c0	cmp	w0, #0xdb
00000000005ac1c4	b.lt	0x5ac1dc
00000000005ac1c8	add	x0, sp, #0x58
00000000005ac1cc	mov	w1, #0x1
00000000005ac1d0	mov	w2, #0xda
00000000005ac1d4	mov	w3, #0x1
00000000005ac1d8	bl	__ZN5ccSet19ClearOutsideOfRangeEiib
00000000005ac1dc	ldr	w8, [sp, #0xa8]
00000000005ac1e0	cmn	w8, #0x1
00000000005ac1e4	b.eq	0x5ac214
00000000005ac1e8	ldr	w8, [x19]
00000000005ac1ec	ldr	w9, [x21, #0x50]
00000000005ac1f0	sub	w8, w8, w9
00000000005ac1f4	ldp	x0, x9, [x21]
00000000005ac1f8	ldr	w1, [x9, w8, sxtw #2]
00000000005ac1fc	bl	__ZN10ccMolecule18ConvertToQueryAtomEi
00000000005ac200	mov	x20, x0
00000000005ac204	add	x1, sp, #0x58
00000000005ac208	bl	__ZN11ccQueryAtom11SetFlexTypeERK5ccSet
00000000005ac20c	mov	w8, #0xdd
00000000005ac210	str	w8, [x20, #0x14]
00000000005ac214	add	x0, sp, #0x58
00000000005ac218	bl	__ZN5ccSetD1Ev
00000000005ac21c	b	0x5ac0c4
00000000005ac220	mov	w8, #0xe5
00000000005ac224	str	w8, [x20, #0x14]
00000000005ac228	mov	x0, x20
00000000005ac22c	mov	x1, x22
00000000005ac230	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000005ac234	b	0x5ac0c4
00000000005ac238	mov	x19, x0
00000000005ac23c	mov	x0, sp
00000000005ac240	bl	__ZN5ccSetD1Ev
00000000005ac244	b	0x5ac254
00000000005ac248	b	0x5ac250
00000000005ac24c	b	0x5ac250
00000000005ac250	mov	x19, x0
00000000005ac254	add	x0, sp, #0x58
00000000005ac258	bl	__ZN5ccSetD1Ev
00000000005ac25c	mov	x0, x19
00000000005ac260	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LineMoleculeCCGenerator::operator()(LineNotationBond const&)`

- **符号原名**：`__ZN23LineMoleculeCCGeneratorclERK16LineNotationBond`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：115 行

```asm
00000000005ac2b8	sub	sp, sp, #0xa0
00000000005ac2bc	stp	x24, x23, [sp, #0x60]
00000000005ac2c0	stp	x22, x21, [sp, #0x70]
00000000005ac2c4	stp	x20, x19, [sp, #0x80]
00000000005ac2c8	stp	x29, x30, [sp, #0x90]
00000000005ac2cc	add	x29, sp, #0x90
00000000005ac2d0	mov	x19, x1
00000000005ac2d4	mov	x20, x0
00000000005ac2d8	mov	w22, #0x0
00000000005ac2dc	ldr	w8, [x1, #0x4]
00000000005ac2e0	mov	w2, #0x1
00000000005ac2e4	sub	w8, w8, #0x2
00000000005ac2e8	cmp	w8, #0xb
00000000005ac2ec	b.hi	0x5ac340
00000000005ac2f0	adrp	x9, 956 ; 0x968000
00000000005ac2f4	add	x9, x9, #0x7f1
00000000005ac2f8	adr	x10, #16
00000000005ac2fc	ldrb	w11, [x9, x8]
00000000005ac300	add	x10, x10, x11, lsl #2
00000000005ac304	br	x10
00000000005ac308	mov	w2, #0x7
00000000005ac30c	mov	w22, #0x1
00000000005ac310	b	0x5ac340
00000000005ac314	mov	w22, #0x0
00000000005ac318	mov	w2, #0x2
00000000005ac31c	b	0x5ac340
00000000005ac320	mov	w22, #0x0
00000000005ac324	mov	w2, #0x3
00000000005ac328	b	0x5ac340
00000000005ac32c	mov	w22, #0x0
00000000005ac330	mov	w2, #0x6
00000000005ac334	b	0x5ac340
00000000005ac338	mov	w22, #0x0
00000000005ac33c	mov	w2, #0x0
00000000005ac340	ldr	w8, [x20, #0x50]
00000000005ac344	ldp	w9, w10, [x19, #0x8]
00000000005ac348	sub	w9, w9, w8
00000000005ac34c	ldr	x11, [x20, #0x8]
00000000005ac350	ldr	w0, [x11, w9, sxtw #2]
00000000005ac354	sub	w8, w10, w8
00000000005ac358	ldr	w1, [x11, w8, sxtw #2]
00000000005ac35c	bl	__ZN10ccMolecule8MakeBondEiii
00000000005ac360	mov	x21, x0
00000000005ac364	ldr	w8, [x19, #0x4]
00000000005ac368	cmp	w8, #0xd
00000000005ac36c	b.ne	0x5ac380
00000000005ac370	mov	x0, x21
00000000005ac374	mov	w1, #0x3
00000000005ac378	mov	w2, #-0x1
00000000005ac37c	bl	__ZN6ccBond10SetGStereoE13ccGStereoCodei
00000000005ac380	ldr	w23, [x19]
00000000005ac384	ldr	x0, [x20]
00000000005ac388	ldr	x8, [x0]
00000000005ac38c	ldr	x8, [x8, #0x138]
00000000005ac390	blr	x8
00000000005ac394	ldr	w8, [x20, #0x58]
00000000005ac398	sub	w8, w23, w8
00000000005ac39c	ldr	x9, [x20, #0x20]
00000000005ac3a0	str	w0, [x9, w8, sxtw #2]
00000000005ac3a4	ldr	x0, [x20]
00000000005ac3a8	mov	x1, x21
00000000005ac3ac	bl	__ZN10ccMolecule8AddABondEP6ccBond
00000000005ac3b0	cbz	w22, 0x5ac458
00000000005ac3b4	ldr	x20, [x20]
00000000005ac3b8	ldr	x8, [x20]
00000000005ac3bc	ldr	x8, [x8, #0x138]
00000000005ac3c0	mov	x0, x20
00000000005ac3c4	blr	x8
00000000005ac3c8	sub	w1, w0, #0x1
00000000005ac3cc	mov	x0, x20
00000000005ac3d0	bl	__ZN10ccMolecule18ConvertToQueryBondEi
00000000005ac3d4	mov	x20, x0
00000000005ac3d8	add	x0, sp, #0x8
00000000005ac3dc	mov	w1, #-0x1
00000000005ac3e0	bl	__ZN5ccSetC1Ei
00000000005ac3e4	ldr	w8, [x19, #0x4]
00000000005ac3e8	and	w9, w8, #0xfffffffe
00000000005ac3ec	cmp	w9, #0x8
00000000005ac3f0	b.ne	0x5ac408
00000000005ac3f4	add	x0, sp, #0x8
00000000005ac3f8	mov	w1, #0x1
00000000005ac3fc	mov	w2, #0x1
00000000005ac400	bl	__ZN5ccSet6SetMemEib
00000000005ac404	ldr	w8, [x19, #0x4]
00000000005ac408	orr	w9, w8, #0x2
00000000005ac40c	cmp	w9, #0xa
00000000005ac410	b.ne	0x5ac428
00000000005ac414	add	x0, sp, #0x8
00000000005ac418	mov	w1, #0x2
00000000005ac41c	mov	w2, #0x1
00000000005ac420	bl	__ZN5ccSet6SetMemEib
00000000005ac424	ldr	w8, [x19, #0x4]
00000000005ac428	sub	w8, w8, #0x9
00000000005ac42c	cmp	w8, #0x1
00000000005ac430	b.hi	0x5ac444
00000000005ac434	add	x0, sp, #0x8
00000000005ac438	mov	w1, #0x6
00000000005ac43c	mov	w2, #0x1
00000000005ac440	bl	__ZN5ccSet6SetMemEib
00000000005ac444	add	x0, x20, #0x30
00000000005ac448	add	x1, sp, #0x8
00000000005ac44c	bl	__ZN5ccSetaSERKS_
00000000005ac450	add	x0, sp, #0x8
00000000005ac454	bl	__ZN5ccSetD1Ev
00000000005ac458	ldp	x29, x30, [sp, #0x90]
00000000005ac45c	ldp	x20, x19, [sp, #0x80]
00000000005ac460	ldp	x22, x21, [sp, #0x70]
00000000005ac464	ldp	x24, x23, [sp, #0x60]
00000000005ac468	add	sp, sp, #0xa0
00000000005ac46c	ret
00000000005ac470	mov	x19, x0
00000000005ac474	add	x0, sp, #0x8
00000000005ac478	bl	__ZN5ccSetD1Ev
00000000005ac47c	mov	x0, x19
00000000005ac480	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LineMoleculeCCGenerator::ValidateHydrogenCounts(bool, int, int)`

- **符号原名**：`__ZN23LineMoleculeCCGenerator22ValidateHydrogenCountsEbii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
00000000005ac484	stp	x28, x27, [sp, #-0x60]!
00000000005ac488	stp	x26, x25, [sp, #0x10]
00000000005ac48c	stp	x24, x23, [sp, #0x20]
00000000005ac490	stp	x22, x21, [sp, #0x30]
00000000005ac494	stp	x20, x19, [sp, #0x40]
00000000005ac498	stp	x29, x30, [sp, #0x50]
00000000005ac49c	add	x29, sp, #0x50
00000000005ac4a0	cmp	w2, w3
00000000005ac4a4	b.ne	0x5ac4cc
00000000005ac4a8	mov	w22, #0x0
00000000005ac4ac	and	w0, w22, #0x1
00000000005ac4b0	ldp	x29, x30, [sp, #0x50]
00000000005ac4b4	ldp	x20, x19, [sp, #0x40]
00000000005ac4b8	ldp	x22, x21, [sp, #0x30]
00000000005ac4bc	ldp	x24, x23, [sp, #0x20]
00000000005ac4c0	ldp	x26, x25, [sp, #0x10]
00000000005ac4c4	ldp	x28, x27, [sp], #0x60
00000000005ac4c8	ret
00000000005ac4cc	mov	x19, x0
00000000005ac4d0	mov	w22, #0x0
00000000005ac4d4	sxtw	x23, w3
00000000005ac4d8	ldr	x8, [x0, #0x38]
00000000005ac4dc	ldr	x8, [x8]
00000000005ac4e0	mov	w24, #0xe8
00000000005ac4e4	smaddl	x25, w2, w24, x8
00000000005ac4e8	mov	w26, #0x1
00000000005ac4ec	mov	x27, #0x200
00000000005ac4f0	movk	x27, #0x2, lsl #16
00000000005ac4f4	movk	x27, #0x8, lsl #32
00000000005ac4f8	movk	x27, #0x20, lsl #48
00000000005ac4fc	mov	w28, #0x38
00000000005ac500	ldr	w20, [x25, #0x44]
00000000005ac504	cmn	w20, #0x1
00000000005ac508	b.eq	0x5ac558
00000000005ac50c	ldrsw	x8, [x25]
00000000005ac510	ldrsw	x10, [x19, #0x50]
00000000005ac514	ldr	x9, [x19, #0x8]
00000000005ac518	sub	x8, x8, x10
00000000005ac51c	ldr	w21, [x9, x8, lsl #2]
00000000005ac520	ldr	x0, [x19]
00000000005ac524	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000005ac528	ldr	x1, [x19]
00000000005ac52c	mov	x2, x21
00000000005ac530	mov	x3, x20
00000000005ac534	bl	__ZNK5ccVal42SetValenceOverrideForImplicitHydrogenCountEP10ccMoleculeii
00000000005ac538	orr	w22, w22, w0
00000000005ac53c	add	x25, x25, #0xe8
00000000005ac540	ldr	x8, [x19, #0x38]
00000000005ac544	ldr	x8, [x8]
00000000005ac548	smaddl	x8, w23, w24, x8
00000000005ac54c	cmp	x25, x8
00000000005ac550	b.ne	0x5ac500
00000000005ac554	b	0x5ac4ac
00000000005ac558	ldr	w8, [x25, #0x8]
00000000005ac55c	cmp	w8, #0x7
00000000005ac560	b.ne	0x5ac59c
00000000005ac564	ldr	x0, [x19]
00000000005ac568	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000005ac56c	ldrsw	x8, [x25]
00000000005ac570	ldrsw	x9, [x19, #0x50]
00000000005ac574	sub	x8, x8, x9
00000000005ac578	ldr	x9, [x19, #0x8]
00000000005ac57c	ldrsw	x10, [x9, x8, lsl #2]
00000000005ac580	ldr	x11, [x0, #0x30]
00000000005ac584	ldr	w10, [x11, x10, lsl #2]
00000000005ac588	cmp	w10, #0x4
00000000005ac58c	b.ne	0x5ac598
00000000005ac590	mov	w20, #0x1
00000000005ac594	b	0x5ac51c
00000000005ac598	ldr	w8, [x25, #0x8]
00000000005ac59c	tbz	w8, #0x0, 0x5ac53c
00000000005ac5a0	mov	w9, w8
00000000005ac5a4	cmp	w8, #0x35
00000000005ac5a8	lsl	x9, x26, x9
00000000005ac5ac	and	x9, x9, x27
00000000005ac5b0	ccmp	x9, #0x0, #0x4, ls
00000000005ac5b4	b.ne	0x5ac5c0
00000000005ac5b8	cmp	w8, #0x55
00000000005ac5bc	b.ne	0x5ac53c
00000000005ac5c0	ldr	x0, [x19]
00000000005ac5c4	mov	w1, #0x20
00000000005ac5c8	mov	w2, #0x10
00000000005ac5cc	mov	w3, #0x0
00000000005ac5d0	mov	x4, #0x0
00000000005ac5d4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000005ac5d8	ldrsw	x8, [x25]
00000000005ac5dc	ldrsw	x9, [x19, #0x50]
00000000005ac5e0	sub	x8, x8, x9
00000000005ac5e4	ldr	x9, [x19, #0x8]
00000000005ac5e8	ldrsw	x10, [x9, x8, lsl #2]
00000000005ac5ec	ldr	x11, [x0, #0x38]
00000000005ac5f0	smull	x10, w10, w28
00000000005ac5f4	ldr	w10, [x11, x10]
00000000005ac5f8	cmp	w10, #0x1
00000000005ac5fc	b.lt	0x5ac53c
00000000005ac600	mov	w20, #0x0
00000000005ac604	b	0x5ac51c
```

### `LineMoleculeCCGenerator::LineMoleculeCCGenerator(LineNotationMol const&, ccMolecule*, int*, int*, int, int, int)`

- **符号原名**：`__ZN23LineMoleculeCCGeneratorC2ERK15LineNotationMolP10ccMoleculePiS5_iii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
00000000005aed88	sub	sp, sp, #0x70
00000000005aed8c	stp	x28, x27, [sp, #0x10]
00000000005aed90	stp	x26, x25, [sp, #0x20]
00000000005aed94	stp	x24, x23, [sp, #0x30]
00000000005aed98	stp	x22, x21, [sp, #0x40]
00000000005aed9c	stp	x20, x19, [sp, #0x50]
00000000005aeda0	stp	x29, x30, [sp, #0x60]
00000000005aeda4	add	x29, sp, #0x60
00000000005aeda8	mov	x20, x7
00000000005aedac	mov	x21, x6
00000000005aedb0	mov	x22, x5
00000000005aedb4	mov	x23, x4
00000000005aedb8	mov	x24, x3
00000000005aedbc	mov	x25, x1
00000000005aedc0	mov	x19, x0
00000000005aedc4	mov	x27, x0
00000000005aedc8	str	x2, [x27], #0x20
00000000005aedcc	add	x26, x0, #0x8
00000000005aedd0	ldp	x9, x8, [x1]
00000000005aedd4	sub	x8, x8, x9
00000000005aedd8	asr	x8, x8, #3
00000000005aeddc	mov	x9, #0xc235
00000000005aede0	movk	x9, #0x4f72, lsl #16
00000000005aede4	movk	x9, #0x2c23, lsl #32
00000000005aede8	movk	x9, #0x34f7, lsl #48
00000000005aedec	mul	x1, x8, x9
00000000005aedf0	str	wzr, [sp, #0xc]
00000000005aedf4	add	x2, sp, #0xc
00000000005aedf8	mov	x0, x26
00000000005aedfc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000005aee00	ldp	x9, x8, [x25, #0x18]
00000000005aee04	sub	x8, x8, x9
00000000005aee08	asr	x8, x8, #4
00000000005aee0c	mov	x9, #-0x5555555555555556
00000000005aee10	movk	x9, #0xaaab
00000000005aee14	mul	x1, x8, x9
00000000005aee18	str	wzr, [sp, #0x8]
00000000005aee1c	add	x2, sp, #0x8
00000000005aee20	mov	x0, x27
00000000005aee24	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000005aee28	stp	x25, x24, [x19, #0x38]
00000000005aee2c	str	x23, [x19, #0x48]
00000000005aee30	stp	w22, w21, [x19, #0x50]
00000000005aee34	str	w20, [x19, #0x58]
00000000005aee38	mov	x0, x19
00000000005aee3c	ldp	x29, x30, [sp, #0x60]
00000000005aee40	ldp	x20, x19, [sp, #0x50]
00000000005aee44	ldp	x22, x21, [sp, #0x40]
00000000005aee48	ldp	x24, x23, [sp, #0x30]
00000000005aee4c	ldp	x26, x25, [sp, #0x20]
00000000005aee50	ldp	x28, x27, [sp, #0x10]
00000000005aee54	add	sp, sp, #0x70
00000000005aee58	ret
00000000005aee5c	mov	x20, x0
00000000005aee60	ldr	x0, [x26]
00000000005aee64	cbz	x0, 0x5aee70
00000000005aee68	str	x0, [x19, #0x10]
00000000005aee6c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005aee70	mov	x0, x20
00000000005aee74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LineMoleculeCCGenerator::~LineMoleculeCCGenerator()`

- **符号原名**：`__ZN23LineMoleculeCCGeneratorD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000005adbf0	stp	x20, x19, [sp, #-0x20]!
00000000005adbf4	stp	x29, x30, [sp, #0x10]
00000000005adbf8	add	x29, sp, #0x10
00000000005adbfc	mov	x19, x0
00000000005adc00	ldr	x0, [x0, #0x20]
00000000005adc04	cbz	x0, 0x5adc10
00000000005adc08	str	x0, [x19, #0x28]
00000000005adc0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005adc10	ldr	x0, [x19, #0x8]
00000000005adc14	cbz	x0, 0x5adc20
00000000005adc18	str	x0, [x19, #0x10]
00000000005adc1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005adc20	mov	x0, x19
00000000005adc24	ldp	x29, x30, [sp, #0x10]
00000000005adc28	ldp	x20, x19, [sp], #0x20
00000000005adc2c	ret
```

