# 类反汇编规范：`ChemNmrResults`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：17

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemNmrResults::ChemNmrResults(CdSelection const&, ChemNmrCalculator::Nucleus const&)` | 1 | Trivial/Inline |
| `ChemNmrResults::ProcessResultData(ChemNMR::Results&, ChemNmrMoleculeImpl*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 590 | Complex |
| `ChemNmrResults::~ChemNmrResults()` | 23 | Medium |
| `ChemNmrResults::~ChemNmrResults()` | 1 | Trivial/Inline |
| `ChemNmrResults::~ChemNmrResults()` | 5 | Medium |
| `ChemNmrResults::ChemNmrResults(CdSelection const&, ChemNmrCalculator::Nucleus const&)` | 312 | Complex |
| `ChemNmrResults::CopyMoleculeToDocument(CdSelection const&)` | 407 | Complex |
| `ChemNmrResults::SproutAtoms(Page*, std::__1::vector<ChemNMR::SproutedAtom, std::__1::allocator<ChemNMR::SproutedAtom>> const&, ChemNmrMoleculeImpl*)` | 370 | Complex |
| `ChemNmrResults::CreateSpectrum(Page*, ChemNMR::Results&, double*)` | 120 | Complex |
| `ChemNmrResults::CreateObjectTags(Page*, ChemNmrMoleculeImpl*, ChemNMR::Results*, double)` | 317 | Complex |
| `ChemNmrResults::PositionMolecule(cs::PointTemplate3D<double> const&)` | 28 | Medium |
| `ChemNmrResults::IsValidShift(double)` | 25 | Medium |
| `ChemNmrResults::GenerateShiftLabelText(ChemNMR::ShiftValue const&)` | 126 | Complex |
| `ChemNmrResults::CreateSpectrumData(std::__1::map<int, ChemNMR::ShiftValue, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ChemNMR::ShiftValue>>> const&, Mimer_Plot*, double*, double*, double*, double**)` | 235 | Complex |
| `ChemNmrResults::FindShiftRanges(std::__1::map<int, ChemNMR::ShiftValue, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ChemNMR::ShiftValue>>> const&, double*, double*)` | 91 | Complex |
| `ChemNmrResults::GetShiftRange(ChemNMR::ShiftValue const&, double, double)` | 118 | Complex |
| `ChemNmrResults::CreateDocument()` | 46 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemNmrResults::ProcessResultData(ChemNMR::Results&, ChemNmrMoleculeImpl*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14ChemNmrResults17ProcessResultDataERN7ChemNMR7ResultsEP19ChemNmrMoleculeImplRKNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：590 行

```asm
00000000000c3fa8	sub	sp, sp, #0x160
00000000000c3fac	stp	d9, d8, [sp, #0xf0]
00000000000c3fb0	stp	x28, x27, [sp, #0x100]
00000000000c3fb4	stp	x26, x25, [sp, #0x110]
00000000000c3fb8	stp	x24, x23, [sp, #0x120]
00000000000c3fbc	stp	x22, x21, [sp, #0x130]
00000000000c3fc0	stp	x20, x19, [sp, #0x140]
00000000000c3fc4	stp	x29, x30, [sp, #0x150]
00000000000c3fc8	add	x29, sp, #0x150
00000000000c3fcc	mov	x22, x2
00000000000c3fd0	mov	x20, x1
00000000000c3fd4	mov	x19, x0
00000000000c3fd8	ldr	x0, [x0, #0x8]
00000000000c3fdc	bl	__ZN12DocumentBase11GetMainPageEv
00000000000c3fe0	ldr	x8, [x20, #0x18]
00000000000c3fe4	cbz	x8, 0xc4780
00000000000c3fe8	mov	x21, x0
00000000000c3fec	ldr	x0, [x19, #0x8]
00000000000c3ff0	mov	w1, #0x805
00000000000c3ff4	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000000c3ff8	bl	__ZNK9CDVariant8AsDoubleEv
00000000000c3ffc	fmov	d8, d0
00000000000c4000	add	x2, x20, #0x20
00000000000c4004	mov	x0, x19
00000000000c4008	mov	x1, x21
00000000000c400c	mov	x3, x22
00000000000c4010	bl	__ZN14ChemNmrResults11SproutAtomsEP4PageRKNSt3__16vectorIN7ChemNMR12SproutedAtomENS2_9allocatorIS5_EEEEP19ChemNmrMoleculeImpl
00000000000c4014	stur	xzr, [x29, #-0x70]
00000000000c4018	sub	x3, x29, #0x70
00000000000c401c	mov	x0, x19
00000000000c4020	mov	x1, x21
00000000000c4024	mov	x2, x20
00000000000c4028	bl	__ZN14ChemNmrResults14CreateSpectrumEP4PageRN7ChemNMR7ResultsEPd
00000000000c402c	str	x0, [x19, #0x40]
00000000000c4030	ldr	x0, [x19, #0x30]
00000000000c4034	adrp	x1, 1608 ; 0x70c000
00000000000c4038	add	x1, x1, #0x890
00000000000c403c	bl	__ZNK17ChemNmrCalculator7NucleuseqERKS0_
00000000000c4040	cmp	w0, #0x0
00000000000c4044	adrp	x8, 1219 ; 0x587000
00000000000c4048	ldr	d0, [x8, #0x6e8]
00000000000c404c	adrp	x8, 1220 ; 0x588000
00000000000c4050	ldr	d1, [x8, #0x530]
00000000000c4054	fcsel	d0, d1, d0, ne
00000000000c4058	mov	x0, x19
00000000000c405c	mov	x1, x21
00000000000c4060	mov	x2, x22
00000000000c4064	mov	x3, x20
00000000000c4068	bl	__ZN14ChemNmrResults16CreateObjectTagsEP4PageP19ChemNmrMoleculeImplPN7ChemNMR7ResultsEd
00000000000c406c	fadd	d9, d8, d8
00000000000c4070	ldr	x0, [x19, #0x10]
00000000000c4074	ldr	x8, [x0]
00000000000c4078	ldr	x9, [x8, #0x1d0]
00000000000c407c	add	x8, sp, #0x20
00000000000c4080	blr	x9
00000000000c4084	ldr	d0, [sp, #0x30]
00000000000c4088	adrp	x8, 1222 ; 0x58a000
00000000000c408c	ldr	d1, [x8, #0xd98]
00000000000c4090	fadd	d0, d0, d1
00000000000c4094	stp	d9, d0, [sp]
00000000000c4098	str	xzr, [sp, #0x10]
00000000000c409c	mov	x1, sp
00000000000c40a0	mov	x0, x19
00000000000c40a4	bl	__ZN14ChemNmrResults16PositionMoleculeERKN2cs15PointTemplate3DIdEE
00000000000c40a8	adrp	x8, 1228 ; 0x590000
00000000000c40ac	add	x8, x8, #0xd94
00000000000c40b0	ldr	w22, [x8]
00000000000c40b4	mov	x0, x21
00000000000c40b8	mov	x1, #0x0
00000000000c40bc	mov	x2, x22
00000000000c40c0	bl	__ZN4Page11MakeCDTitleEPK6CDTexti
00000000000c40c4	mov	x23, x0
00000000000c40c8	str	x0, [x19, #0x38]
00000000000c40cc	add	x0, x19, #0x18
00000000000c40d0	add	x8, sp, #0x20
00000000000c40d4	mov	w1, #0x0
00000000000c40d8	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000000c40dc	ldr	d0, [sp, #0x30]
00000000000c40e0	fadd	d0, d8, d0
00000000000c40e4	stp	d8, d0, [sp]
00000000000c40e8	str	xzr, [sp, #0x10]
00000000000c40ec	mov	x1, sp
00000000000c40f0	mov	x0, x23
00000000000c40f4	bl	__ZN6CDText16SetTitleDefaultsERKN2cs15PointTemplate3DIdEE
00000000000c40f8	mov	x0, x21
00000000000c40fc	mov	w1, #0x81a
00000000000c4100	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000000c4104	bl	__ZNK9CDVariant5AsIntEv
00000000000c4108	ldr	x8, [x19, #0x38]
00000000000c410c	ldr	x8, [x8, #0x108]
00000000000c4110	strh	w0, [x8, #0x2]
00000000000c4114	ldr	x8, [x19, #0x10]
00000000000c4118	ldr	x8, [x8, #0x108]
00000000000c411c	ldr	d0, [x8, #0x8]
00000000000c4120	adrp	x25, 1542 ; 0x6ca000
00000000000c4124	add	x25, x25, #0xb18
00000000000c4128	ldr	d1, [x25]
00000000000c412c	fdiv	d0, d0, d1
00000000000c4130	fcvtzs	w8, d0
00000000000c4134	str	w8, [sp]
00000000000c4138	adrp	x8, 1547 ; 0x6cf000
00000000000c413c	add	x8, x8, #0xea0
00000000000c4140	ldaprb	w8, [x8]
00000000000c4144	tbz	w8, #0x0, 0xc47a4
00000000000c4148	adrp	x8, 1547 ; 0x6cf000
00000000000c414c	ldr	x10, [x8, #0xe90]
00000000000c4150	ldr	w9, [sp]
00000000000c4154	cbz	x10, 0xc4194
00000000000c4158	adrp	x11, 1547 ; 0x6cf000
00000000000c415c	add	x11, x11, #0xe90
00000000000c4160	mov	x8, x11
00000000000c4164	ldr	w12, [x10, #0x1c]
00000000000c4168	add	x13, x10, #0x8
00000000000c416c	cmp	w12, w9
00000000000c4170	csel	x12, x13, x10, lt
00000000000c4174	csel	x8, x8, x10, lt
00000000000c4178	ldr	x10, [x12]
00000000000c417c	cbnz	x10, 0xc4164
00000000000c4180	cmp	x8, x11
00000000000c4184	b.eq	0xc4194
00000000000c4188	ldr	w10, [x8, #0x1c]
00000000000c418c	cmp	w9, w10
00000000000c4190	b.ge	0xc42b0
00000000000c4194	scvtf	d0, w9
00000000000c4198	ldr	d1, [x25]
00000000000c419c	fmov	d2, #4.00000000
00000000000c41a0	fmul	d2, d1, d2
00000000000c41a4	fcvtzs	w8, d1
00000000000c41a8	fcmp	d2, d0
00000000000c41ac	csinc	w8, w8, wzr, mi
00000000000c41b0	sdiv	w9, w9, w8
00000000000c41b4	mov	w10, #0x3
00000000000c41b8	cmp	w9, #0x3
00000000000c41bc	csel	w9, w9, w10, gt
00000000000c41c0	cmp	w9, #0xa
00000000000c41c4	b.lo	0xc41dc
00000000000c41c8	cmp	w9, #0x14
00000000000c41cc	b.hs	0xc41e4
00000000000c41d0	mov	w10, #0xc
00000000000c41d4	mov	w11, #0x2
00000000000c41d8	b	0xc4214
00000000000c41dc	mov	w10, #0x1
00000000000c41e0	b	0xc4228
00000000000c41e4	mov	w10, #0xcccd
00000000000c41e8	movk	w10, #0xcccc, lsl #16
00000000000c41ec	umull	x10, w9, w10
00000000000c41f0	lsr	x12, x10, #35
00000000000c41f4	mov	w10, #0x6
00000000000c41f8	mov	w11, #0x1
00000000000c41fc	lsl	w11, w11, #1
00000000000c4200	lsl	w10, w10, #1
00000000000c4204	lsr	w13, w12, #1
00000000000c4208	cmp	w12, #0x1
00000000000c420c	mov	x12, x13
00000000000c4210	b.hi	0xc41fc
00000000000c4214	cmp	w11, #0x0
00000000000c4218	cinc	w12, w11, lt
00000000000c421c	asr	w12, w12, #1
00000000000c4220	cmp	w9, w10
00000000000c4224	csel	w10, w11, w12, ge
00000000000c4228	sub	w9, w9, w10
00000000000c422c	mul	w24, w9, w8
00000000000c4230	mov	x8, sp
00000000000c4234	str	x8, [sp, #0x20]
00000000000c4238	adrp	x23, 1547 ; 0x6cf000
00000000000c423c	add	x23, x23, #0xe88
00000000000c4240	adrp	x2, 1462 ; 0x67a000
00000000000c4244	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000c4248	mov	x1, sp
00000000000c424c	add	x3, sp, #0x20
00000000000c4250	sub	x4, x29, #0x88
00000000000c4254	mov	x0, x23
00000000000c4258	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000c425c	str	w24, [x0, #0x20]
00000000000c4260	ldr	x10, [x23, #0x8]
00000000000c4264	cbz	x10, 0xc42a8
00000000000c4268	adrp	x11, 1547 ; 0x6cf000
00000000000c426c	add	x11, x11, #0xe90
00000000000c4270	ldr	w9, [sp]
00000000000c4274	mov	x8, x11
00000000000c4278	ldr	w12, [x10, #0x1c]
00000000000c427c	add	x13, x10, #0x8
00000000000c4280	cmp	w12, w9
00000000000c4284	csel	x12, x13, x10, lt
00000000000c4288	csel	x8, x8, x10, lt
00000000000c428c	ldr	x10, [x12]
00000000000c4290	cbnz	x10, 0xc4278
00000000000c4294	cmp	x8, x11
00000000000c4298	b.eq	0xc42a8
00000000000c429c	ldr	w10, [x8, #0x1c]
00000000000c42a0	cmp	w9, w10
00000000000c42a4	b.ge	0xc42b0
00000000000c42a8	adrp	x8, 1547 ; 0x6cf000
00000000000c42ac	add	x8, x8, #0xe90
00000000000c42b0	ldr	w8, [x8, #0x20]
00000000000c42b4	scvtf	d0, w8
00000000000c42b8	ldr	d1, [x25]
00000000000c42bc	fmul	d0, d1, d0
00000000000c42c0	ldr	x8, [x19, #0x38]
00000000000c42c4	ldr	x8, [x8, #0x108]
00000000000c42c8	str	d0, [x8, #0x8]
00000000000c42cc	adrp	x1, 1363 ; 0x617000
00000000000c42d0	add	x1, x1, #0x8f3 ; literal pool for: "good"
00000000000c42d4	sub	x0, x29, #0x88
00000000000c42d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c42dc	adrp	x1, 1363 ; 0x617000
00000000000c42e0	add	x1, x1, #0x8f8 ; literal pool for: "medium"
00000000000c42e4	sub	x0, x29, #0xa0
00000000000c42e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c42ec	adrp	x1, 1363 ; 0x617000
00000000000c42f0	add	x1, x1, #0x8ff ; literal pool for: "rough"
00000000000c42f4	add	x0, sp, #0x98
00000000000c42f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c42fc	ldr	x23, [x19, #0x38]
00000000000c4300	adrp	x0, 1363 ; 0x617000
00000000000c4304	add	x0, x0, #0x905 ; literal pool for: "Estimation quality is indicated by color: "
00000000000c4308	add	x8, sp, #0x48
00000000000c430c	sub	x1, x29, #0x88
00000000000c4310	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000000c4314	adrp	x1, 1363 ; 0x617000
00000000000c4318	add	x1, x1, #0x930 ; literal pool for: ", "
00000000000c431c	add	x0, sp, #0x48
00000000000c4320	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000c4324	ldr	q0, [x0]
00000000000c4328	ldr	x8, [x0, #0x10]
00000000000c432c	str	x8, [sp, #0x70]
00000000000c4330	str	q0, [sp, #0x60]
00000000000c4334	stp	xzr, xzr, [x0, #0x8]
00000000000c4338	str	xzr, [x0]
00000000000c433c	ldurb	w8, [x29, #-0x89]
00000000000c4340	sxtb	w9, w8
00000000000c4344	ldp	x10, x11, [x29, #-0xa0]
00000000000c4348	cmp	w9, #0x0
00000000000c434c	sub	x9, x29, #0xa0
00000000000c4350	csel	x1, x10, x9, lt
00000000000c4354	csel	x2, x11, x8, lt
00000000000c4358	add	x0, sp, #0x60
00000000000c435c	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000c4360	ldr	q0, [x0]
00000000000c4364	ldr	x8, [x0, #0x10]
00000000000c4368	str	x8, [sp, #0x90]
00000000000c436c	str	q0, [sp, #0x80]
00000000000c4370	stp	xzr, xzr, [x0, #0x8]
00000000000c4374	str	xzr, [x0]
00000000000c4378	adrp	x1, 1363 ; 0x617000
00000000000c437c	add	x1, x1, #0x930 ; literal pool for: ", "
00000000000c4380	add	x0, sp, #0x80
00000000000c4384	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000c4388	ldr	q0, [x0]
00000000000c438c	ldr	x8, [x0, #0x10]
; ... (truncated 340 instructions)
```

### `ChemNmrResults::CopyMoleculeToDocument(CdSelection const&)`

- **符号原名**：`__ZN14ChemNmrResults22CopyMoleculeToDocumentERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：407 行

```asm
00000000000c5090	stp	x28, x27, [sp, #-0x60]!
00000000000c5094	stp	x26, x25, [sp, #0x10]
00000000000c5098	stp	x24, x23, [sp, #0x20]
00000000000c509c	stp	x22, x21, [sp, #0x30]
00000000000c50a0	stp	x20, x19, [sp, #0x40]
00000000000c50a4	stp	x29, x30, [sp, #0x50]
00000000000c50a8	add	x29, sp, #0x50
00000000000c50ac	sub	sp, sp, #0x3a0
00000000000c50b0	mov	x23, x1
00000000000c50b4	mov	x20, x0
00000000000c50b8	ldr	x0, [x0, #0x8]
00000000000c50bc	bl	__ZN12DocumentBase11GetMainPageEv
00000000000c50c0	mov	x19, x0
00000000000c50c4	ldr	x0, [x20, #0x8]
00000000000c50c8	bl	__ZNK12DocumentBase10AllObjectsEv
00000000000c50cc	ldr	x8, [x0]
00000000000c50d0	ldr	x8, [x8, #0x10]
00000000000c50d4	blr	x8
00000000000c50d8	mov	x1, x0
00000000000c50dc	sub	x0, x29, #0x68
00000000000c50e0	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000c50e4	mov	x0, x23
00000000000c50e8	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
00000000000c50ec	mov	x21, x0
00000000000c50f0	mov	x0, x23
00000000000c50f4	bl	__ZNK11CdSelection21RefreshCachedBracketsEv
00000000000c50f8	ldr	x8, [x23, #0x38]
00000000000c50fc	ldr	x8, [x8, #0x10]
00000000000c5100	cbz	x8, 0xc5188
00000000000c5104	ldr	x8, [x23]
00000000000c5108	ldr	x8, [x8, #0x98]
00000000000c510c	mov	x0, x23
00000000000c5110	blr	x8
00000000000c5114	add	x0, x0, #0x518
00000000000c5118	bl	__ZNK11CdSelection18GetBracketAnalyzerEv
00000000000c511c	mov	x24, x0
00000000000c5120	cbz	x0, 0xc5190
00000000000c5124	ldp	x9, x8, [x24, #0x8]
00000000000c5128	cmp	x9, x8
00000000000c512c	b.eq	0xc519c
00000000000c5130	mov	w25, #0x0
00000000000c5134	add	x26, x9, #0x8
00000000000c5138	mov	w22, #0x4
00000000000c513c	ldur	x9, [x26, #-0x8]
00000000000c5140	ldr	x10, [x9, #0x58]
00000000000c5144	cbz	x10, 0xc5170
00000000000c5148	ldr	x1, [x9, #0x30]
00000000000c514c	ldr	x8, [x23]
00000000000c5150	ldr	x8, [x8, #0x68]
00000000000c5154	mov	x0, x23
00000000000c5158	blr	x8
00000000000c515c	orr	w8, w22, #0x40
00000000000c5160	cmp	w0, #0x0
00000000000c5164	csel	w22, w8, w22, ne
00000000000c5168	csinc	w25, w25, wzr, eq
00000000000c516c	ldr	x8, [x24, #0x10]
00000000000c5170	and	w9, w25, #0x1
00000000000c5174	cmp	x26, x8
00000000000c5178	b.eq	0xc51a4
00000000000c517c	add	x26, x26, #0x8
00000000000c5180	cbz	w9, 0xc513c
00000000000c5184	b	0xc51a4
00000000000c5188	mov	w23, #0x0
00000000000c518c	b	0xc528c
00000000000c5190	mov	w23, #0x0
00000000000c5194	mov	w22, #0x4
00000000000c5198	b	0xc51ac
00000000000c519c	mov	w9, #0x0
00000000000c51a0	mov	w22, #0x4
00000000000c51a4	cmp	w9, #0x0
00000000000c51a8	cset	w23, ne
00000000000c51ac	sub	x8, x29, #0x70
00000000000c51b0	mov	x0, x21
00000000000c51b4	mov	x1, #0x0
00000000000c51b8	mov	x2, #0x0
00000000000c51bc	mov	x3, x22
00000000000c51c0	mov	x4, #0x0
00000000000c51c4	mov	w5, #0x10
00000000000c51c8	bl	0x57328c ; symbol stub for: __Z15CdxToCcMoleculePK11CDXDocumentPNSt3__18multimapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEEPNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEEjPNS2_6vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS7_IcEEEENS7_ISO_EEEEPP5ccErr
00000000000c51cc	ldur	x0, [x29, #-0x70]
00000000000c51d0	cbnz	x0, 0xc5248
00000000000c51d4	add	x8, sp, #0x110
00000000000c51d8	mov	x0, x21
00000000000c51dc	mov	x1, #0x0
00000000000c51e0	mov	x2, #0x0
00000000000c51e4	mov	w3, #0x8
00000000000c51e8	mov	x4, #0x0
00000000000c51ec	mov	x5, #0x0
00000000000c51f0	bl	0x57328c ; symbol stub for: __Z15CdxToCcMoleculePK11CDXDocumentPNSt3__18multimapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEEPNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEEjPNS2_6vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS7_IcEEEENS7_ISO_EEEEPP5ccErr
00000000000c51f4	ldr	x8, [sp, #0x110]
00000000000c51f8	str	xzr, [sp, #0x110]
00000000000c51fc	ldur	x0, [x29, #-0x70]
00000000000c5200	stur	x8, [x29, #-0x70]
00000000000c5204	cbz	x0, 0xc522c
00000000000c5208	ldr	x8, [x0]
00000000000c520c	ldr	x8, [x8, #0x8]
00000000000c5210	blr	x8
00000000000c5214	ldr	x0, [sp, #0x110]
00000000000c5218	str	xzr, [sp, #0x110]
00000000000c521c	cbz	x0, 0xc522c
00000000000c5220	ldr	x8, [x0]
00000000000c5224	ldr	x8, [x8, #0x8]
00000000000c5228	blr	x8
00000000000c522c	ldur	x0, [x29, #-0x70]
00000000000c5230	ldr	x8, [x0]
00000000000c5234	ldr	x8, [x8, #0x118]
00000000000c5238	blr	x8
00000000000c523c	ldur	x0, [x29, #-0x70]
00000000000c5240	cbz	x0, 0xc552c
00000000000c5244	mov	w23, #0x0
00000000000c5248	mov	x1, #0x0
00000000000c524c	mov	x2, #0x0
00000000000c5250	mov	x3, #0x0
00000000000c5254	mov	x4, x22
00000000000c5258	mov	w5, #0x0
00000000000c525c	mov	x6, #0x0
00000000000c5260	mov	x7, #0x0
00000000000c5264	bl	0x573280 ; symbol stub for: __Z15CcMoleculeToCdxRK20ccMoleculeOrReactionPKcPNSt3__13mapIPK10ccMoleculeNS4_6vectorIiNS4_9allocatorIiEEEENS4_4lessIS8_EENSA_INS4_4pairIKS8_SC_EEEEEESK_jbPK8ccRect2DPK17ccDrawingSettings
00000000000c5268	mov	x21, x0
00000000000c526c	mov	w22, #0x1
00000000000c5270	ldur	x0, [x29, #-0x70]
00000000000c5274	stur	xzr, [x29, #-0x70]
00000000000c5278	cbz	x0, 0xc5288
00000000000c527c	ldr	x8, [x0]
00000000000c5280	ldr	x8, [x8, #0x8]
00000000000c5284	blr	x8
00000000000c5288	tbz	w22, #0x0, 0xc5500
00000000000c528c	stp	xzr, xzr, [sp, #0x110]
00000000000c5290	str	xzr, [sp, #0x120]
00000000000c5294	adrp	x1, 1359 ; 0x614000
00000000000c5298	add	x1, x1, #0xcff ; literal pool for: ""
00000000000c529c	add	x0, sp, #0x20
00000000000c52a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c52a4	add	x5, sp, #0x110
00000000000c52a8	add	x7, sp, #0x20
00000000000c52ac	mov	x0, x19
00000000000c52b0	mov	x1, x21
00000000000c52b4	mov	w2, #0x1
00000000000c52b8	mov	w3, #0x2
00000000000c52bc	mov	x4, #0x0
00000000000c52c0	mov	x6, #0x0
00000000000c52c4	bl	__Z7ReadCDXP4PagePK11CDXDocument11CDXReadType15PastePreferencePNSt3__13mapIiP6CDAtomNS6_4lessIiEENS6_9allocatorINS6_4pairIKiS9_EEEEEERKN2cs15PointTemplate3DIdEEPbRKNS6_12basic_stringIcNS6_11char_traitsIcEENSC_IcEEEE
00000000000c52c8	ldrsb	w8, [sp, #0x37]
00000000000c52cc	tbz	w8, #0x1f, 0xc52d8
00000000000c52d0	ldr	x0, [sp, #0x20]
00000000000c52d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c52d8	ldr	x0, [x20, #0x8]
00000000000c52dc	bl	__ZNK12DocumentBase10AllObjectsEv
00000000000c52e0	ldr	x8, [x0]
00000000000c52e4	ldr	x8, [x8, #0x10]
00000000000c52e8	blr	x8
00000000000c52ec	mov	x1, x0
00000000000c52f0	sub	x0, x29, #0x88
00000000000c52f4	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000c52f8	sub	x0, x29, #0x88
00000000000c52fc	sub	x1, x29, #0x68
00000000000c5300	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000000c5304	adrp	x21, 1466 ; 0x67f000
00000000000c5308	add	x21, x21, #0x120
00000000000c530c	cbz	w23, 0xc5360
00000000000c5310	add	x0, sp, #0x110
00000000000c5314	sub	x2, x29, #0x88
00000000000c5318	mov	x1, x19
00000000000c531c	mov	w3, #0x0
00000000000c5320	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000c5324	mov	w8, #0x100
00000000000c5328	strh	w8, [sp, #0x20]
00000000000c532c	mov	w8, #0x1
00000000000c5330	strb	w8, [sp, #0x22]
00000000000c5334	add	x22, sp, #0x110
00000000000c5338	add	x0, sp, #0x20
00000000000c533c	add	x1, sp, #0x110
00000000000c5340	bl	__ZNK20ObjectCleanupHandler16CleanUpStructureERK11CdSelection
00000000000c5344	add	x8, x21, #0x10
00000000000c5348	str	x8, [sp, #0x110]
00000000000c534c	add	x0, x22, #0x238
00000000000c5350	ldr	x1, [sp, #0x350]
00000000000c5354	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000c5358	add	x0, sp, #0x110
00000000000c535c	bl	__ZN11CdSelectionD2Ev
00000000000c5360	add	x0, sp, #0x110
00000000000c5364	sub	x2, x29, #0x88
00000000000c5368	mov	x1, x19
00000000000c536c	mov	w3, #0x0
00000000000c5370	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000c5374	movi.2d	v0, #0000000000000000
00000000000c5378	stur	q0, [sp, #0x38]
00000000000c537c	add	x8, sp, #0x20
00000000000c5380	str	xzr, [sp, #0x108]
00000000000c5384	stur	q0, [x8, #0xd8]
00000000000c5388	stur	q0, [x8, #0xc8]
00000000000c538c	stur	q0, [x8, #0xb8]
00000000000c5390	stur	q0, [x8, #0xa8]
00000000000c5394	stur	q0, [x8, #0x98]
00000000000c5398	stur	q0, [x8, #0x88]
00000000000c539c	stur	q0, [x8, #0x78]
00000000000c53a0	stur	q0, [x8, #0x68]
00000000000c53a4	stur	q0, [sp, #0x78]
00000000000c53a8	stur	q0, [sp, #0x68]
00000000000c53ac	stur	q0, [sp, #0x58]
00000000000c53b0	stur	q0, [sp, #0x48]
00000000000c53b4	stur	q0, [sp, #0x28]
00000000000c53b8	mov	x8, #0x101
00000000000c53bc	movk	x8, #0x1, lsl #16
00000000000c53c0	movk	x8, #0xa831, lsl #32
00000000000c53c4	movk	x8, #0x1722, lsl #48
00000000000c53c8	str	x8, [sp, #0x20]
00000000000c53cc	add	x8, sp, #0x20
00000000000c53d0	add	x9, x8, #0x18
00000000000c53d4	stp	xzr, xzr, [sp, #0x38]
00000000000c53d8	str	x9, [sp, #0x30]
00000000000c53dc	add	x9, x8, #0x30
00000000000c53e0	stp	xzr, xzr, [sp, #0x50]
00000000000c53e4	str	x9, [sp, #0x48]
00000000000c53e8	add	x9, x8, #0x50
00000000000c53ec	stp	x9, xzr, [sp, #0x68]
00000000000c53f0	add	x9, x8, #0x68
00000000000c53f4	stp	xzr, xzr, [sp, #0x88]
00000000000c53f8	stp	xzr, x9, [sp, #0x78]
00000000000c53fc	add	x9, x8, #0x80
00000000000c5400	stp	x9, xzr, [sp, #0x98]
00000000000c5404	add	x9, x8, #0x98
00000000000c5408	stp	xzr, xzr, [sp, #0xb8]
00000000000c540c	stp	xzr, x9, [sp, #0xa8]
00000000000c5410	add	x9, x8, #0xb8
00000000000c5414	stp	x9, xzr, [sp, #0xd0]
00000000000c5418	add	x8, x8, #0xd8
00000000000c541c	stp	xzr, xzr, [sp, #0xf8]
00000000000c5420	str	xzr, [sp, #0xe0]
00000000000c5424	str	x8, [sp, #0xf0]
00000000000c5428	add	x0, sp, #0x20
00000000000c542c	add	x1, sp, #0x110
00000000000c5430	bl	__ZN13LabelExpander12ExpandLabelsERK11CdSelection
00000000000c5434	add	x0, sp, #0x20
00000000000c5438	bl	__ZN13LabelExpanderD2Ev
00000000000c543c	ldr	x0, [x20, #0x8]
00000000000c5440	bl	__ZNK12DocumentBase10AllObjectsEv
00000000000c5444	ldr	x8, [x0]
00000000000c5448	ldr	x8, [x8, #0x10]
00000000000c544c	blr	x8
00000000000c5450	mov	x2, x0
00000000000c5454	add	x20, x20, #0x18
00000000000c5458	cmp	x20, x0
00000000000c545c	b.eq	0xc546c
00000000000c5460	ldr	x1, [x2], #0x8
00000000000c5464	mov	x0, x20
00000000000c5468	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000000c546c	sub	x1, x29, #0x68
00000000000c5470	mov	x0, x20
00000000000c5474	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
; ... (truncated 157 instructions)
```

### `ChemNmrResults::SproutAtoms(Page*, std::__1::vector<ChemNMR::SproutedAtom, std::__1::allocator<ChemNMR::SproutedAtom>> const&, ChemNmrMoleculeImpl*)`

- **符号原名**：`__ZN14ChemNmrResults11SproutAtomsEP4PageRKNSt3__16vectorIN7ChemNMR12SproutedAtomENS2_9allocatorIS5_EEEEP19ChemNmrMoleculeImpl`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：370 行

```asm
00000000000c56ec	stp	d9, d8, [sp, #-0x70]!
00000000000c56f0	stp	x28, x27, [sp, #0x10]
00000000000c56f4	stp	x26, x25, [sp, #0x20]
00000000000c56f8	stp	x24, x23, [sp, #0x30]
00000000000c56fc	stp	x22, x21, [sp, #0x40]
00000000000c5700	stp	x20, x19, [sp, #0x50]
00000000000c5704	stp	x29, x30, [sp, #0x60]
00000000000c5708	add	x29, sp, #0x60
00000000000c570c	sub	sp, sp, #0x500
00000000000c5710	mov	x22, x3
00000000000c5714	mov	x23, x2
00000000000c5718	mov	x19, x1
00000000000c571c	str	x0, [sp]
00000000000c5720	add	x0, x1, #0x518
00000000000c5724	ldr	x8, [x1, #0x518]
00000000000c5728	ldr	x8, [x8, #0xf8]
00000000000c572c	str	x0, [sp, #0x8]
00000000000c5730	blr	x8
00000000000c5734	ldr	x1, [x19, #0x570]
00000000000c5738	sub	x0, x29, #0x80
00000000000c573c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000c5740	ldp	x26, x8, [x23]
00000000000c5744	cmp	x26, x8
00000000000c5748	b.eq	0xc5974
00000000000c574c	adrp	x8, 1227 ; 0x590000
00000000000c5750	add	x8, x8, #0xd94
00000000000c5754	ldr	w24, [x8]
00000000000c5758	add	x25, x22, #0x78
00000000000c575c	adrp	x27, 1607 ; 0x70c000
00000000000c5760	add	x27, x27, #0x768
00000000000c5764	ldr	x8, [x22, #0x70]
00000000000c5768	ldr	w9, [x26]
00000000000c576c	sub	w1, w9, #0x1
00000000000c5770	add	x0, x8, #0x30
00000000000c5774	bl	0x574f24 ; symbol stub for: __ZNK20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomEixEi
00000000000c5778	mov	x28, x0
00000000000c577c	cbz	x0, 0xc5964
00000000000c5780	ldr	d0, [x26, #0x18]
00000000000c5784	ldur	q1, [x26, #0x8]
00000000000c5788	str	q1, [sp, #0x270]
00000000000c578c	str	d0, [sp, #0x280]
00000000000c5790	ldr	x2, [x28, #0x30]
00000000000c5794	add	x1, sp, #0x270
00000000000c5798	mov	x0, x19
00000000000c579c	mov	x3, x24
00000000000c57a0	bl	__ZN4Page10MakeCDAtomERKN2cs15PointTemplate3DIdEEP16CDGroupLikeThingi
00000000000c57a4	mov	x20, x0
00000000000c57a8	ldr	w8, [x26, #0x4]
00000000000c57ac	str	w8, [sp, #0x18]
00000000000c57b0	add	x8, sp, #0x18
00000000000c57b4	str	x8, [sp, #0x270]
00000000000c57b8	add	x1, sp, #0x18
00000000000c57bc	add	x3, sp, #0x270
00000000000c57c0	sub	x4, x29, #0x98
00000000000c57c4	mov	x0, x25
00000000000c57c8	adrp	x2, 1461 ; 0x67a000
00000000000c57cc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000c57d0	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000000c57d4	str	x20, [x0, #0x28]
00000000000c57d8	cbz	x20, 0xc5964
00000000000c57dc	ldrh	w8, [x27]
00000000000c57e0	add	w8, w8, #0x1
00000000000c57e4	strh	w8, [x27]
00000000000c57e8	mov	x0, x19
00000000000c57ec	mov	x1, x28
00000000000c57f0	mov	x2, x20
00000000000c57f4	mov	w3, #0x1
00000000000c57f8	mov	w4, #0x1
00000000000c57fc	mov	w5, #-0x1
00000000000c5800	mov	w6, #-0x1
00000000000c5804	mov	x7, x24
00000000000c5808	bl	__ZN4Page10MakeCDBondEP6CDAtomS1_jaaai
00000000000c580c	mov	x0, x20
00000000000c5810	mov	x1, #0x0
00000000000c5814	bl	__ZN6CDAtom9MakeLabelEPK6CDText
00000000000c5818	mov	x21, x0
00000000000c581c	add	x0, sp, #0x270
00000000000c5820	adrp	x1, 1360 ; 0x615000
00000000000c5824	add	x1, x1, #0x987 ; literal pool for: "H"
00000000000c5828	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c582c	ldr	x8, [x21]
00000000000c5830	ldr	x8, [x8, #0x480]
00000000000c5834	add	x1, sp, #0x270
00000000000c5838	mov	x0, x21
00000000000c583c	mov	w2, #0x0
00000000000c5840	blr	x8
00000000000c5844	ldrsb	w8, [sp, #0x287]
00000000000c5848	tbz	w8, #0x1f, 0xc5854
00000000000c584c	ldr	x0, [sp, #0x270]
00000000000c5850	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c5854	mov	w0, #0x70
00000000000c5858	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c585c	mov	x21, x0
00000000000c5860	ldr	w2, [x26, #0x4]
00000000000c5864	mov	x1, x22
00000000000c5868	bl	__ZN15ChemNmrAtomImplC1EP19ChemNmrMoleculeImpli
00000000000c586c	ldr	x8, [x20]
00000000000c5870	ldr	x9, [x8, #0x1f8]
00000000000c5874	add	x8, sp, #0x270
00000000000c5878	mov	x0, x20
00000000000c587c	blr	x9
00000000000c5880	ldr	d8, [sp, #0x270]
00000000000c5884	ldr	x8, [x20]
00000000000c5888	ldr	x9, [x8, #0x1f8]
00000000000c588c	add	x8, sp, #0x18
00000000000c5890	mov	x0, x20
00000000000c5894	blr	x9
00000000000c5898	ldr	d0, [sp, #0x20]
00000000000c589c	stp	d8, d0, [x21, #0x10]
00000000000c58a0	ldr	x8, [x20]
00000000000c58a4	ldr	x9, [x8, #0x1f8]
00000000000c58a8	add	x8, sp, #0x270
00000000000c58ac	mov	x0, x20
00000000000c58b0	blr	x9
00000000000c58b4	ldr	d8, [sp, #0x270]
00000000000c58b8	ldr	x8, [x20]
00000000000c58bc	ldr	x9, [x8, #0x1f8]
00000000000c58c0	add	x8, sp, #0x18
00000000000c58c4	mov	x0, x20
00000000000c58c8	blr	x9
00000000000c58cc	ldr	d9, [sp, #0x20]
00000000000c58d0	ldr	x8, [x20]
00000000000c58d4	ldr	x9, [x8, #0x1f8]
00000000000c58d8	sub	x8, x29, #0x98
00000000000c58dc	mov	x0, x20
00000000000c58e0	blr	x9
00000000000c58e4	ldur	d0, [x29, #-0x88]
00000000000c58e8	stp	d8, d9, [x21, #0x20]
00000000000c58ec	str	d0, [x21, #0x30]
00000000000c58f0	mov	w0, #0x28
00000000000c58f4	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c58f8	mov	x20, x0
00000000000c58fc	mov	x1, x22
00000000000c5900	mov	w2, #-0x1
00000000000c5904	bl	__ZN15ChemNmrBondImplC1EP19ChemNmrMoleculeImpli
00000000000c5908	ldr	w1, [x26]
00000000000c590c	mov	x0, x22
00000000000c5910	bl	__ZNK19ChemNmrMoleculeImpl11GetAtomByIdEi
00000000000c5914	str	x0, [x20, #0x18]
00000000000c5918	add	x0, x0, #0x58
00000000000c591c	str	x20, [sp, #0x270]
00000000000c5920	add	x1, sp, #0x270
00000000000c5924	add	x2, sp, #0x270
00000000000c5928	bl	__ZNSt3__16__treeIPN7ChemNMR4BondENS1_9PtrIsLessENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000000c592c	str	x21, [x20, #0x20]
00000000000c5930	add	x0, x21, #0x58
00000000000c5934	str	x20, [sp, #0x270]
00000000000c5938	add	x1, sp, #0x270
00000000000c593c	add	x2, sp, #0x270
00000000000c5940	bl	__ZNSt3__16__treeIPN7ChemNMR4BondENS1_9PtrIsLessENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000000c5944	mov	x0, x28
00000000000c5948	mov	x1, #0x0
00000000000c594c	mov	w2, #0x0
00000000000c5950	mov	x3, #0x0
00000000000c5954	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
00000000000c5958	ldrh	w8, [x27]
00000000000c595c	sub	w8, w8, #0x1
00000000000c5960	strh	w8, [x27]
00000000000c5964	add	x26, x26, #0x20
00000000000c5968	ldr	x8, [x23, #0x8]
00000000000c596c	cmp	x26, x8
00000000000c5970	b.ne	0xc5764
00000000000c5974	ldr	x0, [sp, #0x8]
00000000000c5978	ldr	x8, [x0]
00000000000c597c	ldr	x8, [x8, #0xf8]
00000000000c5980	blr	x8
00000000000c5984	ldr	x1, [x19, #0x570]
00000000000c5988	sub	x0, x29, #0x98
00000000000c598c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000c5990	sub	x0, x29, #0x98
00000000000c5994	sub	x1, x29, #0x80
00000000000c5998	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000000c599c	ldr	x8, [sp]
00000000000c59a0	add	x0, x8, #0x18
00000000000c59a4	sub	x1, x29, #0x98
00000000000c59a8	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000000c59ac	ldur	x8, [x29, #-0x88]
00000000000c59b0	cbz	x8, 0xc5ba8
00000000000c59b4	add	x0, sp, #0x270
00000000000c59b8	sub	x2, x29, #0x98
00000000000c59bc	mov	x1, x19
00000000000c59c0	mov	w3, #0x0
00000000000c59c4	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000c59c8	ldr	x8, [sp, #0x270]
00000000000c59cc	ldr	x8, [x8, #0xf0]
00000000000c59d0	add	x0, sp, #0x270
00000000000c59d4	blr	x8
00000000000c59d8	ldr	x8, [sp, #0x298]
00000000000c59dc	ldr	x21, [x8]
00000000000c59e0	sub	x8, x29, #0x98
00000000000c59e4	add	x20, x8, #0x8
00000000000c59e8	ldr	x8, [sp, #0x270]
00000000000c59ec	ldr	x8, [x8, #0xf0]
00000000000c59f0	add	x0, sp, #0x270
00000000000c59f4	blr	x8
00000000000c59f8	ldr	x8, [sp, #0x298]
00000000000c59fc	add	x8, x8, #0x8
00000000000c5a00	cmp	x21, x8
00000000000c5a04	b.eq	0xc5b34
00000000000c5a08	ldur	x8, [x29, #-0x98]
00000000000c5a0c	ldr	x9, [x21, #0x20]
00000000000c5a10	ldr	x10, [x9, #0xf0]
00000000000c5a14	cmp	x8, x20
00000000000c5a18	b.eq	0xc5a70
00000000000c5a1c	mov	x11, x8
00000000000c5a20	ldr	x12, [x11, #0x20]
00000000000c5a24	cmp	x12, x10
00000000000c5a28	b.eq	0xc5a68
00000000000c5a2c	ldr	x13, [x11, #0x8]
00000000000c5a30	cbz	x13, 0xc5a44
00000000000c5a34	mov	x12, x13
00000000000c5a38	ldr	x13, [x13]
00000000000c5a3c	cbnz	x13, 0xc5a34
00000000000c5a40	b	0xc5a58
00000000000c5a44	ldr	x12, [x11, #0x10]
00000000000c5a48	ldr	x13, [x12]
00000000000c5a4c	cmp	x13, x11
00000000000c5a50	mov	x11, x12
00000000000c5a54	b.ne	0xc5a44
00000000000c5a58	mov	x11, x12
00000000000c5a5c	cmp	x12, x20
00000000000c5a60	b.ne	0xc5a20
00000000000c5a64	b	0xc5a70
00000000000c5a68	cmp	x11, x20
00000000000c5a6c	b.ne	0xc5a8c
00000000000c5a70	str	x10, [sp, #0x18]
00000000000c5a74	sub	x0, x29, #0x98
00000000000c5a78	add	x1, sp, #0x18
00000000000c5a7c	add	x2, sp, #0x18
00000000000c5a80	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000c5a84	ldur	x8, [x29, #-0x98]
00000000000c5a88	ldr	x9, [x21, #0x20]
00000000000c5a8c	ldr	x9, [x9, #0xf8]
00000000000c5a90	cmp	x8, x20
00000000000c5a94	b.eq	0xc5ae8
00000000000c5a98	ldr	x10, [x8, #0x20]
00000000000c5a9c	cmp	x10, x9
00000000000c5aa0	b.eq	0xc5ae0
00000000000c5aa4	ldr	x11, [x8, #0x8]
00000000000c5aa8	cbz	x11, 0xc5abc
00000000000c5aac	mov	x10, x11
00000000000c5ab0	ldr	x11, [x11]
00000000000c5ab4	cbnz	x11, 0xc5aac
00000000000c5ab8	b	0xc5ad0
00000000000c5abc	ldr	x10, [x8, #0x10]
00000000000c5ac0	ldr	x11, [x10]
00000000000c5ac4	cmp	x11, x8
00000000000c5ac8	mov	x8, x10
00000000000c5acc	b.ne	0xc5abc
00000000000c5ad0	mov	x8, x10
; ... (truncated 120 instructions)
```

### `ChemNmrResults::CreateObjectTags(Page*, ChemNmrMoleculeImpl*, ChemNMR::Results*, double)`

- **符号原名**：`__ZN14ChemNmrResults16CreateObjectTagsEP4PageP19ChemNmrMoleculeImplPN7ChemNMR7ResultsEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：317 行

```asm
00000000000c5e94	sub	sp, sp, #0x120
00000000000c5e98	stp	d13, d12, [sp, #0x90]
00000000000c5e9c	stp	d11, d10, [sp, #0xa0]
00000000000c5ea0	stp	d9, d8, [sp, #0xb0]
00000000000c5ea4	stp	x28, x27, [sp, #0xc0]
00000000000c5ea8	stp	x26, x25, [sp, #0xd0]
00000000000c5eac	stp	x24, x23, [sp, #0xe0]
00000000000c5eb0	stp	x22, x21, [sp, #0xf0]
00000000000c5eb4	stp	x20, x19, [sp, #0x100]
00000000000c5eb8	stp	x29, x30, [sp, #0x110]
00000000000c5ebc	add	x29, sp, #0x110
00000000000c5ec0	fmov	d8, d0
00000000000c5ec4	mov	x19, x3
00000000000c5ec8	mov	x20, x2
00000000000c5ecc	mov	x21, x1
00000000000c5ed0	mov	x22, x0
00000000000c5ed4	ldr	x8, [x2]
00000000000c5ed8	ldr	x8, [x8, #0x10]
00000000000c5edc	mov	x0, x2
00000000000c5ee0	blr	x8
00000000000c5ee4	ldr	x25, [x0, #0x10]
00000000000c5ee8	mov	w8, #0x1
00000000000c5eec	str	w8, [sp, #0x84]
00000000000c5ef0	cbz	x25, 0xc62d4
00000000000c5ef4	add	x23, x19, #0x10
00000000000c5ef8	add	x9, x20, #0x78
00000000000c5efc	add	x8, x22, #0x50
00000000000c5f00	stp	x9, x8, [sp, #0x8]
00000000000c5f04	add	x8, x22, #0x70
00000000000c5f08	str	x8, [sp, #0x18]
00000000000c5f0c	add	x8, x22, #0x60
00000000000c5f10	str	x8, [sp]
00000000000c5f14	mov	w8, #0x1
00000000000c5f18	adrp	x9, 1219 ; 0x588000
00000000000c5f1c	ldr	d10, [x9, #0x510]
00000000000c5f20	adrp	x26, 1607 ; 0x70c000
00000000000c5f24	add	x26, x26, #0x890
00000000000c5f28	adrp	x9, 1221 ; 0x58a000
00000000000c5f2c	ldr	d11, [x9, #0xd98]
00000000000c5f30	fmov	d12, #0.75000000
00000000000c5f34	ldr	x9, [x23]
00000000000c5f38	cbz	x9, 0xc6258
00000000000c5f3c	mov	x27, x23
00000000000c5f40	ldr	w10, [x9, #0x20]
00000000000c5f44	add	x11, x9, #0x8
00000000000c5f48	cmp	w10, w8
00000000000c5f4c	csel	x10, x11, x9, lt
00000000000c5f50	csel	x27, x27, x9, lt
00000000000c5f54	ldr	x9, [x10]
00000000000c5f58	cbnz	x9, 0xc5f40
00000000000c5f5c	cmp	x27, x23
00000000000c5f60	b.eq	0xc6258
00000000000c5f64	ldr	w9, [x27, #0x20]
00000000000c5f68	cmp	w8, w9
00000000000c5f6c	b.lt	0xc6258
00000000000c5f70	ldr	d9, [x27, #0x28]!
00000000000c5f74	fcmp	d9, d10
00000000000c5f78	b.eq	0xc6258
00000000000c5f7c	ldr	x0, [x22, #0x30]
00000000000c5f80	mov	x1, x26
00000000000c5f84	bl	__ZNK17ChemNmrCalculator7NucleuseqERKS0_
00000000000c5f88	cmp	w0, #0x0
00000000000c5f8c	mov	x8, #0x4049000000000000
00000000000c5f90	fmov	d0, x8
00000000000c5f94	fcsel	d0, d0, d11, ne
00000000000c5f98	fcmp	d0, d9
00000000000c5f9c	b.eq	0xc6258
00000000000c5fa0	ldr	q0, [x27]
00000000000c5fa4	str	q0, [sp, #0x60]
00000000000c5fa8	ldr	x8, [x27, #0x10]
00000000000c5fac	str	x8, [sp, #0x70]
00000000000c5fb0	ldr	x8, [x19]
00000000000c5fb4	ldr	x9, [x8, #0x48]
00000000000c5fb8	movi	d9, #0000000000000000
00000000000c5fbc	cbz	x9, 0xc6000
00000000000c5fc0	ldr	w10, [x8, #0x40]
00000000000c5fc4	cmp	w10, #0x1
00000000000c5fc8	b.lt	0xc6000
00000000000c5fcc	mov	x11, #0x0
00000000000c5fd0	ldr	w12, [sp, #0x84]
00000000000c5fd4	ldr	w13, [x9, x11, lsl #2]
00000000000c5fd8	cmp	w13, w12
00000000000c5fdc	b.eq	0xc5ff0
00000000000c5fe0	add	x11, x11, #0x1
00000000000c5fe4	cmp	x10, x11
00000000000c5fe8	b.ne	0xc5fd4
00000000000c5fec	b	0xc6000
00000000000c5ff0	ldr	x9, [x8, #0x58]
00000000000c5ff4	ldr	d0, [x9, x11, lsl #3]
00000000000c5ff8	ldr	d1, [x8, #0x18]
00000000000c5ffc	fdiv	d9, d0, d1
00000000000c6000	ldr	x8, [x20, #0x70]
00000000000c6004	ldr	w9, [sp, #0x84]
00000000000c6008	sub	w1, w9, #0x1
00000000000c600c	add	x0, x8, #0x30
00000000000c6010	bl	0x574f24 ; symbol stub for: __ZNK20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomEixEi
00000000000c6014	mov	x27, x0
00000000000c6018	cbnz	x0, 0xc6048
00000000000c601c	add	x8, sp, #0x84
00000000000c6020	str	x8, [sp, #0x48]
00000000000c6024	add	x1, sp, #0x84
00000000000c6028	add	x3, sp, #0x48
00000000000c602c	add	x4, sp, #0x30
00000000000c6030	ldr	x0, [sp, #0x8]
00000000000c6034	adrp	x2, 1460 ; 0x67a000
00000000000c6038	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000c603c	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000000c6040	ldr	x27, [x0, #0x28]
00000000000c6044	cbz	x27, 0xc6270
00000000000c6048	add	x8, sp, #0x48
00000000000c604c	add	x1, sp, #0x60
00000000000c6050	fmov	d0, d9
00000000000c6054	fmov	d1, d8
00000000000c6058	bl	__ZN14ChemNmrResults13GetShiftRangeERKN7ChemNMR10ShiftValueEdd
00000000000c605c	mov	w0, #0x2b0
00000000000c6060	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c6064	mov	x28, x0
00000000000c6068	add	x0, sp, #0x30
00000000000c606c	adrp	x1, 1361 ; 0x617000
00000000000c6070	add	x1, x1, #0x93b ; literal pool for: "/CS/CD/assign"
00000000000c6074	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c6078	add	x2, sp, #0x30
00000000000c607c	mov	x0, x28
00000000000c6080	mov	x1, x21
00000000000c6084	bl	__ZN11CDObjectTagC1EP4PageRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000c6088	ldrsb	w8, [sp, #0x47]
00000000000c608c	tbz	w8, #0x1f, 0xc6098
00000000000c6090	ldr	x0, [sp, #0x30]
00000000000c6094	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c6098	mov	x0, x28
00000000000c609c	mov	x1, x27
00000000000c60a0	bl	__ZN6CDText26SetLabelDefaultsButNotAtomEPK6CDAtom
00000000000c60a4	add	x8, sp, #0x30
00000000000c60a8	add	x1, sp, #0x60
00000000000c60ac	mov	x0, x22
00000000000c60b0	bl	__ZN14ChemNmrResults22GenerateShiftLabelTextERKN7ChemNMR10ShiftValueE
00000000000c60b4	ldr	x8, [x28]
00000000000c60b8	ldr	x8, [x8, #0x480]
00000000000c60bc	add	x1, sp, #0x30
00000000000c60c0	mov	x0, x28
00000000000c60c4	mov	w2, #0x0
00000000000c60c8	blr	x8
00000000000c60cc	ldrsb	w8, [sp, #0x47]
00000000000c60d0	tbz	w8, #0x1f, 0xc60dc
00000000000c60d4	ldr	x0, [sp, #0x30]
00000000000c60d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c60dc	ldr	x8, [x28, #0x108]
00000000000c60e0	ldr	d0, [x8, #0x8]
00000000000c60e4	fmul	d0, d0, d12
00000000000c60e8	str	d0, [x8, #0x8]
00000000000c60ec	mov	w8, #0x3
00000000000c60f0	str	w8, [x28, #0x240]
00000000000c60f4	mov	w8, #0x100
00000000000c60f8	strh	w8, [x28, #0x260]
00000000000c60fc	add	x1, sp, #0x48
00000000000c6100	mov	x0, x28
00000000000c6104	bl	__ZN11CDObjectTag11SetTagValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000c6108	ldr	w24, [sp, #0x70]
00000000000c610c	add	x0, sp, #0x20
00000000000c6110	bl	__ZN7CDColorC1Ev
00000000000c6114	ldr	x8, [sp, #0x10]
00000000000c6118	cbz	w24, 0xc616c
00000000000c611c	ldr	x8, [sp, #0x18]
00000000000c6120	cmp	w24, #0x2
00000000000c6124	b.eq	0xc616c
00000000000c6128	ldr	d9, [sp, #0x60]
00000000000c612c	fcmp	d9, d10
00000000000c6130	ldr	x8, [sp, #0x18]
00000000000c6134	b.eq	0xc616c
00000000000c6138	ldr	x0, [x22, #0x30]
00000000000c613c	mov	x1, x26
00000000000c6140	bl	__ZNK17ChemNmrCalculator7NucleuseqERKS0_
00000000000c6144	cmp	w0, #0x0
00000000000c6148	mov	x8, #0x4049000000000000
00000000000c614c	fmov	d0, x8
00000000000c6150	fcsel	d0, d0, d11, ne
00000000000c6154	fcmp	d0, d9
00000000000c6158	cset	w8, ne
00000000000c615c	tst	w8, #0x1
00000000000c6160	ldr	x8, [sp]
00000000000c6164	ldr	x9, [sp, #0x18]
00000000000c6168	csel	x8, x8, x9, ne
00000000000c616c	ldr	q0, [x8]
00000000000c6170	str	q0, [sp, #0x20]
00000000000c6174	ldr	x8, [x28]
00000000000c6178	ldr	x8, [x8, #0x318]
00000000000c617c	add	x1, sp, #0x20
00000000000c6180	mov	x0, x28
00000000000c6184	blr	x8
00000000000c6188	mov	x0, x28
00000000000c618c	mov	w1, #0x1
00000000000c6190	bl	__ZN6CDText7SetJustEc
00000000000c6194	ldr	x8, [x28]
00000000000c6198	ldr	x8, [x8, #0xb8]
00000000000c619c	mov	x0, x28
00000000000c61a0	blr	x8
00000000000c61a4	ldr	x8, [x28]
00000000000c61a8	ldr	x8, [x8, #0x28]
00000000000c61ac	mov	x0, x28
00000000000c61b0	mov	w1, #0x1
00000000000c61b4	blr	x8
00000000000c61b8	add	x1, x28, #0x248
00000000000c61bc	ldr	x8, [x27]
00000000000c61c0	ldr	x8, [x8, #0x150]
00000000000c61c4	mov	x0, x27
00000000000c61c8	mov	x2, x28
00000000000c61cc	mov	w3, #0x1
00000000000c61d0	blr	x8
00000000000c61d4	mov	w0, #0x2b0
00000000000c61d8	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c61dc	mov	x27, x0
00000000000c61e0	add	x0, sp, #0x30
00000000000c61e4	adrp	x1, 1361 ; 0x617000
00000000000c61e8	add	x1, x1, #0x93b ; literal pool for: "/CS/CD/assign"
00000000000c61ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c61f0	add	x2, sp, #0x30
00000000000c61f4	mov	x0, x27
00000000000c61f8	mov	x1, x21
00000000000c61fc	bl	__ZN11CDObjectTagC1EP4PageRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000c6200	ldrsb	w8, [sp, #0x47]
00000000000c6204	tbz	w8, #0x1f, 0xc6210
00000000000c6208	ldr	x0, [sp, #0x30]
00000000000c620c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c6210	mov	w8, #0x3
00000000000c6214	str	w8, [x27, #0x240]
00000000000c6218	mov	w8, #0x100
00000000000c621c	strh	w8, [x27, #0x260]
00000000000c6220	add	x1, sp, #0x48
00000000000c6224	mov	x0, x27
00000000000c6228	bl	__ZN11CDObjectTag11SetTagValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000c622c	ldr	x0, [x22, #0x40]
00000000000c6230	add	x1, x27, #0x248
00000000000c6234	ldr	x8, [x0]
00000000000c6238	ldr	x8, [x8, #0x150]
00000000000c623c	mov	x2, x27
00000000000c6240	mov	w3, #0x1
00000000000c6244	blr	x8
00000000000c6248	ldrsb	w8, [sp, #0x5f]
00000000000c624c	tbz	w8, #0x1f, 0xc6258
00000000000c6250	ldr	x0, [sp, #0x48]
00000000000c6254	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c6258	ldrsw	x8, [sp, #0x84]
00000000000c625c	add	x8, x8, #0x1
00000000000c6260	str	w8, [sp, #0x84]
00000000000c6264	cmp	x25, x8
00000000000c6268	b.hs	0xc5f34
00000000000c626c	b	0xc62d4
00000000000c6270	ldr	x8, [x20, #0x70]
00000000000c6274	ldrsw	x9, [sp, #0x84]
00000000000c6278	sub	x9, x9, #0x1
; ... (truncated 67 instructions)
```

### `ChemNmrResults::ChemNmrResults(CdSelection const&, ChemNmrCalculator::Nucleus const&)`

- **符号原名**：`__ZN14ChemNmrResultsC2ERK11CdSelectionRKN17ChemNmrCalculator7NucleusE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：312 行

```asm
00000000000c4bb0	sub	sp, sp, #0x130
00000000000c4bb4	stp	x26, x25, [sp, #0xe0]
00000000000c4bb8	stp	x24, x23, [sp, #0xf0]
00000000000c4bbc	stp	x22, x21, [sp, #0x100]
00000000000c4bc0	stp	x20, x19, [sp, #0x110]
00000000000c4bc4	stp	x29, x30, [sp, #0x120]
00000000000c4bc8	add	x29, sp, #0x120
00000000000c4bcc	mov	x22, x2
00000000000c4bd0	mov	x21, x1
00000000000c4bd4	mov	x20, x0
00000000000c4bd8	adrp	x8, 1470 ; 0x682000
00000000000c4bdc	add	x8, x8, #0x290
00000000000c4be0	str	x8, [x0]
00000000000c4be4	mov	x23, x0
00000000000c4be8	str	xzr, [x23, #0x8]!
00000000000c4bec	mov	x25, x0
00000000000c4bf0	str	xzr, [x25, #0x20]!
00000000000c4bf4	mov	x19, x0
00000000000c4bf8	str	x25, [x19, #0x18]!
00000000000c4bfc	str	xzr, [x0, #0x10]
00000000000c4c00	stp	xzr, x2, [x0, #0x28]
00000000000c4c04	add	x0, x0, #0x50
00000000000c4c08	stp	xzr, xzr, [x20, #0x40]
00000000000c4c0c	str	xzr, [x20, #0x38]
00000000000c4c10	adrp	x1, 1222 ; 0x58a000
00000000000c4c14	add	x1, x1, #0xe0c
00000000000c4c18	bl	__ZN7CDColorC1ERK8RGBColor
00000000000c4c1c	add	x0, x20, #0x60
00000000000c4c20	adrp	x1, 1222 ; 0x58a000
00000000000c4c24	add	x1, x1, #0xe12
00000000000c4c28	bl	__ZN7CDColorC1ERK8RGBColor
00000000000c4c2c	add	x0, x20, #0x70
00000000000c4c30	adrp	x1, 1222 ; 0x58a000
00000000000c4c34	add	x1, x1, #0xe18
00000000000c4c38	bl	__ZN7CDColorC1ERK8RGBColor
00000000000c4c3c	ldr	x8, [x21, #0x10]
00000000000c4c40	ldr	x1, [x8, #0x8]
00000000000c4c44	add	x0, sp, #0x78
00000000000c4c48	bl	__ZN11DocSettingsC1ERK11DocumentMac
00000000000c4c4c	add	x4, sp, #0x78
00000000000c4c50	mov	x0, x23
00000000000c4c54	mov	x1, #0x0
00000000000c4c58	mov	w2, #0xc
00000000000c4c5c	mov	w3, #0x0
00000000000c4c60	mov	w5, #0x0
00000000000c4c64	mov	x6, #0x0
00000000000c4c68	bl	__Z12NewDocWindowPP11DocumentMacPN2cs12RectTemplateIsEE10WindowKind11DocViewTypeRK11DocSettings14FinderFileTypeP10CwPortBase
00000000000c4c6c	cbnz	w0, 0xc4f70
00000000000c4c70	ldr	x0, [x23]
00000000000c4c74	bl	__ZN12DocumentBase11GetMainPageEv
00000000000c4c78	mov	x23, x0
00000000000c4c7c	adrp	x8, 1228 ; 0x590000
00000000000c4c80	add	x8, x8, #0xd94
00000000000c4c84	ldr	w2, [x8]
00000000000c4c88	mov	x1, #0x0
00000000000c4c8c	bl	__ZN4Page11MakeCDTitleEPK6CDTexti
00000000000c4c90	str	x0, [x20, #0x10]
00000000000c4c94	adrp	x8, 1222 ; 0x58a000
00000000000c4c98	ldr	q0, [x8, #0xdc0]
00000000000c4c9c	str	q0, [sp]
00000000000c4ca0	str	xzr, [sp, #0x10]
00000000000c4ca4	mov	x1, sp
00000000000c4ca8	bl	__ZN6CDText16SetTitleDefaultsERKN2cs15PointTemplate3DIdEE
00000000000c4cac	ldr	x24, [x20, #0x10]
00000000000c4cb0	adrp	x1, 1363 ; 0x617000
00000000000c4cb4	add	x1, x1, #0x8de ; literal pool for: "ChemNMR "
00000000000c4cb8	add	x0, sp, #0x48
00000000000c4cbc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c4cc0	ldrsb	w8, [x22, #0x17]
00000000000c4cc4	tbnz	w8, #0x1f, 0xc4cdc
00000000000c4cc8	ldr	q0, [x22]
00000000000c4ccc	str	q0, [sp, #0x30]
00000000000c4cd0	ldr	x8, [x22, #0x10]
00000000000c4cd4	str	x8, [sp, #0x40]
00000000000c4cd8	b	0xc4ce8
00000000000c4cdc	ldp	x1, x2, [x22]
00000000000c4ce0	add	x0, sp, #0x30
00000000000c4ce4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000c4ce8	ldrb	w8, [sp, #0x47]
00000000000c4cec	sxtb	w9, w8
00000000000c4cf0	ldp	x10, x11, [sp, #0x30]
00000000000c4cf4	cmp	w9, #0x0
00000000000c4cf8	add	x9, sp, #0x30
00000000000c4cfc	csel	x1, x10, x9, lt
00000000000c4d00	csel	x2, x11, x8, lt
00000000000c4d04	add	x0, sp, #0x48
00000000000c4d08	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000c4d0c	ldr	q0, [x0]
00000000000c4d10	ldr	x8, [x0, #0x10]
00000000000c4d14	str	x8, [sp, #0x70]
00000000000c4d18	str	q0, [sp, #0x60]
00000000000c4d1c	stp	xzr, xzr, [x0, #0x8]
00000000000c4d20	str	xzr, [x0]
00000000000c4d24	adrp	x1, 1363 ; 0x617000
00000000000c4d28	add	x1, x1, #0x8e7 ; literal pool for: " Estimation"
00000000000c4d2c	add	x0, sp, #0x60
00000000000c4d30	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000c4d34	ldr	q0, [x0]
00000000000c4d38	ldr	x8, [x0, #0x10]
00000000000c4d3c	str	x8, [sp, #0x10]
00000000000c4d40	str	q0, [sp]
00000000000c4d44	stp	xzr, xzr, [x0, #0x8]
00000000000c4d48	str	xzr, [x0]
00000000000c4d4c	ldr	x8, [x24]
00000000000c4d50	ldr	x8, [x8, #0x480]
00000000000c4d54	mov	x1, sp
00000000000c4d58	mov	x0, x24
00000000000c4d5c	mov	w2, #0x0
00000000000c4d60	blr	x8
00000000000c4d64	ldrsb	w8, [sp, #0x17]
00000000000c4d68	tbz	w8, #0x1f, 0xc4d74
00000000000c4d6c	ldr	x0, [sp]
00000000000c4d70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c4d74	ldrsb	w8, [sp, #0x77]
00000000000c4d78	tbz	w8, #0x1f, 0xc4d84
00000000000c4d7c	ldr	x0, [sp, #0x60]
00000000000c4d80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c4d84	ldrsb	w8, [sp, #0x47]
00000000000c4d88	tbz	w8, #0x1f, 0xc4d94
00000000000c4d8c	ldr	x0, [sp, #0x30]
00000000000c4d90	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c4d94	ldrsb	w8, [sp, #0x5f]
00000000000c4d98	tbz	w8, #0x1f, 0xc4da4
00000000000c4d9c	ldr	x0, [sp, #0x48]
00000000000c4da0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c4da4	mov	x0, x23
00000000000c4da8	mov	w1, #0x81a
00000000000c4dac	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000000c4db0	bl	__ZNK9CDVariant5AsIntEv
00000000000c4db4	ldr	x8, [x20, #0x10]
00000000000c4db8	ldr	x8, [x8, #0x108]
00000000000c4dbc	strh	w0, [x8, #0x2]
00000000000c4dc0	ldr	d1, [x8, #0x8]
00000000000c4dc4	adrp	x9, 1542 ; 0x6ca000
00000000000c4dc8	add	x9, x9, #0xb18
00000000000c4dcc	ldr	d0, [x9]
00000000000c4dd0	fdiv	d1, d1, d0
00000000000c4dd4	fcvtzs	w10, d1
00000000000c4dd8	scvtf	d1, w10
00000000000c4ddc	fmov	d2, #4.00000000
00000000000c4de0	fmul	d2, d0, d2
00000000000c4de4	fcvtzs	w9, d0
00000000000c4de8	fcmp	d2, d1
00000000000c4dec	csinc	w9, w9, wzr, mi
00000000000c4df0	sdiv	w10, w10, w9
00000000000c4df4	mov	w11, #0x2
00000000000c4df8	cmp	w10, #0x2
00000000000c4dfc	csel	w10, w10, w11, gt
00000000000c4e00	cmp	w10, #0xa
00000000000c4e04	b.hs	0xc4e10
00000000000c4e08	mov	w11, #0x1
00000000000c4e0c	b	0xc4e38
00000000000c4e10	mov	w11, #0xcccd
00000000000c4e14	movk	w11, #0xcccc, lsl #16
00000000000c4e18	umull	x11, w10, w11
00000000000c4e1c	lsr	x12, x11, #35
00000000000c4e20	mov	w11, #0x1
00000000000c4e24	lsl	w11, w11, #1
00000000000c4e28	lsr	w13, w12, #1
00000000000c4e2c	cmp	w12, #0x1
00000000000c4e30	mov	x12, x13
00000000000c4e34	b.hi	0xc4e24
00000000000c4e38	add	w10, w11, w10
00000000000c4e3c	mul	w9, w10, w9
00000000000c4e40	scvtf	d1, w9
00000000000c4e44	fmul	d0, d0, d1
00000000000c4e48	str	d0, [x8, #0x8]
00000000000c4e4c	ldr	q0, [x8]
00000000000c4e50	ldrb	w9, [x8, #0x10]
00000000000c4e54	strb	w9, [sp, #0x10]
00000000000c4e58	str	q0, [sp]
00000000000c4e5c	mov	x9, sp
00000000000c4e60	add	x23, x9, #0x14
00000000000c4e64	add	x1, x8, #0x14
00000000000c4e68	mov	x0, x23
00000000000c4e6c	bl	__ZN7CDColorC1ERKS_
00000000000c4e70	ldrsb	w8, [x22, #0x17]
00000000000c4e74	tbnz	w8, #0x1f, 0xc4e8c
00000000000c4e78	ldr	q0, [x22]
00000000000c4e7c	str	q0, [sp, #0x60]
00000000000c4e80	ldr	x8, [x22, #0x10]
00000000000c4e84	str	x8, [sp, #0x70]
00000000000c4e88	b	0xc4e98
00000000000c4e8c	ldp	x1, x2, [x22]
00000000000c4e90	add	x0, sp, #0x60
00000000000c4e94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000c4e98	ldrb	w10, [sp, #0x77]
00000000000c4e9c	sxtb	w8, w10
00000000000c4ea0	ldp	x0, x11, [sp, #0x60]
00000000000c4ea4	cmp	w8, #0x0
00000000000c4ea8	add	x9, sp, #0x60
00000000000c4eac	csel	x9, x0, x9, lt
00000000000c4eb0	csel	x10, x11, x10, lt
00000000000c4eb4	cbz	x10, 0xc4ee4
00000000000c4eb8	mov	x11, #0x0
00000000000c4ebc	mov	w12, #0x1
00000000000c4ec0	ldrb	w13, [x9, x11]
00000000000c4ec4	lsl	x14, x12, x13
00000000000c4ec8	and	x14, x14, #0x3ff000000000000
00000000000c4ecc	cmp	x13, #0x3f
00000000000c4ed0	ccmp	x14, #0x0, #0x4, ls
00000000000c4ed4	b.eq	0xc4eec
00000000000c4ed8	add	x11, x11, #0x1
00000000000c4edc	cmp	x10, x11
00000000000c4ee0	b.ne	0xc4ec0
00000000000c4ee4	mov	w9, #0x7
00000000000c4ee8	b	0xc4ef0
00000000000c4eec	add	w9, w11, #0x8
00000000000c4ef0	strh	w9, [sp]
00000000000c4ef4	tbz	w8, #0x1f, 0xc4efc
00000000000c4ef8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c4efc	ldr	x22, [x20, #0x10]
00000000000c4f00	ldp	x24, x8, [x22, #0x110]
00000000000c4f04	cmp	x24, x8
00000000000c4f08	b.eq	0xc4f34
00000000000c4f0c	ldr	q0, [sp]
00000000000c4f10	ldrb	w8, [sp, #0x10]
00000000000c4f14	strb	w8, [x24, #0x10]
00000000000c4f18	str	q0, [x24]
00000000000c4f1c	add	x0, x24, #0x14
00000000000c4f20	mov	x1, x23
00000000000c4f24	bl	__ZN7CDColorC1ERKS_
00000000000c4f28	add	x8, x24, #0x28
00000000000c4f2c	str	x8, [x22, #0x110]
00000000000c4f30	b	0xc4f40
00000000000c4f34	add	x0, x22, #0x108
00000000000c4f38	mov	x1, sp
00000000000c4f3c	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000000c4f40	mov	w8, #0x8
00000000000c4f44	strh	w8, [sp]
00000000000c4f48	ldrb	w8, [sp, #0x10]
00000000000c4f4c	orr	w8, w8, #0x40
00000000000c4f50	strb	w8, [sp, #0x10]
00000000000c4f54	ldr	x0, [x20, #0x10]
00000000000c4f58	mov	x1, sp
00000000000c4f5c	mov	w2, #0xff
00000000000c4f60	bl	__ZN6CDText11InsertStyleERK19CaptionStyleElementh
00000000000c4f64	mov	x0, x20
00000000000c4f68	mov	x1, x21
00000000000c4f6c	bl	__ZN14ChemNmrResults22CopyMoleculeToDocumentERK11CdSelection
00000000000c4f70	add	x19, sp, #0x78
00000000000c4f74	add	x8, x19, #0x48
00000000000c4f78	str	x8, [sp]
00000000000c4f7c	mov	x0, sp
00000000000c4f80	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000c4f84	add	x0, x19, #0x30
00000000000c4f88	ldr	x1, [sp, #0xb0]
00000000000c4f8c	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000c4f90	ldr	x19, [sp, #0x80]
00000000000c4f94	cbz	x19, 0xc4fc0
; ... (truncated 62 instructions)
```

### `ChemNmrResults::CreateSpectrumData(std::__1::map<int, ChemNMR::ShiftValue, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ChemNMR::ShiftValue>>> const&, Mimer_Plot*, double*, double*, double*, double**)`

- **符号原名**：`__ZN14ChemNmrResults18CreateSpectrumDataERKNSt3__13mapIiN7ChemNMR10ShiftValueENS0_4lessIiEENS0_9allocatorINS0_4pairIKiS3_EEEEEEP10Mimer_PlotPdSG_SG_PSG_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：235 行

```asm
00000000000c6654	sub	sp, sp, #0x90
00000000000c6658	stp	d13, d12, [sp, #0x10]
00000000000c665c	stp	d11, d10, [sp, #0x20]
00000000000c6660	stp	d9, d8, [sp, #0x30]
00000000000c6664	stp	x26, x25, [sp, #0x40]
00000000000c6668	stp	x24, x23, [sp, #0x50]
00000000000c666c	stp	x22, x21, [sp, #0x60]
00000000000c6670	stp	x20, x19, [sp, #0x70]
00000000000c6674	stp	x29, x30, [sp, #0x80]
00000000000c6678	add	x29, sp, #0x80
00000000000c667c	cbz	x2, 0xc67e4
00000000000c6680	mov	x19, x6
00000000000c6684	mov	x22, x5
00000000000c6688	mov	x23, x4
00000000000c668c	mov	x24, x3
00000000000c6690	mov	x20, x2
00000000000c6694	mov	x21, x1
00000000000c6698	mov	x25, x0
00000000000c669c	mov	x8, #0x4008000000000000
00000000000c66a0	stp	xzr, x8, [sp]
00000000000c66a4	mov	x2, sp
00000000000c66a8	add	x3, sp, #0x8
00000000000c66ac	bl	__ZN14ChemNmrResults15FindShiftRangesERKNSt3__13mapIiN7ChemNMR10ShiftValueENS0_4lessIiEENS0_9allocatorINS0_4pairIKiS3_EEEEEEPdSE_
00000000000c66b0	ldr	w8, [x20]
00000000000c66b4	subs	w8, w8, #0x1
00000000000c66b8	b.lt	0xc67ec
00000000000c66bc	ldp	d1, d0, [x20, #0x20]
00000000000c66c0	scvtf	d2, w8
00000000000c66c4	fsub	d0, d0, d1
00000000000c66c8	fdiv	d0, d0, d2
00000000000c66cc	str	d0, [x22]
00000000000c66d0	ldr	d1, [sp, #0x8]
00000000000c66d4	fmov	d0, #3.00000000
00000000000c66d8	fcmp	d1, d0
00000000000c66dc	b.le	0xc66e8
00000000000c66e0	ldr	d0, [x20, #0x28]
00000000000c66e4	frintp	d0, d0
00000000000c66e8	str	d0, [x23]
00000000000c66ec	str	xzr, [x24]
00000000000c66f0	ldr	x9, [x20, #0x30]
00000000000c66f4	cbz	x9, 0xc6750
00000000000c66f8	ldr	d8, [x20, #0x20]
00000000000c66fc	fcmp	d8, #0.0
00000000000c6700	b.pl	0xc6750
00000000000c6704	fneg	d0, d8
00000000000c6708	ldr	d1, [x22]
00000000000c670c	fdiv	d0, d0, d1
00000000000c6710	fcvtzs	w8, d0
00000000000c6714	tbnz	w8, #0x1f, 0xc6750
00000000000c6718	ldp	x9, x10, [x9]
00000000000c671c	sub	x10, x10, x9
00000000000c6720	cmp	x8, x10, asr #3
00000000000c6724	ccmp	w8, #0x0, #0x4, lo
00000000000c6728	b.eq	0xc6750
00000000000c672c	adrp	x10, 1220 ; 0x58a000
00000000000c6730	ldr	d0, [x10, #0xdb8]
00000000000c6734	ldr	d1, [x9, x8, lsl #3]
00000000000c6738	fcmp	d1, d0
00000000000c673c	b.gt	0xc69f8
00000000000c6740	sub	x10, x8, #0x1
00000000000c6744	cmp	x8, #0x2
00000000000c6748	mov	x8, x10
00000000000c674c	b.ge	0xc6734
00000000000c6750	movi	d8, #0000000000000000
00000000000c6754	ldr	d10, [x23]
00000000000c6758	fsub	d0, d10, d8
00000000000c675c	ldr	d9, [x22]
00000000000c6760	fdiv	d0, d0, d9
00000000000c6764	fmov	d1, #1.00000000
00000000000c6768	fadd	d0, d0, d1
00000000000c676c	fcvtzs	w21, d0
00000000000c6770	sbfiz	x23, x21, #3, #32
00000000000c6774	cmp	w21, #0x0
00000000000c6778	csinv	x0, x23, xzr, ge
00000000000c677c	bl	0x5759b0 ; symbol stub for: __Znam
00000000000c6780	mov	x22, x0
00000000000c6784	str	x0, [x19]
00000000000c6788	ldp	d11, d0, [x20, #0x20]
00000000000c678c	fcmp	d8, d11
00000000000c6790	fcsel	d12, d11, d8, mi
00000000000c6794	fcmp	d0, d10
00000000000c6798	fcsel	d10, d0, d10, mi
00000000000c679c	fsub	d0, d12, d8
00000000000c67a0	fdiv	d0, d0, d9
00000000000c67a4	fcvtzs	w8, d0
00000000000c67a8	cmp	w8, #0x1
00000000000c67ac	b.lt	0xc6938
00000000000c67b0	add	x8, x22, w8, uxtw #3
00000000000c67b4	add	x9, x22, #0x8
00000000000c67b8	cmp	x8, x9
00000000000c67bc	csel	x8, x8, x9, hi
00000000000c67c0	mvn	x9, x22
00000000000c67c4	add	x8, x8, x9
00000000000c67c8	and	x8, x8, #0xfffffffffffffff8
00000000000c67cc	add	x19, x8, #0x8
00000000000c67d0	mov	x0, x22
00000000000c67d4	mov	x1, x19
00000000000c67d8	bl	0x575b84 ; symbol stub for: _bzero
00000000000c67dc	add	x0, x22, x19
00000000000c67e0	b	0xc693c
00000000000c67e4	mov	w21, #0x0
00000000000c67e8	b	0xc69cc
00000000000c67ec	ldr	x0, [x25, #0x30]
00000000000c67f0	adrp	x1, 1606 ; 0x70c000
00000000000c67f4	add	x1, x1, #0x890
00000000000c67f8	bl	__ZNK17ChemNmrCalculator7NucleuseqERKS0_
00000000000c67fc	cmp	w0, #0x0
00000000000c6800	adrp	x8, 1217 ; 0x587000
00000000000c6804	ldr	d0, [x8, #0x6e8]
00000000000c6808	adrp	x8, 1218 ; 0x588000
00000000000c680c	ldr	d1, [x8, #0x530]
00000000000c6810	fcsel	d0, d1, d0, ne
00000000000c6814	str	d0, [x22]
00000000000c6818	ldr	d0, [sp, #0x8]
00000000000c681c	frintp	d0, d0
00000000000c6820	adrp	x8, 1220 ; 0x58a000
00000000000c6824	ldr	d1, [x8, #0xdb0]
00000000000c6828	fmul	d0, d0, d1
00000000000c682c	movi	d1, #0000000000000000
00000000000c6830	fmax	d0, d0, d1
00000000000c6834	str	d0, [x23]
00000000000c6838	ldr	d0, [sp]
00000000000c683c	frintp	d0, d0
00000000000c6840	fmov	d2, #-1.00000000
00000000000c6844	fadd	d0, d0, d2
00000000000c6848	fmin	d8, d0, d1
00000000000c684c	str	d8, [x24]
00000000000c6850	ldr	d0, [x23]
00000000000c6854	fsub	d0, d0, d8
00000000000c6858	ldr	d9, [x22]
00000000000c685c	fdiv	d0, d0, d9
00000000000c6860	fmov	d2, #1.00000000
00000000000c6864	fadd	d0, d0, d2
00000000000c6868	fmaxnm	d0, d0, d1
00000000000c686c	fcvtzs	w20, d0
00000000000c6870	sbfiz	x8, x20, #3, #32
00000000000c6874	cmp	w20, #0x0
00000000000c6878	csinv	x0, x8, xzr, ge
00000000000c687c	bl	0x5759b0 ; symbol stub for: __Znam
00000000000c6880	str	x0, [x19]
00000000000c6884	cmp	w20, #0x1
00000000000c6888	b.lt	0xc6930
00000000000c688c	mov	x8, #0x0
00000000000c6890	ldr	x9, [x21], #0x8
00000000000c6894	fmov	d1, #10.00000000
00000000000c6898	adrp	x10, 1218 ; 0x588000
00000000000c689c	ldr	d0, [x10, #0x510]
00000000000c68a0	mov	w10, #0x2
00000000000c68a4	fdiv	d1, d9, d1
00000000000c68a8	cmp	x9, x21
00000000000c68ac	b.eq	0xc6918
00000000000c68b0	mov	w11, #0x0
00000000000c68b4	scvtf	d2, w8
00000000000c68b8	fmadd	d2, d2, d9, d8
00000000000c68bc	mov	x12, x9
00000000000c68c0	ldp	d3, d4, [x12, #0x28]
00000000000c68c4	fabd	d3, d2, d3
00000000000c68c8	fcmp	d4, d0
00000000000c68cc	csinc	w13, w10, wzr, ne
00000000000c68d0	fcmp	d3, d1
00000000000c68d4	csel	w13, w13, wzr, mi
00000000000c68d8	ldr	x15, [x12, #0x8]
00000000000c68dc	cbz	x15, 0xc68f0
00000000000c68e0	mov	x14, x15
00000000000c68e4	ldr	x15, [x15]
00000000000c68e8	cbnz	x15, 0xc68e0
00000000000c68ec	b	0xc6904
00000000000c68f0	ldr	x14, [x12, #0x10]
00000000000c68f4	ldr	x15, [x14]
00000000000c68f8	cmp	x15, x12
00000000000c68fc	mov	x12, x14
00000000000c6900	b.ne	0xc68f0
00000000000c6904	add	w11, w13, w11
00000000000c6908	mov	x12, x14
00000000000c690c	cmp	x14, x21
00000000000c6910	b.ne	0xc68c0
00000000000c6914	b	0xc691c
00000000000c6918	mov	w11, #0x0
00000000000c691c	scvtf	d2, w11
00000000000c6920	str	d2, [x0, x8, lsl #3]
00000000000c6924	add	x8, x8, #0x1
00000000000c6928	cmp	x8, x20
00000000000c692c	b.ne	0xc68a8
00000000000c6930	mov	x21, x20
00000000000c6934	b	0xc69cc
00000000000c6938	mov	x0, x22
00000000000c693c	sxtw	x8, w21
00000000000c6940	fsub	d0, d12, d11
00000000000c6944	fdiv	d0, d0, d9
00000000000c6948	fcvtzs	w9, d0
00000000000c694c	tbnz	w9, #0x1f, 0xc699c
00000000000c6950	ldr	x11, [x20, #0x30]
00000000000c6954	cbz	x11, 0xc699c
00000000000c6958	fsub	d0, d10, d8
00000000000c695c	fdiv	d0, d0, d9
00000000000c6960	fcvtzs	w10, d0
00000000000c6964	add	x10, x22, w10, sxtw #3
00000000000c6968	ldp	x11, x12, [x11]
00000000000c696c	sub	x12, x12, x11
00000000000c6970	asr	x12, x12, #3
00000000000c6974	cmp	x12, w9, uxtw
00000000000c6978	ccmp	x0, x10, #0x2, hi
00000000000c697c	b.hi	0xc699c
00000000000c6980	ldr	d0, [x11, x9, lsl #3]
00000000000c6984	str	d0, [x0], #0x8
00000000000c6988	add	x9, x9, #0x1
00000000000c698c	cmp	x12, x9
00000000000c6990	b.ls	0xc699c
00000000000c6994	cmp	x0, x10
00000000000c6998	b.ls	0xc6980
00000000000c699c	add	x8, x22, x8, lsl #3
00000000000c69a0	cmp	x0, x8
00000000000c69a4	b.hs	0xc69cc
00000000000c69a8	add	x8, x0, #0x8
00000000000c69ac	add	x9, x23, x22
00000000000c69b0	cmp	x9, x8
00000000000c69b4	csel	x8, x9, x8, hi
00000000000c69b8	mvn	x9, x0
00000000000c69bc	add	x8, x8, x9
00000000000c69c0	and	x8, x8, #0xfffffffffffffff8
00000000000c69c4	add	x1, x8, #0x8
00000000000c69c8	bl	0x575b84 ; symbol stub for: _bzero
00000000000c69cc	mov	x0, x21
00000000000c69d0	ldp	x29, x30, [sp, #0x80]
00000000000c69d4	ldp	x20, x19, [sp, #0x70]
00000000000c69d8	ldp	x22, x21, [sp, #0x60]
00000000000c69dc	ldp	x24, x23, [sp, #0x50]
00000000000c69e0	ldp	x26, x25, [sp, #0x40]
00000000000c69e4	ldp	d9, d8, [sp, #0x30]
00000000000c69e8	ldp	d11, d10, [sp, #0x20]
00000000000c69ec	ldp	d13, d12, [sp, #0x10]
00000000000c69f0	add	sp, sp, #0x90
00000000000c69f4	ret
00000000000c69f8	str	d8, [x24]
00000000000c69fc	b	0xc6754
```

### `ChemNmrResults::GenerateShiftLabelText(ChemNMR::ShiftValue const&)`

- **符号原名**：`__ZN14ChemNmrResults22GenerateShiftLabelTextERKN7ChemNMR10ShiftValueE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：126 行

```asm
00000000000c645c	sub	sp, sp, #0x170
00000000000c6460	stp	d11, d10, [sp, #0x110]
00000000000c6464	stp	d9, d8, [sp, #0x120]
00000000000c6468	stp	x28, x27, [sp, #0x130]
00000000000c646c	stp	x22, x21, [sp, #0x140]
00000000000c6470	stp	x20, x19, [sp, #0x150]
00000000000c6474	stp	x29, x30, [sp, #0x160]
00000000000c6478	add	x29, sp, #0x160
00000000000c647c	mov	x20, x1
00000000000c6480	mov	x21, x0
00000000000c6484	mov	x19, x8
00000000000c6488	add	x0, sp, #0x8
00000000000c648c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000c6490	ldr	d10, [x20]
00000000000c6494	adrp	x8, 1218 ; 0x588000
00000000000c6498	ldr	d8, [x8, #0x510]
00000000000c649c	fcmp	d10, d8
00000000000c64a0	b.eq	0xc6594
00000000000c64a4	ldr	x0, [x21, #0x30]
00000000000c64a8	adrp	x1, 1606 ; 0x70c000
00000000000c64ac	add	x1, x1, #0x890
00000000000c64b0	bl	__ZNK17ChemNmrCalculator7NucleuseqERKS0_
00000000000c64b4	cmp	w0, #0x0
00000000000c64b8	adrp	x8, 1220 ; 0x58a000
00000000000c64bc	ldr	d9, [x8, #0xd98]
00000000000c64c0	mov	x8, #0x4049000000000000
00000000000c64c4	fmov	d0, x8
00000000000c64c8	fcsel	d0, d0, d9, ne
00000000000c64cc	fcmp	d0, d10
00000000000c64d0	b.eq	0xc6594
00000000000c64d4	ldr	w22, [x20, #0x10]
00000000000c64d8	ldr	x0, [x21, #0x30]
00000000000c64dc	adrp	x1, 1606 ; 0x70c000
00000000000c64e0	add	x1, x1, #0x890
00000000000c64e4	bl	__ZNK17ChemNmrCalculator7NucleuseqERKS0_
00000000000c64e8	ldr	x8, [sp, #0x8]
00000000000c64ec	ldur	x9, [x8, #-0x18]
00000000000c64f0	add	x10, sp, #0x8
00000000000c64f4	add	x9, x10, x9
00000000000c64f8	ldr	w11, [x9, #0x8]
00000000000c64fc	and	w11, w11, #0xfffffeff
00000000000c6500	orr	w11, w11, #0x4
00000000000c6504	str	w11, [x9, #0x8]
00000000000c6508	cmp	w22, #0x0
00000000000c650c	mov	w9, #0x1
00000000000c6510	cinc	x9, x9, eq
00000000000c6514	eor	w11, w0, #0x1
00000000000c6518	sub	x9, x9, x11
00000000000c651c	ldur	x8, [x8, #-0x18]
00000000000c6520	add	x8, x10, x8
00000000000c6524	str	x9, [x8, #0x10]
00000000000c6528	ldr	d0, [x20]
00000000000c652c	add	x0, sp, #0x8
00000000000c6530	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000000c6534	ldr	d10, [x20, #0x8]
00000000000c6538	fcmp	d10, d8
00000000000c653c	b.eq	0xc65a8
00000000000c6540	ldr	x0, [x21, #0x30]
00000000000c6544	adrp	x1, 1606 ; 0x70c000
00000000000c6548	add	x1, x1, #0x890
00000000000c654c	bl	__ZNK17ChemNmrCalculator7NucleuseqERKS0_
00000000000c6550	cmp	w0, #0x0
00000000000c6554	mov	x8, #0x4049000000000000
00000000000c6558	fmov	d0, x8
00000000000c655c	fcsel	d0, d0, d9, ne
00000000000c6560	fcmp	d0, d10
00000000000c6564	b.eq	0xc65a8
00000000000c6568	ldp	d1, d0, [x20]
00000000000c656c	fcmp	d0, d1
00000000000c6570	b.eq	0xc65a8
00000000000c6574	adrp	x1, 1361 ; 0x617000
00000000000c6578	add	x1, x1, #0x933 ; literal pool for: ";"
00000000000c657c	add	x0, sp, #0x8
00000000000c6580	mov	w2, #0x1
00000000000c6584	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c6588	ldr	d0, [x20, #0x8]
00000000000c658c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000000c6590	b	0xc65a8
00000000000c6594	adrp	x1, 1361 ; 0x617000
00000000000c6598	add	x1, x1, #0x935 ; literal pool for: "?"
00000000000c659c	add	x0, sp, #0x8
00000000000c65a0	mov	w2, #0x1
00000000000c65a4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c65a8	add	x21, sp, #0x8
00000000000c65ac	add	x20, x21, #0x8
00000000000c65b0	mov	x8, x19
00000000000c65b4	mov	x0, x20
00000000000c65b8	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000000c65bc	adrp	x19, 1460 ; 0x67a000
00000000000c65c0	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000c65c4	ldr	x8, [x19]
00000000000c65c8	str	x8, [sp, #0x8]
00000000000c65cc	ldr	x9, [x19, #0x18]
00000000000c65d0	ldur	x8, [x8, #-0x18]
00000000000c65d4	str	x9, [x21, x8]
00000000000c65d8	adrp	x8, 1460 ; 0x67a000
00000000000c65dc	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000c65e0	add	x8, x8, #0x10
00000000000c65e4	str	x8, [sp, #0x10]
00000000000c65e8	ldrsb	w8, [sp, #0x67]
00000000000c65ec	tbz	w8, #0x1f, 0xc65f8
00000000000c65f0	ldr	x0, [sp, #0x50]
00000000000c65f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c65f8	mov	x0, x20
00000000000c65fc	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000c6600	add	x1, x19, #0x8
00000000000c6604	add	x19, sp, #0x8
00000000000c6608	add	x0, sp, #0x8
00000000000c660c	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000000c6610	add	x0, x19, #0x70
00000000000c6614	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000c6618	ldp	x29, x30, [sp, #0x160]
00000000000c661c	ldp	x20, x19, [sp, #0x150]
00000000000c6620	ldp	x22, x21, [sp, #0x140]
00000000000c6624	ldp	x28, x27, [sp, #0x130]
00000000000c6628	ldp	d9, d8, [sp, #0x120]
00000000000c662c	ldp	d11, d10, [sp, #0x110]
00000000000c6630	add	sp, sp, #0x170
00000000000c6634	ret
00000000000c6638	b	0xc6640
00000000000c663c	b	0xc6640
00000000000c6640	mov	x19, x0
00000000000c6644	add	x0, sp, #0x8
00000000000c6648	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000c664c	mov	x0, x19
00000000000c6650	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNmrResults::CreateSpectrum(Page*, ChemNMR::Results&, double*)`

- **符号原名**：`__ZN14ChemNmrResults14CreateSpectrumEP4PageRN7ChemNMR7ResultsEPd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：120 行

```asm
00000000000c5cb4	sub	sp, sp, #0x80
00000000000c5cb8	stp	x24, x23, [sp, #0x40]
00000000000c5cbc	stp	x22, x21, [sp, #0x50]
00000000000c5cc0	stp	x20, x19, [sp, #0x60]
00000000000c5cc4	stp	x29, x30, [sp, #0x70]
00000000000c5cc8	add	x29, sp, #0x70
00000000000c5ccc	mov	x21, x3
00000000000c5cd0	mov	x22, x2
00000000000c5cd4	mov	x8, x1
00000000000c5cd8	mov	x23, x0
00000000000c5cdc	adrp	x9, 1227 ; 0x590000
00000000000c5ce0	add	x9, x9, #0xd94
00000000000c5ce4	ldr	w1, [x9]
00000000000c5ce8	mov	x0, x8
00000000000c5cec	bl	__ZN4Page14MakeCDSpectrumEi
00000000000c5cf0	mov	x20, x0
00000000000c5cf4	mov	w0, #0x78
00000000000c5cf8	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c5cfc	mov	x19, x0
00000000000c5d00	str	wzr, [x0, #0x8]
00000000000c5d04	movi.2d	v0, #0000000000000000
00000000000c5d08	stp	q0, q0, [x0, #0x10]
00000000000c5d0c	stp	q0, q0, [x0, #0x30]
00000000000c5d10	stp	q0, q0, [x0, #0x50]
00000000000c5d14	str	xzr, [x0, #0x70]
00000000000c5d18	adrp	x8, 1469 ; 0x682000
00000000000c5d1c	add	x8, x8, #0x918
00000000000c5d20	add	x8, x8, #0x10
00000000000c5d24	str	x8, [x0]
00000000000c5d28	ldr	x2, [x22], #0x8
00000000000c5d2c	add	x3, sp, #0x38
00000000000c5d30	add	x4, sp, #0x30
00000000000c5d34	add	x6, sp, #0x28
00000000000c5d38	mov	x0, x23
00000000000c5d3c	mov	x1, x22
00000000000c5d40	mov	x5, x21
00000000000c5d44	bl	__ZN14ChemNmrResults18CreateSpectrumDataERKNSt3__13mapIiN7ChemNMR10ShiftValueENS0_4lessIiEENS0_9allocatorINS0_4pairIKiS3_EEEEEEP10Mimer_PlotPdSG_SG_PSG_
00000000000c5d48	mov	x22, x0
00000000000c5d4c	ldr	d0, [x21]
00000000000c5d50	ldr	d1, [sp, #0x38]
00000000000c5d54	stp	d0, d1, [x19, #0x10]
00000000000c5d58	adrp	x8, 1221 ; 0x58a000
00000000000c5d5c	ldr	d0, [x8, #0xda8]
00000000000c5d60	str	d0, [x19, #0x58]
00000000000c5d64	stp	xzr, xzr, [sp, #0x8]
00000000000c5d68	adrp	x8, 1221 ; 0x58a000
00000000000c5d6c	ldr	q0, [x8, #0xdd0]
00000000000c5d70	stur	q0, [sp, #0x18]
00000000000c5d74	ldr	x8, [x20]
00000000000c5d78	ldr	x8, [x8, #0x440]
00000000000c5d7c	add	x1, sp, #0x8
00000000000c5d80	mov	x0, x20
00000000000c5d84	blr	x8
00000000000c5d88	ldr	x2, [sp, #0x28]
00000000000c5d8c	mov	x0, x19
00000000000c5d90	mov	x1, x22
00000000000c5d94	bl	__ZN8Spectrum7SetDataEiPd
00000000000c5d98	adrp	x1, 1362 ; 0x617000
00000000000c5d9c	add	x1, x1, #0x937 ; literal pool for: "PPM"
00000000000c5da0	add	x0, sp, #0x8
00000000000c5da4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c5da8	ldr	x8, [x19]
00000000000c5dac	ldr	x8, [x8, #0x60]
00000000000c5db0	add	x1, sp, #0x8
00000000000c5db4	mov	x0, x19
00000000000c5db8	blr	x8
00000000000c5dbc	ldrsb	w8, [sp, #0x1f]
00000000000c5dc0	tbz	w8, #0x1f, 0xc5dcc
00000000000c5dc4	ldr	x0, [sp, #0x8]
00000000000c5dc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c5dcc	adrp	x1, 1362 ; 0x617000
00000000000c5dd0	add	x1, x1, #0x357 ; literal pool for: "Unknown"
00000000000c5dd4	add	x0, sp, #0x8
00000000000c5dd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c5ddc	ldr	x8, [x19]
00000000000c5de0	ldr	x8, [x8, #0x68]
00000000000c5de4	add	x1, sp, #0x8
00000000000c5de8	mov	x0, x19
00000000000c5dec	blr	x8
00000000000c5df0	ldrsb	w8, [sp, #0x1f]
00000000000c5df4	tbz	w8, #0x1f, 0xc5e00
00000000000c5df8	ldr	x0, [sp, #0x8]
00000000000c5dfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c5e00	mov	x0, x20
00000000000c5e04	mov	x1, x19
00000000000c5e08	bl	__ZN10CDSpectrum8SetSpectEP8Spectrum
00000000000c5e0c	ldr	x8, [x20]
00000000000c5e10	ldr	x9, [x8, #0x1d0]
00000000000c5e14	add	x8, sp, #0x8
00000000000c5e18	mov	x0, x20
00000000000c5e1c	blr	x9
00000000000c5e20	ldr	x8, [x20]
00000000000c5e24	ldr	x8, [x8, #0x440]
00000000000c5e28	add	x1, sp, #0x8
00000000000c5e2c	mov	x0, x20
00000000000c5e30	blr	x8
00000000000c5e34	mov	x0, x20
00000000000c5e38	ldp	x29, x30, [sp, #0x70]
00000000000c5e3c	ldp	x20, x19, [sp, #0x60]
00000000000c5e40	ldp	x22, x21, [sp, #0x50]
00000000000c5e44	ldp	x24, x23, [sp, #0x40]
00000000000c5e48	add	sp, sp, #0x80
00000000000c5e4c	ret
00000000000c5e50	b	0xc5e58
00000000000c5e54	b	0xc5e78
00000000000c5e58	mov	x20, x0
00000000000c5e5c	ldrsb	w8, [sp, #0x1f]
00000000000c5e60	tbz	w8, #0x1f, 0xc5e7c
00000000000c5e64	ldr	x0, [sp, #0x8]
00000000000c5e68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c5e6c	b	0xc5e7c
00000000000c5e70	b	0xc5e78
00000000000c5e74	b	0xc5e78
00000000000c5e78	mov	x20, x0
00000000000c5e7c	ldr	x8, [x19]
00000000000c5e80	ldr	x8, [x8, #0x8]
00000000000c5e84	mov	x0, x19
00000000000c5e88	blr	x8
00000000000c5e8c	mov	x0, x20
00000000000c5e90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNmrResults::GetShiftRange(ChemNMR::ShiftValue const&, double, double)`

- **符号原名**：`__ZN14ChemNmrResults13GetShiftRangeERKN7ChemNMR10ShiftValueEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：118 行

```asm
00000000000c6b6c	sub	sp, sp, #0x150
00000000000c6b70	stp	d9, d8, [sp, #0x110]
00000000000c6b74	stp	x22, x21, [sp, #0x120]
00000000000c6b78	stp	x20, x19, [sp, #0x130]
00000000000c6b7c	stp	x29, x30, [sp, #0x140]
00000000000c6b80	add	x29, sp, #0x140
00000000000c6b84	mov	x19, x8
00000000000c6b88	fadd	d2, d1, d1
00000000000c6b8c	fcmp	d0, #0.0
00000000000c6b90	movi	d3, #0000000000000000
00000000000c6b94	fcsel	d2, d3, d2, gt
00000000000c6b98	ldp	d3, d4, [x1]
00000000000c6b9c	adrp	x8, 1218 ; 0x588000
00000000000c6ba0	ldr	d5, [x8, #0x510]
00000000000c6ba4	fcmp	d4, d5
00000000000c6ba8	b.eq	0xc6bd0
00000000000c6bac	adrp	x8, 1220 ; 0x58a000
00000000000c6bb0	ldr	d6, [x8, #0xda0]
00000000000c6bb4	fmov	d5, #0.50000000
00000000000c6bb8	fmadd	d7, d3, d6, d5
00000000000c6bbc	fcvtzs	w8, d7
00000000000c6bc0	fmadd	d6, d4, d6, d5
00000000000c6bc4	fcvtzs	w9, d6
00000000000c6bc8	cmp	w8, w9
00000000000c6bcc	b.ne	0xc6cf8
00000000000c6bd0	fmov	d1, #0.50000000
00000000000c6bd4	fmul	d1, d0, d1
00000000000c6bd8	fsub	d0, d3, d1
00000000000c6bdc	fadd	d1, d1, d3
00000000000c6be0	fsub	d9, d0, d2
00000000000c6be4	fadd	d8, d2, d1
00000000000c6be8	frintm	d0, d8
00000000000c6bec	fcmp	d0, #0.0
00000000000c6bf0	b.le	0xc6c0c
00000000000c6bf4	bl	0x575e48 ; symbol stub for: _log10
00000000000c6bf8	fmov	d1, #3.00000000
00000000000c6bfc	fadd	d0, d0, d1
00000000000c6c00	fcvtzs	w8, d0
00000000000c6c04	sxtw	x20, w8
00000000000c6c08	b	0xc6c10
00000000000c6c0c	mov	w20, #0x3
00000000000c6c10	add	x21, sp, #0x8
00000000000c6c14	add	x0, sp, #0x8
00000000000c6c18	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000c6c1c	ldr	x8, [sp, #0x8]
00000000000c6c20	ldur	x8, [x8, #-0x18]
00000000000c6c24	add	x8, x21, x8
00000000000c6c28	str	x20, [x8, #0x10]
00000000000c6c2c	add	x0, sp, #0x8
00000000000c6c30	fmov	d0, d9
00000000000c6c34	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000000c6c38	adrp	x1, 1359 ; 0x615000
00000000000c6c3c	add	x1, x1, #0x8fb ; literal pool for: "-"
00000000000c6c40	mov	w2, #0x1
00000000000c6c44	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c6c48	ldr	x8, [x0]
00000000000c6c4c	ldur	x8, [x8, #-0x18]
00000000000c6c50	add	x8, x0, x8
00000000000c6c54	str	x20, [x8, #0x10]
00000000000c6c58	fmov	d0, d8
00000000000c6c5c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000000c6c60	adrp	x1, 1359 ; 0x615000
00000000000c6c64	add	x1, x1, #0x776 ; literal pool for: ","
00000000000c6c68	mov	w2, #0x1
00000000000c6c6c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c6c70	add	x21, sp, #0x8
00000000000c6c74	add	x20, x21, #0x8
00000000000c6c78	mov	x8, x19
00000000000c6c7c	mov	x0, x20
00000000000c6c80	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000000c6c84	adrp	x19, 1460 ; 0x67a000
00000000000c6c88	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000c6c8c	ldr	x8, [x19]
00000000000c6c90	str	x8, [sp, #0x8]
00000000000c6c94	ldr	x9, [x19, #0x18]
00000000000c6c98	ldur	x8, [x8, #-0x18]
00000000000c6c9c	str	x9, [x21, x8]
00000000000c6ca0	adrp	x8, 1460 ; 0x67a000
00000000000c6ca4	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000c6ca8	add	x8, x8, #0x10
00000000000c6cac	str	x8, [sp, #0x10]
00000000000c6cb0	ldrsb	w8, [sp, #0x67]
00000000000c6cb4	tbz	w8, #0x1f, 0xc6cc0
00000000000c6cb8	ldr	x0, [sp, #0x50]
00000000000c6cbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c6cc0	mov	x0, x20
00000000000c6cc4	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000c6cc8	add	x1, x19, #0x8
00000000000c6ccc	add	x19, sp, #0x8
00000000000c6cd0	add	x0, sp, #0x8
00000000000c6cd4	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000000c6cd8	add	x0, x19, #0x70
00000000000c6cdc	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000c6ce0	ldp	x29, x30, [sp, #0x140]
00000000000c6ce4	ldp	x20, x19, [sp, #0x130]
00000000000c6ce8	ldp	x22, x21, [sp, #0x120]
00000000000c6cec	ldp	d9, d8, [sp, #0x110]
00000000000c6cf0	add	sp, sp, #0x150
00000000000c6cf4	ret
00000000000c6cf8	fcmp	d4, d3
00000000000c6cfc	fcsel	d6, d4, d3, mi
00000000000c6d00	fmul	d5, d0, d5
00000000000c6d04	fsub	d0, d6, d5
00000000000c6d08	fmov	d6, #-2.00000000
00000000000c6d0c	fmadd	d0, d1, d6, d0
00000000000c6d10	fcmp	d3, d4
00000000000c6d14	fcsel	d3, d4, d3, mi
00000000000c6d18	fadd	d3, d5, d3
00000000000c6d1c	fmov	d4, #2.00000000
00000000000c6d20	fmadd	d1, d1, d4, d3
00000000000c6d24	b	0xc6be0
00000000000c6d28	b	0xc6d30
00000000000c6d2c	b	0xc6d30
00000000000c6d30	mov	x19, x0
00000000000c6d34	add	x0, sp, #0x8
00000000000c6d38	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000c6d3c	mov	x0, x19
00000000000c6d40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNmrResults::FindShiftRanges(std::__1::map<int, ChemNMR::ShiftValue, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ChemNMR::ShiftValue>>> const&, double*, double*)`

- **符号原名**：`__ZN14ChemNmrResults15FindShiftRangesERKNSt3__13mapIiN7ChemNMR10ShiftValueENS0_4lessIiEENS0_9allocatorINS0_4pairIKiS3_EEEEEEPdSE_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
00000000000c6a00	stp	d11, d10, [sp, #-0x70]!
00000000000c6a04	stp	d9, d8, [sp, #0x10]
00000000000c6a08	stp	x26, x25, [sp, #0x20]
00000000000c6a0c	stp	x24, x23, [sp, #0x30]
00000000000c6a10	stp	x22, x21, [sp, #0x40]
00000000000c6a14	stp	x20, x19, [sp, #0x50]
00000000000c6a18	stp	x29, x30, [sp, #0x60]
00000000000c6a1c	add	x29, sp, #0x60
00000000000c6a20	mov	x21, x1
00000000000c6a24	ldr	x25, [x21], #0x8
00000000000c6a28	cmp	x25, x21
00000000000c6a2c	b.eq	0xc6b44
00000000000c6a30	mov	x19, x3
00000000000c6a34	mov	x20, x2
00000000000c6a38	mov	x22, x0
00000000000c6a3c	mov	w26, #0x0
00000000000c6a40	adrp	x8, 1218 ; 0x588000
00000000000c6a44	ldr	d8, [x8, #0x510]
00000000000c6a48	adrp	x8, 1220 ; 0x58a000
00000000000c6a4c	ldr	d9, [x8, #0xd98]
00000000000c6a50	mov	x24, #0x4049000000000000
00000000000c6a54	adrp	x23, 1606 ; 0x70c000
00000000000c6a58	add	x23, x23, #0x890
00000000000c6a5c	ldr	d11, [x25, #0x28]
00000000000c6a60	fcmp	d11, d8
00000000000c6a64	b.eq	0xc6b08
00000000000c6a68	ldr	d10, [x25, #0x30]
00000000000c6a6c	ldr	x0, [x22, #0x30]
00000000000c6a70	mov	x1, x23
00000000000c6a74	bl	__ZNK17ChemNmrCalculator7NucleuseqERKS0_
00000000000c6a78	cmp	w0, #0x0
00000000000c6a7c	fmov	d0, x24
00000000000c6a80	fcsel	d0, d0, d9, ne
00000000000c6a84	fcmp	d0, d11
00000000000c6a88	b.eq	0xc6b08
00000000000c6a8c	tbz	w26, #0x0, 0xc6af8
00000000000c6a90	ldr	d0, [x19]
00000000000c6a94	fcmp	d11, d0
00000000000c6a98	b.le	0xc6aa0
00000000000c6a9c	str	d11, [x19]
00000000000c6aa0	ldr	d0, [x20]
00000000000c6aa4	fcmp	d11, d0
00000000000c6aa8	b.pl	0xc6ab0
00000000000c6aac	str	d11, [x20]
00000000000c6ab0	fcmp	d10, d8
00000000000c6ab4	b.eq	0xc6b04
00000000000c6ab8	ldr	x0, [x22, #0x30]
00000000000c6abc	mov	x1, x23
00000000000c6ac0	bl	__ZNK17ChemNmrCalculator7NucleuseqERKS0_
00000000000c6ac4	cmp	w0, #0x0
00000000000c6ac8	fmov	d0, x24
00000000000c6acc	fcsel	d0, d0, d9, ne
00000000000c6ad0	fcmp	d0, d10
00000000000c6ad4	b.eq	0xc6b04
00000000000c6ad8	ldr	d0, [x19]
00000000000c6adc	fcmp	d10, d0
00000000000c6ae0	b.le	0xc6ae8
00000000000c6ae4	str	d10, [x19]
00000000000c6ae8	ldr	d0, [x20]
00000000000c6aec	fcmp	d10, d0
00000000000c6af0	b.mi	0xc6b00
00000000000c6af4	b	0xc6b04
00000000000c6af8	str	d11, [x19]
00000000000c6afc	fmov	d10, d11
00000000000c6b00	str	d10, [x20]
00000000000c6b04	mov	w26, #0x1
00000000000c6b08	ldr	x9, [x25, #0x8]
00000000000c6b0c	cbz	x9, 0xc6b20
00000000000c6b10	mov	x8, x9
00000000000c6b14	ldr	x9, [x9]
00000000000c6b18	cbnz	x9, 0xc6b10
00000000000c6b1c	b	0xc6b34
00000000000c6b20	ldr	x8, [x25, #0x10]
00000000000c6b24	ldr	x9, [x8]
00000000000c6b28	cmp	x9, x25
00000000000c6b2c	mov	x25, x8
00000000000c6b30	b.ne	0xc6b20
00000000000c6b34	mov	x25, x8
00000000000c6b38	cmp	x8, x21
00000000000c6b3c	b.ne	0xc6a5c
00000000000c6b40	b	0xc6b48
00000000000c6b44	mov	w26, #0x0
00000000000c6b48	and	w0, w26, #0x1
00000000000c6b4c	ldp	x29, x30, [sp, #0x60]
00000000000c6b50	ldp	x20, x19, [sp, #0x50]
00000000000c6b54	ldp	x22, x21, [sp, #0x40]
00000000000c6b58	ldp	x24, x23, [sp, #0x30]
00000000000c6b5c	ldp	x26, x25, [sp, #0x20]
00000000000c6b60	ldp	d9, d8, [sp, #0x10]
00000000000c6b64	ldp	d11, d10, [sp], #0x70
00000000000c6b68	ret
```

### `ChemNmrResults::CreateDocument()`

- **符号原名**：`__ZN14ChemNmrResults14CreateDocumentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000000c6d44	sub	sp, sp, #0x60
00000000000c6d48	stp	x20, x19, [sp, #0x40]
00000000000c6d4c	stp	x29, x30, [sp, #0x50]
00000000000c6d50	add	x29, sp, #0x50
00000000000c6d54	mov	x19, x0
00000000000c6d58	ldr	x0, [x0, #0x48]
00000000000c6d5c	cbz	x0, 0xc6dec
00000000000c6d60	ldr	x20, [x19, #0x8]
00000000000c6d64	ldr	x8, [x0]
00000000000c6d68	ldr	x9, [x8, #0x1d0]
00000000000c6d6c	mov	x8, sp
00000000000c6d70	blr	x9
00000000000c6d74	ldur	q0, [sp, #0x8]
00000000000c6d78	str	q0, [sp, #0x20]
00000000000c6d7c	str	xzr, [sp, #0x30]
00000000000c6d80	add	x1, sp, #0x20
00000000000c6d84	mov	x0, x20
00000000000c6d88	bl	__ZN12DocumentBase11ExpandToFitERKN2cs15PointTemplate3DIdEE
00000000000c6d8c	ldr	x0, [x19, #0x8]
00000000000c6d90	mov	w1, #0xb
00000000000c6d94	bl	__Z19ChangeDocWindowKindP11DocumentMac10WindowKind
00000000000c6d98	ldr	x0, [x19, #0x8]
00000000000c6d9c	bl	__ZN12DocumentBase8UntitledEv
00000000000c6da0	ldr	x0, [x19, #0x8]
00000000000c6da4	ldr	x8, [x0]
00000000000c6da8	ldr	x8, [x8, #0xe0]
00000000000c6dac	blr	x8
00000000000c6db0	ldr	x0, [x19, #0x8]
00000000000c6db4	ldr	x8, [x0]
00000000000c6db8	ldr	x8, [x8, #0x58]
00000000000c6dbc	blr	x8
00000000000c6dc0	ldr	x0, [x19, #0x8]
00000000000c6dc4	ldr	x20, [x0, #0x268]
00000000000c6dc8	ldr	x8, [x0]
00000000000c6dcc	ldr	x8, [x8, #0x1a0]
00000000000c6dd0	blr	x8
00000000000c6dd4	ldr	x8, [x20]
00000000000c6dd8	ldr	x8, [x8, #0xa8]
00000000000c6ddc	mov	x0, x20
00000000000c6de0	blr	x8
00000000000c6de4	ldr	x0, [x19, #0x8]
00000000000c6de8	bl	__ZN12DocumentBase14ClearUndoStackEv
00000000000c6dec	ldp	x29, x30, [sp, #0x50]
00000000000c6df0	ldp	x20, x19, [sp, #0x40]
00000000000c6df4	add	sp, sp, #0x60
00000000000c6df8	ret
```

### `ChemNmrResults::PositionMolecule(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN14ChemNmrResults16PositionMoleculeERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000000c6388	sub	sp, sp, #0x70
00000000000c638c	stp	x20, x19, [sp, #0x50]
00000000000c6390	stp	x29, x30, [sp, #0x60]
00000000000c6394	add	x29, sp, #0x60
00000000000c6398	mov	x19, x1
00000000000c639c	mov	x8, #0x3ff0000000000000
00000000000c63a0	stp	x8, xzr, [sp, #0x20]
00000000000c63a4	stp	xzr, x8, [sp, #0x30]
00000000000c63a8	add	x20, x0, #0x18
00000000000c63ac	mov	x8, sp
00000000000c63b0	mov	x0, x20
00000000000c63b4	mov	w1, #0x0
00000000000c63b8	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000000c63bc	ldr	q0, [sp]
00000000000c63c0	ext.16b	v0, v0, v0, #0x8
00000000000c63c4	ldr	q1, [x19]
00000000000c63c8	fsub.2d	v0, v1, v0
00000000000c63cc	movi.2d	v1, #0000000000000000
00000000000c63d0	fadd.2d	v0, v0, v1
00000000000c63d4	str	q0, [sp, #0x40]
00000000000c63d8	add	x0, sp, #0x20
00000000000c63dc	mov	x1, x20
00000000000c63e0	mov	w2, #0x1
00000000000c63e4	bl	__Z13MoveStructureRKN2cs16MatrixTemplate2DIdEER11CDObjectSetI8CDObjectEb
00000000000c63e8	ldp	x29, x30, [sp, #0x60]
00000000000c63ec	ldp	x20, x19, [sp, #0x50]
00000000000c63f0	add	sp, sp, #0x70
00000000000c63f4	ret
```

### `ChemNmrResults::IsValidShift(double)`

- **符号原名**：`__ZN14ChemNmrResults12IsValidShiftEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000000c63f8	stp	d9, d8, [sp, #-0x20]!
00000000000c63fc	stp	x29, x30, [sp, #0x10]
00000000000c6400	add	x29, sp, #0x10
00000000000c6404	fmov	d8, d0
00000000000c6408	adrp	x8, 1218 ; 0x588000
00000000000c640c	ldr	d0, [x8, #0x510]
00000000000c6410	fcmp	d8, d0
00000000000c6414	b.eq	0xc644c
00000000000c6418	ldr	x0, [x0, #0x30]
00000000000c641c	adrp	x1, 1606 ; 0x70c000
00000000000c6420	add	x1, x1, #0x890
00000000000c6424	bl	__ZNK17ChemNmrCalculator7NucleuseqERKS0_
00000000000c6428	cmp	w0, #0x0
00000000000c642c	adrp	x8, 1220 ; 0x58a000
00000000000c6430	ldr	d0, [x8, #0xd98]
00000000000c6434	mov	x8, #0x4049000000000000
00000000000c6438	fmov	d1, x8
00000000000c643c	fcsel	d0, d1, d0, ne
00000000000c6440	fcmp	d0, d8
00000000000c6444	cset	w0, ne
00000000000c6448	b	0xc6450
00000000000c644c	mov	w0, #0x0
00000000000c6450	ldp	x29, x30, [sp, #0x10]
00000000000c6454	ldp	d9, d8, [sp], #0x20
00000000000c6458	ret
```

### `ChemNmrResults::~ChemNmrResults()`

- **符号原名**：`__ZN14ChemNmrResultsD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000000c4b3c	stp	x20, x19, [sp, #-0x20]!
00000000000c4b40	stp	x29, x30, [sp, #0x10]
00000000000c4b44	add	x29, sp, #0x10
00000000000c4b48	mov	x19, x0
00000000000c4b4c	adrp	x8, 1470 ; 0x682000
00000000000c4b50	add	x8, x8, #0x290
00000000000c4b54	str	x8, [x0]
00000000000c4b58	ldr	x0, [x0, #0x8]
00000000000c4b5c	bl	__ZN12DocumentBase18SIsDocumentVisibleEPKS_
00000000000c4b60	tbnz	w0, #0x0, 0xc4b78
00000000000c4b64	ldr	x0, [x19, #0x8]
00000000000c4b68	cbz	x0, 0xc4b78
00000000000c4b6c	ldr	x8, [x0]
00000000000c4b70	ldr	x8, [x8, #0x8]
00000000000c4b74	blr	x8
00000000000c4b78	add	x0, x19, #0x18
00000000000c4b7c	ldr	x1, [x19, #0x20]
00000000000c4b80	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000c4b84	mov	x0, x19
00000000000c4b88	ldp	x29, x30, [sp, #0x10]
00000000000c4b8c	ldp	x20, x19, [sp], #0x20
00000000000c4b90	ret
00000000000c4b94	bl	___clang_call_terminate
```

### `ChemNmrResults::~ChemNmrResults()`

- **符号原名**：`__ZN14ChemNmrResultsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000c4b9c	stp	x29, x30, [sp, #-0x10]!
00000000000c4ba0	mov	x29, sp
00000000000c4ba4	bl	__ZN14ChemNmrResultsD2Ev
00000000000c4ba8	ldp	x29, x30, [sp], #0x10
00000000000c4bac	b	0x5759a4 ; symbol stub for: __ZdlPv
```

