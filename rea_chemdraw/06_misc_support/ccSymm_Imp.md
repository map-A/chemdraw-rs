# 类反汇编规范：`ccSymm_Imp`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：56

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccSymm_Imp::Perceive(bool) const` | 60 | Complex |
| `ccSymm_Imp::UniqueAtoms() const` | 24 | Medium |
| `ccSymm_Imp::UniqueBonds() const` | 24 | Medium |
| `ccSymm_Imp::ComputeRedundantAtoms(bool) const` | 131 | Complex |
| `ccSymm_Imp::AtomsEquivalentTo(int) const` | 18 | Medium |
| `ccSymm_Imp::BondsEquivalentTo(int) const` | 18 | Medium |
| `ccSymm_Imp::Dump(bool) const` | 880 | Complex |
| `ccSymm_Imp::CanonicalizeBySymmetry(ccOrbits&)` | 197 | Complex |
| `ccSymm_Imp::ccSymm_Imp(ccMolecule const&, unsigned int const&, ccSet const*, ccSet const*, unsigned short, ccColoringData const*, ccColoringData const*)` | 1 | Trivial/Inline |
| `ccSymm_Imp::RipplePool_Sym::RipplePool_Sym()` | 8 | Medium |
| `ccSymm_Imp::RipplePool_Sym::RipplePool_Sym()` | 8 | Medium |
| `ccSymm_Imp::RipplePool_Sym::operator=(ccSymm_Imp::RipplePool_Sym const&)` | 14 | Medium |
| `ccSymm_Imp::RipplePool_Sym::Construct(ccMolecule const&, ccSymm_Imp const&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, ccSet const&, ccSet const&, ccSet const*)` | 6 | Medium |
| `ccSymm_Imp::ccSymm_Imp(ccMolecule const&, unsigned int const&, ccSet const*, ccSet const*, unsigned short, ccColoringData const*, ccColoringData const*)` | 582 | Complex |
| `ccSymm_Imp::RipplePool_Sym::~RipplePool_Sym()` | 17 | Medium |
| `ccSymm_Imp::FindSym()` | 217 | Complex |
| `ccSymm_Imp::BuildReducedAB(ccSet const&, ccSet const&)` | 285 | Complex |
| `ccSymm_Imp::AnalyzeStereochemistry()` | 356 | Complex |
| `ccSymm_Imp::ConstructInitialOrbits()` | 42 | Complex |
| `ccSymm_Imp::PerceiveInitialColor()` | 724 | Complex |
| `ccSymm_Imp::ForceColoredAtomsAndBondsDistinct()` | 20 | Medium |
| `ccSymm_Imp::PerceiveBondCodes()` | 51 | Complex |
| `ccSymm_Imp::InitialPartititionFromSingletons()` | 35 | Complex |
| `ccSymm_Imp::ConstructRipplePool()` | 10 | Medium |
| `ccSymm_Imp::Sym_Partition(ccSet&, bool, ccIterativePartition::PassType)` | 147 | Complex |
| `ccSymm_Imp::AddDbStereoToRipples()` | 244 | Complex |
| `ccSymm_Imp::EliminateEitherDb(ccSet&)` | 229 | Complex |
| `ccSymm_Imp::MakeForcedDistinct_EitherDb(ccSet const&, int, ccSet const&, std::__1::vector<int, std::__1::allocator<int>>&) const` | 109 | Complex |
| `ccSymm_Imp::GetTautomericBonds() const` | 13 | Medium |
| `ccSymm_Imp::IdentifyNonStereoAtoms()` | 482 | Complex |
| `ccSymm_Imp::IdentifyNonStereoDb(std::__1::vector<int, std::__1::allocator<int>> const&)` | 186 | Complex |
| `ccSymm_Imp::ForceDistinct(std::__1::vector<int, std::__1::allocator<int>> const&)` | 2 | Trivial/Inline |
| `ccSymm_Imp::SeparateFragmentsByMolecularProperties()` | 376 | Complex |
| `ccSymm_Imp::ComposeClasses()` | 816 | Complex |
| `ccSymm_Imp::ExcludeIncapableStereocenters(ccSet&)` | 214 | Complex |
| `ccSymm_Imp::IsBondDelocalized(int) const` | 25 | Medium |
| `ccSymm_Imp::PerceiveSymmetryOfDb(int, ccOrbits const&, bool, bool*, bool&, int*, int*)` | 158 | Complex |
| `ccSymm_Imp::FurnishStereoToUnmaskedEitherDb(int, int const*, int const*)` | 61 | Complex |
| `ccSymm_Imp::RemoveDbStereoFromRipples(int)` | 159 | Complex |
| `ccSymm_Imp::TetCenter::TetCenter(ccSymm_Imp&, int, bool)` | 1 | Trivial/Inline |
| `ccSymm_Imp::Unmask_sp3(int)` | 185 | Complex |
| `ccSymm_Imp::TetCenter::MaxDegen() const` | 78 | Complex |
| `ccSymm_Imp::CreateOneStereoEntryForDb(int, int, int)` | 22 | Medium |
| `ccSymm_Imp::OrderTetrahedral(ccSet&)` | 135 | Complex |
| `ccSymm_Imp::TetCenter::CreateRipples()` | 56 | Complex |
| `ccSymm_Imp::TetCenter::RemoveRipples(ccSymm_Imp&, int)` | 16 | Medium |
| `ccSymm_Imp::TetCenter::TetCenter(ccSymm_Imp&, int, bool)` | 28 | Medium |
| `ccSymm_Imp::TetCenter::MakeSubstituentsList()` | 213 | Complex |
| `ccSymm_Imp::TetCenter::Sequence()` | 440 | Complex |
| `ccSymm_Imp::TetCenter::ComposeEquivalencyGroups(ccSetArray&)` | 152 | Complex |
| `ccSymm_Imp::DumpInputColors() const` | 122 | Complex |
| `ccSymm_Imp::AlphaAtoms(int) const` | 50 | Complex |
| `ccSymm_Imp::~ccSymm_Imp()` | 1 | Trivial/Inline |
| `ccSymm_Imp::~ccSymm_Imp()` | 5 | Medium |
| `ccSymm_Imp::IsBondTautomeric(int) const` | 17 | Medium |
| `ccSymm_Imp::~ccSymm_Imp()` | 109 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccSymm_Imp::Dump(bool) const`

- **符号原名**：`__ZNK10ccSymm_Imp4DumpEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：880 行

```asm
00000000004dce04	sub	sp, sp, #0xe0
00000000004dce08	stp	x26, x25, [sp, #0x90]
00000000004dce0c	stp	x24, x23, [sp, #0xa0]
00000000004dce10	stp	x22, x21, [sp, #0xb0]
00000000004dce14	stp	x20, x19, [sp, #0xc0]
00000000004dce18	stp	x29, x30, [sp, #0xd0]
00000000004dce1c	add	x29, sp, #0xd0
00000000004dce20	mov	x20, x1
00000000004dce24	mov	x19, x0
00000000004dce28	ldrb	w8, [x0, #0xe8]
00000000004dce2c	cbz	w8, 0x4dce4c
00000000004dce30	adrp	x0, 1305 ; 0x9f5000
00000000004dce34	add	x0, x0, #0x968
00000000004dce38	adrp	x1, 1081 ; 0x915000
00000000004dce3c	add	x1, x1, #0xb87 ; literal pool for: "Timed out"
00000000004dce40	bl	__ZN8ccOutputlsEPKc
00000000004dce44	ldr	w8, [x0, #0x74]
00000000004dce48	cbz	w8, 0x4dcf54
00000000004dce4c	tbnz	w20, #0x0, 0x4dd038
00000000004dce50	adrp	x0, 1305 ; 0x9f5000
00000000004dce54	add	x0, x0, #0x968
00000000004dce58	adrp	x1, 1103 ; 0x92b000
00000000004dce5c	add	x1, x1, #0x79c ; literal pool for: "Sym driver version = "
00000000004dce60	bl	__ZN8ccOutputlsEPKc
00000000004dce64	mov	x20, x0
00000000004dce68	add	x21, sp, #0x20
00000000004dce6c	add	x8, sp, #0x20
00000000004dce70	bl	__ZN12ccSymCanVers16GetDriverVersionEv
00000000004dce74	ldrsb	w8, [sp, #0x37]
00000000004dce78	ldr	x9, [sp, #0x20]
00000000004dce7c	cmp	w8, #0x0
00000000004dce80	csel	x1, x9, x21, lt
00000000004dce84	mov	x0, x20
00000000004dce88	bl	__ZN8ccOutputlsEPKc
00000000004dce8c	mov	x20, x0
00000000004dce90	ldr	w8, [x0, #0x74]
00000000004dce94	cbnz	w8, 0x4dceec
00000000004dce98	ldr	x8, [x20, #0x78]!
00000000004dce9c	ldur	x8, [x8, #-0x18]
00000000004dcea0	add	x0, x20, x8
00000000004dcea4	sub	x8, x29, #0x58
00000000004dcea8	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004dceac	adrp	x1, 1224 ; 0x9a4000
00000000004dceb0	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004dceb4	sub	x0, x29, #0x58
00000000004dceb8	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004dcebc	ldr	x8, [x0]
00000000004dcec0	ldr	x8, [x8, #0x38]
00000000004dcec4	mov	w1, #0xa
00000000004dcec8	blr	x8
00000000004dcecc	mov	x21, x0
00000000004dced0	sub	x0, x29, #0x58
00000000004dced4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004dced8	mov	x0, x20
00000000004dcedc	mov	x1, x21
00000000004dcee0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004dcee4	mov	x0, x20
00000000004dcee8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004dceec	ldrsb	w8, [sp, #0x37]
00000000004dcef0	tbz	w8, #0x1f, 0x4dcefc
00000000004dcef4	ldr	x0, [sp, #0x20]
00000000004dcef8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004dcefc	adrp	x0, 1305 ; 0x9f5000
00000000004dcf00	add	x0, x0, #0x968
00000000004dcf04	adrp	x1, 1103 ; 0x92b000
00000000004dcf08	add	x1, x1, #0x7b2 ; literal pool for: "Sym version "
00000000004dcf0c	bl	__ZN8ccOutputlsEPKc
00000000004dcf10	ldrh	w1, [x19, #0xf0]
00000000004dcf14	bl	__ZN8ccOutputlsEt
00000000004dcf18	adrp	x1, 1103 ; 0x92b000
00000000004dcf1c	add	x1, x1, #0x7bf ; literal pool for: ";  Equivalence mode = "
00000000004dcf20	bl	__ZN8ccOutputlsEPKc
00000000004dcf24	mov	x21, x0
00000000004dcf28	ldr	w20, [x19, #0xec]
00000000004dcf2c	cbz	w20, 0x4dcfb4
00000000004dcf30	sub	x22, x29, #0x58
00000000004dcf34	sub	x8, x29, #0x58
00000000004dcf38	mov	x0, x20
00000000004dcf3c	bl	__Z18ccEquivFlagsToTextj
00000000004dcf40	ldursb	w8, [x29, #-0x41]
00000000004dcf44	ldur	x9, [x29, #-0x58]
00000000004dcf48	cmp	w8, #0x0
00000000004dcf4c	csel	x1, x9, x22, lt
00000000004dcf50	b	0x4dcfbc
00000000004dcf54	mov	x21, x0
00000000004dcf58	ldr	x8, [x21, #0x78]!
00000000004dcf5c	ldur	x8, [x8, #-0x18]
00000000004dcf60	add	x0, x21, x8
00000000004dcf64	add	x8, sp, #0x20
00000000004dcf68	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004dcf6c	adrp	x1, 1224 ; 0x9a4000
00000000004dcf70	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004dcf74	add	x0, sp, #0x20
00000000004dcf78	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004dcf7c	ldr	x8, [x0]
00000000004dcf80	ldr	x8, [x8, #0x38]
00000000004dcf84	mov	w1, #0xa
00000000004dcf88	blr	x8
00000000004dcf8c	mov	x22, x0
00000000004dcf90	add	x0, sp, #0x20
00000000004dcf94	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004dcf98	mov	x0, x21
00000000004dcf9c	mov	x1, x22
00000000004dcfa0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004dcfa4	mov	x0, x21
00000000004dcfa8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004dcfac	tbz	w20, #0x0, 0x4dce50
00000000004dcfb0	b	0x4dd038
00000000004dcfb4	adrp	x1, 1103 ; 0x92b000
00000000004dcfb8	add	x1, x1, #0x7d6 ; literal pool for: "<default>"
00000000004dcfbc	mov	x0, x21
00000000004dcfc0	bl	__ZN8ccOutputlsEPKc
00000000004dcfc4	mov	x21, x0
00000000004dcfc8	ldr	w8, [x0, #0x74]
00000000004dcfcc	cbnz	w8, 0x4dd024
00000000004dcfd0	ldr	x8, [x21, #0x78]!
00000000004dcfd4	ldur	x8, [x8, #-0x18]
00000000004dcfd8	add	x0, x21, x8
00000000004dcfdc	add	x8, sp, #0x20
00000000004dcfe0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004dcfe4	adrp	x1, 1224 ; 0x9a4000
00000000004dcfe8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004dcfec	add	x0, sp, #0x20
00000000004dcff0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004dcff4	ldr	x8, [x0]
00000000004dcff8	ldr	x8, [x8, #0x38]
00000000004dcffc	mov	w1, #0xa
00000000004dd000	blr	x8
00000000004dd004	mov	x22, x0
00000000004dd008	add	x0, sp, #0x20
00000000004dd00c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004dd010	mov	x0, x21
00000000004dd014	mov	x1, x22
00000000004dd018	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004dd01c	mov	x0, x21
00000000004dd020	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004dd024	cbz	w20, 0x4dd038
00000000004dd028	ldursb	w8, [x29, #-0x41]
00000000004dd02c	tbz	w8, #0x1f, 0x4dd038
00000000004dd030	ldur	x0, [x29, #-0x58]
00000000004dd034	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004dd038	mov	x0, x19
00000000004dd03c	bl	__ZNK10ccSymm_Imp15DumpInputColorsEv
00000000004dd040	adrp	x20, 1304 ; 0x9f5000
00000000004dd044	add	x20, x20, #0x968
00000000004dd048	adrp	x1, 1102 ; 0x92b000
00000000004dd04c	add	x1, x1, #0x7e0 ; literal pool for: "* Passes (ripples) made:  "
00000000004dd050	mov	x0, x20
00000000004dd054	bl	__ZN8ccOutputlsEPKc
00000000004dd058	adrp	x1, 1102 ; 0x92b000
00000000004dd05c	add	x1, x1, #0x7fb ; literal pool for: "Soft: "
00000000004dd060	bl	__ZN8ccOutputlsEPKc
00000000004dd064	adrp	x8, 1304 ; 0x9f5000
00000000004dd068	add	x8, x8, #0x540
00000000004dd06c	ldr	w1, [x8]
00000000004dd070	bl	__ZN8ccOutputlsEi
00000000004dd074	adrp	x21, 1082 ; 0x917000
00000000004dd078	add	x21, x21, #0x12b ; literal pool for: " ("
00000000004dd07c	mov	x1, x21
00000000004dd080	bl	__ZN8ccOutputlsEPKc
00000000004dd084	adrp	x8, 1304 ; 0x9f5000
00000000004dd088	add	x8, x8, #0x560
00000000004dd08c	ldr	w1, [x8]
00000000004dd090	bl	__ZN8ccOutputlsEi
00000000004dd094	adrp	x1, 1102 ; 0x92b000
00000000004dd098	add	x1, x1, #0x802 ; literal pool for: "),  Hard: "
00000000004dd09c	bl	__ZN8ccOutputlsEPKc
00000000004dd0a0	adrp	x8, 1304 ; 0x9f5000
00000000004dd0a4	add	x8, x8, #0x550
00000000004dd0a8	ldr	w1, [x8]
00000000004dd0ac	bl	__ZN8ccOutputlsEi
00000000004dd0b0	mov	x1, x21
00000000004dd0b4	bl	__ZN8ccOutputlsEPKc
00000000004dd0b8	adrp	x8, 1304 ; 0x9f5000
00000000004dd0bc	add	x8, x8, #0x570
00000000004dd0c0	ldr	w1, [x8]
00000000004dd0c4	bl	__ZN8ccOutputlsEi
00000000004dd0c8	adrp	x1, 1081 ; 0x916000
00000000004dd0cc	add	x1, x1, #0x395 ; literal pool for: ")"
00000000004dd0d0	bl	__ZN8ccOutputlsEPKc
00000000004dd0d4	ldrh	w8, [x19, #0xf0]
00000000004dd0d8	cmp	w8, #0x18
00000000004dd0dc	b.lo	0x4dd110
00000000004dd0e0	adrp	x0, 1304 ; 0x9f5000
00000000004dd0e4	add	x0, x0, #0x968
00000000004dd0e8	adrp	x1, 1080 ; 0x915000
00000000004dd0ec	add	x1, x1, #0x8d3 ; literal pool for: ", "
00000000004dd0f0	bl	__ZN8ccOutputlsEPKc
00000000004dd0f4	adrp	x8, 1304 ; 0x9f5000
00000000004dd0f8	add	x8, x8, #0x580
00000000004dd0fc	ldr	w1, [x8]
00000000004dd100	bl	__ZN8ccOutputlsEi
00000000004dd104	adrp	x1, 1102 ; 0x92b000
00000000004dd108	add	x1, x1, #0x80d ; literal pool for: " singleton partitions"
00000000004dd10c	bl	__ZN8ccOutputlsEPKc
00000000004dd110	ldr	w8, [x20, #0x74]
00000000004dd114	cbnz	w8, 0x4dd174
00000000004dd118	mov	x8, x20
00000000004dd11c	ldr	x9, [x8, #0x78]!
00000000004dd120	ldur	x9, [x9, #-0x18]
00000000004dd124	add	x0, x8, x9
00000000004dd128	add	x8, sp, #0x20
00000000004dd12c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004dd130	adrp	x1, 1223 ; 0x9a4000
00000000004dd134	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004dd138	add	x0, sp, #0x20
00000000004dd13c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004dd140	ldr	x8, [x0]
00000000004dd144	ldr	x8, [x8, #0x38]
00000000004dd148	mov	w1, #0xa
00000000004dd14c	blr	x8
00000000004dd150	mov	x21, x0
00000000004dd154	add	x0, sp, #0x20
00000000004dd158	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004dd15c	add	x22, x20, #0x78
00000000004dd160	mov	x0, x22
00000000004dd164	mov	x1, x21
00000000004dd168	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004dd16c	mov	x0, x22
00000000004dd170	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004dd174	adrp	x22, 1304 ; 0x9f5000
00000000004dd178	add	x22, x22, #0x590
00000000004dd17c	ldr	x8, [x22]
00000000004dd180	adrp	x21, 1304 ; 0x9f5000
00000000004dd184	add	x21, x21, #0x5a0
00000000004dd188	ldr	x9, [x21]
00000000004dd18c	orr	x8, x8, x9
00000000004dd190	cbz	x8, 0x4dd224
00000000004dd194	adrp	x0, 1304 ; 0x9f5000
00000000004dd198	add	x0, x0, #0x968
00000000004dd19c	adrp	x1, 1102 ; 0x92b000
00000000004dd1a0	add	x1, x1, #0x823 ; literal pool for: "* #Hard passes acted = "
00000000004dd1a4	bl	__ZN8ccOutputlsEPKc
00000000004dd1a8	ldr	w1, [x22]
00000000004dd1ac	bl	__ZN8ccOutputlsEi
00000000004dd1b0	adrp	x1, 1102 ; 0x92b000
00000000004dd1b4	add	x1, x1, #0x83b ; literal pool for: "; not acted = "
00000000004dd1b8	bl	__ZN8ccOutputlsEPKc
00000000004dd1bc	ldr	w1, [x21]
00000000004dd1c0	bl	__ZN8ccOutputlsEi
00000000004dd1c4	ldr	w8, [x0, #0x74]
00000000004dd1c8	cbnz	w8, 0x4dd224
00000000004dd1cc	mov	x21, x0
00000000004dd1d0	ldr	x8, [x21, #0x78]!
00000000004dd1d4	ldur	x8, [x8, #-0x18]
00000000004dd1d8	add	x0, x21, x8
00000000004dd1dc	add	x8, sp, #0x20
00000000004dd1e0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004dd1e4	adrp	x1, 1223 ; 0x9a4000
00000000004dd1e8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
; ... (truncated 630 instructions)
```

### `ccSymm_Imp::ComposeClasses()`

- **符号原名**：`__ZN10ccSymm_Imp14ComposeClassesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：816 行

```asm
00000000004e2528	stp	x28, x27, [sp, #-0x60]!
00000000004e252c	stp	x26, x25, [sp, #0x10]
00000000004e2530	stp	x24, x23, [sp, #0x20]
00000000004e2534	stp	x22, x21, [sp, #0x30]
00000000004e2538	stp	x20, x19, [sp, #0x40]
00000000004e253c	stp	x29, x30, [sp, #0x50]
00000000004e2540	add	x29, sp, #0x50
00000000004e2544	sub	sp, sp, #0x270
00000000004e2548	mov	x28, x0
00000000004e254c	ldrsw	x1, [x0, #0x5a8]
00000000004e2550	str	wzr, [sp, #0x1b8]
00000000004e2554	sub	x0, x29, #0xb0
00000000004e2558	add	x2, sp, #0x1b8
00000000004e255c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000004e2560	ldr	w8, [x28, #0xd0]
00000000004e2564	cmp	w8, #0x1
00000000004e2568	b.lt	0x4e25a8
00000000004e256c	mov	x8, #0x0
00000000004e2570	ldr	x9, [x28, #0xc68]
00000000004e2574	ldr	x10, [x28, #0x590]
00000000004e2578	ldr	x11, [x28, #0x560]
00000000004e257c	ldur	x12, [x29, #-0xb0]
00000000004e2580	ldrsw	x13, [x9, x8, lsl #2]
00000000004e2584	ldrsw	x13, [x10, x13, lsl #2]
00000000004e2588	ldrsw	x13, [x11, x13, lsl #2]
00000000004e258c	ldr	w14, [x12, x13, lsl #2]
00000000004e2590	add	w14, w14, #0x1
00000000004e2594	str	w14, [x12, x13, lsl #2]
00000000004e2598	add	x8, x8, #0x1
00000000004e259c	ldrsw	x13, [x28, #0xd0]
00000000004e25a0	cmp	x8, x13
00000000004e25a4	b.lt	0x4e2580
00000000004e25a8	ldrsw	x1, [x28, #0x5a8]
00000000004e25ac	mov	w8, #-0x1
00000000004e25b0	str	w8, [sp, #0x160]
00000000004e25b4	add	x0, sp, #0x1b8
00000000004e25b8	add	x2, sp, #0x160
00000000004e25bc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000004e25c0	ldr	w9, [x28, #0xd0]
00000000004e25c4	cmp	w9, #0x1
00000000004e25c8	b.lt	0x4e2628
00000000004e25cc	mov	x8, #0x0
00000000004e25d0	mov	w21, #0x0
00000000004e25d4	ldr	x10, [x28, #0xc68]
00000000004e25d8	ldr	x11, [x28, #0x590]
00000000004e25dc	ldr	x12, [x28, #0x560]
00000000004e25e0	ldur	x13, [x29, #-0xb0]
00000000004e25e4	ldr	x14, [sp, #0x1b8]
00000000004e25e8	ldrsw	x15, [x10, x8, lsl #2]
00000000004e25ec	ldrsw	x15, [x11, x15, lsl #2]
00000000004e25f0	ldrsw	x15, [x12, x15, lsl #2]
00000000004e25f4	ldr	w16, [x13, x15, lsl #2]
00000000004e25f8	cmp	w16, #0x2
00000000004e25fc	b.lt	0x4e2618
00000000004e2600	ldr	w16, [x14, x15, lsl #2]
00000000004e2604	cmn	w16, #0x1
00000000004e2608	b.ne	0x4e2618
00000000004e260c	str	w21, [x14, x15, lsl #2]
00000000004e2610	add	w21, w21, #0x1
00000000004e2614	ldr	w9, [x28, #0xd0]
00000000004e2618	add	x8, x8, #0x1
00000000004e261c	cmp	x8, w9, sxtw
00000000004e2620	b.lt	0x4e25e8
00000000004e2624	b	0x4e262c
00000000004e2628	mov	w21, #0x0
00000000004e262c	add	x20, x28, #0x1a8
00000000004e2630	mov	x0, x20
00000000004e2634	mov	x1, x21
00000000004e2638	mov	w2, #-0x1
00000000004e263c	mov	w3, #0x1
00000000004e2640	bl	__ZN10ccSetArray6ResizeEiib
00000000004e2644	ldr	w8, [x28, #0xd0]
00000000004e2648	cmp	w8, #0x1
00000000004e264c	b.lt	0x4e26c0
00000000004e2650	mov	x19, #0x0
00000000004e2654	add	x22, x28, #0xf8
00000000004e2658	ldr	x9, [x28, #0xc68]
00000000004e265c	ldrsw	x23, [x9, x19, lsl #2]
00000000004e2660	ldr	x9, [x28, #0x590]
00000000004e2664	ldrsw	x9, [x9, x23, lsl #2]
00000000004e2668	ldr	x10, [x28, #0x560]
00000000004e266c	ldrsw	x9, [x10, x9, lsl #2]
00000000004e2670	ldr	x10, [sp, #0x1b8]
00000000004e2674	ldr	w24, [x10, x9, lsl #2]
00000000004e2678	cmn	w24, #0x1
00000000004e267c	b.eq	0x4e26b4
00000000004e2680	mov	x0, x22
00000000004e2684	mov	x1, x23
00000000004e2688	mov	w2, #0x1
00000000004e268c	bl	__ZN5ccSet6SetMemEib
00000000004e2690	mov	x0, x20
00000000004e2694	mov	x1, x24
00000000004e2698	bl	__ZN10ccSetArrayixEi
00000000004e269c	mov	x1, x23
00000000004e26a0	mov	w2, #0x1
00000000004e26a4	bl	__ZN5ccSet6SetMemEib
00000000004e26a8	ldr	x8, [x28, #0x458]
00000000004e26ac	str	w24, [x8, x23, lsl #2]
00000000004e26b0	ldr	w8, [x28, #0xd0]
00000000004e26b4	add	x19, x19, #0x1
00000000004e26b8	cmp	x19, w8, sxtw
00000000004e26bc	b.lt	0x4e2658
00000000004e26c0	ldr	x0, [sp, #0x1b8]
00000000004e26c4	cbz	x0, 0x4e26d0
00000000004e26c8	str	x0, [sp, #0x1c0]
00000000004e26cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e26d0	ldur	x0, [x29, #-0xb0]
00000000004e26d4	cbz	x0, 0x4e26e0
00000000004e26d8	stur	x0, [x29, #-0xa8]
00000000004e26dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e26e0	add	x19, x28, #0x20
00000000004e26e4	add	x27, x28, #0xf8
00000000004e26e8	sub	x8, x29, #0xb0
00000000004e26ec	mov	x0, x19
00000000004e26f0	mov	x1, x27
00000000004e26f4	bl	__ZNK5ccSetmiERKS_
00000000004e26f8	ldr	x8, [x28, #0xd90]
00000000004e26fc	ldr	w9, [x8, #0x860]
00000000004e2700	cmn	w9, #0x1
00000000004e2704	stp	x19, x20, [sp, #0x18]
00000000004e2708	b.eq	0x4e2720
00000000004e270c	add	x1, x8, #0x810
00000000004e2710	mov	x0, x19
00000000004e2714	bl	__ZNK5ccSet8ContainsERKS_
00000000004e2718	mov	x24, x0
00000000004e271c	tbz	w0, #0x0, 0x4e272c
00000000004e2720	str	wzr, [sp, #0x14]
00000000004e2724	mov	x19, x21
00000000004e2728	b	0x4e29ac
00000000004e272c	ldr	x8, [x28, #0xd90]
00000000004e2730	add	x0, x8, #0x810
00000000004e2734	add	x8, sp, #0x1b8
00000000004e2738	ldr	x1, [sp, #0x18]
00000000004e273c	bl	__ZNK5ccSetmiERKS_
00000000004e2740	ldr	x0, [x28, #0xd80]
00000000004e2744	add	x8, sp, #0x108
00000000004e2748	add	x1, sp, #0x1b8
00000000004e274c	bl	__ZNK5ccAlf8Alpha_AAERK5ccSet
00000000004e2750	add	x8, sp, #0x160
00000000004e2754	add	x0, sp, #0x108
00000000004e2758	ldr	x1, [sp, #0x18]
00000000004e275c	bl	__ZNK5ccSetanERKS_
00000000004e2760	add	x0, sp, #0x108
00000000004e2764	bl	__ZN5ccSetD1Ev
00000000004e2768	mov	x19, x21
00000000004e276c	cmp	w21, #0x1
00000000004e2770	b.lt	0x4e2864
00000000004e2774	mov	w25, #0x0
00000000004e2778	add	x26, x28, #0x320
00000000004e277c	mov	x19, x21
00000000004e2780	mov	x0, x20
00000000004e2784	mov	x1, x25
00000000004e2788	bl	__ZN10ccSetArrayixEi
00000000004e278c	mov	x1, x0
00000000004e2790	add	x0, sp, #0x160
00000000004e2794	bl	__ZNK5ccSet10IntersectsERKS_
00000000004e2798	tbz	w0, #0x0, 0x4e2858
00000000004e279c	ldr	x22, [x28, #0xd80]
00000000004e27a0	mov	x0, x20
00000000004e27a4	mov	x1, x25
00000000004e27a8	bl	__ZN10ccSetArrayixEi
00000000004e27ac	mov	x1, x0
00000000004e27b0	add	x8, sp, #0xb0
00000000004e27b4	mov	x0, x22
00000000004e27b8	bl	__ZNK5ccAlf8Alpha_AAERK5ccSet
00000000004e27bc	add	x8, sp, #0x108
00000000004e27c0	add	x0, sp, #0xb0
00000000004e27c4	add	x1, sp, #0x1b8
00000000004e27c8	bl	__ZNK5ccSetanERKS_
00000000004e27cc	add	x0, sp, #0xb0
00000000004e27d0	bl	__ZN5ccSetD1Ev
00000000004e27d4	ldr	w0, [sp, #0x15c]
00000000004e27d8	tbz	w0, #0x1f, 0x4e27e8
00000000004e27dc	add	x0, sp, #0x108
00000000004e27e0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e27e4	str	w0, [sp, #0x15c]
00000000004e27e8	cmp	w0, #0x1
00000000004e27ec	b.ne	0x4e2800
00000000004e27f0	add	x1, sp, #0x108
00000000004e27f4	mov	x0, x26
00000000004e27f8	bl	__ZN5ccSetpLERKS_
00000000004e27fc	b	0x4e2850
00000000004e2800	add	x1, sp, #0x108
00000000004e2804	mov	x0, x27
00000000004e2808	bl	__ZN5ccSetpLERKS_
00000000004e280c	ldr	w1, [x28, #0x1d8]
00000000004e2810	add	x2, sp, #0x108
00000000004e2814	mov	x0, x20
00000000004e2818	bl	__ZN10ccSetArray6InsertEiRK5ccSet
00000000004e281c	add	x0, sp, #0x108
00000000004e2820	mov	w1, #-0x1
00000000004e2824	bl	__ZNK5ccSet7NextMemEi
00000000004e2828	mov	x1, x0
00000000004e282c	cmn	w1, #0x1
00000000004e2830	b.eq	0x4e284c
00000000004e2834	ldr	x8, [x28, #0x458]
00000000004e2838	str	w19, [x8, w1, sxtw #2]
00000000004e283c	add	x0, sp, #0x108
00000000004e2840	bl	__ZNK5ccSet7NextMemEi
00000000004e2844	mov	x1, x0
00000000004e2848	b	0x4e282c
00000000004e284c	add	w19, w19, #0x1
00000000004e2850	add	x0, sp, #0x108
00000000004e2854	bl	__ZN5ccSetD1Ev
00000000004e2858	add	w25, w25, #0x1
00000000004e285c	cmp	w25, w19
00000000004e2860	b.lt	0x4e2780
00000000004e2864	add	x0, sp, #0x160
00000000004e2868	mov	w1, #-0x1
00000000004e286c	bl	__ZNK5ccSet7NextMemEi
00000000004e2870	mov	x25, x0
00000000004e2874	eor	w8, w24, #0x1
00000000004e2878	str	w8, [sp, #0x14]
00000000004e287c	mov	w20, #0x38
00000000004e2880	cmn	w25, #0x1
00000000004e2884	b.eq	0x4e299c
00000000004e2888	ldr	x0, [x28, #0xd70]
00000000004e288c	mov	x1, x25
00000000004e2890	bl	__ZNK5ccAdj18IsExplicitHydrogenEi
00000000004e2894	cbz	w0, 0x4e2988
00000000004e2898	mov	x22, x19
00000000004e289c	ldr	x8, [x28, #0xd70]
00000000004e28a0	sxtw	x19, w25
00000000004e28a4	ldr	x8, [x8, #0x38]
00000000004e28a8	smaddl	x8, w25, w20, x8
00000000004e28ac	ldr	x8, [x8, #0x28]
00000000004e28b0	ldrsw	x24, [x8]
00000000004e28b4	tbnz	w25, #0x1f, 0x4e2918
00000000004e28b8	ldr	x9, [x28, #0x460]
00000000004e28bc	ldr	x8, [x28, #0x458]
00000000004e28c0	sub	x9, x9, x8
00000000004e28c4	asr	x9, x9, #2
00000000004e28c8	sub	x9, x9, #0x1
00000000004e28cc	cmp	x9, x19
00000000004e28d0	b.lo	0x4e2918
00000000004e28d4	ldr	w23, [x8, x19, lsl #2]
00000000004e28d8	cmn	w23, #0x1
00000000004e28dc	b.eq	0x4e2918
00000000004e28e0	mov	x0, x27
00000000004e28e4	mov	x1, x24
00000000004e28e8	mov	w2, #0x1
00000000004e28ec	bl	__ZN5ccSet6SetMemEib
00000000004e28f0	mov	x19, x22
00000000004e28f4	ldr	x0, [sp, #0x20]
00000000004e28f8	mov	x1, x23
00000000004e28fc	bl	__ZN10ccSetArrayixEi
00000000004e2900	mov	x1, x24
00000000004e2904	mov	w2, #0x1
00000000004e2908	bl	__ZN5ccSet6SetMemEib
00000000004e290c	ldr	x8, [x28, #0x458]
; ... (truncated 566 instructions)
```

### `ccSymm_Imp::PerceiveInitialColor()`

- **符号原名**：`__ZN10ccSymm_Imp20PerceiveInitialColorEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：724 行

```asm
00000000004dfacc	sub	sp, sp, #0x150
00000000004dfad0	stp	x28, x27, [sp, #0xf0]
00000000004dfad4	stp	x26, x25, [sp, #0x100]
00000000004dfad8	stp	x24, x23, [sp, #0x110]
00000000004dfadc	stp	x22, x21, [sp, #0x120]
00000000004dfae0	stp	x20, x19, [sp, #0x130]
00000000004dfae4	stp	x29, x30, [sp, #0x140]
00000000004dfae8	add	x29, sp, #0x140
00000000004dfaec	mov	x19, x0
00000000004dfaf0	ldr	w9, [x0, #0xd0]
00000000004dfaf4	ldr	w8, [x0, #0xcc]
00000000004dfaf8	stp	x8, x9, [sp, #0x10]
00000000004dfafc	tbz	w8, #0x1f, 0x4dfb10
00000000004dfb00	add	x0, x19, #0x78
00000000004dfb04	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004dfb08	str	x0, [sp, #0x10]
00000000004dfb0c	str	w0, [x19, #0xcc]
00000000004dfb10	sub	x8, x29, #0x80
00000000004dfb14	stp	xzr, xzr, [x29, #-0x78]
00000000004dfb18	add	x27, x8, #0x8
00000000004dfb1c	stp	xzr, x27, [x29, #-0x88]
00000000004dfb20	sub	x8, x29, #0x98
00000000004dfb24	add	x26, x8, #0x8
00000000004dfb28	stp	x26, xzr, [x29, #-0x98]
00000000004dfb2c	add	x8, sp, #0x90
00000000004dfb30	add	x28, x8, #0x8
00000000004dfb34	stp	xzr, xzr, [sp, #0x98]
00000000004dfb38	str	x28, [sp, #0x90]
00000000004dfb3c	ldr	x8, [x19, #0x428]
00000000004dfb40	ldr	x9, [x19, #0x430]
00000000004dfb44	cmp	x8, x9
00000000004dfb48	b.eq	0x4dfb58
00000000004dfb4c	add	x1, x19, #0x428
00000000004dfb50	add	x0, x19, #0x5b8
00000000004dfb54	bl	__ZN14ccColoringData15AppendColorDataERKS_
00000000004dfb58	ldr	x8, [x19, #0x440]
00000000004dfb5c	ldr	x9, [x19, #0x448]
00000000004dfb60	cmp	x8, x9
00000000004dfb64	b.eq	0x4dfb74
00000000004dfb68	add	x1, x19, #0x440
00000000004dfb6c	add	x0, x19, #0x5d0
00000000004dfb70	bl	__ZN14ccColoringData15AppendColorDataERKS_
00000000004dfb74	ldr	w8, [x19, #0xec]
00000000004dfb78	tbnz	w8, #0xc, 0x4dfdb0
00000000004dfb7c	add	x0, sp, #0x38
00000000004dfb80	mov	w1, #-0x1
00000000004dfb84	bl	__ZN5ccSetC1Ei
00000000004dfb88	ldr	x8, [sp, #0x18]
00000000004dfb8c	cmp	w8, #0x1
00000000004dfb90	b.lt	0x4dfc9c
00000000004dfb94	mov	x25, #0x0
00000000004dfb98	ldr	x8, [sp, #0x18]
00000000004dfb9c	lsl	x20, x8, #2
00000000004dfba0	adrp	x21, 1221 ; 0x9a4000
00000000004dfba4	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004dfba8	ldr	x8, [x19, #0xc68]
00000000004dfbac	ldr	w22, [x8, x25]
00000000004dfbb0	ldr	x0, [x19, #0x18]
00000000004dfbb4	ldr	x8, [x0]
00000000004dfbb8	ldr	x8, [x8, #0x198]
00000000004dfbbc	mov	x1, x22
00000000004dfbc0	blr	x8
00000000004dfbc4	mov	x24, x0
00000000004dfbc8	ldr	w23, [x0, #0x14]
00000000004dfbcc	cmp	w23, #0xdd
00000000004dfbd0	b.ne	0x4dfc04
00000000004dfbd4	add	x1, x24, #0x78
00000000004dfbd8	str	x1, [sp, #0x20]
00000000004dfbdc	add	x0, sp, #0x90
00000000004dfbe0	add	x3, sp, #0x20
00000000004dfbe4	sub	x4, x29, #0x68
00000000004dfbe8	mov	x2, x21
00000000004dfbec	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetS2_EENS_19__map_value_compareIS2_S3_29CompareLexicographically_ftorLb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000004dfbf0	add	x0, x0, #0x78
00000000004dfbf4	mov	x1, x22
00000000004dfbf8	mov	w2, #0x1
00000000004dfbfc	bl	__ZN5ccSet6SetMemEib
00000000004dfc00	b	0x4dfc90
00000000004dfc04	mov	x0, x24
00000000004dfc08	bl	__ZNK6ccAtom10AsLinkNodeEv
00000000004dfc0c	cbz	x0, 0x4dfc28
00000000004dfc10	ldr	w8, [x24, #0x6c]
00000000004dfc14	cmn	w8, #0x1e7
00000000004dfc18	b.ne	0x4dfc50
00000000004dfc1c	mov	w9, #0x0
00000000004dfc20	mov	w8, #0x0
00000000004dfc24	b	0x4dfc54
00000000004dfc28	bl	__Z6ccGlobv
00000000004dfc2c	add	x0, x0, #0x170
00000000004dfc30	mov	x1, x23
00000000004dfc34	bl	__ZNK5ccSet5IsMemEi
00000000004dfc38	cbz	w0, 0x4dfc90
00000000004dfc3c	add	x0, sp, #0x38
00000000004dfc40	mov	x1, x22
00000000004dfc44	mov	w2, #0x1
00000000004dfc48	bl	__ZN5ccSet6SetMemEib
00000000004dfc4c	b	0x4dfc90
00000000004dfc50	ldrb	w9, [x24, #0x70]
00000000004dfc54	bfi	w9, w8, #8, #24
00000000004dfc58	and	w8, w9, #0xffff
00000000004dfc5c	stp	wzr, w8, [x29, #-0x68]
00000000004dfc60	sub	x8, x29, #0x68
00000000004dfc64	str	x8, [sp, #0x20]
00000000004dfc68	sub	x0, x29, #0x80
00000000004dfc6c	sub	x1, x29, #0x68
00000000004dfc70	add	x3, sp, #0x20
00000000004dfc74	sub	x4, x29, #0x60
00000000004dfc78	mov	x2, x21
00000000004dfc7c	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairI19SpecialAtomCategoryjEE5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS2_INS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000004dfc80	add	x0, x0, #0x28
00000000004dfc84	mov	x1, x22
00000000004dfc88	mov	w2, #0x1
00000000004dfc8c	bl	__ZN5ccSet6SetMemEib
00000000004dfc90	add	x25, x25, #0x4
00000000004dfc94	cmp	x20, x25
00000000004dfc98	b.ne	0x4dfba8
00000000004dfc9c	ldr	w8, [sp, #0x88]
00000000004dfca0	cmn	w8, #0x1
00000000004dfca4	b.eq	0x4dfcb4
00000000004dfca8	add	x0, x19, #0x5b8
00000000004dfcac	add	x1, sp, #0x38
00000000004dfcb0	bl	__ZN14ccColoringData13AppendRainbowERK5ccSet
00000000004dfcb4	ldr	x8, [sp, #0x10]
00000000004dfcb8	cmp	w8, #0x1
00000000004dfcbc	b.lt	0x4dfda4
00000000004dfcc0	mov	x20, #0x0
00000000004dfcc4	ldr	x8, [sp, #0x10]
00000000004dfcc8	ubfiz	x24, x8, #2, #32
00000000004dfccc	sub	x25, x29, #0x68
00000000004dfcd0	adrp	x21, 1221 ; 0x9a4000
00000000004dfcd4	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004dfcd8	ldr	x8, [x19, #0xc80]
00000000004dfcdc	ldr	w22, [x8, x20]
00000000004dfce0	ldr	x0, [x19, #0x18]
00000000004dfce4	ldr	x8, [x0]
00000000004dfce8	ldr	x8, [x8, #0x1a8]
00000000004dfcec	mov	x1, x22
00000000004dfcf0	blr	x8
00000000004dfcf4	mov	x23, x0
00000000004dfcf8	ldr	x8, [x0]
00000000004dfcfc	ldr	x8, [x8, #0x28]
00000000004dfd00	blr	x8
00000000004dfd04	tbz	w0, #0x0, 0x4dfd98
00000000004dfd08	ldr	w8, [x23, #0x88]
00000000004dfd0c	cbz	w8, 0x4dfd40
00000000004dfd10	stp	wzr, w8, [x29, #-0x68]
00000000004dfd14	str	x25, [sp, #0x20]
00000000004dfd18	sub	x0, x29, #0x98
00000000004dfd1c	sub	x1, x29, #0x68
00000000004dfd20	add	x3, sp, #0x20
00000000004dfd24	sub	x4, x29, #0x60
00000000004dfd28	mov	x2, x21
00000000004dfd2c	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairI19SpecialBondCategoryjEE5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS2_INS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000004dfd30	add	x0, x0, #0x28
00000000004dfd34	mov	x1, x22
00000000004dfd38	mov	w2, #0x1
00000000004dfd3c	bl	__ZN5ccSet6SetMemEib
00000000004dfd40	ldr	w8, [x23, #0x1c]
00000000004dfd44	cmp	w8, #0x7
00000000004dfd48	b.ne	0x4dfd98
00000000004dfd4c	ldr	x0, [x19, #0x18]
00000000004dfd50	mov	x1, x22
00000000004dfd54	mov	w2, #0x0
00000000004dfd58	mov	w3, #0x0
00000000004dfd5c	mov	w4, #0xffff
00000000004dfd60	bl	__Z19ccMakeBondOrderMaskRK10ccMoleculeij16ccBondCodeOptiont
00000000004dfd64	mov	w8, #0x1
00000000004dfd68	stp	w8, w0, [x29, #-0x68]
00000000004dfd6c	str	x25, [sp, #0x20]
00000000004dfd70	sub	x0, x29, #0x98
00000000004dfd74	sub	x1, x29, #0x68
00000000004dfd78	add	x3, sp, #0x20
00000000004dfd7c	sub	x4, x29, #0x60
00000000004dfd80	mov	x2, x21
00000000004dfd84	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairI19SpecialBondCategoryjEE5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS2_INS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000004dfd88	add	x0, x0, #0x28
00000000004dfd8c	mov	x1, x22
00000000004dfd90	mov	w2, #0x1
00000000004dfd94	bl	__ZN5ccSet6SetMemEib
00000000004dfd98	add	x20, x20, #0x4
00000000004dfd9c	cmp	x24, x20
00000000004dfda0	b.ne	0x4dfcd8
00000000004dfda4	add	x0, sp, #0x38
00000000004dfda8	bl	__ZN5ccSetD1Ev
00000000004dfdac	ldr	w8, [x19, #0xec]
00000000004dfdb0	tbnz	w8, #0x6, 0x4dfe58
00000000004dfdb4	ldr	x9, [sp, #0x18]
00000000004dfdb8	cmp	w9, #0x1
00000000004dfdbc	b.lt	0x4dfe58
00000000004dfdc0	mov	x20, #0x0
00000000004dfdc4	ldr	x8, [sp, #0x18]
00000000004dfdc8	lsl	x23, x8, #2
00000000004dfdcc	mov	w24, #0x2
00000000004dfdd0	add	x25, sp, #0x20
00000000004dfdd4	adrp	x21, 1221 ; 0x9a4000
00000000004dfdd8	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004dfddc	ldr	x8, [x19, #0xc68]
00000000004dfde0	ldr	w22, [x8, x20]
00000000004dfde4	ldr	x0, [x19, #0x18]
00000000004dfde8	ldr	x8, [x0]
00000000004dfdec	ldr	x8, [x8, #0x198]
00000000004dfdf0	mov	x1, x22
00000000004dfdf4	blr	x8
00000000004dfdf8	ldr	x0, [x19, #0x18]
00000000004dfdfc	mov	x1, x22
00000000004dfe00	mov	w2, #0x0
00000000004dfe04	mov	w3, #0x0
00000000004dfe08	bl	__Z26ccGetRelativeStereoForAtomRK10ccMoleculei8TristateS2_
00000000004dfe0c	sub	w8, w0, #0x3
00000000004dfe10	cmp	w8, #0x1
00000000004dfe14	b.hi	0x4dfe48
00000000004dfe18	stp	w24, w0, [sp, #0x20]
00000000004dfe1c	str	x25, [sp, #0x38]
00000000004dfe20	sub	x0, x29, #0x80
00000000004dfe24	add	x1, sp, #0x20
00000000004dfe28	add	x3, sp, #0x38
00000000004dfe2c	sub	x4, x29, #0x68
00000000004dfe30	mov	x2, x21
00000000004dfe34	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairI19SpecialAtomCategoryjEE5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS2_INS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000004dfe38	add	x0, x0, #0x28
00000000004dfe3c	mov	x1, x22
00000000004dfe40	mov	w2, #0x1
00000000004dfe44	bl	__ZN5ccSet6SetMemEib
00000000004dfe48	add	x20, x20, #0x4
00000000004dfe4c	cmp	x23, x20
00000000004dfe50	b.ne	0x4dfddc
00000000004dfe54	ldr	w8, [x19, #0xec]
00000000004dfe58	str	x26, [sp, #0x8]
00000000004dfe5c	tbnz	w8, #0x11, 0x4dff88
00000000004dfe60	ldr	x0, [x19, #0x18]
00000000004dfe64	ldr	x8, [x0]
00000000004dfe68	ldr	x8, [x8, #0x20]
00000000004dfe6c	blr	x8
00000000004dfe70	ldr	x8, [sp, #0x10]
00000000004dfe74	cmp	w8, #0x0
00000000004dfe78	cset	w8, gt
00000000004dfe7c	and	w8, w0, w8
00000000004dfe80	cmp	w8, #0x1
00000000004dfe84	b.ne	0x4dff88
00000000004dfe88	mov	x23, #0x0
00000000004dfe8c	ldr	x8, [sp, #0x10]
00000000004dfe90	ubfiz	x24, x8, #2, #32
00000000004dfe94	mov	w26, #0x2
00000000004dfe98	adrp	x20, 1221 ; 0x9a4000
00000000004dfe9c	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004dfea0	ldr	x8, [x19, #0xc80]
00000000004dfea4	ldr	w21, [x8, x23]
00000000004dfea8	ldr	x0, [x19, #0x18]
00000000004dfeac	ldr	x8, [x0]
00000000004dfeb0	ldr	x8, [x8, #0x1a8]
; ... (truncated 474 instructions)
```

### `ccSymm_Imp::ccSymm_Imp(ccMolecule const&, unsigned int const&, ccSet const*, ccSet const*, unsigned short, ccColoringData const*, ccColoringData const*)`

- **符号原名**：`__ZN10ccSymm_ImpC2ERK10ccMoleculeRKjPK5ccSetS7_tPK14ccColoringDataSA_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：582 行

```asm
00000000004de2d8	stp	x28, x27, [sp, #-0x60]!
00000000004de2dc	stp	x26, x25, [sp, #0x10]
00000000004de2e0	stp	x24, x23, [sp, #0x20]
00000000004de2e4	stp	x22, x21, [sp, #0x30]
00000000004de2e8	stp	x20, x19, [sp, #0x40]
00000000004de2ec	stp	x29, x30, [sp, #0x50]
00000000004de2f0	add	x29, sp, #0x50
00000000004de2f4	sub	sp, sp, #0x200
00000000004de2f8	stp	x7, x6, [sp, #0xd0]
00000000004de2fc	mov	x20, x5
00000000004de300	mov	x21, x2
00000000004de304	mov	x28, x1
00000000004de308	mov	x19, x0
00000000004de30c	stp	x4, x3, [x29, #-0x68]
00000000004de310	bl	__ZN8ccObjectC2Ev
00000000004de314	adrp	x8, 1260 ; 0x9ca000
00000000004de318	add	x8, x8, #0xd00
00000000004de31c	add	x8, x8, #0x10
00000000004de320	str	x8, [x0]
00000000004de324	str	x28, [x0, #0x18]
00000000004de328	ldr	x8, [x28]
00000000004de32c	ldr	x8, [x8, #0x130]
00000000004de330	mov	x0, x28
00000000004de334	blr	x8
00000000004de338	mov	x1, x0
00000000004de33c	add	x26, x19, #0x20
00000000004de340	mov	x0, x26
00000000004de344	bl	__ZN5ccSetC1Ei
00000000004de348	ldr	x8, [x28]
00000000004de34c	ldr	x8, [x8, #0x138]
00000000004de350	mov	x0, x28
00000000004de354	str	x26, [sp, #0xc0]
00000000004de358	blr	x8
00000000004de35c	mov	x1, x0
00000000004de360	add	x27, x19, #0x78
00000000004de364	mov	x0, x27
00000000004de368	bl	__ZN5ccSetC1Ei
00000000004de36c	strb	wzr, [x19, #0xd4]
00000000004de370	adrp	x8, 1223 ; 0x9a5000
00000000004de374	add	x8, x8, #0xb88
00000000004de378	add	x8, x8, #0x10
00000000004de37c	str	x8, [x19, #0xd8]
00000000004de380	str	x27, [sp, #0xb8]
00000000004de384	bl	__Z16csGetRealTime_msv
00000000004de388	str	w0, [x19, #0xe0]
00000000004de38c	strb	wzr, [x19, #0xe8]
00000000004de390	ldr	w8, [x21]
00000000004de394	str	w8, [x19, #0xec]
00000000004de398	adrp	x8, 1154 ; 0x960000
00000000004de39c	add	x8, x8, #0x31a
00000000004de3a0	ldrh	w8, [x8]
00000000004de3a4	cmp	w20, #0x0
00000000004de3a8	csel	w8, w8, w20, eq
00000000004de3ac	strh	w8, [x19, #0xf0]
00000000004de3b0	ldr	x8, [x28]
00000000004de3b4	ldr	x8, [x8, #0x130]
00000000004de3b8	mov	x0, x28
00000000004de3bc	blr	x8
00000000004de3c0	mov	x1, x0
00000000004de3c4	add	x21, x19, #0xf8
00000000004de3c8	mov	x0, x21
00000000004de3cc	bl	__ZN5ccSetC1Ei
00000000004de3d0	ldr	x8, [x28]
00000000004de3d4	ldr	x8, [x8, #0x138]
00000000004de3d8	mov	x0, x28
00000000004de3dc	str	x21, [sp, #0xb0]
00000000004de3e0	blr	x8
00000000004de3e4	mov	x1, x0
00000000004de3e8	add	x20, x19, #0x150
00000000004de3ec	mov	x0, x20
00000000004de3f0	bl	__ZN5ccSetC1Ei
00000000004de3f4	ldr	x8, [x28]
00000000004de3f8	ldr	x8, [x8, #0x130]
00000000004de3fc	mov	x0, x28
00000000004de400	str	x20, [sp, #0xa8]
00000000004de404	blr	x8
00000000004de408	mov	x2, x0
00000000004de40c	add	x24, x19, #0x1a8
00000000004de410	mov	x0, x24
00000000004de414	mov	w1, #0x0
00000000004de418	bl	__ZN10ccSetArrayC1Eii
00000000004de41c	ldr	x8, [x28]
00000000004de420	ldr	x8, [x8, #0x138]
00000000004de424	mov	x0, x28
00000000004de428	str	x24, [sp, #0xa0]
00000000004de42c	blr	x8
00000000004de430	mov	x2, x0
00000000004de434	add	x22, x19, #0x1e0
00000000004de438	mov	x0, x22
00000000004de43c	mov	w1, #0x0
00000000004de440	bl	__ZN10ccSetArrayC1Eii
00000000004de444	ldr	x8, [x28]
00000000004de448	ldr	x8, [x8, #0x138]
00000000004de44c	mov	x0, x28
00000000004de450	str	x22, [sp, #0x98]
00000000004de454	blr	x8
00000000004de458	mov	x1, x0
00000000004de45c	add	x25, x19, #0x218
00000000004de460	mov	x0, x25
00000000004de464	bl	__ZN5ccSetC1Ei
00000000004de468	ldr	x8, [x28]
00000000004de46c	ldr	x8, [x8, #0x130]
00000000004de470	mov	x0, x28
00000000004de474	str	x25, [sp, #0x90]
00000000004de478	blr	x8
00000000004de47c	mov	x1, x0
00000000004de480	add	x23, x19, #0x270
00000000004de484	mov	x0, x23
00000000004de488	bl	__ZN5ccSetC1Ei
00000000004de48c	ldr	x8, [x28]
00000000004de490	ldr	x8, [x8, #0x130]
00000000004de494	mov	x0, x28
00000000004de498	str	x23, [sp, #0x88]
00000000004de49c	blr	x8
00000000004de4a0	mov	x1, x0
00000000004de4a4	add	x0, x19, #0x2c8
00000000004de4a8	str	x0, [sp, #0x80]
00000000004de4ac	bl	__ZN5ccSetC1Ei
00000000004de4b0	ldr	x8, [x28]
00000000004de4b4	ldr	x8, [x8, #0x130]
00000000004de4b8	mov	x0, x28
00000000004de4bc	blr	x8
00000000004de4c0	mov	x1, x0
00000000004de4c4	add	x0, x19, #0x320
00000000004de4c8	str	x0, [sp, #0x78]
00000000004de4cc	bl	__ZN5ccSetC1Ei
00000000004de4d0	ldr	x8, [x28]
00000000004de4d4	ldr	x8, [x8, #0x138]
00000000004de4d8	mov	x0, x28
00000000004de4dc	blr	x8
00000000004de4e0	mov	x1, x0
00000000004de4e4	add	x0, x19, #0x378
00000000004de4e8	str	x0, [sp, #0x70]
00000000004de4ec	bl	__ZN5ccSetC1Ei
00000000004de4f0	ldr	x8, [x28]
00000000004de4f4	ldr	x8, [x8, #0x138]
00000000004de4f8	mov	x0, x28
00000000004de4fc	blr	x8
00000000004de500	mov	x1, x0
00000000004de504	add	x0, x19, #0x3d0
00000000004de508	str	x0, [sp, #0x68]
00000000004de50c	bl	__ZN5ccSetC1Ei
00000000004de510	add	x23, x19, #0x428
00000000004de514	add	x8, x19, #0x440
00000000004de518	str	x8, [sp, #0xc8]
00000000004de51c	movi.2d	v0, #0000000000000000
00000000004de520	stp	q0, q0, [x23, #0x10]
00000000004de524	str	q0, [x23]
00000000004de528	ldr	x8, [x28]
00000000004de52c	ldr	x8, [x8, #0x130]
00000000004de530	mov	x0, x28
00000000004de534	blr	x8
00000000004de538	add	x9, x19, #0x458
00000000004de53c	sxtw	x1, w0
00000000004de540	mov	w8, #-0x1
00000000004de544	str	w8, [sp, #0x138]
00000000004de548	add	x2, sp, #0x138
00000000004de54c	str	x9, [sp, #0x60]
00000000004de550	mov	x0, x9
00000000004de554	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000004de558	ldr	x8, [x28]
00000000004de55c	ldr	x8, [x8, #0x138]
00000000004de560	mov	x0, x28
00000000004de564	blr	x8
00000000004de568	add	x9, x19, #0x470
00000000004de56c	sxtw	x1, w0
00000000004de570	mov	w8, #-0x1
00000000004de574	str	w8, [sp, #0x138]
00000000004de578	add	x2, sp, #0x138
00000000004de57c	str	x9, [sp, #0x58]
00000000004de580	mov	x0, x9
00000000004de584	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000004de588	add	x0, x19, #0x488
00000000004de58c	str	x0, [sp, #0x50]
00000000004de590	bl	__ZN8ccOrbitsC2Ev
00000000004de594	add	x0, x19, #0x6b0
00000000004de598	str	x0, [sp, #0x48]
00000000004de59c	bl	__ZN8ccOrbitsC2Ev
00000000004de5a0	add	x22, x19, #0x8d8
00000000004de5a4	mov	x0, x22
00000000004de5a8	mov	w1, #-0x1
00000000004de5ac	bl	__ZN5ccSetC1Ei
00000000004de5b0	add	x25, x19, #0x930
00000000004de5b4	mov	x0, x25
00000000004de5b8	mov	w1, #-0x1
00000000004de5bc	bl	__ZN5ccSetC1Ei
00000000004de5c0	add	x0, x19, #0x990
00000000004de5c4	str	x0, [sp, #0x40]
00000000004de5c8	mov	w1, #-0x1
00000000004de5cc	bl	__ZN5ccSetC1Ei
00000000004de5d0	add	x0, x19, #0x9e8
00000000004de5d4	str	x0, [sp, #0x38]
00000000004de5d8	mov	w1, #-0x1
00000000004de5dc	bl	__ZN5ccSetC1Ei
00000000004de5e0	add	x0, x19, #0xa40
00000000004de5e4	str	x0, [sp, #0x30]
00000000004de5e8	mov	w1, #-0x1
00000000004de5ec	bl	__ZN5ccSetC1Ei
00000000004de5f0	add	x0, x19, #0xa98
00000000004de5f4	str	x0, [sp, #0x28]
00000000004de5f8	mov	w1, #-0x1
00000000004de5fc	bl	__ZN5ccSetC1Ei
00000000004de600	ldr	x8, [x28]
00000000004de604	ldr	x8, [x8, #0x138]
00000000004de608	mov	x0, x28
00000000004de60c	blr	x8
00000000004de610	mov	x1, x0
00000000004de614	add	x0, x19, #0xaf0
00000000004de618	str	x0, [sp, #0x20]
00000000004de61c	bl	__ZN5ccSetC1Ei
00000000004de620	ldr	x8, [x28]
00000000004de624	ldr	x8, [x8, #0x138]
00000000004de628	mov	x0, x28
00000000004de62c	blr	x8
00000000004de630	mov	x1, x0
00000000004de634	add	x0, x19, #0xb48
00000000004de638	str	x0, [sp, #0x18]
00000000004de63c	bl	__ZN5ccSetC1Ei
00000000004de640	ldr	x8, [x28]
00000000004de644	ldr	x8, [x8, #0x130]
00000000004de648	mov	x0, x28
00000000004de64c	blr	x8
00000000004de650	mov	x1, x0
00000000004de654	add	x0, x19, #0xba0
00000000004de658	str	x0, [sp, #0x10]
00000000004de65c	bl	__ZN5ccSetC1Ei
00000000004de660	ldr	x8, [x28]
00000000004de664	ldr	x8, [x8, #0x130]
00000000004de668	mov	x0, x28
00000000004de66c	blr	x8
00000000004de670	mov	x1, x0
00000000004de674	add	x0, x19, #0xbf8
00000000004de678	str	x0, [sp, #0x8]
00000000004de67c	bl	__ZN5ccSetC1Ei
00000000004de680	ldr	x8, [x28]
00000000004de684	ldr	x8, [x8, #0x130]
00000000004de688	mov	x0, x28
00000000004de68c	blr	x8
00000000004de690	add	x9, x19, #0xc50
00000000004de694	sxtw	x1, w0
00000000004de698	mov	w8, #0x2
00000000004de69c	str	w8, [sp, #0x138]
00000000004de6a0	add	x2, sp, #0x138
00000000004de6a4	str	x9, [sp]
00000000004de6a8	mov	x0, x9
00000000004de6ac	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000004de6b0	ldr	x8, [x28]
00000000004de6b4	ldr	x8, [x8, #0x130]
00000000004de6b8	mov	x0, x28
00000000004de6bc	blr	x8
; ... (truncated 332 instructions)
```

### `ccSymm_Imp::IdentifyNonStereoAtoms()`

- **符号原名**：`__ZN10ccSymm_Imp22IdentifyNonStereoAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：482 行

```asm
00000000004e14d0	stp	x28, x27, [sp, #-0x60]!
00000000004e14d4	stp	x26, x25, [sp, #0x10]
00000000004e14d8	stp	x24, x23, [sp, #0x20]
00000000004e14dc	stp	x22, x21, [sp, #0x30]
00000000004e14e0	stp	x20, x19, [sp, #0x40]
00000000004e14e4	stp	x29, x30, [sp, #0x50]
00000000004e14e8	add	x29, sp, #0x50
00000000004e14ec	sub	sp, sp, #0x390
00000000004e14f0	mov	x19, x0
00000000004e14f4	ldr	w8, [x0, #0xc48]
00000000004e14f8	cmn	w8, #0x1
00000000004e14fc	b.ne	0x4e150c
00000000004e1500	ldr	w8, [x19, #0xbf0]
00000000004e1504	cmn	w8, #0x1
00000000004e1508	b.eq	0x4e1afc
00000000004e150c	add	x21, x19, #0xbf8
00000000004e1510	add	x20, x19, #0xba0
00000000004e1514	sub	x8, x29, #0xb0
00000000004e1518	mov	x0, x21
00000000004e151c	mov	x1, x20
00000000004e1520	bl	__ZNK5ccSetorERKS_
00000000004e1524	ldr	w1, [x19, #0xda8]
00000000004e1528	add	x0, sp, #0x2d8
00000000004e152c	bl	__ZN5ccSetC1Ei
00000000004e1530	ldr	w1, [x19, #0xda8]
00000000004e1534	add	x0, sp, #0x280
00000000004e1538	bl	__ZN5ccSetC1Ei
00000000004e153c	add	x22, x19, #0x6b0
00000000004e1540	add	x23, x19, #0x488
00000000004e1544	mov	x0, x23
00000000004e1548	mov	x1, x22
00000000004e154c	bl	__ZN8ccOrbitsaSERKS_
00000000004e1550	sub	x0, x29, #0xb0
00000000004e1554	mov	w1, #-0x1
00000000004e1558	bl	__ZNK5ccSet7NextMemEi
00000000004e155c	mov	x24, x0
00000000004e1560	cmn	w24, #0x1
00000000004e1564	b.eq	0x4e15a8
00000000004e1568	add	x0, sp, #0x210
00000000004e156c	mov	x1, x19
00000000004e1570	mov	x2, x24
00000000004e1574	mov	w3, #0x1
00000000004e1578	bl	__ZN10ccSymm_Imp9TetCenterC2ERS_ib
00000000004e157c	ldrb	w8, [sp, #0x258]
00000000004e1580	cbnz	w8, 0x4e1594
00000000004e1584	add	x0, sp, #0x2d8
00000000004e1588	mov	x1, x24
00000000004e158c	mov	w2, #0x1
00000000004e1590	bl	__ZN5ccSet6SetMemEib
00000000004e1594	sub	x0, x29, #0xb0
00000000004e1598	mov	x1, x24
00000000004e159c	bl	__ZNK5ccSet7NextMemEi
00000000004e15a0	mov	x24, x0
00000000004e15a4	b	0x4e1560
00000000004e15a8	ldrsw	x1, [x19, #0xda8]
00000000004e15ac	adrp	x2, 1158 ; 0x967000
00000000004e15b0	add	x2, x2, #0xc30
00000000004e15b4	add	x0, sp, #0x268
00000000004e15b8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000004e15bc	mov	w28, #0x0
00000000004e15c0	mov	w26, #-0x2
00000000004e15c4	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004e15c8	ldr	w24, [sp, #0x32c]
00000000004e15cc	tbz	w24, #0x1f, 0x4e15e0
00000000004e15d0	add	x0, sp, #0x2d8
00000000004e15d4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e15d8	mov	x24, x0
00000000004e15dc	str	w0, [sp, #0x32c]
00000000004e15e0	ldr	w25, [sp, #0x2d4]
00000000004e15e4	tbz	w25, #0x1f, 0x4e15f8
00000000004e15e8	add	x0, sp, #0x280
00000000004e15ec	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e15f0	mov	x25, x0
00000000004e15f4	str	w0, [sp, #0x2d4]
00000000004e15f8	ldur	w0, [x29, #-0x5c]
00000000004e15fc	tbz	w0, #0x1f, 0x4e160c
00000000004e1600	sub	x0, x29, #0xb0
00000000004e1604	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e1608	stur	w0, [x29, #-0x5c]
00000000004e160c	add	w8, w25, w24
00000000004e1610	cmp	w8, w0
00000000004e1614	b.ge	0x4e17f0
00000000004e1618	sub	x0, x29, #0xb0
00000000004e161c	mov	w1, #-0x1
00000000004e1620	bl	__ZNK5ccSet7NextMemEi
00000000004e1624	mov	x24, x0
00000000004e1628	mov	w27, #0x0
00000000004e162c	cmn	w24, #0x1
00000000004e1630	b.eq	0x4e17ec
00000000004e1634	add	x0, sp, #0x2d8
00000000004e1638	mov	x1, x24
00000000004e163c	bl	__ZNK5ccSet5IsMemEi
00000000004e1640	tbnz	w0, #0x0, 0x4e17d8
00000000004e1644	add	x0, sp, #0x280
00000000004e1648	mov	x1, x24
00000000004e164c	bl	__ZNK5ccSet5IsMemEi
00000000004e1650	tbnz	w0, #0x0, 0x4e17d8
00000000004e1654	tbz	w28, #0x0, 0x4e168c
00000000004e1658	ldr	x0, [sp, #0x268]
00000000004e165c	ldr	x8, [sp, #0x270]
00000000004e1660	sub	x8, x8, x0
00000000004e1664	cmp	x8, #0x1
00000000004e1668	b.lt	0x4e168c
00000000004e166c	lsr	x9, x8, #2
00000000004e1670	cmp	x8, #0x3
00000000004e1674	cset	w8, hi
00000000004e1678	sub	x8, x9, x8
00000000004e167c	lsl	x8, x8, #2
00000000004e1680	add	x2, x8, #0x4
00000000004e1684	mov	w1, #0xff
00000000004e1688	bl	0x8896a0 ; symbol stub for: _memset
00000000004e168c	sub	x0, x29, #0xb0
00000000004e1690	mov	w1, #-0x1
00000000004e1694	bl	__ZNK5ccSet7NextMemEi
00000000004e1698	mov	x25, x0
00000000004e169c	mov	w28, #0x0
00000000004e16a0	cmn	w25, #0x1
00000000004e16a4	b.eq	0x4e1758
00000000004e16a8	cmp	w25, w24
00000000004e16ac	b.eq	0x4e1744
00000000004e16b0	add	x0, sp, #0x2d8
00000000004e16b4	mov	x1, x25
00000000004e16b8	bl	__ZNK5ccSet5IsMemEi
00000000004e16bc	cbz	w0, 0x4e16e4
00000000004e16c0	mov	x0, x20
00000000004e16c4	mov	x1, x24
00000000004e16c8	bl	__ZNK5ccSet5IsMemEi
00000000004e16cc	tbnz	w0, #0x0, 0x4e16e4
00000000004e16d0	ldr	x8, [x19, #0xda0]
00000000004e16d4	add	x0, x8, #0x500
00000000004e16d8	mov	x1, x24
00000000004e16dc	bl	__ZNK5ccSet5IsMemEi
00000000004e16e0	cbz	w0, 0x4e1744
00000000004e16e4	add	x0, sp, #0x280
00000000004e16e8	mov	x1, x25
00000000004e16ec	bl	__ZNK5ccSet5IsMemEi
00000000004e16f0	tbnz	w0, #0x0, 0x4e1744
00000000004e16f4	ldr	x0, [x19, #0xda0]
00000000004e16f8	mov	x1, x25
00000000004e16fc	bl	__ZNK17ccGraphicalStereo24GetAtomsStereo_HighLevelEi
00000000004e1700	mov	x2, x0
00000000004e1704	ldr	x0, [x19, #0x18]
00000000004e1708	mov	x1, x25
00000000004e170c	bl	__Z18GetTetModelForAtomRK10ccMoleculei12ccStereoCode
00000000004e1710	ldr	x8, [sp, #0x268]
00000000004e1714	mov	w9, #0x8
00000000004e1718	ldrsw	x10, [x0, x9]
00000000004e171c	cmn	w10, #0x1
00000000004e1720	b.eq	0x4e172c
00000000004e1724	str	w26, [x8, x10, lsl #2]
00000000004e1728	mov	w28, #0x1
00000000004e172c	add	x9, x9, #0x4
00000000004e1730	cmp	x9, #0x18
00000000004e1734	b.ne	0x4e1718
00000000004e1738	ldr	x8, [x0]
00000000004e173c	ldr	x8, [x8, #0x8]
00000000004e1740	blr	x8
00000000004e1744	sub	x0, x29, #0xb0
00000000004e1748	mov	x1, x25
00000000004e174c	bl	__ZNK5ccSet7NextMemEi
00000000004e1750	mov	x25, x0
00000000004e1754	b	0x4e16a0
00000000004e1758	tbz	w28, #0x0, 0x4e1768
00000000004e175c	add	x1, sp, #0x268
00000000004e1760	mov	x0, x23
00000000004e1764	bl	__ZN8ccOrbits13ForceDistinctERKNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000004e1768	add	x8, sp, #0x210
00000000004e176c	sub	x0, x29, #0xb0
00000000004e1770	add	x1, sp, #0x280
00000000004e1774	bl	__ZNK5ccSetmiERKS_
00000000004e1778	add	x0, sp, #0x210
00000000004e177c	mov	x1, x24
00000000004e1780	mov	w2, #0x0
00000000004e1784	bl	__ZN5ccSet6SetMemEib
00000000004e1788	add	x1, sp, #0x210
00000000004e178c	mov	x0, x19
00000000004e1790	mov	w2, #0x0
00000000004e1794	mov	w3, #0x0
00000000004e1798	bl	__ZN10ccSymm_Imp13Sym_PartitionER5ccSetbN20ccIterativePartition8PassTypeE
00000000004e179c	mov	x0, x19
00000000004e17a0	mov	x1, x24
00000000004e17a4	bl	__ZN10ccSymm_Imp10Unmask_sp3Ei
00000000004e17a8	cbz	w0, 0x4e17c0
00000000004e17ac	mov	w27, #0x1
00000000004e17b0	add	x0, sp, #0x280
00000000004e17b4	mov	x1, x24
00000000004e17b8	mov	w2, #0x1
00000000004e17bc	bl	__ZN5ccSet6SetMemEib
00000000004e17c0	mov	x0, x23
00000000004e17c4	mov	x1, x22
00000000004e17c8	bl	__ZN8ccOrbitsaSERKS_
00000000004e17cc	add	x0, sp, #0x210
00000000004e17d0	bl	__ZN5ccSetD1Ev
00000000004e17d4	and	w28, w28, #0x1
00000000004e17d8	sub	x0, x29, #0xb0
00000000004e17dc	mov	x1, x24
00000000004e17e0	bl	__ZNK5ccSet7NextMemEi
00000000004e17e4	mov	x24, x0
00000000004e17e8	b	0x4e162c
00000000004e17ec	tbnz	w27, #0x0, 0x4e15c4
00000000004e17f0	ldr	w24, [sp, #0x32c]
00000000004e17f4	tbz	w24, #0x1f, 0x4e1808
00000000004e17f8	add	x0, sp, #0x2d8
00000000004e17fc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e1800	mov	x24, x0
00000000004e1804	str	w0, [sp, #0x32c]
00000000004e1808	ldr	w25, [sp, #0x2d4]
00000000004e180c	tbz	w25, #0x1f, 0x4e1820
00000000004e1810	add	x0, sp, #0x280
00000000004e1814	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e1818	mov	x25, x0
00000000004e181c	str	w0, [sp, #0x2d4]
00000000004e1820	ldur	w0, [x29, #-0x5c]
00000000004e1824	tbz	w0, #0x1f, 0x4e1834
00000000004e1828	sub	x0, x29, #0xb0
00000000004e182c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e1830	stur	w0, [x29, #-0x5c]
00000000004e1834	add	w8, w25, w24
00000000004e1838	cmp	w8, w0
00000000004e183c	b.ge	0x4e1a8c
00000000004e1840	add	x26, sp, #0x210
00000000004e1844	add	x0, sp, #0x210
00000000004e1848	mov	w1, #-0x1
00000000004e184c	bl	__ZN5ccSetC1Ei
00000000004e1850	add	x27, sp, #0x2d8
00000000004e1854	add	x28, sp, #0x280
00000000004e1858	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004e185c	add	x8, sp, #0x160
00000000004e1860	sub	x0, x29, #0xb0
00000000004e1864	add	x1, sp, #0x2d8
00000000004e1868	bl	__ZNK5ccSetmiERKS_
00000000004e186c	add	x8, sp, #0x1b8
00000000004e1870	add	x0, sp, #0x160
00000000004e1874	add	x1, sp, #0x280
00000000004e1878	bl	__ZNK5ccSetmiERKS_
00000000004e187c	add	x0, sp, #0x160
00000000004e1880	bl	__ZN5ccSetD1Ev
00000000004e1884	add	x0, sp, #0x160
00000000004e1888	add	x1, sp, #0x210
00000000004e188c	bl	__ZN5ccSetC1ERKS_
00000000004e1890	add	x0, sp, #0x210
00000000004e1894	bl	__ZN5ccSet5clearEv
00000000004e1898	add	x0, sp, #0x1b8
00000000004e189c	mov	w1, #-0x1
00000000004e18a0	bl	__ZNK5ccSet7NextMemEi
00000000004e18a4	mov	x24, x0
00000000004e18a8	cmn	w24, #0x1
00000000004e18ac	b.eq	0x4e1a1c
00000000004e18b0	ldr	x0, [x19, #0xd70]
00000000004e18b4	mov	x1, x24
; ... (truncated 232 instructions)
```

### `ccSymm_Imp::TetCenter::Sequence()`

- **符号原名**：`__ZN10ccSymm_Imp9TetCenter8SequenceEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：440 行

```asm
00000000004e4924	sub	sp, sp, #0x20
00000000004e4928	stp	x29, x30, [sp, #0x10]
00000000004e492c	add	x29, sp, #0x10
00000000004e4930	adrp	x8, 1216 ; 0x9a4000
00000000004e4934	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004e4938	ldr	x8, [x8]
00000000004e493c	str	x8, [sp, #0x8]
00000000004e4940	str	wzr, [x0, #0x44]
00000000004e4944	strb	wzr, [x0, #0x48]
00000000004e4948	ldr	x8, [x0, #0x38]
00000000004e494c	ldr	w9, [x0]
00000000004e4950	tbnz	w9, #0x1f, 0x4e4a6c
00000000004e4954	ldr	x10, [x8, #0xda0]
00000000004e4958	ldp	x10, x11, [x10, #0x20]
00000000004e495c	sub	x11, x11, x10
00000000004e4960	cmp	x9, x11, asr #2
00000000004e4964	b.hs	0x4e4a6c
00000000004e4968	ldr	w9, [x10, x9, lsl #2]
00000000004e496c	and	w9, w9, #0xfffffffe
00000000004e4970	cmp	w9, #0x6
00000000004e4974	b.ne	0x4e4a6c
00000000004e4978	mov	w9, #0x0
00000000004e497c	mov	x12, #0x0
00000000004e4980	str	xzr, [sp]
00000000004e4984	mov	w13, #0x1
00000000004e4988	mov	x10, sp
00000000004e498c	mov	x11, x13
00000000004e4990	lsl	x13, x12, #2
00000000004e4994	add	x15, x0, #0x4
00000000004e4998	ldrsw	x14, [x15, x12, lsl #2]
00000000004e499c	orr	x13, x13, #0x4
00000000004e49a0	ldrsw	x13, [x15, x13]
00000000004e49a4	cmn	w14, #0x1
00000000004e49a8	b.eq	0x4e49fc
00000000004e49ac	ldr	x15, [x8, #0x590]
00000000004e49b0	cmn	w13, #0x1
00000000004e49b4	b.eq	0x4e4a1c
00000000004e49b8	ldrsw	x16, [x15, x14, lsl #2]
00000000004e49bc	ldr	x17, [x8, #0x560]
00000000004e49c0	ldr	w16, [x17, x16, lsl #2]
00000000004e49c4	ldrsw	x15, [x15, x13, lsl #2]
00000000004e49c8	ldr	w15, [x17, x15, lsl #2]
00000000004e49cc	cmp	w16, w15
00000000004e49d0	csel	w15, w16, w15, gt
00000000004e49d4	lsl	x12, x12, #1
00000000004e49d8	str	w15, [x10, x12]
00000000004e49dc	ldr	x12, [x8, #0x590]
00000000004e49e0	ldrsw	x14, [x12, x14, lsl #2]
00000000004e49e4	ldr	w14, [x17, x14, lsl #2]
00000000004e49e8	ldrsw	x12, [x12, x13, lsl #2]
00000000004e49ec	ldr	w12, [x17, x12, lsl #2]
00000000004e49f0	cmp	w14, w12
00000000004e49f4	b.eq	0x4e4a10
00000000004e49f8	b	0x4e4a30
00000000004e49fc	cmn	w13, #0x1
00000000004e4a00	b.eq	0x4e4a10
00000000004e4a04	ldr	x14, [x8, #0x590]
00000000004e4a08	ldrsw	x13, [x14, x13, lsl #2]
00000000004e4a0c	b	0x4e4a20
00000000004e4a10	add	w9, w9, #0x1
00000000004e4a14	str	w9, [x0, #0x44]
00000000004e4a18	b	0x4e4a30
00000000004e4a1c	ldrsw	x13, [x15, x14, lsl #2]
00000000004e4a20	ldr	x14, [x8, #0x560]
00000000004e4a24	ldr	w13, [x14, x13, lsl #2]
00000000004e4a28	lsl	x12, x12, #1
00000000004e4a2c	str	w13, [x10, x12]
00000000004e4a30	mov	w13, #0x0
00000000004e4a34	mov	w12, #0x2
00000000004e4a38	tbnz	w11, #0x0, 0x4e498c
00000000004e4a3c	cmp	w9, #0x1
00000000004e4a40	b.lt	0x4e4a4c
00000000004e4a44	mov	w10, #0x1
00000000004e4a48	strb	w10, [x0, #0x48]
00000000004e4a4c	ldp	w10, w11, [sp]
00000000004e4a50	cmp	w10, w11
00000000004e4a54	b.ge	0x4e4d18
00000000004e4a58	ldur	q0, [x0, #0x4]
00000000004e4a5c	ext.16b	v1, v0, v0, #0x8
00000000004e4a60	stur	q1, [x0, #0x4]
00000000004e4a64	mov.s	w10, v0[2]
00000000004e4a68	b	0x4e4d1c
00000000004e4a6c	ldr	w9, [x0, #0x40]
00000000004e4a70	cmp	w9, #0x4
00000000004e4a74	b.ge	0x4e4ac4
00000000004e4a78	ldr	w11, [x0, #0x4]
00000000004e4a7c	cmn	w11, #0x1
00000000004e4a80	b.eq	0x4e4b94
00000000004e4a84	sxtw	x9, w11
00000000004e4a88	ldr	x10, [x8, #0x590]
00000000004e4a8c	ldrsw	x9, [x10, x9, lsl #2]
00000000004e4a90	ldr	x10, [x8, #0x560]
00000000004e4a94	ldr	w9, [x10, x9, lsl #2]
00000000004e4a98	ldr	w12, [x0, #0x8]
00000000004e4a9c	cmn	w12, #0x1
00000000004e4aa0	b.ne	0x4e4bac
00000000004e4aa4	mov	w10, #-0x1
00000000004e4aa8	cmn	w9, #0x1
00000000004e4aac	b.ge	0x4e4c5c
00000000004e4ab0	ldr	w9, [x0, #0xc]
00000000004e4ab4	stp	w10, w9, [x0, #0x4]
00000000004e4ab8	str	w11, [x0, #0xc]
00000000004e4abc	mov	w12, #-0x1
00000000004e4ac0	b	0x4e4be4
00000000004e4ac4	mov	x14, #0x0
00000000004e4ac8	mov	w10, #0x1
00000000004e4acc	mov	x9, x10
00000000004e4ad0	add	x10, x0, x14, lsl #2
00000000004e4ad4	add	x10, x10, #0x4
00000000004e4ad8	ldr	w11, [x10]
00000000004e4adc	cmn	w11, #0x1
00000000004e4ae0	b.eq	0x4e4afc
00000000004e4ae4	sxtw	x12, w11
00000000004e4ae8	ldr	x13, [x8, #0x590]
00000000004e4aec	ldrsw	x12, [x13, x12, lsl #2]
00000000004e4af0	ldr	x13, [x8, #0x560]
00000000004e4af4	ldr	w13, [x13, x12, lsl #2]
00000000004e4af8	b	0x4e4b00
00000000004e4afc	mov	w13, #-0x1
00000000004e4b00	sxtw	x12, w14
00000000004e4b04	add	x12, x12, #0x1
00000000004e4b08	add	x14, x0, x12, lsl #2
00000000004e4b0c	ldr	w15, [x14, #0x4]!
00000000004e4b10	cmn	w15, #0x1
00000000004e4b14	b.eq	0x4e4b30
00000000004e4b18	sxtw	x16, w15
00000000004e4b1c	ldr	x17, [x8, #0x590]
00000000004e4b20	ldrsw	x16, [x17, x16, lsl #2]
00000000004e4b24	ldr	x17, [x8, #0x560]
00000000004e4b28	ldr	w16, [x17, x16, lsl #2]
00000000004e4b2c	b	0x4e4b34
00000000004e4b30	mov	w16, #-0x1
00000000004e4b34	cmp	w13, w16
00000000004e4b38	b.ge	0x4e4b58
00000000004e4b3c	str	w15, [x10]
00000000004e4b40	str	w11, [x14]
00000000004e4b44	ldur	d0, [x0, #0xc]
00000000004e4b48	rev64.2s	v0, v0
00000000004e4b4c	stur	d0, [x0, #0xc]
00000000004e4b50	cmp	w12, #0x2
00000000004e4b54	csinc	w12, w12, wzr, ne
00000000004e4b58	mov	x14, x12
00000000004e4b5c	cmp	w12, #0x3
00000000004e4b60	b.lt	0x4e4ad8
00000000004e4b64	mov	w10, #0x0
00000000004e4b68	mov	w14, #0x1
00000000004e4b6c	tbnz	w9, #0x0, 0x4e4acc
00000000004e4b70	ldr	w10, [x0, #0x4]
00000000004e4b74	cmn	w10, #0x1
00000000004e4b78	b.eq	0x4e4c00
00000000004e4b7c	sxtw	x9, w10
00000000004e4b80	ldr	x11, [x8, #0x590]
00000000004e4b84	ldrsw	x9, [x11, x9, lsl #2]
00000000004e4b88	ldr	x11, [x8, #0x560]
00000000004e4b8c	ldr	w12, [x11, x9, lsl #2]
00000000004e4b90	b	0x4e4c04
00000000004e4b94	ldr	w12, [x0, #0x8]
00000000004e4b98	mov	w9, #-0x1
00000000004e4b9c	mov	w10, #-0x1
00000000004e4ba0	mov	w13, #-0x1
00000000004e4ba4	cmn	w12, #0x1
00000000004e4ba8	b.eq	0x4e4d9c
00000000004e4bac	ldr	x10, [x8, #0x590]
00000000004e4bb0	ldrsw	x10, [x10, w12, sxtw #2]
00000000004e4bb4	ldr	x13, [x8, #0x560]
00000000004e4bb8	ldr	w10, [x13, x10, lsl #2]
00000000004e4bbc	cmp	w9, w10
00000000004e4bc0	b.ge	0x4e4c58
00000000004e4bc4	sxtw	x10, w12
00000000004e4bc8	ldr	w9, [x0, #0xc]
00000000004e4bcc	stp	w12, w9, [x0, #0x4]
00000000004e4bd0	str	w11, [x0, #0xc]
00000000004e4bd4	ldr	x13, [x8, #0x590]
00000000004e4bd8	ldrsw	x10, [x13, x10, lsl #2]
00000000004e4bdc	ldr	x13, [x8, #0x560]
00000000004e4be0	ldr	w10, [x13, x10, lsl #2]
00000000004e4be4	cmn	w9, #0x1
00000000004e4be8	b.eq	0x4e4d58
00000000004e4bec	ldr	x13, [x8, #0x590]
00000000004e4bf0	ldrsw	x13, [x13, w9, sxtw #2]
00000000004e4bf4	ldr	x14, [x8, #0x560]
00000000004e4bf8	ldr	w13, [x14, x13, lsl #2]
00000000004e4bfc	b	0x4e4d5c
00000000004e4c00	mov	w12, #-0x1
00000000004e4c04	ldr	w9, [x0, #0x8]
00000000004e4c08	sxtw	x11, w9
00000000004e4c0c	cmn	w9, #0x1
00000000004e4c10	b.eq	0x4e4c28
00000000004e4c14	ldr	x13, [x8, #0x590]
00000000004e4c18	ldrsw	x13, [x13, x11, lsl #2]
00000000004e4c1c	ldr	x14, [x8, #0x560]
00000000004e4c20	ldr	w13, [x14, x13, lsl #2]
00000000004e4c24	b	0x4e4c2c
00000000004e4c28	mov	w13, #-0x1
00000000004e4c2c	cmp	w12, w13
00000000004e4c30	b.ne	0x4e4ca4
00000000004e4c34	ldr	w12, [x0, #0xc]
00000000004e4c38	cmn	w12, #0x1
00000000004e4c3c	b.eq	0x4e4c64
00000000004e4c40	sxtw	x13, w12
00000000004e4c44	ldr	x14, [x8, #0x590]
00000000004e4c48	ldrsw	x13, [x14, x13, lsl #2]
00000000004e4c4c	ldr	x14, [x8, #0x560]
00000000004e4c50	ldr	w13, [x14, x13, lsl #2]
00000000004e4c54	b	0x4e4c68
00000000004e4c58	mov	x10, x12
00000000004e4c5c	mov	x9, x11
00000000004e4c60	b	0x4e4d7c
00000000004e4c64	mov	w13, #-0x1
00000000004e4c68	ldr	w14, [x0, #0x10]
00000000004e4c6c	cmn	w14, #0x1
00000000004e4c70	b.eq	0x4e4c8c
00000000004e4c74	sxtw	x15, w14
00000000004e4c78	ldr	x16, [x8, #0x590]
00000000004e4c7c	ldrsw	x15, [x16, x15, lsl #2]
00000000004e4c80	ldr	x16, [x8, #0x560]
00000000004e4c84	ldr	w15, [x16, x15, lsl #2]
00000000004e4c88	b	0x4e4c90
00000000004e4c8c	mov	w15, #-0x1
00000000004e4c90	cmp	w13, w15
00000000004e4c94	b.ge	0x4e4ca4
00000000004e4c98	stp	w14, w12, [x0, #0xc]
00000000004e4c9c	stp	w9, w10, [x0, #0x4]
00000000004e4ca0	b	0x4e4eb8
00000000004e4ca4	cmn	w9, #0x1
00000000004e4ca8	b.eq	0x4e4cc0
00000000004e4cac	ldr	x10, [x8, #0x590]
00000000004e4cb0	ldrsw	x10, [x10, x11, lsl #2]
00000000004e4cb4	ldr	x11, [x8, #0x560]
00000000004e4cb8	ldr	w12, [x11, x10, lsl #2]
00000000004e4cbc	b	0x4e4cc4
00000000004e4cc0	mov	w12, #-0x1
00000000004e4cc4	ldr	w10, [x0, #0x10]
00000000004e4cc8	sxtw	x11, w10
00000000004e4ccc	cmn	w10, #0x1
00000000004e4cd0	b.eq	0x4e4ce8
00000000004e4cd4	ldr	x13, [x8, #0x590]
00000000004e4cd8	ldrsw	x13, [x13, x11, lsl #2]
00000000004e4cdc	ldr	x14, [x8, #0x560]
00000000004e4ce0	ldr	w13, [x14, x13, lsl #2]
00000000004e4ce4	b	0x4e4cec
00000000004e4ce8	mov	w13, #-0x1
00000000004e4cec	cmp	w12, w13
00000000004e4cf0	b.ne	0x4e4eb8
00000000004e4cf4	ldr	w12, [x0, #0xc]
00000000004e4cf8	cmn	w12, #0x1
00000000004e4cfc	b.eq	0x4e4e84
00000000004e4d00	sxtw	x13, w12
00000000004e4d04	ldr	x14, [x8, #0x590]
00000000004e4d08	ldrsw	x13, [x14, x13, lsl #2]
; ... (truncated 190 instructions)
```

### `ccSymm_Imp::SeparateFragmentsByMolecularProperties()`

- **符号原名**：`__ZN10ccSymm_Imp38SeparateFragmentsByMolecularPropertiesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：376 行

```asm
00000000004e1f48	stp	x28, x27, [sp, #-0x60]!
00000000004e1f4c	stp	x26, x25, [sp, #0x10]
00000000004e1f50	stp	x24, x23, [sp, #0x20]
00000000004e1f54	stp	x22, x21, [sp, #0x30]
00000000004e1f58	stp	x20, x19, [sp, #0x40]
00000000004e1f5c	stp	x29, x30, [sp, #0x50]
00000000004e1f60	add	x29, sp, #0x50
00000000004e1f64	sub	sp, sp, #0x230
00000000004e1f68	ldr	x8, [x0, #0x18]
00000000004e1f6c	ldp	x9, x8, [x8, #0x90]
00000000004e1f70	cmp	x9, x8
00000000004e1f74	b.eq	0x4e2414
00000000004e1f78	mov	x19, x0
00000000004e1f7c	ldr	x0, [x0, #0xd70]
00000000004e1f80	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004e1f84	ldr	w8, [x0, #0x48]
00000000004e1f88	cmp	w8, #0x2
00000000004e1f8c	b.lt	0x4e2414
00000000004e1f90	stp	xzr, xzr, [x29, #-0x88]
00000000004e1f94	stur	xzr, [x29, #-0x78]
00000000004e1f98	sub	x8, x29, #0x88
00000000004e1f9c	stur	x8, [x29, #-0x90]
00000000004e1fa0	ldr	x9, [x19, #0x18]
00000000004e1fa4	ldp	x22, x9, [x9, #0x90]
00000000004e1fa8	cmp	x22, x9
00000000004e1fac	b.eq	0x4e2084
00000000004e1fb0	add	x20, x8, #0x10
00000000004e1fb4	mov	x23, #0x7ffffffffffffff8
00000000004e1fb8	mov	x24, #0x1fffffffffffffff
00000000004e1fbc	mov	w0, #0x100
00000000004e1fc0	bl	0x889298 ; symbol stub for: __Znwm
00000000004e1fc4	mov	x21, x0
00000000004e1fc8	ldr	x1, [x22]
00000000004e1fcc	bl	__ZN18ccMoleculePropertyC1ERKS_
00000000004e1fd0	ldp	x9, x8, [x29, #-0x80]
00000000004e1fd4	cmp	x9, x8
00000000004e1fd8	b.hs	0x4e1fe8
00000000004e1fdc	str	x21, [x9], #0x8
00000000004e1fe0	stur	x9, [x29, #-0x80]
00000000004e1fe4	b	0x4e2070
00000000004e1fe8	ldur	x10, [x29, #-0x88]
00000000004e1fec	sub	x9, x9, x10
00000000004e1ff0	asr	x25, x9, #3
00000000004e1ff4	add	x9, x25, #0x1
00000000004e1ff8	lsr	x11, x9, #61
00000000004e1ffc	cbnz	x11, 0x4e2434
00000000004e2000	sub	x8, x8, x10
00000000004e2004	asr	x10, x8, #2
00000000004e2008	cmp	x10, x9
00000000004e200c	csel	x9, x10, x9, hi
00000000004e2010	cmp	x8, x23
00000000004e2014	csel	x1, x9, x24, lo
00000000004e2018	cbz	x1, 0x4e2028
00000000004e201c	mov	x0, x20
00000000004e2020	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP18ccMoleculePropertyEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004e2024	b	0x4e202c
00000000004e2028	mov	x0, #0x0
00000000004e202c	add	x9, x0, x25, lsl #3
00000000004e2030	mov	x10, x9
00000000004e2034	str	x21, [x10], #0x8
00000000004e2038	ldp	x11, x8, [x29, #-0x88]
00000000004e203c	cmp	x8, x11
00000000004e2040	b.eq	0x4e2058
00000000004e2044	ldr	x12, [x8, #-0x8]!
00000000004e2048	str	x12, [x9, #-0x8]!
00000000004e204c	cmp	x8, x11
00000000004e2050	b.ne	0x4e2044
00000000004e2054	ldur	x8, [x29, #-0x88]
00000000004e2058	add	x11, x0, x1, lsl #3
00000000004e205c	stp	x9, x10, [x29, #-0x88]
00000000004e2060	stur	x11, [x29, #-0x78]
00000000004e2064	cbz	x8, 0x4e2070
00000000004e2068	mov	x0, x8
00000000004e206c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e2070	add	x22, x22, #0x8
00000000004e2074	ldr	x8, [x19, #0x18]
00000000004e2078	ldr	x8, [x8, #0x98]
00000000004e207c	cmp	x22, x8
00000000004e2080	b.ne	0x4e1fbc
00000000004e2084	sub	x0, x29, #0x88
00000000004e2088	bl	__Z19ExciseStoichiometryRNSt3__16vectorIP18ccMoleculePropertyNS_9allocatorIS2_EEEE
00000000004e208c	sub	x0, x29, #0x88
00000000004e2090	bl	__Z22SortMoleculePropertiesRNSt3__16vectorIP18ccMoleculePropertyNS_9allocatorIS2_EEEE
00000000004e2094	ldp	x8, x9, [x29, #-0x88]
00000000004e2098	cmp	x8, x9
00000000004e209c	b.eq	0x4e23c8
00000000004e20a0	sub	x0, x29, #0xe8
00000000004e20a4	mov	w1, #-0x1
00000000004e20a8	bl	__ZN5ccSetC1Ei
00000000004e20ac	mov	w20, #0x0
00000000004e20b0	add	x21, x19, #0x20
00000000004e20b4	add	x8, sp, #0xd0
00000000004e20b8	add	x26, x8, #0x8
00000000004e20bc	add	x22, x19, #0x78
00000000004e20c0	add	x8, x19, #0x488
00000000004e20c4	str	x8, [sp]
00000000004e20c8	mov	w27, #0x7e
00000000004e20cc	add	x28, sp, #0x8
00000000004e20d0	adrp	x24, 1218 ; 0x9a4000
00000000004e20d4	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004e20d8	ldr	x0, [x19, #0xd70]
00000000004e20dc	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004e20e0	ldr	w8, [x0, #0x48]
00000000004e20e4	cmp	w20, w8
00000000004e20e8	b.ge	0x4e23c0
00000000004e20ec	sub	x0, x29, #0xe8
00000000004e20f0	mov	x1, x20
00000000004e20f4	bl	__ZNK5ccSet5IsMemEi
00000000004e20f8	tbnz	w0, #0x0, 0x4e23b8
00000000004e20fc	ldr	x0, [x19, #0xd70]
00000000004e2100	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004e2104	add	x0, x0, #0x18
00000000004e2108	mov	x1, x20
00000000004e210c	bl	__ZNK10ccSetArrayixEi
00000000004e2110	add	x8, sp, #0x140
00000000004e2114	mov	x1, x21
00000000004e2118	bl	__ZNK5ccSetanERKS_
00000000004e211c	ldr	w8, [sp, #0x190]
00000000004e2120	cmn	w8, #0x1
00000000004e2124	b.eq	0x4e23b0
00000000004e2128	add	x0, sp, #0x140
00000000004e212c	mov	w1, #-0x1
00000000004e2130	bl	__ZNK5ccSet7NextMemEi
00000000004e2134	mov	x1, x0
00000000004e2138	mov	x0, x19
00000000004e213c	bl	__ZNK10ccSymm_Imp17AtomsEquivalentToEi
00000000004e2140	mov	x25, x0
00000000004e2144	ldr	w8, [x0, #0x50]
00000000004e2148	cmn	w8, #0x1
00000000004e214c	b.eq	0x4e23b0
00000000004e2150	ldr	x0, [x19, #0xd70]
00000000004e2154	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004e2158	add	x8, sp, #0xe8
00000000004e215c	mov	x1, x25
00000000004e2160	bl	__ZNK10ccFragInfo16GetAtomsFragNumsERK5ccSet
00000000004e2164	ldr	w0, [sp, #0x13c]
00000000004e2168	tbz	w0, #0x1f, 0x4e2178
00000000004e216c	add	x0, sp, #0xe8
00000000004e2170	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e2174	str	w0, [sp, #0x13c]
00000000004e2178	cmp	w0, #0x2
00000000004e217c	b.lt	0x4e23a8
00000000004e2180	stp	xzr, xzr, [x26]
00000000004e2184	str	x26, [sp, #0xd0]
00000000004e2188	add	x0, sp, #0xe8
00000000004e218c	mov	w1, #-0x1
00000000004e2190	bl	__ZNK5ccSet7NextMemEi
00000000004e2194	mov	x25, x0
00000000004e2198	cmn	w25, #0x1
00000000004e219c	b.eq	0x4e22d4
00000000004e21a0	ldr	x0, [x19, #0xd70]
00000000004e21a4	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004e21a8	add	x0, x0, #0x18
00000000004e21ac	mov	x1, x25
00000000004e21b0	bl	__ZNK10ccSetArrayixEi
00000000004e21b4	add	x8, sp, #0x78
00000000004e21b8	mov	x1, x21
00000000004e21bc	bl	__ZNK5ccSetanERKS_
00000000004e21c0	ldr	x0, [x19, #0xd70]
00000000004e21c4	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004e21c8	add	x0, x0, #0x50
00000000004e21cc	mov	x1, x25
00000000004e21d0	bl	__ZNK10ccSetArrayixEi
00000000004e21d4	add	x8, sp, #0x20
00000000004e21d8	mov	x1, x22
00000000004e21dc	bl	__ZNK5ccSetanERKS_
00000000004e21e0	stp	xzr, xzr, [sp, #0x8]
00000000004e21e4	str	xzr, [sp, #0x18]
00000000004e21e8	ldp	x23, x8, [x29, #-0x88]
00000000004e21ec	cmp	x23, x8
00000000004e21f0	b.eq	0x4e224c
00000000004e21f4	ldr	x8, [x23]
00000000004e21f8	add	x0, x8, #0x10
00000000004e21fc	add	x1, sp, #0x78
00000000004e2200	bl	__ZNK5ccSet10IntersectsERKS_
00000000004e2204	cbz	w0, 0x4e2234
00000000004e2208	ldr	x1, [x23]
00000000004e220c	add	x0, sp, #0x8
00000000004e2210	bl	__ZNSt3__16vectorI18ccMoleculePropertyNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
00000000004e2214	ldr	x8, [sp, #0x10]
00000000004e2218	sub	x0, x8, #0x100
00000000004e221c	add	x1, sp, #0x78
00000000004e2220	add	x2, sp, #0x20
00000000004e2224	bl	__ZN18ccMoleculeProperty26ClearValuesNotIntersectingERK5ccSetS2_
00000000004e2228	ldr	x8, [sp, #0x10]
00000000004e222c	sub	x0, x8, #0x40
00000000004e2230	bl	__Z22SortMoleculePropertiesRNSt3__16vectorIP18ccMoleculePropertyNS_9allocatorIS2_EEEE
00000000004e2234	add	x23, x23, #0x8
00000000004e2238	ldur	x8, [x29, #-0x80]
00000000004e223c	cmp	x23, x8
00000000004e2240	b.ne	0x4e21f4
00000000004e2244	ldp	x0, x1, [sp, #0x8]
00000000004e2248	b	0x4e2254
00000000004e224c	mov	x1, #0x0
00000000004e2250	mov	x0, #0x0
00000000004e2254	subs	x8, x1, x0
00000000004e2258	asr	x8, x8, #8
00000000004e225c	clz	x8, x8
00000000004e2260	sub	x8, x27, x8, lsl #1
00000000004e2264	cmp	x1, x0
00000000004e2268	csel	x3, xzr, x8, eq
00000000004e226c	sub	x2, x29, #0x60
00000000004e2270	mov	w4, #0x1
00000000004e2274	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEP18ccMoleculePropertyLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
00000000004e2278	stur	x28, [x29, #-0x60]
00000000004e227c	add	x0, sp, #0xd0
00000000004e2280	add	x1, sp, #0x8
00000000004e2284	sub	x3, x29, #0x60
00000000004e2288	sub	x4, x29, #0x68
00000000004e228c	mov	x2, x24
00000000004e2290	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorI18ccMoleculePropertyNS_9allocatorIS3_EEEE5ccSetEENS_19__map_value_compareIS6_S8_NS_4lessIS6_EELb1EEENS4_IS8_EEE25__emplace_unique_key_argsIS6_JRKNS_21piecewise_construct_tENS_5tupleIJRKS6_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000004e2294	add	x0, x0, #0x38
00000000004e2298	mov	x1, x25
00000000004e229c	mov	w2, #0x1
00000000004e22a0	bl	__ZN5ccSet6SetMemEib
00000000004e22a4	stur	x28, [x29, #-0x60]
00000000004e22a8	sub	x0, x29, #0x60
00000000004e22ac	bl	__ZNSt3__16vectorI18ccMoleculePropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004e22b0	add	x0, sp, #0x20
00000000004e22b4	bl	__ZN5ccSetD1Ev
00000000004e22b8	add	x0, sp, #0x78
00000000004e22bc	bl	__ZN5ccSetD1Ev
00000000004e22c0	add	x0, sp, #0xe8
00000000004e22c4	mov	x1, x25
00000000004e22c8	bl	__ZNK5ccSet7NextMemEi
00000000004e22cc	mov	x25, x0
00000000004e22d0	b	0x4e2198
00000000004e22d4	ldr	x8, [sp, #0xe0]
00000000004e22d8	ldr	x25, [sp, #0xd0]
00000000004e22dc	cmp	x8, #0x2
00000000004e22e0	ccmp	x25, x26, #0x4, hs
00000000004e22e4	b.eq	0x4e239c
00000000004e22e8	ldr	x0, [x19, #0xd70]
00000000004e22ec	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004e22f0	add	x0, x0, #0x18
00000000004e22f4	add	x8, sp, #0x20
00000000004e22f8	add	x1, sp, #0xe8
00000000004e22fc	bl	__ZNK10ccSetArray11UnionOfSetsERK5ccSet
00000000004e2300	add	x8, sp, #0x78
00000000004e2304	add	x0, sp, #0x20
00000000004e2308	mov	x1, x21
00000000004e230c	bl	__ZNK5ccSetanERKS_
00000000004e2310	add	x0, sp, #0x20
00000000004e2314	bl	__ZN5ccSetD1Ev
00000000004e2318	ldr	x8, [sp, #0xd0]
00000000004e231c	cmp	x25, x8
00000000004e2320	b.eq	0x4e2330
00000000004e2324	add	x1, sp, #0x78
00000000004e2328	ldr	x0, [sp]
00000000004e232c	bl	__ZN8ccOrbits12LiftFragmentERK5ccSet
; ... (truncated 126 instructions)
```

### `ccSymm_Imp::AnalyzeStereochemistry()`

- **符号原名**：`__ZN10ccSymm_Imp22AnalyzeStereochemistryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：356 行

```asm
00000000004df494	stp	x28, x27, [sp, #-0x50]!
00000000004df498	stp	x24, x23, [sp, #0x10]
00000000004df49c	stp	x22, x21, [sp, #0x20]
00000000004df4a0	stp	x20, x19, [sp, #0x30]
00000000004df4a4	stp	x29, x30, [sp, #0x40]
00000000004df4a8	add	x29, sp, #0x40
00000000004df4ac	sub	sp, sp, #0x1c0
00000000004df4b0	mov	x19, x0
00000000004df4b4	ldr	x21, [x0, #0x18]
00000000004df4b8	mov	x0, x21
00000000004df4bc	mov	w1, #0x1
00000000004df4c0	bl	__ZNK10ccMolecule29GetCyclicallyAlternatingBondsEb
00000000004df4c4	mov	x1, x0
00000000004df4c8	add	x20, x19, #0xa98
00000000004df4cc	mov	x0, x20
00000000004df4d0	bl	__ZN5ccSetaSERKS_
00000000004df4d4	add	x22, x19, #0x78
00000000004df4d8	ldr	x8, [x19, #0xda0]
00000000004df4dc	add	x0, x8, #0x1c8
00000000004df4e0	add	x1, x8, #0x220
00000000004df4e4	add	x8, sp, #0x60
00000000004df4e8	bl	__ZNK5ccSetorERKS_
00000000004df4ec	add	x8, sp, #0xb8
00000000004df4f0	add	x1, sp, #0x60
00000000004df4f4	mov	x0, x22
00000000004df4f8	bl	__ZNK5ccSetanERKS_
00000000004df4fc	ldr	x0, [x19, #0xda0]
00000000004df500	add	x8, sp, #0x8
00000000004df504	bl	__ZNK17ccGraphicalStereo27GetIncapableBonds_HighLevelEv
00000000004df508	sub	x8, x29, #0xf0
00000000004df50c	add	x0, sp, #0xb8
00000000004df510	add	x1, sp, #0x8
00000000004df514	bl	__ZNK5ccSetmiERKS_
00000000004df518	sub	x8, x29, #0x98
00000000004df51c	sub	x0, x29, #0xf0
00000000004df520	mov	x1, x20
00000000004df524	bl	__ZNK5ccSetmiERKS_
00000000004df528	add	x20, x19, #0x9e8
00000000004df52c	sub	x1, x29, #0x98
00000000004df530	mov	x0, x20
00000000004df534	bl	__ZN5ccSetaSERKS_
00000000004df538	sub	x0, x29, #0x98
00000000004df53c	bl	__ZN5ccSetD1Ev
00000000004df540	sub	x0, x29, #0xf0
00000000004df544	bl	__ZN5ccSetD1Ev
00000000004df548	add	x0, sp, #0x8
00000000004df54c	bl	__ZN5ccSetD1Ev
00000000004df550	add	x0, sp, #0xb8
00000000004df554	bl	__ZN5ccSetD1Ev
00000000004df558	add	x0, sp, #0x60
00000000004df55c	bl	__ZN5ccSetD1Ev
00000000004df560	ldrb	w8, [x19, #0xed]
00000000004df564	tbz	w8, #0x5, 0x4df578
00000000004df568	ldr	x8, [x19, #0xda0]
00000000004df56c	add	x1, x8, #0x220
00000000004df570	mov	x0, x20
00000000004df574	bl	__ZN5ccSetmIERKS_
00000000004df578	ldrb	w8, [x19, #0x988]
00000000004df57c	cbnz	w8, 0x4df614
00000000004df580	mov	x0, x20
00000000004df584	mov	w1, #-0x1
00000000004df588	bl	__ZNK5ccSet7NextMemEi
00000000004df58c	cmn	w0, #0x1
00000000004df590	b.eq	0x4df614
00000000004df594	mov	x22, x0
00000000004df598	add	x23, x19, #0x930
00000000004df59c	ldr	x8, [x19, #0xd80]
00000000004df5a0	add	x0, x8, #0xa8
00000000004df5a4	mov	x1, x22
00000000004df5a8	bl	__ZNK10ccSetArrayixEi
00000000004df5ac	mov	x1, x0
00000000004df5b0	sub	x0, x29, #0x98
00000000004df5b4	bl	__ZN5ccSetC1ERKS_
00000000004df5b8	ldr	x0, [x19, #0xd80]
00000000004df5bc	sub	x8, x29, #0xf0
00000000004df5c0	sub	x1, x29, #0x98
00000000004df5c4	bl	__ZNK5ccAlf8Alpha_ABERK5ccSet
00000000004df5c8	sub	x1, x29, #0xf0
00000000004df5cc	mov	x0, x23
00000000004df5d0	bl	__ZNK5ccSet8ContainsERKS_
00000000004df5d4	mov	x24, x0
00000000004df5d8	sub	x0, x29, #0xf0
00000000004df5dc	bl	__ZN5ccSetD1Ev
00000000004df5e0	tbnz	w24, #0x0, 0x4df5f4
00000000004df5e4	mov	x0, x20
00000000004df5e8	mov	x1, x22
00000000004df5ec	mov	w2, #0x0
00000000004df5f0	bl	__ZN5ccSet6SetMemEib
00000000004df5f4	sub	x0, x29, #0x98
00000000004df5f8	bl	__ZN5ccSetD1Ev
00000000004df5fc	mov	x0, x20
00000000004df600	mov	x1, x22
00000000004df604	bl	__ZNK5ccSet7NextMemEi
00000000004df608	mov	x22, x0
00000000004df60c	cmn	w0, #0x1
00000000004df610	b.ne	0x4df59c
00000000004df614	ldrb	w8, [x19, #0xed]
00000000004df618	tbnz	w8, #0x2, 0x4df6c8
00000000004df61c	ldr	x0, [x19, #0xd90]
00000000004df620	sub	x8, x29, #0xf0
00000000004df624	bl	__ZNK8ccPercep9Row1AtomsEv
00000000004df628	sub	x8, x29, #0x98
00000000004df62c	sub	x0, x29, #0xf0
00000000004df630	bl	__ZNK5ccSetcoEv
00000000004df634	sub	x0, x29, #0xf0
00000000004df638	bl	__ZN5ccSetD1Ev
00000000004df63c	sub	x0, x29, #0x98
00000000004df640	mov	w1, #-0x1
00000000004df644	bl	__ZNK5ccSet7NextMemEi
00000000004df648	mov	x22, x0
00000000004df64c	adrp	x23, 1302 ; 0x9f5000
00000000004df650	add	x23, x23, #0x780
00000000004df654	cmn	w22, #0x1
00000000004df658	b.eq	0x4df6d8
00000000004df65c	ldr	x8, [x21]
00000000004df660	ldr	x8, [x8, #0x198]
00000000004df664	mov	x0, x21
00000000004df668	mov	x1, x22
00000000004df66c	blr	x8
00000000004df670	ldr	w1, [x0, #0x14]
00000000004df674	ldr	x8, [x19, #0xd78]
00000000004df678	ldr	x8, [x8, #0x30]
00000000004df67c	ldr	w2, [x8, w22, sxtw #2]
00000000004df680	mov	x0, x23
00000000004df684	bl	__ZNK15ccPeriodicTable18GetIntendedValenceEii
00000000004df688	cmp	w0, #0x4
00000000004df68c	b.gt	0x4df6b4
00000000004df690	ldr	x8, [x19, #0xd90]
00000000004df694	add	x0, x8, #0x398
00000000004df698	mov	x1, x22
00000000004df69c	bl	__ZNK5ccSet5IsMemEi
00000000004df6a0	cbz	w0, 0x4df6b4
00000000004df6a4	sub	x0, x29, #0x98
00000000004df6a8	mov	x1, x22
00000000004df6ac	mov	w2, #0x0
00000000004df6b0	bl	__ZN5ccSet6SetMemEib
00000000004df6b4	sub	x0, x29, #0x98
00000000004df6b8	mov	x1, x22
00000000004df6bc	bl	__ZNK5ccSet7NextMemEi
00000000004df6c0	mov	x22, x0
00000000004df6c4	b	0x4df654
00000000004df6c8	add	x0, x19, #0x218
00000000004df6cc	mov	x1, x20
00000000004df6d0	bl	__ZN5ccSetaSERKS_
00000000004df6d4	b	0x4df84c
00000000004df6d8	ldr	x8, [x19, #0xd90]
00000000004df6dc	add	x1, x8, #0x2e8
00000000004df6e0	sub	x0, x29, #0x98
00000000004df6e4	bl	__ZN5ccSetpLERKS_
00000000004df6e8	ldr	x0, [x19, #0xd80]
00000000004df6ec	sub	x8, x29, #0xf0
00000000004df6f0	sub	x1, x29, #0x98
00000000004df6f4	bl	__ZNK5ccAlf8Alpha_ABERK5ccSet
00000000004df6f8	add	x8, sp, #0xb8
00000000004df6fc	sub	x1, x29, #0xf0
00000000004df700	mov	x0, x20
00000000004df704	bl	__ZNK5ccSetanERKS_
00000000004df708	add	x0, x19, #0x218
00000000004df70c	add	x1, sp, #0xb8
00000000004df710	bl	__ZN5ccSetaSERKS_
00000000004df714	add	x0, sp, #0xb8
00000000004df718	bl	__ZN5ccSetD1Ev
00000000004df71c	sub	x1, x29, #0xf0
00000000004df720	mov	x0, x20
00000000004df724	bl	__ZN5ccSetmIERKS_
00000000004df728	add	x21, x19, #0xaf0
00000000004df72c	mov	x0, x21
00000000004df730	mov	x1, x20
00000000004df734	bl	__ZN5ccSetaSERKS_
00000000004df738	ldr	x8, [x19, #0xda0]
00000000004df73c	add	x1, x8, #0x220
00000000004df740	add	x8, sp, #0x60
00000000004df744	mov	x0, x21
00000000004df748	bl	__ZNK5ccSetanERKS_
00000000004df74c	ldr	x8, [x19, #0xd90]
00000000004df750	add	x1, x8, #0x9c8
00000000004df754	add	x8, sp, #0xb8
00000000004df758	add	x0, sp, #0x60
00000000004df75c	bl	__ZNK5ccSetanERKS_
00000000004df760	add	x0, x19, #0xb48
00000000004df764	add	x1, sp, #0xb8
00000000004df768	bl	__ZN5ccSetaSERKS_
00000000004df76c	add	x0, sp, #0xb8
00000000004df770	bl	__ZN5ccSetD1Ev
00000000004df774	add	x0, sp, #0x60
00000000004df778	bl	__ZN5ccSetD1Ev
00000000004df77c	mov	x0, x19
00000000004df780	bl	__ZNK10ccSymm_Imp18GetTautomericBondsEv
00000000004df784	mov	x1, x0
00000000004df788	add	x8, sp, #0xb8
00000000004df78c	mov	x0, x20
00000000004df790	bl	__ZNK5ccSetmiERKS_
00000000004df794	add	x0, x19, #0xa40
00000000004df798	add	x1, sp, #0xb8
00000000004df79c	bl	__ZN5ccSetaSERKS_
00000000004df7a0	add	x0, sp, #0xb8
00000000004df7a4	bl	__ZN5ccSetD1Ev
00000000004df7a8	ldr	x8, [x19, #0xd98]
00000000004df7ac	add	x1, x8, #0x4c0
00000000004df7b0	add	x8, sp, #0xb8
00000000004df7b4	mov	x0, x21
00000000004df7b8	bl	__ZNK5ccSetanERKS_
00000000004df7bc	add	x0, sp, #0xb8
00000000004df7c0	mov	w1, #-0x1
00000000004df7c4	bl	__ZNK5ccSet7NextMemEi
00000000004df7c8	mov	x20, x0
00000000004df7cc	cmn	w20, #0x1
00000000004df7d0	b.eq	0x4df834
00000000004df7d4	ldr	x0, [x19, #0xd98]
00000000004df7d8	add	x8, sp, #0x60
00000000004df7dc	mov	x1, x20
00000000004df7e0	mov	w2, #0x1
00000000004df7e4	bl	__ZNK10ccRingInfo13GetBondsRingsEiNS_8RingTypeE
00000000004df7e8	ldr	w22, [sp, #0xb4]
00000000004df7ec	tbz	w22, #0x1f, 0x4df800
00000000004df7f0	add	x0, sp, #0x60
00000000004df7f4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004df7f8	mov	x22, x0
00000000004df7fc	str	w0, [sp, #0xb4]
00000000004df800	add	x0, sp, #0x60
00000000004df804	bl	__ZN5ccSetD1Ev
00000000004df808	cmp	w22, #0x2
00000000004df80c	b.lt	0x4df820
00000000004df810	mov	x0, x21
00000000004df814	mov	x1, x20
00000000004df818	mov	w2, #0x0
00000000004df81c	bl	__ZN5ccSet6SetMemEib
00000000004df820	add	x0, sp, #0xb8
00000000004df824	mov	x1, x20
00000000004df828	bl	__ZNK5ccSet7NextMemEi
00000000004df82c	mov	x20, x0
00000000004df830	b	0x4df7cc
00000000004df834	add	x0, sp, #0xb8
00000000004df838	bl	__ZN5ccSetD1Ev
00000000004df83c	sub	x0, x29, #0xf0
00000000004df840	bl	__ZN5ccSetD1Ev
00000000004df844	sub	x0, x29, #0x98
00000000004df848	bl	__ZN5ccSetD1Ev
00000000004df84c	ldr	x0, [x19, #0xda0]
00000000004df850	sub	x8, x29, #0xf0
00000000004df854	bl	__ZNK17ccGraphicalStereo27GetSpecifiedAtoms_HighLevelEv
00000000004df858	add	x21, x19, #0x20
00000000004df85c	sub	x8, x29, #0x98
00000000004df860	sub	x0, x29, #0xf0
00000000004df864	mov	x1, x21
00000000004df868	bl	__ZNK5ccSetanERKS_
00000000004df86c	add	x20, x19, #0xbf8
00000000004df870	sub	x1, x29, #0x98
00000000004df874	mov	x0, x20
00000000004df878	bl	__ZN5ccSetaSERKS_
; ... (truncated 106 instructions)
```

### `ccSymm_Imp::BuildReducedAB(ccSet const&, ccSet const&)`

- **符号原名**：`__ZN10ccSymm_Imp14BuildReducedABERK5ccSetS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：285 行

```asm
00000000004df020	sub	sp, sp, #0x180
00000000004df024	stp	x28, x27, [sp, #0x120]
00000000004df028	stp	x26, x25, [sp, #0x130]
00000000004df02c	stp	x24, x23, [sp, #0x140]
00000000004df030	stp	x22, x21, [sp, #0x150]
00000000004df034	stp	x20, x19, [sp, #0x160]
00000000004df038	stp	x29, x30, [sp, #0x170]
00000000004df03c	add	x29, sp, #0x170
00000000004df040	mov	x23, x2
00000000004df044	mov	x19, x0
00000000004df048	ldr	x22, [x0, #0x18]
00000000004df04c	ldr	w28, [x0, #0xec]
00000000004df050	add	x25, x0, #0x990
00000000004df054	add	x20, x0, #0x20
00000000004df058	add	x21, x0, #0x78
00000000004df05c	mov	x0, x20
00000000004df060	bl	__ZN5ccSetaSERKS_
00000000004df064	mov	x0, x21
00000000004df068	mov	x1, x23
00000000004df06c	bl	__ZN5ccSetaSERKS_
00000000004df070	mov	x0, x22
00000000004df074	mov	w1, #0x0
00000000004df078	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000004df07c	mov	x26, x0
00000000004df080	mov	x0, x22
00000000004df084	mov	w1, #0x20
00000000004df088	mov	w2, #0x10
00000000004df08c	mov	w3, #0x0
00000000004df090	mov	x4, #0x0
00000000004df094	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000004df098	mov	x24, x0
00000000004df09c	mov	x0, x22
00000000004df0a0	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000004df0a4	str	x0, [sp, #0x8]
00000000004df0a8	mov	x0, x22
00000000004df0ac	bl	__ZNK10ccMolecule5GetPDEv
00000000004df0b0	mov	x27, x0
00000000004df0b4	mov	x0, x22
00000000004df0b8	bl	__ZNK10ccMolecule18GetAromaticityInfoEv
00000000004df0bc	mov	x23, x28
00000000004df0c0	tbnz	w28, #0x9, 0x4df178
00000000004df0c4	mov	x0, x22
00000000004df0c8	mov	w1, #0x1
00000000004df0cc	bl	__ZNK10ccMolecule29GetCyclicallyAlternatingBondsEb
00000000004df0d0	mov	x1, x0
00000000004df0d4	sub	x8, x29, #0xb0
00000000004df0d8	mov	x0, x21
00000000004df0dc	bl	__ZNK5ccSetanERKS_
00000000004df0e0	sub	x1, x29, #0xb0
00000000004df0e4	mov	x0, x25
00000000004df0e8	bl	__ZN5ccSetaSERKS_
00000000004df0ec	sub	x0, x29, #0xb0
00000000004df0f0	bl	__ZN5ccSetD1Ev
00000000004df0f4	add	x1, x27, #0xa20
00000000004df0f8	sub	x8, x29, #0xb0
00000000004df0fc	mov	x0, x25
00000000004df100	bl	__ZNK5ccSetanERKS_
00000000004df104	sub	x0, x29, #0xb0
00000000004df108	mov	w1, #-0x1
00000000004df10c	bl	__ZNK5ccSet7NextMemEi
00000000004df110	mov	x27, x0
00000000004df114	cmn	w27, #0x1
00000000004df118	b.eq	0x4df184
00000000004df11c	add	x8, sp, #0x68
00000000004df120	mov	x0, x26
00000000004df124	mov	x1, x27
00000000004df128	mov	w2, #0x0
00000000004df12c	bl	__ZNK10ccRingInfo13GetBondsRingsEiNS_8RingTypeE
00000000004df130	add	x0, sp, #0x68
00000000004df134	mov	w1, #-0x1
00000000004df138	bl	__ZNK5ccSet7NextMemEi
00000000004df13c	mov	x28, x0
00000000004df140	add	x0, sp, #0x68
00000000004df144	bl	__ZN5ccSetD1Ev
00000000004df148	cmn	w28, #0x1
00000000004df14c	b.eq	0x4df164
00000000004df150	ldr	x8, [x26, #0x420]
00000000004df154	ldr	x8, [x8, w28, sxtw #3]
00000000004df158	add	x1, x8, #0x58
00000000004df15c	mov	x0, x25
00000000004df160	bl	__ZN5ccSetmIERKS_
00000000004df164	sub	x0, x29, #0xb0
00000000004df168	mov	x1, x27
00000000004df16c	bl	__ZNK5ccSet7NextMemEi
00000000004df170	mov	x27, x0
00000000004df174	b	0x4df114
00000000004df178	mov	x0, x25
00000000004df17c	bl	__ZN5ccSet5clearEv
00000000004df180	b	0x4df18c
00000000004df184	sub	x0, x29, #0xb0
00000000004df188	bl	__ZN5ccSetD1Ev
00000000004df18c	lsr	w8, w23, #3
00000000004df190	tst	w23, #0x2
00000000004df194	mov	w9, #0x19
00000000004df198	csinc	w9, w9, wzr, eq
00000000004df19c	bfi	w9, w8, #5, #1
00000000004df1a0	eor	w1, w9, #0x20
00000000004df1a4	adrp	x8, 1302 ; 0x9f5000
00000000004df1a8	add	x8, x8, #0xca0
00000000004df1ac	tst	w23, #0x20000
00000000004df1b0	csel	x2, xzr, x8, eq
00000000004df1b4	add	x8, sp, #0x68
00000000004df1b8	mov	x0, x22
00000000004df1bc	bl	__Z26ccFindFeaturelessHydrogensRK10ccMoleculejPK5ccSet
00000000004df1c0	sub	x8, x29, #0xb0
00000000004df1c4	add	x1, sp, #0x68
00000000004df1c8	mov	x0, x20
00000000004df1cc	bl	__ZNK5ccSetanERKS_
00000000004df1d0	add	x0, sp, #0x68
00000000004df1d4	bl	__ZN5ccSetD1Ev
00000000004df1d8	sub	x0, x29, #0xb0
00000000004df1dc	mov	w1, #-0x1
00000000004df1e0	bl	__ZNK5ccSet7NextMemEi
00000000004df1e4	mov	x25, x0
00000000004df1e8	mov	w26, #0x38
00000000004df1ec	cmn	w25, #0x1
00000000004df1f0	b.eq	0x4df244
00000000004df1f4	ldr	x8, [x24, #0x38]
00000000004df1f8	smull	x9, w25, w26
00000000004df1fc	ldr	w9, [x8, x9]
00000000004df200	cbz	w9, 0x4df230
00000000004df204	sxtw	x9, w25
00000000004df208	smaddl	x8, w9, w26, x8
00000000004df20c	ldr	x8, [x8, #0x30]
00000000004df210	ldr	w1, [x8]
00000000004df214	mov	x0, x21
00000000004df218	mov	w2, #0x0
00000000004df21c	bl	__ZN5ccSet6SetMemEib
00000000004df220	mov	x0, x20
00000000004df224	mov	x1, x25
00000000004df228	mov	w2, #0x0
00000000004df22c	bl	__ZN5ccSet6SetMemEib
00000000004df230	sub	x0, x29, #0xb0
00000000004df234	mov	x1, x25
00000000004df238	bl	__ZNK5ccSet7NextMemEi
00000000004df23c	mov	x25, x0
00000000004df240	b	0x4df1ec
00000000004df244	add	x8, sp, #0x68
00000000004df248	mov	x0, x22
00000000004df24c	mov	w1, #0xe8
00000000004df250	mov	w2, #0x0
00000000004df254	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000004df258	add	x1, sp, #0x68
00000000004df25c	mov	x0, x20
00000000004df260	bl	__ZN5ccSetmIERKS_
00000000004df264	add	x8, sp, #0x10
00000000004df268	add	x1, sp, #0x68
00000000004df26c	ldr	x0, [sp, #0x8]
00000000004df270	bl	__ZNK5ccAlf8Alpha_ABERK5ccSet
00000000004df274	add	x1, sp, #0x10
00000000004df278	mov	x0, x21
00000000004df27c	bl	__ZN5ccSetmIERKS_
00000000004df280	add	x0, sp, #0x10
00000000004df284	bl	__ZN5ccSetD1Ev
00000000004df288	add	x0, sp, #0x68
00000000004df28c	bl	__ZN5ccSetD1Ev
00000000004df290	sub	x0, x29, #0xb0
00000000004df294	bl	__ZN5ccSetD1Ev
00000000004df298	ldrh	w8, [x19, #0xf0]
00000000004df29c	cmp	w8, #0x17
00000000004df2a0	b.lo	0x4df40c
00000000004df2a4	ldrb	w8, [x19, #0xee]
00000000004df2a8	tbz	w8, #0x0, 0x4df40c
00000000004df2ac	ldr	x8, [x19, #0xd90]
00000000004df2b0	ldr	w8, [x8, #0x860]
00000000004df2b4	cmn	w8, #0x1
00000000004df2b8	b.eq	0x4df40c
00000000004df2bc	ldr	x0, [x19, #0x18]
00000000004df2c0	mov	w1, #0x0
00000000004df2c4	bl	__ZNK10ccMolecule19GetTautomerAnalysisEb
00000000004df2c8	mov	x22, x0
00000000004df2cc	bl	__ZNK18ccTautomerAnalysis20GetTautomericRegionsEv
00000000004df2d0	ldr	x26, [x0]
00000000004df2d4	str	x22, [sp, #0x8]
00000000004df2d8	mov	x0, x22
00000000004df2dc	bl	__ZNK18ccTautomerAnalysis20GetTautomericRegionsEv
00000000004df2e0	ldr	x8, [x0, #0x8]
00000000004df2e4	cmp	x26, x8
00000000004df2e8	b.eq	0x4df40c
00000000004df2ec	mov	w27, #0x38
00000000004df2f0	add	x23, x26, #0x58
00000000004df2f4	mov	x0, x23
00000000004df2f8	mov	w1, #-0x1
00000000004df2fc	bl	__ZNK5ccSet7NextMemEi
00000000004df300	cmn	w0, #0x1
00000000004df304	b.eq	0x4df3f4
00000000004df308	mov	x24, x0
00000000004df30c	ldr	x8, [x19, #0xd80]
00000000004df310	add	x0, x8, #0x38
00000000004df314	mov	x1, x24
00000000004df318	bl	__ZNK10ccSetArrayixEi
00000000004df31c	ldr	x8, [x19, #0xd90]
00000000004df320	add	x1, x8, #0x810
00000000004df324	bl	__ZNK5ccSet10IntersectsERKS_
00000000004df328	cbz	w0, 0x4df3dc
00000000004df32c	ldr	x8, [x19, #0xd70]
00000000004df330	ldr	x8, [x8, #0x38]
00000000004df334	smull	x9, w24, w27
00000000004df338	ldr	w9, [x8, x9]
00000000004df33c	cmp	w9, #0x1
00000000004df340	b.lt	0x4df3dc
00000000004df344	mov	x28, #0x0
00000000004df348	sxtw	x22, w24
00000000004df34c	smaddl	x8, w22, w27, x8
00000000004df350	ldr	x8, [x8, #0x28]
00000000004df354	ldr	w25, [x8, x28, lsl #2]
00000000004df358	ldr	x0, [x19, #0x18]
00000000004df35c	ldr	x8, [x0]
00000000004df360	ldr	x8, [x8, #0x198]
00000000004df364	mov	x1, x25
00000000004df368	blr	x8
00000000004df36c	ldr	w8, [x0, #0x14]
00000000004df370	cmp	w8, #0x1
00000000004df374	b.ne	0x4df3c0
00000000004df378	sxtw	x1, w25
00000000004df37c	ldr	x8, [x19, #0xd70]
00000000004df380	ldr	x8, [x8, #0x38]
00000000004df384	smull	x9, w1, w27
00000000004df388	ldr	w8, [x8, x9]
00000000004df38c	cmp	w8, #0x1
00000000004df390	b.ne	0x4df3c0
00000000004df394	mov	x0, x20
00000000004df398	mov	w2, #0x0
00000000004df39c	bl	__ZN5ccSet6SetMemEib
00000000004df3a0	ldr	x8, [x19, #0xd70]
00000000004df3a4	ldr	x8, [x8, #0x38]
00000000004df3a8	smaddl	x8, w22, w27, x8
00000000004df3ac	ldr	x8, [x8, #0x30]
00000000004df3b0	ldr	w1, [x8, x28, lsl #2]
00000000004df3b4	mov	x0, x21
00000000004df3b8	mov	w2, #0x0
00000000004df3bc	bl	__ZN5ccSet6SetMemEib
00000000004df3c0	add	x28, x28, #0x1
00000000004df3c4	ldr	x8, [x19, #0xd70]
00000000004df3c8	ldr	x8, [x8, #0x38]
00000000004df3cc	smull	x9, w22, w27
00000000004df3d0	ldrsw	x9, [x8, x9]
00000000004df3d4	cmp	x28, x9
00000000004df3d8	b.lt	0x4df34c
00000000004df3dc	mov	x0, x23
00000000004df3e0	mov	x1, x24
00000000004df3e4	bl	__ZNK5ccSet7NextMemEi
00000000004df3e8	mov	x24, x0
00000000004df3ec	cmn	w0, #0x1
00000000004df3f0	b.ne	0x4df30c
00000000004df3f4	add	x26, x26, #0x278
00000000004df3f8	ldr	x0, [sp, #0x8]
00000000004df3fc	bl	__ZNK18ccTautomerAnalysis20GetTautomericRegionsEv
00000000004df400	ldr	x8, [x0, #0x8]
00000000004df404	cmp	x26, x8
; ... (truncated 35 instructions)
```

### `ccSymm_Imp::AddDbStereoToRipples()`

- **符号原名**：`__ZN10ccSymm_Imp20AddDbStereoToRipplesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：244 行

```asm
00000000004e0b84	stp	x28, x27, [sp, #-0x60]!
00000000004e0b88	stp	x26, x25, [sp, #0x10]
00000000004e0b8c	stp	x24, x23, [sp, #0x20]
00000000004e0b90	stp	x22, x21, [sp, #0x30]
00000000004e0b94	stp	x20, x19, [sp, #0x40]
00000000004e0b98	stp	x29, x30, [sp, #0x50]
00000000004e0b9c	add	x29, sp, #0x50
00000000004e0ba0	sub	sp, sp, #0x1a0
00000000004e0ba4	ldrb	w8, [x0, #0xed]
00000000004e0ba8	tst	w8, #0x6
00000000004e0bac	b.eq	0x4e0bd4
00000000004e0bb0	mov	w0, #0x0
00000000004e0bb4	add	sp, sp, #0x1a0
00000000004e0bb8	ldp	x29, x30, [sp, #0x50]
00000000004e0bbc	ldp	x20, x19, [sp, #0x40]
00000000004e0bc0	ldp	x22, x21, [sp, #0x30]
00000000004e0bc4	ldp	x24, x23, [sp, #0x20]
00000000004e0bc8	ldp	x26, x25, [sp, #0x10]
00000000004e0bcc	ldp	x28, x27, [sp], #0x60
00000000004e0bd0	ret
00000000004e0bd4	mov	x19, x0
00000000004e0bd8	ldr	w8, [x0, #0xa90]
00000000004e0bdc	cmn	w8, #0x1
00000000004e0be0	b.eq	0x4e0bb0
00000000004e0be4	add	x22, x19, #0xa40
00000000004e0be8	mov	x0, x22
00000000004e0bec	mov	w1, #-0x1
00000000004e0bf0	bl	__ZNK5ccSet7NextMemEi
00000000004e0bf4	cmn	w0, #0x1
00000000004e0bf8	b.eq	0x4e0ed8
00000000004e0bfc	mov	x23, x0
00000000004e0c00	add	x8, x19, #0x20
00000000004e0c04	str	x8, [sp, #0x28]
00000000004e0c08	add	x9, x19, #0xaf0
00000000004e0c0c	add	x8, x19, #0xb48
00000000004e0c10	stp	x8, x9, [sp]
00000000004e0c14	add	x25, x19, #0xdb0
00000000004e0c18	mov	w21, #0x2
00000000004e0c1c	stp	x22, x19, [sp, #0x10]
00000000004e0c20	ldr	x0, [x19, #0xda0]
00000000004e0c24	mov	x1, x23
00000000004e0c28	bl	__ZNK17ccGraphicalStereo24GetBondsStereo_HighLevelEi
00000000004e0c2c	cbz	w0, 0x4e0ec0
00000000004e0c30	mov	x3, x0
00000000004e0c34	cmp	w0, #0x3
00000000004e0c38	b.ne	0x4e0c44
00000000004e0c3c	ldrb	w8, [x19, #0xed]
00000000004e0c40	tbnz	w8, #0x5, 0x4e0ec0
00000000004e0c44	ldr	x1, [x19, #0x18]
00000000004e0c48	sub	x0, x29, #0xb0
00000000004e0c4c	mov	x2, x23
00000000004e0c50	bl	__ZN12ccStereo_sp2C1ERK10ccMoleculei12ccStereoCode
00000000004e0c54	add	x0, sp, #0xe8
00000000004e0c58	mov	w1, #-0x1
00000000004e0c5c	bl	__ZN5ccSetC1Ei
00000000004e0c60	add	x0, sp, #0x90
00000000004e0c64	mov	w1, #-0x1
00000000004e0c68	bl	__ZN5ccSetC1Ei
00000000004e0c6c	mov	x19, #0x0
00000000004e0c70	sub	x8, x29, #0xb0
00000000004e0c74	add	x20, x8, x19, lsl #2
00000000004e0c78	ldr	w1, [x20, #0x8]
00000000004e0c7c	cmn	w1, #0x1
00000000004e0c80	b.eq	0x4e0cac
00000000004e0c84	ldr	x0, [sp, #0x28]
00000000004e0c88	bl	__ZNK5ccSet5IsMemEi
00000000004e0c8c	cbz	w0, 0x4e0cac
00000000004e0c90	ldr	w1, [x20, #0x8]
00000000004e0c94	cmp	x19, #0x2
00000000004e0c98	add	x8, sp, #0xe8
00000000004e0c9c	add	x9, sp, #0x90
00000000004e0ca0	csel	x0, x8, x9, lo
00000000004e0ca4	mov	w2, #0x1
00000000004e0ca8	bl	__ZN5ccSet6SetMemEib
00000000004e0cac	add	x19, x19, #0x1
00000000004e0cb0	cmp	x19, #0x4
00000000004e0cb4	b.ne	0x4e0c70
00000000004e0cb8	add	x0, sp, #0xe8
00000000004e0cbc	add	x1, sp, #0x90
00000000004e0cc0	bl	__ZNK5ccSet10IntersectsERKS_
00000000004e0cc4	cbz	w0, 0x4e0cf8
00000000004e0cc8	add	x8, sp, #0x38
00000000004e0ccc	add	x0, sp, #0xe8
00000000004e0cd0	add	x1, sp, #0x90
00000000004e0cd4	bl	__ZNK5ccSetanERKS_
00000000004e0cd8	add	x0, sp, #0xe8
00000000004e0cdc	add	x1, sp, #0x38
00000000004e0ce0	bl	__ZN5ccSetmIERKS_
00000000004e0ce4	add	x0, sp, #0x90
00000000004e0ce8	add	x1, sp, #0x38
00000000004e0cec	bl	__ZN5ccSetmIERKS_
00000000004e0cf0	add	x0, sp, #0x38
00000000004e0cf4	bl	__ZN5ccSetD1Ev
00000000004e0cf8	ldr	w26, [sp, #0x13c]
00000000004e0cfc	tbz	w26, #0x1f, 0x4e0d10
00000000004e0d00	add	x0, sp, #0xe8
00000000004e0d04	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e0d08	mov	x26, x0
00000000004e0d0c	str	w0, [sp, #0x13c]
00000000004e0d10	ldr	w24, [sp, #0xe4]
00000000004e0d14	tbz	w24, #0x1f, 0x4e0d28
00000000004e0d18	add	x0, sp, #0x90
00000000004e0d1c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e0d20	mov	x24, x0
00000000004e0d24	str	w0, [sp, #0xe4]
00000000004e0d28	cmp	w26, #0x1
00000000004e0d2c	str	w23, [sp, #0x24]
00000000004e0d30	b.ne	0x4e0d50
00000000004e0d34	cmp	w24, #0x1
00000000004e0d38	b.ne	0x4e0d50
00000000004e0d3c	ldr	x0, [sp, #0x8]
00000000004e0d40	mov	x1, x23
00000000004e0d44	mov	w2, #0x0
00000000004e0d48	bl	__ZN5ccSet6SetMemEib
00000000004e0d4c	b	0x4e0d7c
00000000004e0d50	orr	w8, w26, w24
00000000004e0d54	cbnz	w8, 0x4e0d7c
00000000004e0d58	ldr	x0, [sp, #0x8]
00000000004e0d5c	ldr	w1, [sp, #0x24]
00000000004e0d60	mov	w2, #0x0
00000000004e0d64	bl	__ZN5ccSet6SetMemEib
00000000004e0d68	ldr	x0, [sp]
00000000004e0d6c	ldr	w1, [sp, #0x24]
00000000004e0d70	mov	w2, #0x0
00000000004e0d74	bl	__ZN5ccSet6SetMemEib
00000000004e0d78	b	0x4e0ea0
00000000004e0d7c	mov	w23, #0x1
00000000004e0d80	cmp	w26, #0x1
00000000004e0d84	b.lt	0x4e0ddc
00000000004e0d88	cmp	w24, #0x1
00000000004e0d8c	b.lt	0x4e0ddc
00000000004e0d90	ldr	x8, [sp, #0x18]
00000000004e0d94	ldr	x24, [x8, #0xda0]
00000000004e0d98	add	x0, sp, #0xe8
00000000004e0d9c	mov	w1, #-0x1
00000000004e0da0	bl	__ZNK5ccSet7NextMemEi
00000000004e0da4	mov	x26, x0
00000000004e0da8	add	x0, sp, #0x90
00000000004e0dac	mov	w1, #-0x1
00000000004e0db0	bl	__ZNK5ccSet7NextMemEi
00000000004e0db4	mov	x3, x0
00000000004e0db8	mov	x0, x24
00000000004e0dbc	ldr	w1, [sp, #0x24]
00000000004e0dc0	mov	x2, x26
00000000004e0dc4	bl	__ZNK17ccGraphicalStereo22DoubleBondRelationshipEiii
00000000004e0dc8	cmp	w0, #0xe
00000000004e0dcc	mov	w8, #0x1
00000000004e0dd0	cinc	w8, w8, eq
00000000004e0dd4	cmp	w0, #0x0
00000000004e0dd8	csel	w23, wzr, w8, eq
00000000004e0ddc	mov	w8, #0x3
00000000004e0de0	sub	w22, w8, w23
00000000004e0de4	mov	w8, #0x1
00000000004e0de8	str	w8, [sp, #0x34]
00000000004e0dec	tst	w8, #0x1
00000000004e0df0	add	x8, sp, #0xe8
00000000004e0df4	add	x9, sp, #0x90
00000000004e0df8	csel	x26, x8, x9, ne
00000000004e0dfc	csel	x27, x9, x8, ne
00000000004e0e00	mov	x0, x26
00000000004e0e04	mov	w1, #-0x1
00000000004e0e08	bl	__ZNK5ccSet7NextMemEi
00000000004e0e0c	mov	x28, x0
00000000004e0e10	mov	w19, #0x0
00000000004e0e14	cmn	w28, #0x1
00000000004e0e18	b.eq	0x4e0e94
00000000004e0e1c	mov	x0, x27
00000000004e0e20	mov	w1, #-0x1
00000000004e0e24	bl	__ZNK5ccSet7NextMemEi
00000000004e0e28	mov	x24, x0
00000000004e0e2c	add	w20, w19, #0x1
00000000004e0e30	cmn	w24, #0x1
00000000004e0e34	b.eq	0x4e0e7c
00000000004e0e38	cmp	w19, #0x0
00000000004e0e3c	csel	w8, w23, w22, eq
00000000004e0e40	sub	w8, w8, #0x1
00000000004e0e44	cmp	w23, #0x0
00000000004e0e48	csel	w8, w21, w8, eq
00000000004e0e4c	and	w3, w8, #0xff
00000000004e0e50	mov	x0, x25
00000000004e0e54	mov	x1, x24
00000000004e0e58	mov	x2, x28
00000000004e0e5c	mov	w4, #-0x1
00000000004e0e60	bl	__ZN12ccRipplePool9AddRippleEiihi
00000000004e0e64	sub	w19, w19, #0x1
00000000004e0e68	mov	x0, x27
00000000004e0e6c	mov	x1, x24
00000000004e0e70	bl	__ZNK5ccSet7NextMemEi
00000000004e0e74	mov	x24, x0
00000000004e0e78	b	0x4e0e30
00000000004e0e7c	mov	x0, x26
00000000004e0e80	mov	x1, x28
00000000004e0e84	bl	__ZNK5ccSet7NextMemEi
00000000004e0e88	mov	x28, x0
00000000004e0e8c	mov	x19, x20
00000000004e0e90	b	0x4e0e14
00000000004e0e94	mov	w8, #0x0
00000000004e0e98	ldr	w9, [sp, #0x34]
00000000004e0e9c	tbnz	w9, #0x0, 0x4e0de8
00000000004e0ea0	add	x0, sp, #0x90
00000000004e0ea4	bl	__ZN5ccSetD1Ev
00000000004e0ea8	add	x0, sp, #0xe8
00000000004e0eac	bl	__ZN5ccSetD1Ev
00000000004e0eb0	sub	x0, x29, #0xb0
00000000004e0eb4	bl	__ZN13ccStereo_BaseD2Ev
00000000004e0eb8	ldp	x22, x19, [sp, #0x10]
00000000004e0ebc	ldr	w23, [sp, #0x24]
00000000004e0ec0	mov	x0, x22
00000000004e0ec4	mov	x1, x23
00000000004e0ec8	bl	__ZNK5ccSet7NextMemEi
00000000004e0ecc	mov	x23, x0
00000000004e0ed0	cmn	w0, #0x1
00000000004e0ed4	b.ne	0x4e0c20
00000000004e0ed8	mov	w8, #-0x2
00000000004e0edc	str	w8, [x19, #0xe98]
00000000004e0ee0	mov	w0, #0x1
00000000004e0ee4	b	0x4e0bb4
00000000004e0ee8	b	0x4e0f30
00000000004e0eec	b	0x4e0f30
00000000004e0ef0	mov	x19, x0
00000000004e0ef4	add	x0, sp, #0x38
00000000004e0ef8	bl	__ZN5ccSetD1Ev
00000000004e0efc	b	0x4e0f34
00000000004e0f00	b	0x4e0f30
00000000004e0f04	mov	x19, x0
00000000004e0f08	b	0x4e0f3c
00000000004e0f0c	mov	x19, x0
00000000004e0f10	b	0x4e0f44
00000000004e0f14	b	0x4e0f30
00000000004e0f18	b	0x4e0f30
00000000004e0f1c	b	0x4e0f30
00000000004e0f20	b	0x4e0f30
00000000004e0f24	b	0x4e0f30
00000000004e0f28	b	0x4e0f30
00000000004e0f2c	b	0x4e0f30
00000000004e0f30	mov	x19, x0
00000000004e0f34	add	x0, sp, #0x90
00000000004e0f38	bl	__ZN5ccSetD1Ev
00000000004e0f3c	add	x0, sp, #0xe8
00000000004e0f40	bl	__ZN5ccSetD1Ev
00000000004e0f44	sub	x0, x29, #0xb0
00000000004e0f48	bl	__ZN13ccStereo_BaseD2Ev
00000000004e0f4c	mov	x0, x19
00000000004e0f50	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::EliminateEitherDb(ccSet&)`

- **符号原名**：`__ZN10ccSymm_Imp17EliminateEitherDbER5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：229 行

```asm
00000000004e0f54	sub	sp, sp, #0x170
00000000004e0f58	stp	x28, x27, [sp, #0x110]
00000000004e0f5c	stp	x26, x25, [sp, #0x120]
00000000004e0f60	stp	x24, x23, [sp, #0x130]
00000000004e0f64	stp	x22, x21, [sp, #0x140]
00000000004e0f68	stp	x20, x19, [sp, #0x150]
00000000004e0f6c	stp	x29, x30, [sp, #0x160]
00000000004e0f70	add	x29, sp, #0x160
00000000004e0f74	adrp	x8, 1220 ; 0x9a4000
00000000004e0f78	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004e0f7c	ldr	x8, [x8]
00000000004e0f80	stur	x8, [x29, #-0x60]
00000000004e0f84	ldr	w8, [x0, #0xb98]
00000000004e0f88	cmn	w8, #0x1
00000000004e0f8c	b.eq	0x4e123c
00000000004e0f90	mov	x21, x1
00000000004e0f94	mov	x19, x0
00000000004e0f98	add	x23, x0, #0xb48
00000000004e0f9c	add	x8, x0, #0x218
00000000004e0fa0	str	x8, [sp, #0x18]
00000000004e0fa4	ldr	w0, [x0, #0x26c]
00000000004e0fa8	tbz	w0, #0x1f, 0x4e0fb8
00000000004e0fac	ldr	x0, [sp, #0x18]
00000000004e0fb0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e0fb4	str	w0, [x19, #0x26c]
00000000004e0fb8	str	w0, [sp, #0x4]
00000000004e0fbc	add	x0, sp, #0x28
00000000004e0fc0	mov	x1, x23
00000000004e0fc4	bl	__ZN5ccSetC1ERKS_
00000000004e0fc8	mov	x0, x23
00000000004e0fcc	mov	w1, #-0x1
00000000004e0fd0	bl	__ZNK5ccSet7NextMemEi
00000000004e0fd4	mov	x20, x0
00000000004e0fd8	sub	x22, x29, #0x78
00000000004e0fdc	add	x24, x19, #0x6b0
00000000004e0fe0	add	x25, x19, #0xaf0
00000000004e0fe4	cmn	w20, #0x1
00000000004e0fe8	b.eq	0x4e1060
00000000004e0fec	add	x4, sp, #0x88
00000000004e0ff0	add	x5, sp, #0x80
00000000004e0ff4	add	x6, sp, #0x90
00000000004e0ff8	sub	x7, x29, #0x78
00000000004e0ffc	mov	x0, x19
00000000004e1000	mov	x1, x20
00000000004e1004	mov	x2, x24
00000000004e1008	mov	w3, #0x1
00000000004e100c	bl	__ZN10ccSymm_Imp20PerceiveSymmetryOfDbEiRK8ccOrbitsbPbRbPiS5_
00000000004e1010	ldrb	w8, [sp, #0x88]
00000000004e1014	ldrb	w9, [sp, #0x89]
00000000004e1018	ldrb	w10, [sp, #0x80]
00000000004e101c	cmp	w8, #0x0
00000000004e1020	ccmp	w9, #0x0, #0x0, eq
00000000004e1024	ccmp	w10, #0x0, #0x0, eq
00000000004e1028	b.ne	0x4e104c
00000000004e102c	mov	x0, x25
00000000004e1030	mov	x1, x20
00000000004e1034	mov	w2, #0x0
00000000004e1038	bl	__ZN5ccSet6SetMemEib
00000000004e103c	add	x0, sp, #0x28
00000000004e1040	mov	x1, x20
00000000004e1044	mov	w2, #0x0
00000000004e1048	bl	__ZN5ccSet6SetMemEib
00000000004e104c	mov	x0, x23
00000000004e1050	mov	x1, x20
00000000004e1054	bl	__ZNK5ccSet7NextMemEi
00000000004e1058	mov	x20, x0
00000000004e105c	b	0x4e0fe4
00000000004e1060	str	x25, [sp, #0x10]
00000000004e1064	stp	xzr, xzr, [x22]
00000000004e1068	add	x0, x19, #0x78
00000000004e106c	str	xzr, [x22, #0x10]
00000000004e1070	bl	__ZNK5ccSet7LastMemEv
00000000004e1074	add	w28, w0, #0x1
00000000004e1078	add	x26, x19, #0x488
00000000004e107c	add	x27, x19, #0xbf8
00000000004e1080	add	x8, x19, #0x3d0
00000000004e1084	str	x8, [sp, #0x8]
00000000004e1088	add	x0, sp, #0x28
00000000004e108c	mov	w1, #-0x1
00000000004e1090	bl	__ZNK5ccSet7NextMemEi
00000000004e1094	mov	x20, x0
00000000004e1098	mov	w25, #0x0
00000000004e109c	cmn	w20, #0x1
00000000004e10a0	b.eq	0x4e11f8
00000000004e10a4	tbnz	w25, #0x0, 0x4e10b0
00000000004e10a8	cmp	w20, w28
00000000004e10ac	b.ge	0x4e11fc
00000000004e10b0	mov	x0, x26
00000000004e10b4	mov	x1, x24
00000000004e10b8	bl	__ZN8ccOrbitsaSERKS_
00000000004e10bc	sub	x4, x29, #0x78
00000000004e10c0	mov	x0, x19
00000000004e10c4	mov	x1, x23
00000000004e10c8	mov	x2, x20
00000000004e10cc	mov	x3, x21
00000000004e10d0	bl	__ZNK10ccSymm_Imp27MakeForcedDistinct_EitherDbERK5ccSetiS2_RNSt3__16vectorIiNS3_9allocatorIiEEEE
00000000004e10d4	sub	x1, x29, #0x78
00000000004e10d8	mov	x0, x26
00000000004e10dc	bl	__ZN8ccOrbits13ForceDistinctERKNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000004e10e0	add	x0, sp, #0x90
00000000004e10e4	mov	x1, x27
00000000004e10e8	bl	__ZN5ccSetC1ERKS_
00000000004e10ec	add	x1, sp, #0x90
00000000004e10f0	mov	x0, x19
00000000004e10f4	mov	w2, #0x0
00000000004e10f8	mov	w3, #0x0
00000000004e10fc	bl	__ZN10ccSymm_Imp13Sym_PartitionER5ccSetbN20ccIterativePartition8PassTypeE
00000000004e1100	add	x4, sp, #0x25
00000000004e1104	add	x5, sp, #0x27
00000000004e1108	add	x6, sp, #0x88
00000000004e110c	add	x7, sp, #0x80
00000000004e1110	mov	x0, x19
00000000004e1114	mov	x1, x20
00000000004e1118	mov	x2, x26
00000000004e111c	mov	w3, #0x1
00000000004e1120	bl	__ZN10ccSymm_Imp20PerceiveSymmetryOfDbEiRK8ccOrbitsbPbRbPiS5_
00000000004e1124	ldrb	w8, [sp, #0x25]
00000000004e1128	ldrb	w9, [sp, #0x26]
00000000004e112c	orr	w8, w8, w9
00000000004e1130	cbnz	w8, 0x4e1168
00000000004e1134	ldrb	w8, [sp, #0x27]
00000000004e1138	cbz	w8, 0x4e11dc
00000000004e113c	mov	x0, x21
00000000004e1140	mov	x1, x20
00000000004e1144	bl	__ZNK5ccSet5IsMemEi
00000000004e1148	tbnz	w0, #0x0, 0x4e11dc
00000000004e114c	mov	w25, #0x1
00000000004e1150	mov	x0, x21
00000000004e1154	mov	x1, x20
00000000004e1158	mov	w2, #0x1
00000000004e115c	bl	__ZN5ccSet6SetMemEib
00000000004e1160	mov	x28, x20
00000000004e1164	b	0x4e11dc
00000000004e1168	add	x2, sp, #0x88
00000000004e116c	add	x3, sp, #0x80
00000000004e1170	mov	x0, x19
00000000004e1174	mov	x1, x20
00000000004e1178	bl	__ZN10ccSymm_Imp31FurnishStereoToUnmaskedEitherDbEiPKiS1_
00000000004e117c	mov	x22, x0
00000000004e1180	ldr	x0, [sp, #0x18]
00000000004e1184	mov	x1, x20
00000000004e1188	mov	w2, #0x1
00000000004e118c	bl	__ZN5ccSet6SetMemEib
00000000004e1190	ldr	x0, [sp, #0x10]
00000000004e1194	mov	x1, x20
00000000004e1198	mov	w2, #0x0
00000000004e119c	bl	__ZN5ccSet6SetMemEib
00000000004e11a0	mov	x0, x23
00000000004e11a4	mov	x1, x20
00000000004e11a8	mov	w2, #0x0
00000000004e11ac	bl	__ZN5ccSet6SetMemEib
00000000004e11b0	add	x0, sp, #0x28
00000000004e11b4	mov	x1, x20
00000000004e11b8	mov	w2, #0x0
00000000004e11bc	bl	__ZN5ccSet6SetMemEib
00000000004e11c0	ldr	x0, [sp, #0x8]
00000000004e11c4	mov	x1, x20
00000000004e11c8	mov	w2, #0x1
00000000004e11cc	bl	__ZN5ccSet6SetMemEib
00000000004e11d0	cmp	w22, #0x0
00000000004e11d4	csel	w28, w20, w28, ne
00000000004e11d8	csinc	w25, w25, wzr, eq
00000000004e11dc	add	x0, sp, #0x90
00000000004e11e0	bl	__ZN5ccSetD1Ev
00000000004e11e4	add	x0, sp, #0x28
00000000004e11e8	mov	x1, x20
00000000004e11ec	bl	__ZNK5ccSet7NextMemEi
00000000004e11f0	mov	x20, x0
00000000004e11f4	b	0x4e109c
00000000004e11f8	tbnz	w25, #0x0, 0x4e1088
00000000004e11fc	ldr	w0, [x19, #0x26c]
00000000004e1200	sub	x20, x29, #0x78
00000000004e1204	tbz	w0, #0x1f, 0x4e1214
00000000004e1208	ldr	x0, [sp, #0x18]
00000000004e120c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e1210	str	w0, [x19, #0x26c]
00000000004e1214	ldr	w8, [sp, #0x4]
00000000004e1218	cmp	w0, w8
00000000004e121c	cset	w19, gt
00000000004e1220	ldr	x0, [x20]
00000000004e1224	cbz	x0, 0x4e1230
00000000004e1228	str	x0, [x20, #0x8]
00000000004e122c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e1230	add	x0, sp, #0x28
00000000004e1234	bl	__ZN5ccSetD1Ev
00000000004e1238	b	0x4e1240
00000000004e123c	mov	w19, #0x0
00000000004e1240	ldur	x8, [x29, #-0x60]
00000000004e1244	adrp	x9, 1219 ; 0x9a4000
00000000004e1248	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004e124c	ldr	x9, [x9]
00000000004e1250	cmp	x9, x8
00000000004e1254	b.ne	0x4e127c
00000000004e1258	mov	x0, x19
00000000004e125c	ldp	x29, x30, [sp, #0x160]
00000000004e1260	ldp	x20, x19, [sp, #0x150]
00000000004e1264	ldp	x22, x21, [sp, #0x140]
00000000004e1268	ldp	x24, x23, [sp, #0x130]
00000000004e126c	ldp	x26, x25, [sp, #0x120]
00000000004e1270	ldp	x28, x27, [sp, #0x110]
00000000004e1274	add	sp, sp, #0x170
00000000004e1278	ret
00000000004e127c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000004e1280	mov	x19, x0
00000000004e1284	b	0x4e12c8
00000000004e1288	b	0x4e12c0
00000000004e128c	b	0x4e12a4
00000000004e1290	b	0x4e12c0
00000000004e1294	b	0x4e12b0
00000000004e1298	b	0x4e12c0
00000000004e129c	b	0x4e12a4
00000000004e12a0	b	0x4e12a4
00000000004e12a4	mov	x19, x0
00000000004e12a8	b	0x4e12d8
00000000004e12ac	b	0x4e12b0
00000000004e12b0	mov	x19, x0
00000000004e12b4	add	x0, sp, #0x90
00000000004e12b8	bl	__ZN5ccSetD1Ev
00000000004e12bc	b	0x4e12c4
00000000004e12c0	mov	x19, x0
00000000004e12c4	sub	x20, x29, #0x78
00000000004e12c8	ldr	x0, [x20]
00000000004e12cc	cbz	x0, 0x4e12d8
00000000004e12d0	str	x0, [x20, #0x8]
00000000004e12d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e12d8	add	x0, sp, #0x28
00000000004e12dc	bl	__ZN5ccSetD1Ev
00000000004e12e0	mov	x0, x19
00000000004e12e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::FindSym()`

- **符号原名**：`__ZN10ccSymm_Imp7FindSymEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：217 行

```asm
00000000004decbc	sub	sp, sp, #0x170
00000000004decc0	stp	x26, x25, [sp, #0x120]
00000000004decc4	stp	x24, x23, [sp, #0x130]
00000000004decc8	stp	x22, x21, [sp, #0x140]
00000000004deccc	stp	x20, x19, [sp, #0x150]
00000000004decd0	stp	x29, x30, [sp, #0x160]
00000000004decd4	add	x29, sp, #0x160
00000000004decd8	mov	x19, x0
00000000004decdc	ldr	x22, [x0, #0x18]
00000000004dece0	add	x0, x0, #0x1a8
00000000004dece4	mov	w1, #0x0
00000000004dece8	mov	w2, #-0x1
00000000004decec	mov	w3, #0x1
00000000004decf0	bl	__ZN10ccSetArray6ResizeEiib
00000000004decf4	add	x0, x19, #0x1e0
00000000004decf8	mov	w1, #0x0
00000000004decfc	mov	w2, #-0x1
00000000004ded00	mov	w3, #0x1
00000000004ded04	bl	__ZN10ccSetArray6ResizeEiib
00000000004ded08	add	x0, x19, #0xf8
00000000004ded0c	bl	__ZN5ccSet5clearEv
00000000004ded10	add	x0, x19, #0x150
00000000004ded14	bl	__ZN5ccSet5clearEv
00000000004ded18	add	x1, x19, #0x8d8
00000000004ded1c	add	x2, x19, #0x930
00000000004ded20	mov	x0, x19
00000000004ded24	bl	__ZN10ccSymm_Imp14BuildReducedABERK5ccSetS2_
00000000004ded28	add	x21, x19, #0x20
00000000004ded2c	ldr	w0, [x19, #0x74]
00000000004ded30	tbz	w0, #0x1f, 0x4ded40
00000000004ded34	mov	x0, x21
00000000004ded38	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004ded3c	str	w0, [x19, #0x74]
00000000004ded40	str	w0, [x19, #0xd0]
00000000004ded44	ldr	x0, [x19, #0xd80]
00000000004ded48	sub	x8, x29, #0x98
00000000004ded4c	mov	x1, x21
00000000004ded50	bl	__ZNK5ccAlf8Alpha_ABERK5ccSet
00000000004ded54	add	x23, x19, #0x78
00000000004ded58	sub	x0, x29, #0x98
00000000004ded5c	mov	x1, x23
00000000004ded60	bl	__ZNK5ccSeteqERKS_
00000000004ded64	strb	w0, [x19, #0xd68]
00000000004ded68	sub	x0, x29, #0x98
00000000004ded6c	bl	__ZN5ccSetD1Ev
00000000004ded70	add	x1, x19, #0xc68
00000000004ded74	mov	x0, x21
00000000004ded78	bl	__Z13ccSetToVectorIiEvRK5ccSetRNSt3__16vectorIT_NS3_9allocatorIS5_EEEE
00000000004ded7c	add	x1, x19, #0xc80
00000000004ded80	mov	x0, x23
00000000004ded84	bl	__Z13ccSetToVectorIiEvRK5ccSetRNSt3__16vectorIT_NS3_9allocatorIS5_EEEE
00000000004ded88	mov	x0, x19
00000000004ded8c	bl	__ZN10ccSymm_Imp22AnalyzeStereochemistryEv
00000000004ded90	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004ded94	mov	x0, x19
00000000004ded98	bl	__ZN10ccSymm_Imp22ConstructInitialOrbitsEv
00000000004ded9c	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004deda0	ldr	w8, [x19, #0x70]
00000000004deda4	cmn	w8, #0x1
00000000004deda8	b.eq	0x4def98
00000000004dedac	mov	x0, x19
00000000004dedb0	bl	__ZN10ccSymm_Imp20PerceiveInitialColorEv
00000000004dedb4	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004dedb8	mov	x0, x19
00000000004dedbc	bl	__ZN10ccSymm_Imp33ForceColoredAtomsAndBondsDistinctEv
00000000004dedc0	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004dedc4	mov	x0, x19
00000000004dedc8	bl	__ZN10ccSymm_Imp17PerceiveBondCodesEv
00000000004dedcc	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004dedd0	mov	x0, x19
00000000004dedd4	bl	__ZN10ccSymm_Imp32InitialPartititionFromSingletonsEv
00000000004dedd8	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004deddc	add	x20, x19, #0x488
00000000004dede0	mov	x0, x20
00000000004dede4	mov	x1, x22
00000000004dede8	bl	__ZN8ccOrbits27PartitionFromRingMembershipERK10ccMolecule
00000000004dedec	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004dedf0	add	x24, x19, #0xdb0
00000000004dedf4	ldr	x1, [x19, #0x18]
00000000004dedf8	add	x25, x19, #0xc98
00000000004dedfc	add	x5, x19, #0x600
00000000004dee00	str	x1, [x19, #0xe88]
00000000004dee04	str	x19, [x19, #0xe90]
00000000004dee08	mov	x0, x24
00000000004dee0c	mov	x2, x25
00000000004dee10	mov	x3, x21
00000000004dee14	mov	x4, x23
00000000004dee18	bl	__ZN12ccRipplePool9ConstructERK10ccMoleculeRKNSt3__16vectorIhNS3_9allocatorIhEEEEPK5ccSetSC_SC_
00000000004dee1c	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004dee20	mov	w0, #0x128
00000000004dee24	bl	0x889298 ; symbol stub for: __Znwm
00000000004dee28	mov	x22, x0
00000000004dee2c	ldr	x1, [x19, #0x18]
00000000004dee30	ldrh	w7, [x19, #0xf0]
00000000004dee34	mov	x2, x21
00000000004dee38	mov	x3, x23
00000000004dee3c	mov	x4, x24
00000000004dee40	mov	x5, x20
00000000004dee44	mov	x6, x25
00000000004dee48	bl	__ZN20ccIterativePartitionC1ERK10ccMoleculePK5ccSetS5_R12ccRipplePoolR8ccOrbitsRKNSt3__16vectorIhNSA_9allocatorIhEEEEt
00000000004dee4c	str	x22, [x19, #0xd60]
00000000004dee50	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004dee54	ldr	w1, [x19, #0xda8]
00000000004dee58	sub	x0, x29, #0x98
00000000004dee5c	bl	__ZN5ccSetC1Ei
00000000004dee60	sub	x1, x29, #0x98
00000000004dee64	mov	x0, x19
00000000004dee68	mov	w2, #0x0
00000000004dee6c	mov	w3, #0x1
00000000004dee70	bl	__ZN10ccSymm_Imp13Sym_PartitionER5ccSetbN20ccIterativePartition8PassTypeE
00000000004dee74	add	x21, x19, #0x6b0
00000000004dee78	mov	x0, x21
00000000004dee7c	mov	x1, x20
00000000004dee80	bl	__ZN8ccOrbitsaSERKS_
00000000004dee84	mov	x0, x19
00000000004dee88	bl	__ZN10ccSymm_Imp20AddDbStereoToRipplesEv
00000000004dee8c	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004dee90	ldr	w1, [x19, #0xdac]
00000000004dee94	add	x0, sp, #0x70
00000000004dee98	bl	__ZN5ccSetC1Ei
00000000004dee9c	add	x1, sp, #0x70
00000000004deea0	mov	x0, x19
00000000004deea4	bl	__ZN10ccSymm_Imp17EliminateEitherDbER5ccSet
00000000004deea8	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004deeac	stp	xzr, xzr, [sp, #0x58]
00000000004deeb0	str	xzr, [sp, #0x68]
00000000004deeb4	mov	x0, x19
00000000004deeb8	bl	__ZNK10ccSymm_Imp18GetTautomericBondsEv
00000000004deebc	mov	x1, x0
00000000004deec0	add	x0, x19, #0xb48
00000000004deec4	mov	x8, sp
00000000004deec8	bl	__ZNK5ccSetmiERKS_
00000000004deecc	mov	x1, sp
00000000004deed0	add	x3, sp, #0x70
00000000004deed4	add	x4, sp, #0x58
00000000004deed8	mov	x0, x19
00000000004deedc	mov	w2, #-0x1
00000000004deee0	bl	__ZNK10ccSymm_Imp27MakeForcedDistinct_EitherDbERK5ccSetiS2_RNSt3__16vectorIiNS3_9allocatorIiEEEE
00000000004deee4	mov	x0, sp
00000000004deee8	bl	__ZN5ccSetD1Ev
00000000004deeec	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004deef0	mov	x0, x19
00000000004deef4	bl	__ZN10ccSymm_Imp22IdentifyNonStereoAtomsEv
00000000004deef8	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004deefc	add	x1, sp, #0x58
00000000004def00	mov	x0, x19
00000000004def04	bl	__ZN10ccSymm_Imp19IdentifyNonStereoDbERKNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000004def08	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004def0c	ldr	w8, [x19, #0xa38]
00000000004def10	cmn	w8, #0x1
00000000004def14	b.ne	0x4def24
00000000004def18	ldr	w8, [x19, #0xc48]
00000000004def1c	cmn	w8, #0x1
00000000004def20	b.eq	0x4def60
00000000004def24	mov	x0, x20
00000000004def28	mov	x1, x21
00000000004def2c	bl	__ZN8ccOrbitsaSERKS_
00000000004def30	add	x1, sp, #0x58
00000000004def34	mov	x0, x20
00000000004def38	bl	__ZN8ccOrbits13ForceDistinctERKNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000004def3c	add	x1, x19, #0xbf8
00000000004def40	mov	x0, x19
00000000004def44	mov	w2, #0x1
00000000004def48	mov	w3, #0x0
00000000004def4c	bl	__ZN10ccSymm_Imp13Sym_PartitionER5ccSetbN20ccIterativePartition8PassTypeE
00000000004def50	mov	x0, x21
00000000004def54	mov	x1, x20
00000000004def58	bl	__ZN8ccOrbitsaSERKS_
00000000004def5c	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004def60	mov	x0, x19
00000000004def64	bl	__ZN10ccSymm_Imp38SeparateFragmentsByMolecularPropertiesEv
00000000004def68	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004def6c	mov	x0, x19
00000000004def70	bl	__ZN10ccSymm_Imp14ComposeClassesEv
00000000004def74	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004def78	ldr	x0, [sp, #0x58]
00000000004def7c	cbz	x0, 0x4def88
00000000004def80	str	x0, [sp, #0x60]
00000000004def84	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004def88	add	x0, sp, #0x70
00000000004def8c	bl	__ZN5ccSetD1Ev
00000000004def90	sub	x0, x29, #0x98
00000000004def94	bl	__ZN5ccSetD1Ev
00000000004def98	ldp	x29, x30, [sp, #0x160]
00000000004def9c	ldp	x20, x19, [sp, #0x150]
00000000004defa0	ldp	x22, x21, [sp, #0x140]
00000000004defa4	ldp	x24, x23, [sp, #0x130]
00000000004defa8	ldp	x26, x25, [sp, #0x120]
00000000004defac	add	sp, sp, #0x170
00000000004defb0	ret
00000000004defb4	mov	x19, x0
00000000004defb8	mov	x0, sp
00000000004defbc	bl	__ZN5ccSetD1Ev
00000000004defc0	b	0x4deff8
00000000004defc4	b	0x4defec
00000000004defc8	mov	x19, x0
00000000004defcc	mov	x0, x22
00000000004defd0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004defd4	b	0x4df018
00000000004defd8	b	0x4defec
00000000004defdc	b	0x4deff4
00000000004defe0	mov	x19, x0
00000000004defe4	b	0x4df008
00000000004defe8	b	0x4defec
00000000004defec	mov	x19, x0
00000000004deff0	b	0x4df010
00000000004deff4	mov	x19, x0
00000000004deff8	ldr	x0, [sp, #0x58]
00000000004deffc	cbz	x0, 0x4df008
00000000004df000	str	x0, [sp, #0x60]
00000000004df004	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004df008	add	x0, sp, #0x70
00000000004df00c	bl	__ZN5ccSetD1Ev
00000000004df010	sub	x0, x29, #0x98
00000000004df014	bl	__ZN5ccSetD1Ev
00000000004df018	mov	x0, x19
00000000004df01c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::ExcludeIncapableStereocenters(ccSet&)`

- **符号原名**：`__ZN10ccSymm_Imp29ExcludeIncapableStereocentersER5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：214 行

```asm
00000000004e31e8	sub	sp, sp, #0x110
00000000004e31ec	stp	x28, x27, [sp, #0xb0]
00000000004e31f0	stp	x26, x25, [sp, #0xc0]
00000000004e31f4	stp	x24, x23, [sp, #0xd0]
00000000004e31f8	stp	x22, x21, [sp, #0xe0]
00000000004e31fc	stp	x20, x19, [sp, #0xf0]
00000000004e3200	stp	x29, x30, [sp, #0x100]
00000000004e3204	add	x29, sp, #0x100
00000000004e3208	mov	x20, x1
00000000004e320c	mov	x19, x0
00000000004e3210	mov	x0, x1
00000000004e3214	mov	w1, #-0x1
00000000004e3218	bl	__ZNK5ccSet7NextMemEi
00000000004e321c	cmn	w0, #0x1
00000000004e3220	b.eq	0x4e33b8
00000000004e3224	mov	x21, x0
00000000004e3228	add	x22, x19, #0x930
00000000004e322c	add	x23, x19, #0x20
00000000004e3230	mov	w26, #0x2
00000000004e3234	ldr	x0, [x19, #0xda0]
00000000004e3238	mov	x1, x21
00000000004e323c	bl	__ZNK17ccGraphicalStereo18GetTetModelForAtomEi
00000000004e3240	mov	x24, x0
00000000004e3244	ldrb	w8, [x19, #0x988]
00000000004e3248	cbnz	w8, 0x4e3284
00000000004e324c	add	x8, sp, #0x58
00000000004e3250	mov	x0, x24
00000000004e3254	bl	__ZNK17ccStereoModel_Tet8Alpha_ABEv
00000000004e3258	add	x1, sp, #0x58
00000000004e325c	mov	x0, x22
00000000004e3260	bl	__ZNK5ccSet8ContainsERKS_
00000000004e3264	mov	x25, x0
00000000004e3268	add	x0, sp, #0x58
00000000004e326c	bl	__ZN5ccSetD1Ev
00000000004e3270	tbnz	w25, #0x0, 0x4e3284
00000000004e3274	mov	x0, x20
00000000004e3278	mov	x1, x21
00000000004e327c	mov	w2, #0x0
00000000004e3280	bl	__ZN5ccSet6SetMemEib
00000000004e3284	tbnz	w21, #0x1f, 0x4e32b0
00000000004e3288	ldr	x9, [x19, #0xda0]
00000000004e328c	mov	w8, w21
00000000004e3290	ldp	x9, x10, [x9, #0x20]
00000000004e3294	sub	x10, x10, x9
00000000004e3298	cmp	x8, x10, asr #2
00000000004e329c	b.hs	0x4e32b0
00000000004e32a0	ldr	w8, [x9, x8, lsl #2]
00000000004e32a4	cmp	w8, #0x6
00000000004e32a8	cinc	w25, w26, ne
00000000004e32ac	b	0x4e32b4
00000000004e32b0	mov	w25, #0x3
00000000004e32b4	mov	x8, sp
00000000004e32b8	mov	x0, x24
00000000004e32bc	bl	__ZNK17ccStereoModel_Tet8Alpha_AAEv
00000000004e32c0	add	x8, sp, #0x58
00000000004e32c4	mov	x0, sp
00000000004e32c8	mov	x1, x23
00000000004e32cc	bl	__ZNK5ccSetanERKS_
00000000004e32d0	mov	x0, sp
00000000004e32d4	bl	__ZN5ccSetD1Ev
00000000004e32d8	ldr	w24, [sp, #0xac]
00000000004e32dc	tbz	w24, #0x1f, 0x4e32f0
00000000004e32e0	add	x0, sp, #0x58
00000000004e32e4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e32e8	mov	x24, x0
00000000004e32ec	str	w0, [sp, #0xac]
00000000004e32f0	ldr	x8, [x19, #0xd90]
00000000004e32f4	add	x1, x8, #0x810
00000000004e32f8	add	x0, sp, #0x58
00000000004e32fc	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000004e3300	sub	w8, w24, w0
00000000004e3304	cmp	w8, w25
00000000004e3308	b.ge	0x4e3398
00000000004e330c	ldr	x8, [x19, #0xd90]
00000000004e3310	add	x1, x8, #0x810
00000000004e3314	mov	x8, sp
00000000004e3318	add	x0, sp, #0x58
00000000004e331c	bl	__ZNK5ccSetanERKS_
00000000004e3320	mov	x0, sp
00000000004e3324	mov	w1, #-0x1
00000000004e3328	bl	__ZNK5ccSet7NextMemEi
00000000004e332c	mov	x24, x0
00000000004e3330	mov	w27, #0x0
00000000004e3334	cmn	w24, #0x1
00000000004e3338	b.eq	0x4e3360
00000000004e333c	ldr	x0, [x19, #0xd70]
00000000004e3340	mov	x1, x24
00000000004e3344	bl	__ZNK5ccAdj18IsExplicitHydrogenEi
00000000004e3348	add	w27, w27, w0
00000000004e334c	mov	x0, sp
00000000004e3350	mov	x1, x24
00000000004e3354	bl	__ZNK5ccSet7NextMemEi
00000000004e3358	mov	x24, x0
00000000004e335c	b	0x4e3334
00000000004e3360	ldr	w0, [sp, #0xac]
00000000004e3364	tbz	w0, #0x1f, 0x4e3374
00000000004e3368	add	x0, sp, #0x58
00000000004e336c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e3370	str	w0, [sp, #0xac]
00000000004e3374	sub	w8, w0, w27
00000000004e3378	cmp	w8, w25
00000000004e337c	b.ge	0x4e3390
00000000004e3380	mov	x0, x20
00000000004e3384	mov	x1, x21
00000000004e3388	mov	w2, #0x0
00000000004e338c	bl	__ZN5ccSet6SetMemEib
00000000004e3390	mov	x0, sp
00000000004e3394	bl	__ZN5ccSetD1Ev
00000000004e3398	add	x0, sp, #0x58
00000000004e339c	bl	__ZN5ccSetD1Ev
00000000004e33a0	mov	x0, x20
00000000004e33a4	mov	x1, x21
00000000004e33a8	bl	__ZNK5ccSet7NextMemEi
00000000004e33ac	mov	x21, x0
00000000004e33b0	cmn	w0, #0x1
00000000004e33b4	b.ne	0x4e3234
00000000004e33b8	ldr	x8, [x19, #0xd98]
00000000004e33bc	add	x1, x8, #0x468
00000000004e33c0	add	x8, sp, #0x58
00000000004e33c4	mov	x0, x20
00000000004e33c8	bl	__ZNK5ccSetanERKS_
00000000004e33cc	add	x0, sp, #0x58
00000000004e33d0	mov	w1, #-0x1
00000000004e33d4	bl	__ZNK5ccSet7NextMemEi
00000000004e33d8	mov	x20, x0
00000000004e33dc	cmn	w20, #0x1
00000000004e33e0	b.eq	0x4e34c0
00000000004e33e4	tbnz	w20, #0x1f, 0x4e3410
00000000004e33e8	ldr	x9, [x19, #0xda0]
00000000004e33ec	mov	w8, w20
00000000004e33f0	ldp	x9, x10, [x9, #0x20]
00000000004e33f4	sub	x10, x10, x9
00000000004e33f8	cmp	x8, x10, asr #2
00000000004e33fc	b.hs	0x4e3410
00000000004e3400	ldr	w8, [x9, x8, lsl #2]
00000000004e3404	sub	w8, w8, #0x3
00000000004e3408	cmp	w8, #0x3
00000000004e340c	b.lo	0x4e3440
00000000004e3410	ldr	x0, [x19, #0xd98]
00000000004e3414	mov	x1, x20
00000000004e3418	bl	__ZNK5ccSet5IsMemEi
00000000004e341c	tbnz	w0, #0x0, 0x4e3434
00000000004e3420	ldr	x8, [x19, #0xd98]
00000000004e3424	add	x0, x8, #0x58
00000000004e3428	mov	x1, x20
00000000004e342c	bl	__ZNK5ccSet5IsMemEi
00000000004e3430	tbz	w0, #0x0, 0x4e3454
00000000004e3434	mov	w8, #0x4
00000000004e3438	ldr	x9, [x19, #0xc50]
00000000004e343c	str	w8, [x9, w20, sxtw #2]
00000000004e3440	add	x0, sp, #0x58
00000000004e3444	mov	x1, x20
00000000004e3448	bl	__ZNK5ccSet7NextMemEi
00000000004e344c	mov	x20, x0
00000000004e3450	b	0x4e33dc
00000000004e3454	ldr	x0, [x19, #0xd98]
00000000004e3458	mov	x8, sp
00000000004e345c	bl	__ZNK10ccRingInfo11FusionAtomsEv
00000000004e3460	mov	x0, sp
00000000004e3464	mov	x1, x20
00000000004e3468	bl	__ZNK5ccSet5IsMemEi
00000000004e346c	mov	x21, x0
00000000004e3470	mov	x0, sp
00000000004e3474	bl	__ZN5ccSetD1Ev
00000000004e3478	tbnz	w21, #0x0, 0x4e3440
00000000004e347c	ldr	x0, [x19, #0xd98]
00000000004e3480	mov	x8, sp
00000000004e3484	mov	x1, x20
00000000004e3488	mov	w2, #0x1
00000000004e348c	bl	__ZNK10ccRingInfo13GetAtomsRingsEiNS_8RingTypeE
00000000004e3490	ldr	w21, [sp, #0x54]
00000000004e3494	tbz	w21, #0x1f, 0x4e34a8
00000000004e3498	mov	x0, sp
00000000004e349c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e34a0	mov	x21, x0
00000000004e34a4	str	w0, [sp, #0x54]
00000000004e34a8	mov	x0, sp
00000000004e34ac	bl	__ZN5ccSetD1Ev
00000000004e34b0	cmp	w21, #0x3
00000000004e34b4	b.lt	0x4e3440
00000000004e34b8	mov	w8, #0x3
00000000004e34bc	b	0x4e3438
00000000004e34c0	add	x0, sp, #0x58
00000000004e34c4	bl	__ZN5ccSetD1Ev
00000000004e34c8	ldp	x29, x30, [sp, #0x100]
00000000004e34cc	ldp	x20, x19, [sp, #0xf0]
00000000004e34d0	ldp	x22, x21, [sp, #0xe0]
00000000004e34d4	ldp	x24, x23, [sp, #0xd0]
00000000004e34d8	ldp	x26, x25, [sp, #0xc0]
00000000004e34dc	ldp	x28, x27, [sp, #0xb0]
00000000004e34e0	add	sp, sp, #0x110
00000000004e34e4	ret
00000000004e34e8	b	0x4e351c
00000000004e34ec	b	0x4e3524
00000000004e34f0	b	0x4e351c
00000000004e34f4	b	0x4e3524
00000000004e34f8	b	0x4e351c
00000000004e34fc	b	0x4e351c
00000000004e3500	b	0x4e351c
00000000004e3504	b	0x4e3524
00000000004e3508	mov	x19, x0
00000000004e350c	mov	x0, sp
00000000004e3510	b	0x4e3534
00000000004e3514	b	0x4e351c
00000000004e3518	b	0x4e351c
00000000004e351c	mov	x19, x0
00000000004e3520	b	0x4e3530
00000000004e3524	mov	x19, x0
00000000004e3528	mov	x0, sp
00000000004e352c	bl	__ZN5ccSetD1Ev
00000000004e3530	add	x0, sp, #0x58
00000000004e3534	bl	__ZN5ccSetD1Ev
00000000004e3538	mov	x0, x19
00000000004e353c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::TetCenter::MakeSubstituentsList()`

- **符号原名**：`__ZN10ccSymm_Imp9TetCenter20MakeSubstituentsListEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：213 行

```asm
00000000004e45d0	sub	sp, sp, #0xe0
00000000004e45d4	stp	x28, x27, [sp, #0x80]
00000000004e45d8	stp	x26, x25, [sp, #0x90]
00000000004e45dc	stp	x24, x23, [sp, #0xa0]
00000000004e45e0	stp	x22, x21, [sp, #0xb0]
00000000004e45e4	stp	x20, x19, [sp, #0xc0]
00000000004e45e8	stp	x29, x30, [sp, #0xd0]
00000000004e45ec	add	x29, sp, #0xd0
00000000004e45f0	mov	x19, x0
00000000004e45f4	ldr	x8, [x0, #0x38]
00000000004e45f8	ldr	x0, [x8, #0xda0]
00000000004e45fc	ldr	w1, [x19]
00000000004e4600	bl	__ZNK17ccGraphicalStereo24GetAtomsStereo_HighLevelEi
00000000004e4604	mov	x20, x0
00000000004e4608	ldr	x8, [x19, #0x38]
00000000004e460c	ldrb	w9, [x8, #0xec]
00000000004e4610	tbnz	w9, #0x6, 0x4e467c
00000000004e4614	ldr	x0, [x8, #0x18]
00000000004e4618	ldr	w1, [x19]
00000000004e461c	mov	w2, #0x0
00000000004e4620	mov	w3, #0x0
00000000004e4624	bl	__Z26ccGetRelativeStereoForAtomRK10ccMoleculei8TristateS2_
00000000004e4628	mov	w22, #0x0
00000000004e462c	sub	w8, w0, #0x3
00000000004e4630	cmp	w8, #0x1
00000000004e4634	b.hi	0x4e4760
00000000004e4638	mov	x21, x0
00000000004e463c	ldr	x8, [x19, #0x38]
00000000004e4640	ldr	x22, [x8, #0x18]
00000000004e4644	ldr	w1, [x19]
00000000004e4648	ldr	x8, [x22]
00000000004e464c	ldr	x8, [x8, #0x198]
00000000004e4650	mov	x0, x22
00000000004e4654	blr	x8
00000000004e4658	ldrsw	x23, [x19]
00000000004e465c	ldr	x8, [x19, #0x38]
00000000004e4660	ldr	x9, [x8, #0x590]
00000000004e4664	ldrsw	x9, [x9, x23, lsl #2]
00000000004e4668	cmn	w9, #0x1
00000000004e466c	b.eq	0x4e4684
00000000004e4670	ldr	x8, [x8, #0x560]
00000000004e4674	ldr	w25, [x8, x9, lsl #2]
00000000004e4678	b	0x4e4688
00000000004e467c	mov	w22, #0x0
00000000004e4680	b	0x4e4760
00000000004e4684	mov	w25, #-0x1
00000000004e4688	ldr	w26, [x0, #0x44]
00000000004e468c	ldr	x8, [x22]
00000000004e4690	ldr	x8, [x8, #0x130]
00000000004e4694	mov	x0, x22
00000000004e4698	blr	x8
00000000004e469c	cmp	w0, #0x1
00000000004e46a0	b.lt	0x4e4738
00000000004e46a4	mov	x24, #0x0
00000000004e46a8	ldr	x8, [x22]
00000000004e46ac	ldr	x8, [x8, #0x198]
00000000004e46b0	mov	x0, x22
00000000004e46b4	mov	x1, x24
00000000004e46b8	blr	x8
00000000004e46bc	ldr	w8, [x0, #0x44]
00000000004e46c0	cmp	w8, w26
00000000004e46c4	b.ne	0x4e471c
00000000004e46c8	mov	x0, x22
00000000004e46cc	mov	x1, x24
00000000004e46d0	mov	w2, #0x0
00000000004e46d4	mov	w3, #0x0
00000000004e46d8	bl	__Z26ccGetRelativeStereoForAtomRK10ccMoleculei8TristateS2_
00000000004e46dc	cmp	w0, w21
00000000004e46e0	b.ne	0x4e471c
00000000004e46e4	ldr	x8, [x19, #0x38]
00000000004e46e8	ldr	x9, [x8, #0x590]
00000000004e46ec	ldrsw	x9, [x9, x24, lsl #2]
00000000004e46f0	cmn	w9, #0x1
00000000004e46f4	b.eq	0x4e470c
00000000004e46f8	ldr	x8, [x8, #0x560]
00000000004e46fc	ldr	w8, [x8, x9, lsl #2]
00000000004e4700	cmp	w8, w25
00000000004e4704	b.lt	0x4e4714
00000000004e4708	b	0x4e471c
00000000004e470c	tbnz	w25, #0x1f, 0x4e471c
00000000004e4710	mov	w8, #-0x1
00000000004e4714	mov	x25, x8
00000000004e4718	mov	x23, x24
00000000004e471c	add	x24, x24, #0x1
00000000004e4720	ldr	x8, [x22]
00000000004e4724	ldr	x8, [x8, #0x130]
00000000004e4728	mov	x0, x22
00000000004e472c	blr	x8
00000000004e4730	cmp	x24, w0, sxtw
00000000004e4734	b.lt	0x4e46a8
00000000004e4738	ldr	x8, [x19, #0x38]
00000000004e473c	ldr	x0, [x8, #0xda0]
00000000004e4740	mov	x1, x23
00000000004e4744	bl	__ZNK17ccGraphicalStereo24GetAtomsStereo_HighLevelEi
00000000004e4748	cmp	w20, #0x1
00000000004e474c	mov	w8, #0x1
00000000004e4750	cinc	w9, w8, eq
00000000004e4754	cmp	w0, #0x2
00000000004e4758	csel	w22, w8, wzr, eq
00000000004e475c	csel	w20, w9, w20, eq
00000000004e4760	ldr	x8, [x19, #0x38]
00000000004e4764	ldr	w2, [x19]
00000000004e4768	tbnz	w2, #0x1f, 0x4e47c4
00000000004e476c	ldr	x9, [x8, #0xda0]
00000000004e4770	ldp	x9, x10, [x9, #0x20]
00000000004e4774	sub	x10, x10, x9
00000000004e4778	cmp	x2, x10, asr #2
00000000004e477c	b.hs	0x4e47c4
00000000004e4780	ldr	w26, [x9, x2, lsl #2]
00000000004e4784	and	w9, w26, #0xfffffffe
00000000004e4788	cmp	w9, #0x6
00000000004e478c	b.ne	0x4e47c8
00000000004e4790	ldr	x0, [x8, #0x18]
00000000004e4794	mov	x1, x2
00000000004e4798	mov	x2, x20
00000000004e479c	bl	__Z18GetTetModelForAtomRK10ccMoleculei12ccStereoCode
00000000004e47a0	ldur	q0, [x0, #0x8]
00000000004e47a4	stur	q0, [x19, #0x14]
00000000004e47a8	ldur	q0, [x0, #0x58]
00000000004e47ac	stur	q0, [x19, #0x24]
00000000004e47b0	ldr	w21, [x0, #0x20]
00000000004e47b4	ldr	x8, [x0]
00000000004e47b8	ldr	x8, [x8, #0x8]
00000000004e47bc	blr	x8
00000000004e47c0	b	0x4e47f4
00000000004e47c4	mov	w26, #0x0
00000000004e47c8	ldr	x1, [x8, #0x18]
00000000004e47cc	mov	x0, sp
00000000004e47d0	mov	x3, x20
00000000004e47d4	bl	__ZN12ccStereo_sp3C1ERK10ccMoleculei12ccStereoCode
00000000004e47d8	ldur	q0, [sp, #0x8]
00000000004e47dc	stur	q0, [x19, #0x14]
00000000004e47e0	ldur	q0, [sp, #0x58]
00000000004e47e4	stur	q0, [x19, #0x24]
00000000004e47e8	ldr	w21, [sp, #0x20]
00000000004e47ec	mov	x0, sp
00000000004e47f0	bl	__ZN17ccStereoModel_TetD2Ev
00000000004e47f4	mov	x24, #0x0
00000000004e47f8	ldur	q0, [x19, #0x14]
00000000004e47fc	add	x23, x19, #0x4
00000000004e4800	add	x25, x19, #0x14
00000000004e4804	stur	q0, [x19, #0x4]
00000000004e4808	str	wzr, [x19, #0x40]
00000000004e480c	sub	w26, w26, #0x8
00000000004e4810	mov	w27, #-0x1
00000000004e4814	add	x8, x19, x24, lsl #2
00000000004e4818	ldr	w20, [x8, #0x14]
00000000004e481c	cmn	w20, #0x1
00000000004e4820	b.eq	0x4e48dc
00000000004e4824	ldr	x8, [x19, #0x38]
00000000004e4828	add	x0, x8, #0x20
00000000004e482c	mov	x1, x20
00000000004e4830	bl	__ZNK5ccSet5IsMemEi
00000000004e4834	tbz	w0, #0x0, 0x4e4848
00000000004e4838	ldr	w8, [x19, #0x40]
00000000004e483c	add	w8, w8, #0x1
00000000004e4840	str	w8, [x19, #0x40]
00000000004e4844	b	0x4e48dc
00000000004e4848	mov	x8, #0x0
00000000004e484c	ldr	w9, [x23, x8]
00000000004e4850	cmp	w9, w20
00000000004e4854	b.eq	0x4e486c
00000000004e4858	add	x8, x8, #0x4
00000000004e485c	cmp	x8, #0x10
00000000004e4860	b.ne	0x4e484c
00000000004e4864	mov	x8, x25
00000000004e4868	b	0x4e4870
00000000004e486c	add	x8, x23, x8
00000000004e4870	sub	x8, x8, x23
00000000004e4874	lsr	x9, x8, #2
00000000004e4878	cmp	w9, #0x4
00000000004e487c	b.eq	0x4e48dc
00000000004e4880	asr	x8, x8, #2
00000000004e4884	str	w27, [x23, x8, lsl #2]
00000000004e4888	cmn	w26, #0x3
00000000004e488c	b.hi	0x4e489c
00000000004e4890	cmp	w9, #0x2
00000000004e4894	b.le	0x4e48c4
00000000004e4898	b	0x4e48dc
00000000004e489c	cmp	w9, #0x2
00000000004e48a0	b.eq	0x4e48c4
00000000004e48a4	cbnz	w9, 0x4e48dc
00000000004e48a8	ldr	w9, [x19, #0x8]
00000000004e48ac	str	w9, [x23, x8, lsl #2]
00000000004e48b0	str	w27, [x19, #0x8]
00000000004e48b4	ldur	d0, [x19, #0xc]
00000000004e48b8	rev64.2s	v0, v0
00000000004e48bc	stur	d0, [x19, #0xc]
00000000004e48c0	b	0x4e48dc
00000000004e48c4	ldr	w9, [x19, #0x10]
00000000004e48c8	str	w9, [x23, x8, lsl #2]
00000000004e48cc	str	w27, [x19, #0x10]
00000000004e48d0	ldur	d0, [x19, #0x4]
00000000004e48d4	rev64.2s	v0, v0
00000000004e48d8	stur	d0, [x19, #0x4]
00000000004e48dc	add	x24, x24, #0x1
00000000004e48e0	cmp	x24, #0x4
00000000004e48e4	b.ne	0x4e4814
00000000004e48e8	cmp	w21, #0x2
00000000004e48ec	cset	w8, eq
00000000004e48f0	cmp	w22, w8
00000000004e48f4	b.eq	0x4e4904
00000000004e48f8	ldr	d0, [x23]
00000000004e48fc	rev64.2s	v0, v0
00000000004e4900	str	d0, [x23]
00000000004e4904	ldp	x29, x30, [sp, #0xd0]
00000000004e4908	ldp	x20, x19, [sp, #0xc0]
00000000004e490c	ldp	x22, x21, [sp, #0xb0]
00000000004e4910	ldp	x24, x23, [sp, #0xa0]
00000000004e4914	ldp	x26, x25, [sp, #0x90]
00000000004e4918	ldp	x28, x27, [sp, #0x80]
00000000004e491c	add	sp, sp, #0xe0
00000000004e4920	ret
```

### `ccSymm_Imp::CanonicalizeBySymmetry(ccOrbits&)`

- **符号原名**：`__ZN10ccSymm_Imp22CanonicalizeBySymmetryER8ccOrbits`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：197 行

```asm
00000000004ddbd8	stp	x28, x27, [sp, #-0x60]!
00000000004ddbdc	stp	x26, x25, [sp, #0x10]
00000000004ddbe0	stp	x24, x23, [sp, #0x20]
00000000004ddbe4	stp	x22, x21, [sp, #0x30]
00000000004ddbe8	stp	x20, x19, [sp, #0x40]
00000000004ddbec	stp	x29, x30, [sp, #0x50]
00000000004ddbf0	add	x29, sp, #0x50
00000000004ddbf4	sub	sp, sp, #0x340
00000000004ddbf8	ldr	x8, [x0, #0xd60]
00000000004ddbfc	cbz	x8, 0x4dde64
00000000004ddc00	mov	x20, x1
00000000004ddc04	mov	x19, x0
00000000004ddc08	add	x21, x0, #0x488
00000000004ddc0c	str	x21, [sp, #0x108]
00000000004ddc10	add	x8, sp, #0x108
00000000004ddc14	add	x0, x8, #0x8
00000000004ddc18	mov	x1, x21
00000000004ddc1c	bl	__ZN8ccOrbitsC2ERKS_
00000000004ddc20	mov	w8, #0x1
00000000004ddc24	strb	w8, [sp, #0x338]
00000000004ddc28	ldr	x0, [x19, #0xd70]
00000000004ddc2c	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004ddc30	ldr	w8, [x0, #0x48]
00000000004ddc34	cmp	w8, #0x2
00000000004ddc38	b.lt	0x4ddd28
00000000004ddc3c	ldr	w8, [x19, #0x5a8]
00000000004ddc40	cmp	w8, #0x1
00000000004ddc44	b.lt	0x4ddd28
00000000004ddc48	mov	x24, #0x0
00000000004ddc4c	add	x22, x19, #0x20
00000000004ddc50	mov	w25, #0x58
00000000004ddc54	ldr	x8, [x19, #0x578]
00000000004ddc58	ldrsw	x8, [x8, x24, lsl #2]
00000000004ddc5c	ldr	x9, [x19, #0x548]
00000000004ddc60	smaddl	x23, w8, w25, x9
00000000004ddc64	mov	x26, x23
00000000004ddc68	ldr	w0, [x26, #0x54]!
00000000004ddc6c	tbz	w0, #0x1f, 0x4ddc7c
00000000004ddc70	mov	x0, x23
00000000004ddc74	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004ddc78	str	w0, [x26]
00000000004ddc7c	cmp	w0, #0x2
00000000004ddc80	b.lt	0x4ddd18
00000000004ddc84	add	x0, sp, #0xb0
00000000004ddc88	mov	x1, x23
00000000004ddc8c	bl	__ZN5ccSetC1ERKS_
00000000004ddc90	ldr	w8, [sp, #0x100]
00000000004ddc94	cmn	w8, #0x1
00000000004ddc98	b.eq	0x4ddd10
00000000004ddc9c	ldr	x23, [x19, #0xd70]
00000000004ddca0	add	x0, sp, #0xb0
00000000004ddca4	mov	w1, #-0x1
00000000004ddca8	bl	__ZNK5ccSet7NextMemEi
00000000004ddcac	mov	x1, x0
00000000004ddcb0	mov	x0, x23
00000000004ddcb4	bl	__ZNK5ccAdj19GetAtomsInAtomsFragEi
00000000004ddcb8	mov	x1, x0
00000000004ddcbc	add	x0, sp, #0x58
00000000004ddcc0	bl	__ZN5ccSetC1ERKS_
00000000004ddcc4	mov	x8, sp
00000000004ddcc8	add	x0, sp, #0x58
00000000004ddccc	mov	x1, x22
00000000004ddcd0	bl	__ZNK5ccSetanERKS_
00000000004ddcd4	mov	x0, sp
00000000004ddcd8	add	x1, sp, #0xb0
00000000004ddcdc	bl	__ZNK5ccSet8ContainsERKS_
00000000004ddce0	tbnz	w0, #0x0, 0x4ddcf0
00000000004ddce4	mov	x1, sp
00000000004ddce8	mov	x0, x21
00000000004ddcec	bl	__ZN8ccOrbits12LiftFragmentERK5ccSet
00000000004ddcf0	add	x0, sp, #0xb0
00000000004ddcf4	mov	x1, sp
00000000004ddcf8	bl	__ZN5ccSetmIERKS_
00000000004ddcfc	mov	x0, sp
00000000004ddd00	bl	__ZN5ccSetD1Ev
00000000004ddd04	add	x0, sp, #0x58
00000000004ddd08	bl	__ZN5ccSetD1Ev
00000000004ddd0c	b	0x4ddc90
00000000004ddd10	add	x0, sp, #0xb0
00000000004ddd14	bl	__ZN5ccSetD1Ev
00000000004ddd18	add	x24, x24, #0x1
00000000004ddd1c	ldrsw	x8, [x19, #0x5a8]
00000000004ddd20	cmp	x24, x8
00000000004ddd24	b.lt	0x4ddc54
00000000004ddd28	add	x1, x19, #0xbf8
00000000004ddd2c	add	x0, sp, #0xb0
00000000004ddd30	bl	__ZN5ccSetC1ERKS_
00000000004ddd34	ldr	w8, [x19, #0x5a8]
00000000004ddd38	ldr	w9, [x19, #0xd0]
00000000004ddd3c	cmp	w8, w9
00000000004ddd40	b.ge	0x4dde3c
00000000004ddd44	mov	w25, #0x58
00000000004ddd48	ldr	w26, [x19, #0x5a8]
00000000004ddd4c	ldr	w8, [x19, #0xd0]
00000000004ddd50	cmp	w26, w8
00000000004ddd54	b.ge	0x4dde3c
00000000004ddd58	cmp	w26, #0x1
00000000004ddd5c	b.lt	0x4dddd8
00000000004ddd60	mov	w22, #0x0
00000000004ddd64	mov	w23, #-0x1
00000000004ddd68	sub	x26, x26, #0x1
00000000004ddd6c	ldr	x8, [x19, #0x578]
00000000004ddd70	ldrsw	x8, [x8, w26, uxtw #2]
00000000004ddd74	ldr	x9, [x19, #0x548]
00000000004ddd78	smaddl	x24, w8, w25, x9
00000000004ddd7c	mov	x27, x24
00000000004ddd80	ldr	w0, [x27, #0x54]!
00000000004ddd84	cmn	w23, #0x1
00000000004ddd88	b.eq	0x4ddda4
00000000004ddd8c	tbz	w0, #0x1f, 0x4ddd9c
00000000004ddd90	mov	x0, x24
00000000004ddd94	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004ddd98	str	w0, [x27]
00000000004ddd9c	cmp	w0, w23
00000000004ddda0	b.le	0x4dddc8
00000000004ddda4	tbnz	w0, #0x1f, 0x4dddb4
00000000004ddda8	mov	x22, x26
00000000004dddac	mov	x23, x0
00000000004dddb0	b	0x4dddc8
00000000004dddb4	mov	x0, x24
00000000004dddb8	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004dddbc	mov	x23, x0
00000000004dddc0	str	w0, [x27]
00000000004dddc4	mov	x22, x26
00000000004dddc8	add	x8, x26, #0x1
00000000004dddcc	cmp	x8, #0x1
00000000004dddd0	b.hi	0x4ddd68
00000000004dddd4	b	0x4ddddc
00000000004dddd8	mov	w22, #0x0
00000000004ddddc	ldr	x8, [x19, #0x578]
00000000004ddde0	ldrsw	x8, [x8, w22, sxtw #2]
00000000004ddde4	ldr	x9, [x19, #0x548]
00000000004ddde8	smaddl	x0, w8, w25, x9
00000000004dddec	mov	w1, #-0x1
00000000004dddf0	bl	__ZNK5ccSet7NextMemEi
00000000004dddf4	add	x8, sp, #0x58
00000000004dddf8	bl	__Z9ccMakeSeti
00000000004dddfc	add	x1, sp, #0x58
00000000004dde00	mov	x0, x21
00000000004dde04	mov	x2, x22
00000000004dde08	bl	__ZN8ccOrbits10SplitOrbitERK5ccSeti
00000000004dde0c	add	x0, sp, #0x58
00000000004dde10	bl	__ZN5ccSetD1Ev
00000000004dde14	ldr	w8, [x19, #0x5a8]
00000000004dde18	ldr	w9, [x19, #0xd0]
00000000004dde1c	cmp	w8, w9
00000000004dde20	b.ge	0x4dde3c
00000000004dde24	add	x1, sp, #0xb0
00000000004dde28	mov	x0, x19
00000000004dde2c	mov	w2, #0x1
00000000004dde30	mov	w3, #0x0
00000000004dde34	bl	__ZN10ccSymm_Imp13Sym_PartitionER5ccSetbN20ccIterativePartition8PassTypeE
00000000004dde38	b	0x4ddd48
00000000004dde3c	mov	x0, x20
00000000004dde40	mov	x1, x21
00000000004dde44	bl	__ZN8ccOrbitsaSERKS_
00000000004dde48	ldr	x0, [x19, #0xd60]
00000000004dde4c	cbz	x0, 0x4dde54
00000000004dde50	bl	__ZN20ccIterativePartition15FreeExtraMemoryEv
00000000004dde54	add	x0, sp, #0xb0
00000000004dde58	bl	__ZN5ccSetD1Ev
00000000004dde5c	add	x0, sp, #0x108
00000000004dde60	bl	__ZN2cs14SaveAndRestoreI8ccOrbitsED2Ev
00000000004dde64	add	sp, sp, #0x340
00000000004dde68	ldp	x29, x30, [sp, #0x50]
00000000004dde6c	ldp	x20, x19, [sp, #0x40]
00000000004dde70	ldp	x22, x21, [sp, #0x30]
00000000004dde74	ldp	x24, x23, [sp, #0x20]
00000000004dde78	ldp	x26, x25, [sp, #0x10]
00000000004dde7c	ldp	x28, x27, [sp], #0x60
00000000004dde80	ret
00000000004dde84	b	0x4dde94
00000000004dde88	b	0x4dde94
00000000004dde8c	b	0x4dded0
00000000004dde90	b	0x4dde94
00000000004dde94	mov	x19, x0
00000000004dde98	b	0x4ddedc
00000000004dde9c	b	0x4dded0
00000000004ddea0	b	0x4ddeb0
00000000004ddea4	b	0x4dded0
00000000004ddea8	b	0x4dded0
00000000004ddeac	b	0x4dded0
00000000004ddeb0	mov	x19, x0
00000000004ddeb4	b	0x4ddec4
00000000004ddeb8	mov	x19, x0
00000000004ddebc	mov	x0, sp
00000000004ddec0	bl	__ZN5ccSetD1Ev
00000000004ddec4	add	x0, sp, #0x58
00000000004ddec8	bl	__ZN5ccSetD1Ev
00000000004ddecc	b	0x4dded4
00000000004dded0	mov	x19, x0
00000000004dded4	add	x0, sp, #0xb0
00000000004dded8	bl	__ZN5ccSetD1Ev
00000000004ddedc	add	x0, sp, #0x108
00000000004ddee0	bl	__ZN2cs14SaveAndRestoreI8ccOrbitsED2Ev
00000000004ddee4	mov	x0, x19
00000000004ddee8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::IdentifyNonStereoDb(std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN10ccSymm_Imp19IdentifyNonStereoDbERKNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：186 行

```asm
00000000004e1c58	stp	x28, x27, [sp, #-0x60]!
00000000004e1c5c	stp	x26, x25, [sp, #0x10]
00000000004e1c60	stp	x24, x23, [sp, #0x20]
00000000004e1c64	stp	x22, x21, [sp, #0x30]
00000000004e1c68	stp	x20, x19, [sp, #0x40]
00000000004e1c6c	stp	x29, x30, [sp, #0x50]
00000000004e1c70	add	x29, sp, #0x50
00000000004e1c74	sub	sp, sp, #0x1e0
00000000004e1c78	mov	x19, x1
00000000004e1c7c	mov	x20, x0
00000000004e1c80	adrp	x8, 1219 ; 0x9a4000
00000000004e1c84	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004e1c88	ldr	x8, [x8]
00000000004e1c8c	stur	x8, [x29, #-0x60]
00000000004e1c90	add	x21, x0, #0xaf0
00000000004e1c94	add	x1, x0, #0xb48
00000000004e1c98	sub	x8, x29, #0xc8
00000000004e1c9c	mov	x0, x21
00000000004e1ca0	bl	__ZNK5ccSetmiERKS_
00000000004e1ca4	ldur	w8, [x29, #-0x78]
00000000004e1ca8	cmn	w8, #0x1
00000000004e1cac	b.eq	0x4e1e90
00000000004e1cb0	stp	xzr, xzr, [sp, #0x78]
00000000004e1cb4	str	xzr, [sp, #0x88]
00000000004e1cb8	ldr	x1, [x20, #0xdb0]
00000000004e1cbc	ldr	x2, [x20, #0xdb8]
00000000004e1cc0	sub	x8, x2, x1
00000000004e1cc4	asr	x3, x8, #6
00000000004e1cc8	add	x22, sp, #0x78
00000000004e1ccc	add	x0, sp, #0x78
00000000004e1cd0	bl	__ZNSt3__16vectorI18csVectorWithBufferIN12ccRipplePool6RippleELi5EENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
00000000004e1cd4	ldr	x8, [x20, #0xdc8]
00000000004e1cd8	str	x8, [sp, #0x90]
00000000004e1cdc	add	x0, x22, #0x20
00000000004e1ce0	add	x1, x20, #0xdd0
00000000004e1ce4	str	x0, [sp, #0x10]
00000000004e1ce8	bl	__ZN5ccSetC1ERKS_
00000000004e1cec	add	x8, sp, #0x78
00000000004e1cf0	add	x0, x8, #0x78
00000000004e1cf4	add	x1, x20, #0xe28
00000000004e1cf8	str	x0, [sp, #0x8]
00000000004e1cfc	bl	__ZN5ccSetC1ERKS_
00000000004e1d00	ldrb	w8, [x20, #0xe80]
00000000004e1d04	strb	w8, [sp, #0x148]
00000000004e1d08	add	x8, x20, #0xe88
00000000004e1d0c	ldr	w9, [x20, #0xe98]
00000000004e1d10	str	w9, [sp, #0x160]
00000000004e1d14	ldr	q0, [x8]
00000000004e1d18	add	x8, sp, #0x51
00000000004e1d1c	stur	q0, [x8, #0xff]
00000000004e1d20	sub	x0, x29, #0xc8
00000000004e1d24	mov	w1, #-0x1
00000000004e1d28	bl	__ZNK5ccSet7NextMemEi
00000000004e1d2c	mov	x24, x0
00000000004e1d30	add	x25, x20, #0xdb0
00000000004e1d34	add	x26, x20, #0x6b0
00000000004e1d38	add	x27, x20, #0xa40
00000000004e1d3c	add	x28, x20, #0xbf8
00000000004e1d40	add	x22, x20, #0x488
00000000004e1d44	add	x23, x20, #0x218
00000000004e1d48	cmn	w24, #0x1
00000000004e1d4c	b.eq	0x4e1e70
00000000004e1d50	add	x4, sp, #0x75
00000000004e1d54	add	x5, sp, #0x77
00000000004e1d58	sub	x6, x29, #0x68
00000000004e1d5c	sub	x7, x29, #0x70
00000000004e1d60	mov	x0, x20
00000000004e1d64	mov	x1, x24
00000000004e1d68	mov	x2, x26
00000000004e1d6c	mov	w3, #0x0
00000000004e1d70	bl	__ZN10ccSymm_Imp20PerceiveSymmetryOfDbEiRK8ccOrbitsbPbRbPiS5_
00000000004e1d74	ldrb	w8, [sp, #0x75]
00000000004e1d78	ldrb	w9, [sp, #0x76]
00000000004e1d7c	and	w9, w9, #0x1
00000000004e1d80	cmp	w8, #0x0
00000000004e1d84	ccmp	w9, #0x0, #0x0, eq
00000000004e1d88	b.eq	0x4e1e5c
00000000004e1d8c	mov	x0, x27
00000000004e1d90	mov	x1, x24
00000000004e1d94	bl	__ZNK5ccSet5IsMemEi
00000000004e1d98	cbz	w0, 0x4e1da8
00000000004e1d9c	mov	x0, x20
00000000004e1da0	mov	x1, x24
00000000004e1da4	bl	__ZN10ccSymm_Imp25RemoveDbStereoFromRipplesEi
00000000004e1da8	add	x0, sp, #0x18
00000000004e1dac	mov	x1, x28
00000000004e1db0	bl	__ZN5ccSetC1ERKS_
00000000004e1db4	mov	x0, x22
00000000004e1db8	mov	x1, x26
00000000004e1dbc	bl	__ZN8ccOrbitsaSERKS_
00000000004e1dc0	mov	x0, x22
00000000004e1dc4	mov	x1, x19
00000000004e1dc8	bl	__ZN8ccOrbits13ForceDistinctERKNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000004e1dcc	add	x1, sp, #0x18
00000000004e1dd0	mov	x0, x20
00000000004e1dd4	mov	w2, #0x0
00000000004e1dd8	mov	w3, #0x0
00000000004e1ddc	bl	__ZN10ccSymm_Imp13Sym_PartitionER5ccSetbN20ccIterativePartition8PassTypeE
00000000004e1de0	add	x1, sp, #0x78
00000000004e1de4	mov	x0, x25
00000000004e1de8	bl	__ZN12ccRipplePoolaSERKS_
00000000004e1dec	ldr	w8, [sp, #0x160]
00000000004e1df0	str	w8, [x20, #0xe98]
00000000004e1df4	ldp	x8, x9, [sp, #0x150]
00000000004e1df8	str	x8, [x20, #0xe88]
00000000004e1dfc	str	x9, [x20, #0xe90]
00000000004e1e00	add	x4, sp, #0x75
00000000004e1e04	add	x5, sp, #0x77
00000000004e1e08	sub	x6, x29, #0x68
00000000004e1e0c	sub	x7, x29, #0x70
00000000004e1e10	mov	x0, x20
00000000004e1e14	mov	x1, x24
00000000004e1e18	mov	x2, x22
00000000004e1e1c	mov	w3, #0x0
00000000004e1e20	bl	__ZN10ccSymm_Imp20PerceiveSymmetryOfDbEiRK8ccOrbitsbPbRbPiS5_
00000000004e1e24	ldrb	w8, [sp, #0x75]
00000000004e1e28	ldrb	w9, [sp, #0x76]
00000000004e1e2c	orr	w8, w8, w9
00000000004e1e30	cbz	w8, 0x4e1e54
00000000004e1e34	mov	x0, x21
00000000004e1e38	mov	x1, x24
00000000004e1e3c	mov	w2, #0x0
00000000004e1e40	bl	__ZN5ccSet6SetMemEib
00000000004e1e44	mov	x0, x23
00000000004e1e48	mov	x1, x24
00000000004e1e4c	mov	w2, #0x1
00000000004e1e50	bl	__ZN5ccSet6SetMemEib
00000000004e1e54	add	x0, sp, #0x18
00000000004e1e58	bl	__ZN5ccSetD1Ev
00000000004e1e5c	sub	x0, x29, #0xc8
00000000004e1e60	mov	x1, x24
00000000004e1e64	bl	__ZNK5ccSet7NextMemEi
00000000004e1e68	mov	x24, x0
00000000004e1e6c	b	0x4e1d48
00000000004e1e70	ldr	x0, [sp, #0x8]
00000000004e1e74	bl	__ZN5ccSetD1Ev
00000000004e1e78	ldr	x0, [sp, #0x10]
00000000004e1e7c	bl	__ZN5ccSetD1Ev
00000000004e1e80	add	x8, sp, #0x78
00000000004e1e84	str	x8, [sp, #0x18]
00000000004e1e88	add	x0, sp, #0x18
00000000004e1e8c	bl	__ZNSt3__16vectorI18csVectorWithBufferIN12ccRipplePool6RippleELi5EENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004e1e90	sub	x0, x29, #0xc8
00000000004e1e94	bl	__ZN5ccSetD1Ev
00000000004e1e98	ldur	x8, [x29, #-0x60]
00000000004e1e9c	adrp	x9, 1219 ; 0x9a4000
00000000004e1ea0	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004e1ea4	ldr	x9, [x9]
00000000004e1ea8	cmp	x9, x8
00000000004e1eac	b.ne	0x4e1ed0
00000000004e1eb0	add	sp, sp, #0x1e0
00000000004e1eb4	ldp	x29, x30, [sp, #0x50]
00000000004e1eb8	ldp	x20, x19, [sp, #0x40]
00000000004e1ebc	ldp	x22, x21, [sp, #0x30]
00000000004e1ec0	ldp	x24, x23, [sp, #0x20]
00000000004e1ec4	ldp	x26, x25, [sp, #0x10]
00000000004e1ec8	ldp	x28, x27, [sp], #0x60
00000000004e1ecc	ret
00000000004e1ed0	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000004e1ed4	b	0x4e1f14
00000000004e1ed8	mov	x19, x0
00000000004e1edc	ldr	x0, [sp, #0x10]
00000000004e1ee0	bl	__ZN5ccSetD1Ev
00000000004e1ee4	b	0x4e1eec
00000000004e1ee8	mov	x19, x0
00000000004e1eec	add	x8, sp, #0x78
00000000004e1ef0	str	x8, [sp, #0x18]
00000000004e1ef4	add	x0, sp, #0x18
00000000004e1ef8	bl	__ZNSt3__16vectorI18csVectorWithBufferIN12ccRipplePool6RippleELi5EENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004e1efc	b	0x4e1f30
00000000004e1f00	mov	x19, x0
00000000004e1f04	b	0x4e1f30
00000000004e1f08	b	0x4e1f14
00000000004e1f0c	b	0x4e1f14
00000000004e1f10	b	0x4e1f14
00000000004e1f14	mov	x19, x0
00000000004e1f18	b	0x4e1f28
00000000004e1f1c	mov	x19, x0
00000000004e1f20	add	x0, sp, #0x18
00000000004e1f24	bl	__ZN5ccSetD1Ev
00000000004e1f28	add	x0, sp, #0x78
00000000004e1f2c	bl	__ZN10ccSymm_Imp14RipplePool_SymD1Ev
00000000004e1f30	sub	x0, x29, #0xc8
00000000004e1f34	bl	__ZN5ccSetD1Ev
00000000004e1f38	mov	x0, x19
00000000004e1f3c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::Unmask_sp3(int)`

- **符号原名**：`__ZN10ccSymm_Imp10Unmask_sp3Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：185 行

```asm
00000000004e3be4	stp	x28, x27, [sp, #-0x60]!
00000000004e3be8	stp	x26, x25, [sp, #0x10]
00000000004e3bec	stp	x24, x23, [sp, #0x20]
00000000004e3bf0	stp	x22, x21, [sp, #0x30]
00000000004e3bf4	stp	x20, x19, [sp, #0x40]
00000000004e3bf8	stp	x29, x30, [sp, #0x50]
00000000004e3bfc	add	x29, sp, #0x50
00000000004e3c00	sub	sp, sp, #0x220
00000000004e3c04	mov	x20, x1
00000000004e3c08	mov	x19, x0
00000000004e3c0c	sub	x0, x29, #0xa0
00000000004e3c10	mov	x1, x19
00000000004e3c14	mov	x2, x20
00000000004e3c18	mov	w3, #0x1
00000000004e3c1c	bl	__ZN10ccSymm_Imp9TetCenterC2ERS_ib
00000000004e3c20	ldr	x8, [x19, #0xc50]
00000000004e3c24	ldr	w8, [x8, w20, sxtw #2]
00000000004e3c28	ldur	w9, [x29, #-0x5c]
00000000004e3c2c	cmp	w8, #0x4
00000000004e3c30	b.ne	0x4e3d84
00000000004e3c34	cmp	w9, #0x1
00000000004e3c38	b.lt	0x4e3d94
00000000004e3c3c	ldr	x8, [x19, #0xd80]
00000000004e3c40	add	x0, x8, #0x38
00000000004e3c44	mov	x1, x20
00000000004e3c48	bl	__ZNK10ccSetArrayixEi
00000000004e3c4c	add	x1, x19, #0x20
00000000004e3c50	sub	x8, x29, #0xf8
00000000004e3c54	bl	__ZNK5ccSetanERKS_
00000000004e3c58	stp	xzr, xzr, [sp, #0x160]
00000000004e3c5c	str	xzr, [sp, #0x170]
00000000004e3c60	sub	x0, x29, #0xf8
00000000004e3c64	add	x1, sp, #0x160
00000000004e3c68	bl	__Z13ccSetToVectorIiEvRK5ccSetRNSt3__16vectorIT_NS3_9allocatorIS5_EEEE
00000000004e3c6c	add	x0, sp, #0x108
00000000004e3c70	mov	w1, #-0x1
00000000004e3c74	bl	__ZN5ccSetC1Ei
00000000004e3c78	add	x0, sp, #0xb0
00000000004e3c7c	mov	w1, #-0x1
00000000004e3c80	bl	__ZN5ccSetC1Ei
00000000004e3c84	ldp	x21, x8, [sp, #0x160]
00000000004e3c88	cmp	x21, x8
00000000004e3c8c	b.eq	0x4e3d7c
00000000004e3c90	add	x20, x21, #0x8
00000000004e3c94	mov	w22, #-0x1
00000000004e3c98	add	x23, x21, #0x4
00000000004e3c9c	cmp	x23, x8
00000000004e3ca0	b.eq	0x4e3d6c
00000000004e3ca4	mov	w24, #0x0
00000000004e3ca8	mov	x25, x20
00000000004e3cac	add	x0, sp, #0x108
00000000004e3cb0	bl	__ZN5ccSet5clearEv
00000000004e3cb4	ldr	w1, [x21]
00000000004e3cb8	add	x0, sp, #0x108
00000000004e3cbc	mov	w2, #0x1
00000000004e3cc0	bl	__ZN5ccSet6SetMemEib
00000000004e3cc4	ldur	w1, [x25, #-0x4]
00000000004e3cc8	add	x0, sp, #0x108
00000000004e3ccc	mov	w2, #0x1
00000000004e3cd0	bl	__ZN5ccSet6SetMemEib
00000000004e3cd4	add	x8, sp, #0x58
00000000004e3cd8	sub	x0, x29, #0xf8
00000000004e3cdc	add	x1, sp, #0x108
00000000004e3ce0	bl	__ZNK5ccSetmiERKS_
00000000004e3ce4	add	x0, sp, #0xb0
00000000004e3ce8	add	x1, sp, #0x58
00000000004e3cec	bl	__ZN5ccSetaSERKS_
00000000004e3cf0	add	x0, sp, #0x58
00000000004e3cf4	bl	__ZN5ccSetD1Ev
00000000004e3cf8	ldr	x0, [x19, #0xd98]
00000000004e3cfc	add	x8, sp, #0x58
00000000004e3d00	add	x1, sp, #0x108
00000000004e3d04	mov	w2, #0x1
00000000004e3d08	mov	w3, #0x0
00000000004e3d0c	bl	__ZNK10ccRingInfo13GetAtomsRingsERK5ccSetNS_16FindRingAtomTypeENS_8RingTypeE
00000000004e3d10	ldr	x0, [x19, #0xd98]
00000000004e3d14	mov	x8, sp
00000000004e3d18	add	x1, sp, #0xb0
00000000004e3d1c	mov	w2, #0x1
00000000004e3d20	mov	w3, #0x0
00000000004e3d24	bl	__ZNK10ccRingInfo13GetAtomsRingsERK5ccSetNS_16FindRingAtomTypeENS_8RingTypeE
00000000004e3d28	ldr	w8, [sp, #0xa8]
00000000004e3d2c	cmn	w8, #0x1
00000000004e3d30	ldr	w8, [sp, #0x50]
00000000004e3d34	ccmp	w8, w22, #0x4, ne
00000000004e3d38	cset	w26, ne
00000000004e3d3c	orr	w24, w26, w24
00000000004e3d40	mov	x0, sp
00000000004e3d44	bl	__ZN5ccSetD1Ev
00000000004e3d48	add	x0, sp, #0x58
00000000004e3d4c	bl	__ZN5ccSetD1Ev
00000000004e3d50	ldr	x8, [sp, #0x168]
00000000004e3d54	tbnz	w26, #0x0, 0x4e3d68
00000000004e3d58	add	x9, x25, #0x4
00000000004e3d5c	cmp	x25, x8
00000000004e3d60	mov	x25, x9
00000000004e3d64	b.ne	0x4e3cac
00000000004e3d68	tbnz	w24, #0x0, 0x4e3d9c
00000000004e3d6c	add	x20, x20, #0x4
00000000004e3d70	mov	x21, x23
00000000004e3d74	cmp	x23, x8
00000000004e3d78	b.ne	0x4e3c98
00000000004e3d7c	mov	w19, #0x1
00000000004e3d80	b	0x4e3e10
00000000004e3d84	add	w9, w9, #0x1
00000000004e3d88	cmp	w9, w8
00000000004e3d8c	cset	w19, lt
00000000004e3d90	b	0x4e3e38
00000000004e3d94	mov	w19, #0x1
00000000004e3d98	b	0x4e3e38
00000000004e3d9c	add	x0, sp, #0x108
00000000004e3da0	mov	w1, #-0x1
00000000004e3da4	bl	__ZNK5ccSet7NextMemEi
00000000004e3da8	ldr	x8, [x19, #0x590]
00000000004e3dac	ldrsw	x8, [x8, w0, sxtw #2]
00000000004e3db0	ldr	x9, [x19, #0x560]
00000000004e3db4	ldr	w20, [x9, x8, lsl #2]
00000000004e3db8	add	x0, sp, #0x108
00000000004e3dbc	bl	__ZNK5ccSet7LastMemEv
00000000004e3dc0	ldr	x8, [x19, #0x590]
00000000004e3dc4	ldrsw	x8, [x8, w0, sxtw #2]
00000000004e3dc8	ldr	x9, [x19, #0x560]
00000000004e3dcc	ldr	w21, [x9, x8, lsl #2]
00000000004e3dd0	add	x0, sp, #0xb0
00000000004e3dd4	mov	w1, #-0x1
00000000004e3dd8	bl	__ZNK5ccSet7NextMemEi
00000000004e3ddc	ldr	x8, [x19, #0x590]
00000000004e3de0	ldrsw	x8, [x8, w0, sxtw #2]
00000000004e3de4	ldr	x9, [x19, #0x560]
00000000004e3de8	ldr	w22, [x9, x8, lsl #2]
00000000004e3dec	add	x0, sp, #0xb0
00000000004e3df0	bl	__ZNK5ccSet7LastMemEv
00000000004e3df4	ldr	x8, [x19, #0x590]
00000000004e3df8	ldrsw	x8, [x8, w0, sxtw #2]
00000000004e3dfc	cmp	w20, w21
00000000004e3e00	ldr	x9, [x19, #0x560]
00000000004e3e04	ldr	w8, [x9, x8, lsl #2]
00000000004e3e08	ccmp	w22, w8, #0x4, ne
00000000004e3e0c	cset	w19, ne
00000000004e3e10	add	x0, sp, #0xb0
00000000004e3e14	bl	__ZN5ccSetD1Ev
00000000004e3e18	add	x0, sp, #0x108
00000000004e3e1c	bl	__ZN5ccSetD1Ev
00000000004e3e20	ldr	x0, [sp, #0x160]
00000000004e3e24	cbz	x0, 0x4e3e30
00000000004e3e28	str	x0, [sp, #0x168]
00000000004e3e2c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e3e30	sub	x0, x29, #0xf8
00000000004e3e34	bl	__ZN5ccSetD1Ev
00000000004e3e38	eor	w0, w19, #0x1
00000000004e3e3c	add	sp, sp, #0x220
00000000004e3e40	ldp	x29, x30, [sp, #0x50]
00000000004e3e44	ldp	x20, x19, [sp, #0x40]
00000000004e3e48	ldp	x22, x21, [sp, #0x30]
00000000004e3e4c	ldp	x24, x23, [sp, #0x20]
00000000004e3e50	ldp	x26, x25, [sp, #0x10]
00000000004e3e54	ldp	x28, x27, [sp], #0x60
00000000004e3e58	ret
00000000004e3e5c	b	0x4e3e94
00000000004e3e60	b	0x4e3e94
00000000004e3e64	mov	x19, x0
00000000004e3e68	b	0x4e3ea0
00000000004e3e6c	b	0x4e3e70
00000000004e3e70	mov	x19, x0
00000000004e3e74	b	0x4e3ea8
00000000004e3e78	b	0x4e3e80
00000000004e3e7c	b	0x4e3e94
00000000004e3e80	mov	x19, x0
00000000004e3e84	add	x0, sp, #0x58
00000000004e3e88	bl	__ZN5ccSetD1Ev
00000000004e3e8c	b	0x4e3e98
00000000004e3e90	b	0x4e3e94
00000000004e3e94	mov	x19, x0
00000000004e3e98	add	x0, sp, #0xb0
00000000004e3e9c	bl	__ZN5ccSetD1Ev
00000000004e3ea0	add	x0, sp, #0x108
00000000004e3ea4	bl	__ZN5ccSetD1Ev
00000000004e3ea8	ldr	x0, [sp, #0x160]
00000000004e3eac	cbz	x0, 0x4e3eb8
00000000004e3eb0	str	x0, [sp, #0x168]
00000000004e3eb4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e3eb8	sub	x0, x29, #0xf8
00000000004e3ebc	bl	__ZN5ccSetD1Ev
00000000004e3ec0	mov	x0, x19
00000000004e3ec4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::RemoveDbStereoFromRipples(int)`

- **符号原名**：`__ZN10ccSymm_Imp25RemoveDbStereoFromRipplesEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：159 行

```asm
00000000004e3910	sub	sp, sp, #0x1d0
00000000004e3914	stp	x28, x27, [sp, #0x170]
00000000004e3918	stp	x26, x25, [sp, #0x180]
00000000004e391c	stp	x24, x23, [sp, #0x190]
00000000004e3920	stp	x22, x21, [sp, #0x1a0]
00000000004e3924	stp	x20, x19, [sp, #0x1b0]
00000000004e3928	stp	x29, x30, [sp, #0x1c0]
00000000004e392c	add	x29, sp, #0x1c0
00000000004e3930	mov	x19, x1
00000000004e3934	mov	x20, x0
00000000004e3938	adrp	x8, 1217 ; 0x9a4000
00000000004e393c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004e3940	ldr	x8, [x8]
00000000004e3944	stur	x8, [x29, #-0x60]
00000000004e3948	ldr	x21, [x0, #0x18]
00000000004e394c	ldr	x0, [x0, #0xda0]
00000000004e3950	bl	__ZNK17ccGraphicalStereo24GetBondsStereo_HighLevelEi
00000000004e3954	mov	x3, x0
00000000004e3958	add	x0, sp, #0x58
00000000004e395c	mov	x1, x21
00000000004e3960	mov	x2, x19
00000000004e3964	bl	__ZN12ccStereo_sp2C1ERK10ccMoleculei12ccStereoCode
00000000004e3968	mov	x21, #0x0
00000000004e396c	add	x22, sp, #0xb0
00000000004e3970	add	x0, x22, x21
00000000004e3974	mov	w1, #-0x1
00000000004e3978	bl	__ZN5ccSetC1Ei
00000000004e397c	add	x21, x21, #0x58
00000000004e3980	cmp	x21, #0xb0
00000000004e3984	b.ne	0x4e3970
00000000004e3988	mov	x22, #0x0
00000000004e398c	add	x21, x20, #0x20
00000000004e3990	add	x23, sp, #0x58
00000000004e3994	mov	w24, #0x58
00000000004e3998	add	x25, sp, #0xb0
00000000004e399c	add	x26, x23, x22, lsl #2
00000000004e39a0	ldr	w1, [x26, #0x8]
00000000004e39a4	cmn	w1, #0x1
00000000004e39a8	b.eq	0x4e39cc
00000000004e39ac	mov	x0, x21
00000000004e39b0	bl	__ZNK5ccSet5IsMemEi
00000000004e39b4	cbz	w0, 0x4e39cc
00000000004e39b8	ubfx	x8, x22, #1, #31
00000000004e39bc	smaddl	x0, w8, w24, x25
00000000004e39c0	ldr	w1, [x26, #0x8]
00000000004e39c4	mov	w2, #0x1
00000000004e39c8	bl	__ZN5ccSet6SetMemEib
00000000004e39cc	add	x22, x22, #0x1
00000000004e39d0	cmp	x22, #0x4
00000000004e39d4	b.ne	0x4e399c
00000000004e39d8	add	x8, sp, #0xb0
00000000004e39dc	add	x21, x8, #0x58
00000000004e39e0	mov	x8, sp
00000000004e39e4	add	x0, sp, #0xb0
00000000004e39e8	mov	x1, x21
00000000004e39ec	bl	__ZNK5ccSetanERKS_
00000000004e39f0	ldr	w8, [sp, #0x50]
00000000004e39f4	cmn	w8, #0x1
00000000004e39f8	b.eq	0x4e3a14
00000000004e39fc	add	x0, sp, #0xb0
00000000004e3a00	mov	x1, sp
00000000004e3a04	bl	__ZN5ccSetmIERKS_
00000000004e3a08	mov	x1, sp
00000000004e3a0c	mov	x0, x21
00000000004e3a10	bl	__ZN5ccSetmIERKS_
00000000004e3a14	mov	x24, #0x0
00000000004e3a18	add	x21, x20, #0xdb0
00000000004e3a1c	mov	w8, #0x1
00000000004e3a20	mov	w26, #0x58
00000000004e3a24	add	x27, sp, #0xb0
00000000004e3a28	mov	x28, x8
00000000004e3a2c	madd	x22, x24, x26, x27
00000000004e3a30	mov	x0, x22
00000000004e3a34	mov	w1, #-0x1
00000000004e3a38	bl	__ZNK5ccSet7NextMemEi
00000000004e3a3c	mov	x23, x0
00000000004e3a40	eor	x8, x24, #0x1
00000000004e3a44	madd	x24, x8, x26, x27
00000000004e3a48	cmn	w23, #0x1
00000000004e3a4c	b.eq	0x4e3aa0
00000000004e3a50	mov	x0, x24
00000000004e3a54	mov	w1, #-0x1
00000000004e3a58	bl	__ZNK5ccSet7NextMemEi
00000000004e3a5c	mov	x25, x0
00000000004e3a60	cmn	w25, #0x1
00000000004e3a64	b.eq	0x4e3a8c
00000000004e3a68	mov	x0, x21
00000000004e3a6c	mov	x1, x25
00000000004e3a70	mov	x2, x23
00000000004e3a74	bl	__ZN12ccRipplePool18RemoveRippleByAtomEii
00000000004e3a78	mov	x0, x24
00000000004e3a7c	mov	x1, x25
00000000004e3a80	bl	__ZNK5ccSet7NextMemEi
00000000004e3a84	mov	x25, x0
00000000004e3a88	b	0x4e3a60
00000000004e3a8c	mov	x0, x22
00000000004e3a90	mov	x1, x23
00000000004e3a94	bl	__ZNK5ccSet7NextMemEi
00000000004e3a98	mov	x23, x0
00000000004e3a9c	b	0x4e3a48
00000000004e3aa0	mov	w8, #0x0
00000000004e3aa4	mov	w24, #0x1
00000000004e3aa8	tbnz	w28, #0x0, 0x4e3a28
00000000004e3aac	str	w19, [x20, #0xe98]
00000000004e3ab0	mov	x0, sp
00000000004e3ab4	bl	__ZN5ccSetD1Ev
00000000004e3ab8	mov	w19, #0x58
00000000004e3abc	add	x20, sp, #0xb0
00000000004e3ac0	add	x0, x20, x19
00000000004e3ac4	bl	__ZN5ccSetD1Ev
00000000004e3ac8	sub	x19, x19, #0x58
00000000004e3acc	cmn	x19, #0x58
00000000004e3ad0	b.ne	0x4e3ac0
00000000004e3ad4	add	x0, sp, #0x58
00000000004e3ad8	bl	__ZN13ccStereo_BaseD2Ev
00000000004e3adc	ldur	x8, [x29, #-0x60]
00000000004e3ae0	adrp	x9, 1217 ; 0x9a4000
00000000004e3ae4	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004e3ae8	ldr	x9, [x9]
00000000004e3aec	cmp	x9, x8
00000000004e3af0	b.ne	0x4e3b14
00000000004e3af4	ldp	x29, x30, [sp, #0x1c0]
00000000004e3af8	ldp	x20, x19, [sp, #0x1b0]
00000000004e3afc	ldp	x22, x21, [sp, #0x1a0]
00000000004e3b00	ldp	x24, x23, [sp, #0x190]
00000000004e3b04	ldp	x26, x25, [sp, #0x180]
00000000004e3b08	ldp	x28, x27, [sp, #0x170]
00000000004e3b0c	add	sp, sp, #0x1d0
00000000004e3b10	ret
00000000004e3b14	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000004e3b18	b	0x4e3b20
00000000004e3b1c	b	0x4e3b54
00000000004e3b20	mov	x19, x0
00000000004e3b24	b	0x4e3b60
00000000004e3b28	b	0x4e3b54
00000000004e3b2c	mov	x19, x0
00000000004e3b30	cbz	x21, 0x4e3b7c
00000000004e3b34	add	x8, sp, #0xb0
00000000004e3b38	sub	x20, x8, #0x58
00000000004e3b3c	add	x0, x20, x21
00000000004e3b40	bl	__ZN5ccSetD1Ev
00000000004e3b44	subs	x21, x21, #0x58
00000000004e3b48	b.ne	0x4e3b3c
00000000004e3b4c	b	0x4e3b7c
00000000004e3b50	b	0x4e3b54
00000000004e3b54	mov	x19, x0
00000000004e3b58	mov	x0, sp
00000000004e3b5c	bl	__ZN5ccSetD1Ev
00000000004e3b60	mov	w20, #0x58
00000000004e3b64	add	x21, sp, #0xb0
00000000004e3b68	add	x0, x21, x20
00000000004e3b6c	bl	__ZN5ccSetD1Ev
00000000004e3b70	sub	x20, x20, #0x58
00000000004e3b74	cmn	x20, #0x58
00000000004e3b78	b.ne	0x4e3b68
00000000004e3b7c	add	x0, sp, #0x58
00000000004e3b80	bl	__ZN13ccStereo_BaseD2Ev
00000000004e3b84	mov	x0, x19
00000000004e3b88	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::PerceiveSymmetryOfDb(int, ccOrbits const&, bool, bool*, bool&, int*, int*)`

- **符号原名**：`__ZN10ccSymm_Imp20PerceiveSymmetryOfDbEiRK8ccOrbitsbPbRbPiS5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：158 行

```asm
00000000004e35a4	sub	sp, sp, #0xe0
00000000004e35a8	stp	x28, x27, [sp, #0x80]
00000000004e35ac	stp	x26, x25, [sp, #0x90]
00000000004e35b0	stp	x24, x23, [sp, #0xa0]
00000000004e35b4	stp	x22, x21, [sp, #0xb0]
00000000004e35b8	stp	x20, x19, [sp, #0xc0]
00000000004e35bc	stp	x29, x30, [sp, #0xd0]
00000000004e35c0	add	x29, sp, #0xd0
00000000004e35c4	mov	x22, x7
00000000004e35c8	mov	x21, x6
00000000004e35cc	str	x5, [sp, #0x8]
00000000004e35d0	mov	x24, x4
00000000004e35d4	str	w3, [sp, #0x14]
00000000004e35d8	str	x2, [sp, #0x20]
00000000004e35dc	mov	x26, x1
00000000004e35e0	mov	x20, x0
00000000004e35e4	movi.2d	v0, #0xffffffffffffffff
00000000004e35e8	str	d0, [x7]
00000000004e35ec	str	d0, [x6]
00000000004e35f0	ldr	x27, [x0, #0x18]
00000000004e35f4	ldr	x0, [x0, #0xda0]
00000000004e35f8	bl	__ZNK17ccGraphicalStereo24GetBondsStereo_HighLevelEi
00000000004e35fc	mov	x3, x0
00000000004e3600	add	x28, sp, #0x28
00000000004e3604	add	x0, sp, #0x28
00000000004e3608	mov	x1, x27
00000000004e360c	mov	x2, x26
00000000004e3610	bl	__ZN12ccStereo_sp2C1ERK10ccMoleculei12ccStereoCode
00000000004e3614	mov	x19, #0x0
00000000004e3618	str	x20, [sp, #0x18]
00000000004e361c	add	x26, x20, #0x20
00000000004e3620	mov	w9, #0x1
00000000004e3624	mov	x8, #0x0
00000000004e3628	mov	x23, x9
00000000004e362c	lsl	x25, x19, #1
00000000004e3630	mov	w9, #0x1
00000000004e3634	mov	x20, x9
00000000004e3638	orr	x8, x8, x25
00000000004e363c	add	x8, x28, x8, lsl #2
00000000004e3640	ldr	w27, [x8, #0x8]
00000000004e3644	cmn	w27, #0x1
00000000004e3648	b.eq	0x4e3664
00000000004e364c	mov	x0, x26
00000000004e3650	mov	x1, x27
00000000004e3654	bl	__ZNK5ccSet5IsMemEi
00000000004e3658	cbz	w0, 0x4e3664
00000000004e365c	tbz	w20, #0x0, 0x4e36ac
00000000004e3660	str	w27, [x21, x19, lsl #2]
00000000004e3664	mov	w9, #0x0
00000000004e3668	mov	w8, #0x1
00000000004e366c	tbnz	w20, #0x0, 0x4e3634
00000000004e3670	ldr	w27, [x22, x19, lsl #2]
00000000004e3674	cmn	w27, #0x1
00000000004e3678	b.ne	0x4e36b0
00000000004e367c	ldr	w8, [x21, x19, lsl #2]
00000000004e3680	cmn	w8, #0x1
00000000004e3684	b.ne	0x4e36e8
00000000004e3688	ldr	x8, [sp, #0x18]
00000000004e368c	ldr	x8, [x8, #0xd90]
00000000004e3690	add	x0, x8, #0x448
00000000004e3694	add	x20, x28, x19, lsl #2
00000000004e3698	ldr	w1, [x20, #0x48]!
00000000004e369c	bl	__ZNK5ccSet5IsMemEi
00000000004e36a0	tbz	w0, #0x0, 0x4e36fc
00000000004e36a4	mov	w8, #0x0
00000000004e36a8	b	0x4e36e0
00000000004e36ac	str	w27, [x22, x19, lsl #2]
00000000004e36b0	ldrsw	x8, [x21, x19, lsl #2]
00000000004e36b4	cmn	w8, #0x1
00000000004e36b8	b.eq	0x4e36e8
00000000004e36bc	ldr	x10, [sp, #0x20]
00000000004e36c0	ldr	x9, [x10, #0x108]
00000000004e36c4	ldrsw	x8, [x9, x8, lsl #2]
00000000004e36c8	ldr	x10, [x10, #0xd8]
00000000004e36cc	ldr	w8, [x10, x8, lsl #2]
00000000004e36d0	ldrsw	x9, [x9, w27, sxtw #2]
00000000004e36d4	ldr	w9, [x10, x9, lsl #2]
00000000004e36d8	cmp	w8, w9
00000000004e36dc	cset	w8, eq
00000000004e36e0	strb	w8, [x24, x19]
00000000004e36e4	b	0x4e36ec
00000000004e36e8	strb	wzr, [x24, x19]
00000000004e36ec	mov	w9, #0x0
00000000004e36f0	mov	w19, #0x1
00000000004e36f4	tbnz	w23, #0x0, 0x4e3624
00000000004e36f8	b	0x4e3718
00000000004e36fc	ldr	x8, [sp, #0x18]
00000000004e3700	ldr	x8, [x8, #0xd90]
00000000004e3704	add	x0, x8, #0x3f0
00000000004e3708	ldr	w1, [x20]
00000000004e370c	bl	__ZNK5ccSet5IsMemEi
00000000004e3710	eor	w8, w0, #0x1
00000000004e3714	b	0x4e36e0
00000000004e3718	ldr	w8, [sp, #0x14]
00000000004e371c	tbz	w8, #0x0, 0x4e37dc
00000000004e3720	ldr	x8, [sp, #0x8]
00000000004e3724	strb	wzr, [x8]
00000000004e3728	ldpsw	x9, x8, [x22]
00000000004e372c	cmn	x9, #0x1
00000000004e3730	cset	w10, ne
00000000004e3734	cmn	x8, #0x1
00000000004e3738	cset	w11, eq
00000000004e373c	cmp	w10, w11
00000000004e3740	b.eq	0x4e37dc
00000000004e3744	ldpsw	x11, x13, [x21]
00000000004e3748	cmn	w11, #0x1
00000000004e374c	b.eq	0x4e37a0
00000000004e3750	cmn	w13, #0x1
00000000004e3754	b.eq	0x4e37dc
00000000004e3758	ldr	x14, [sp, #0x20]
00000000004e375c	ldr	x10, [x14, #0x108]
00000000004e3760	ldrsw	x12, [x10, x11, lsl #2]
00000000004e3764	ldr	x11, [x14, #0xd8]
00000000004e3768	ldr	w12, [x11, x12, lsl #2]
00000000004e376c	ldrsw	x13, [x10, x13, lsl #2]
00000000004e3770	ldr	w13, [x11, x13, lsl #2]
00000000004e3774	cmn	w9, #0x1
00000000004e3778	b.eq	0x4e37ac
00000000004e377c	ldrsw	x9, [x10, x9, lsl #2]
00000000004e3780	ldr	w9, [x11, x9, lsl #2]
00000000004e3784	cmp	w12, w13
00000000004e3788	b.ne	0x4e37b8
00000000004e378c	ldrsw	x8, [x10, x8, lsl #2]
00000000004e3790	ldr	w8, [x11, x8, lsl #2]
00000000004e3794	cmp	w9, w8
00000000004e3798	b.eq	0x4e37d0
00000000004e379c	b	0x4e37dc
00000000004e37a0	cmn	w13, #0x1
00000000004e37a4	b.ne	0x4e37dc
00000000004e37a8	b	0x4e37d0
00000000004e37ac	cmp	w12, w13
00000000004e37b0	b.eq	0x4e37d0
00000000004e37b4	b	0x4e37dc
00000000004e37b8	cmp	w9, w13
00000000004e37bc	b.ne	0x4e37dc
00000000004e37c0	ldrsw	x8, [x10, x8, lsl #2]
00000000004e37c4	ldr	w8, [x11, x8, lsl #2]
00000000004e37c8	cmp	w12, w8
00000000004e37cc	b.ne	0x4e37dc
00000000004e37d0	mov	w8, #0x1
00000000004e37d4	ldr	x9, [sp, #0x8]
00000000004e37d8	strb	w8, [x9]
00000000004e37dc	add	x0, sp, #0x28
00000000004e37e0	bl	__ZN13ccStereo_BaseD2Ev
00000000004e37e4	ldp	x29, x30, [sp, #0xd0]
00000000004e37e8	ldp	x20, x19, [sp, #0xc0]
00000000004e37ec	ldp	x22, x21, [sp, #0xb0]
00000000004e37f0	ldp	x24, x23, [sp, #0xa0]
00000000004e37f4	ldp	x26, x25, [sp, #0x90]
00000000004e37f8	ldp	x28, x27, [sp, #0x80]
00000000004e37fc	add	sp, sp, #0xe0
00000000004e3800	ret
00000000004e3804	b	0x4e3808
00000000004e3808	mov	x19, x0
00000000004e380c	add	x0, sp, #0x28
00000000004e3810	bl	__ZN13ccStereo_BaseD2Ev
00000000004e3814	mov	x0, x19
00000000004e3818	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::TetCenter::ComposeEquivalencyGroups(ccSetArray&)`

- **符号原名**：`__ZN10ccSymm_Imp9TetCenter24ComposeEquivalencyGroupsER10ccSetArray`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：152 行

```asm
00000000004e5004	stp	x24, x23, [sp, #-0x40]!
00000000004e5008	stp	x22, x21, [sp, #0x10]
00000000004e500c	stp	x20, x19, [sp, #0x20]
00000000004e5010	stp	x29, x30, [sp, #0x30]
00000000004e5014	add	x29, sp, #0x30
00000000004e5018	mov	x20, x1
00000000004e501c	mov	x19, x0
00000000004e5020	ldr	x8, [x0, #0x38]
00000000004e5024	ldr	w2, [x8, #0x68]
00000000004e5028	mov	x0, x1
00000000004e502c	mov	w1, #0x0
00000000004e5030	mov	w3, #0x1
00000000004e5034	bl	__ZN10ccSetArray6ResizeEiib
00000000004e5038	ldr	w9, [x19]
00000000004e503c	tbnz	w9, #0x1f, 0x4e5128
00000000004e5040	ldr	x8, [x19, #0x38]
00000000004e5044	ldr	x10, [x8, #0xda0]
00000000004e5048	ldp	x10, x11, [x10, #0x20]
00000000004e504c	sub	x11, x11, x10
00000000004e5050	cmp	x9, x11, asr #2
00000000004e5054	b.hs	0x4e5128
00000000004e5058	ldr	w9, [x10, x9, lsl #2]
00000000004e505c	and	w9, w9, #0xfffffffe
00000000004e5060	cmp	w9, #0x6
00000000004e5064	b.ne	0x4e5128
00000000004e5068	ldpsw	x10, x9, [x19, #0x4]
00000000004e506c	cmn	w10, #0x1
00000000004e5070	b.eq	0x4e51f0
00000000004e5074	cmn	w9, #0x1
00000000004e5078	b.eq	0x4e50ec
00000000004e507c	ldr	x11, [x8, #0x590]
00000000004e5080	ldrsw	x10, [x11, x10, lsl #2]
00000000004e5084	ldr	x8, [x8, #0x560]
00000000004e5088	ldr	w10, [x8, x10, lsl #2]
00000000004e508c	ldrsw	x9, [x11, x9, lsl #2]
00000000004e5090	ldr	w8, [x8, x9, lsl #2]
00000000004e5094	cmp	w10, w8
00000000004e5098	b.ne	0x4e50ec
00000000004e509c	ldr	w8, [x20, #0x30]
00000000004e50a0	add	w1, w8, #0x1
00000000004e50a4	mov	x0, x20
00000000004e50a8	mov	w2, #-0x1
00000000004e50ac	mov	w3, #0x1
00000000004e50b0	bl	__ZN10ccSetArray6ResizeEiib
00000000004e50b4	ldr	w8, [x20, #0x30]
00000000004e50b8	sub	w1, w8, #0x1
00000000004e50bc	mov	x0, x20
00000000004e50c0	bl	__ZN10ccSetArrayixEi
00000000004e50c4	ldr	w1, [x19, #0x4]
00000000004e50c8	mov	w2, #0x1
00000000004e50cc	bl	__ZN5ccSet6SetMemEib
00000000004e50d0	ldr	w8, [x20, #0x30]
00000000004e50d4	sub	w1, w8, #0x1
00000000004e50d8	mov	x0, x20
00000000004e50dc	bl	__ZN10ccSetArrayixEi
00000000004e50e0	ldr	w1, [x19, #0x8]
00000000004e50e4	mov	w2, #0x1
00000000004e50e8	bl	__ZN5ccSet6SetMemEib
00000000004e50ec	ldpsw	x9, x8, [x19, #0xc]
00000000004e50f0	cmn	w9, #0x1
00000000004e50f4	b.eq	0x4e51fc
00000000004e50f8	cmn	w8, #0x1
00000000004e50fc	b.eq	0x4e51dc
00000000004e5100	ldr	x10, [x19, #0x38]
00000000004e5104	ldr	x11, [x10, #0x590]
00000000004e5108	ldrsw	x9, [x11, x9, lsl #2]
00000000004e510c	ldr	x10, [x10, #0x560]
00000000004e5110	ldr	w9, [x10, x9, lsl #2]
00000000004e5114	ldrsw	x8, [x11, x8, lsl #2]
00000000004e5118	ldr	w8, [x10, x8, lsl #2]
00000000004e511c	cmp	w9, w8
00000000004e5120	b.ne	0x4e51dc
00000000004e5124	b	0x4e5204
00000000004e5128	ldrsw	x9, [x19, #0x40]
00000000004e512c	add	x8, x19, x9, lsl #2
00000000004e5130	sub	x8, x8, #0x4
00000000004e5134	cmp	x19, x8
00000000004e5138	b.eq	0x4e51dc
00000000004e513c	mov	w8, #0x0
00000000004e5140	lsl	x9, x9, #2
00000000004e5144	sub	x21, x9, #0x4
00000000004e5148	add	x22, x19, #0x8
00000000004e514c	ldr	x9, [x19, #0x38]
00000000004e5150	ldpsw	x10, x12, [x22, #-0x4]
00000000004e5154	ldr	x11, [x9, #0x590]
00000000004e5158	ldrsw	x10, [x11, x10, lsl #2]
00000000004e515c	ldr	x9, [x9, #0x560]
00000000004e5160	ldr	w10, [x9, x10, lsl #2]
00000000004e5164	ldrsw	x11, [x11, x12, lsl #2]
00000000004e5168	ldr	w9, [x9, x11, lsl #2]
00000000004e516c	cmp	w10, w9
00000000004e5170	cset	w23, eq
00000000004e5174	b.ne	0x4e51cc
00000000004e5178	tbnz	w8, #0x0, 0x4e51b0
00000000004e517c	ldr	w8, [x20, #0x30]
00000000004e5180	add	w1, w8, #0x1
00000000004e5184	mov	x0, x20
00000000004e5188	mov	w2, #-0x1
00000000004e518c	mov	w3, #0x1
00000000004e5190	bl	__ZN10ccSetArray6ResizeEiib
00000000004e5194	ldr	w8, [x20, #0x30]
00000000004e5198	sub	w1, w8, #0x1
00000000004e519c	mov	x0, x20
00000000004e51a0	bl	__ZN10ccSetArrayixEi
00000000004e51a4	ldur	w1, [x22, #-0x4]
00000000004e51a8	mov	w2, #0x1
00000000004e51ac	bl	__ZN5ccSet6SetMemEib
00000000004e51b0	ldr	w8, [x20, #0x30]
00000000004e51b4	sub	w1, w8, #0x1
00000000004e51b8	mov	x0, x20
00000000004e51bc	bl	__ZN10ccSetArrayixEi
00000000004e51c0	ldr	w1, [x22]
00000000004e51c4	mov	w2, #0x1
00000000004e51c8	bl	__ZN5ccSet6SetMemEib
00000000004e51cc	add	x22, x22, #0x4
00000000004e51d0	mov	x8, x23
00000000004e51d4	subs	x21, x21, #0x4
00000000004e51d8	b.ne	0x4e514c
00000000004e51dc	ldp	x29, x30, [sp, #0x30]
00000000004e51e0	ldp	x20, x19, [sp, #0x20]
00000000004e51e4	ldp	x22, x21, [sp, #0x10]
00000000004e51e8	ldp	x24, x23, [sp], #0x40
00000000004e51ec	ret
00000000004e51f0	cmn	w9, #0x1
00000000004e51f4	b.ne	0x4e50ec
00000000004e51f8	b	0x4e509c
00000000004e51fc	cmn	w8, #0x1
00000000004e5200	b.ne	0x4e51dc
00000000004e5204	ldr	w8, [x20, #0x30]
00000000004e5208	add	w1, w8, #0x1
00000000004e520c	mov	x0, x20
00000000004e5210	mov	w2, #-0x1
00000000004e5214	mov	w3, #0x1
00000000004e5218	bl	__ZN10ccSetArray6ResizeEiib
00000000004e521c	ldr	w8, [x20, #0x30]
00000000004e5220	sub	w1, w8, #0x1
00000000004e5224	mov	x0, x20
00000000004e5228	bl	__ZN10ccSetArrayixEi
00000000004e522c	ldr	w1, [x19, #0xc]
00000000004e5230	mov	w2, #0x1
00000000004e5234	bl	__ZN5ccSet6SetMemEib
00000000004e5238	ldr	w8, [x20, #0x30]
00000000004e523c	sub	w1, w8, #0x1
00000000004e5240	mov	x0, x20
00000000004e5244	bl	__ZN10ccSetArrayixEi
00000000004e5248	ldr	w1, [x19, #0x10]
00000000004e524c	mov	w2, #0x1
00000000004e5250	ldp	x29, x30, [sp, #0x30]
00000000004e5254	ldp	x20, x19, [sp, #0x20]
00000000004e5258	ldp	x22, x21, [sp, #0x10]
00000000004e525c	ldp	x24, x23, [sp], #0x40
00000000004e5260	b	__ZN5ccSet6SetMemEib
```

### `ccSymm_Imp::Sym_Partition(ccSet&, bool, ccIterativePartition::PassType)`

- **符号原名**：`__ZN10ccSymm_Imp13Sym_PartitionER5ccSetbN20ccIterativePartition8PassTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：147 行

```asm
00000000004e07ec	sub	sp, sp, #0x150
00000000004e07f0	stp	x24, x23, [sp, #0x110]
00000000004e07f4	stp	x22, x21, [sp, #0x120]
00000000004e07f8	stp	x20, x19, [sp, #0x130]
00000000004e07fc	stp	x29, x30, [sp, #0x140]
00000000004e0800	add	x29, sp, #0x140
00000000004e0804	ldr	x8, [x0, #0xd60]
00000000004e0808	cbz	x8, 0x4e08b0
00000000004e080c	mov	x22, x3
00000000004e0810	mov	x21, x2
00000000004e0814	mov	x19, x1
00000000004e0818	mov	x20, x0
00000000004e081c	add	x23, x0, #0x488
00000000004e0820	sub	x0, x29, #0x88
00000000004e0824	mov	x1, x19
00000000004e0828	bl	__ZN5ccSetC1ERKS_
00000000004e082c	mov	x0, x20
00000000004e0830	mov	x1, x19
00000000004e0834	bl	__ZN10ccSymm_Imp16OrderTetrahedralER5ccSet
00000000004e0838	ldr	x0, [x20, #0xd60]
00000000004e083c	mov	x1, x22
00000000004e0840	bl	__ZN20ccIterativePartition19ExecuteToCompletionENS_8PassTypeE
00000000004e0844	tbz	w0, #0x0, 0x4e0860
00000000004e0848	mov	x0, x20
00000000004e084c	mov	x1, x19
00000000004e0850	bl	__ZN10ccSymm_Imp16OrderTetrahedralER5ccSet
00000000004e0854	cbz	w0, 0x4e0860
00000000004e0858	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004e085c	b	0x4e0838
00000000004e0860	ldr	x8, [x20, #0x18]
00000000004e0864	ldr	x0, [x8, #0x48]
00000000004e0868	cbz	x0, 0x4e0878
00000000004e086c	mov	w1, #0x0
00000000004e0870	bl	__ZN14csTimeout_Base9KeepGoingEb
00000000004e0874	tbz	w0, #0x0, 0x4e095c
00000000004e0878	ldr	w8, [x20, #0x5a8]
00000000004e087c	ldr	w9, [x20, #0xd0]
00000000004e0880	cmp	w8, w9
00000000004e0884	b.ge	0x4e08a4
00000000004e0888	mov	x0, x23
00000000004e088c	bl	__ZN8ccOrbits16SplitAColorGroupEv
00000000004e0890	cbz	w0, 0x4e08a4
00000000004e0894	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000004e0898	sub	x0, x29, #0x88
00000000004e089c	bl	__ZN5ccSetD1Ev
00000000004e08a0	b	0x4e0820
00000000004e08a4	tbz	w21, #0x0, 0x4e08c8
00000000004e08a8	sub	x0, x29, #0x88
00000000004e08ac	bl	__ZN5ccSetD1Ev
00000000004e08b0	ldp	x29, x30, [sp, #0x140]
00000000004e08b4	ldp	x20, x19, [sp, #0x130]
00000000004e08b8	ldp	x22, x21, [sp, #0x120]
00000000004e08bc	ldp	x24, x23, [sp, #0x110]
00000000004e08c0	add	sp, sp, #0x150
00000000004e08c4	ret
00000000004e08c8	add	x8, sp, #0x60
00000000004e08cc	sub	x0, x29, #0x88
00000000004e08d0	mov	x1, x19
00000000004e08d4	bl	__ZNK5ccSetmiERKS_
00000000004e08d8	add	x8, sp, #0x8
00000000004e08dc	sub	x0, x29, #0x88
00000000004e08e0	mov	x1, x19
00000000004e08e4	bl	__ZNK5ccSetmiERKS_
00000000004e08e8	add	x0, sp, #0x60
00000000004e08ec	mov	w1, #-0x1
00000000004e08f0	bl	__ZNK5ccSet7NextMemEi
00000000004e08f4	mov	x21, x0
00000000004e08f8	add	x0, sp, #0x8
00000000004e08fc	bl	__ZN5ccSetD1Ev
00000000004e0900	add	x0, sp, #0x60
00000000004e0904	bl	__ZN5ccSetD1Ev
00000000004e0908	cmn	w21, #0x1
00000000004e090c	b.eq	0x4e08a8
00000000004e0910	add	x0, sp, #0x60
00000000004e0914	mov	x1, x20
00000000004e0918	mov	x2, x21
00000000004e091c	mov	w3, #0x0
00000000004e0920	bl	__ZN10ccSymm_Imp9TetCenterC2ERS_ib
00000000004e0924	ldr	w8, [sp, #0xa0]
00000000004e0928	str	w8, [sp, #0xa4]
00000000004e092c	strb	wzr, [sp, #0xa8]
00000000004e0930	add	x0, sp, #0x60
00000000004e0934	bl	__ZN10ccSymm_Imp9TetCenter13CreateRipplesEv
00000000004e0938	add	x8, sp, #0x60
00000000004e093c	sub	x0, x29, #0x88
00000000004e0940	mov	x1, x19
00000000004e0944	bl	__ZNK5ccSetmiERKS_
00000000004e0948	add	x0, sp, #0x60
00000000004e094c	mov	x1, x21
00000000004e0950	bl	__ZNK5ccSet7NextMemEi
00000000004e0954	mov	x21, x0
00000000004e0958	b	0x4e0900
00000000004e095c	mov	w0, #0x10
00000000004e0960	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000004e0964	mov	x20, x0
00000000004e0968	adrp	x1, 1085 ; 0x91d000
00000000004e096c	add	x1, x1, #0xf98 ; literal pool for: "timeout"
00000000004e0970	add	x0, sp, #0x60
00000000004e0974	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004e0978	mov	w21, #0x1
00000000004e097c	add	x1, sp, #0x60
00000000004e0980	mov	x0, x20
00000000004e0984	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004e0988	adrp	x8, 1248 ; 0x9c0000
00000000004e098c	add	x8, x8, #0x120
00000000004e0990	add	x8, x8, #0x10
00000000004e0994	str	x8, [x20]
00000000004e0998	mov	w21, #0x0
00000000004e099c	adrp	x1, 1248 ; 0x9c0000
00000000004e09a0	add	x1, x1, #0xc8
00000000004e09a4	adrp	x2, -989 ; 0x103000
00000000004e09a8	add	x2, x2, #0xf40
00000000004e09ac	mov	x0, x20
00000000004e09b0	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000004e09b4	brk	#0x1
00000000004e09b8	mov	x19, x0
00000000004e09bc	add	x0, sp, #0x8
00000000004e09c0	bl	__ZN5ccSetD1Ev
00000000004e09c4	b	0x4e0a0c
00000000004e09c8	b	0x4e0a08
00000000004e09cc	b	0x4e0a24
00000000004e09d0	mov	x19, x0
00000000004e09d4	ldrsb	w8, [sp, #0x77]
00000000004e09d8	tbz	w8, #0x1f, 0x4e09ec
00000000004e09dc	ldr	x0, [sp, #0x60]
00000000004e09e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e09e4	tbnz	w21, #0x0, 0x4e09f8
00000000004e09e8	b	0x4e0a28
00000000004e09ec	cbnz	w21, 0x4e09f8
00000000004e09f0	b	0x4e0a28
00000000004e09f4	mov	x19, x0
00000000004e09f8	mov	x0, x20
00000000004e09fc	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000004e0a00	b	0x4e0a28
00000000004e0a04	b	0x4e0a24
00000000004e0a08	mov	x19, x0
00000000004e0a0c	add	x0, sp, #0x60
00000000004e0a10	bl	__ZN5ccSetD1Ev
00000000004e0a14	b	0x4e0a28
00000000004e0a18	b	0x4e0a24
00000000004e0a1c	b	0x4e0a24
00000000004e0a20	b	0x4e0a24
00000000004e0a24	mov	x19, x0
00000000004e0a28	sub	x0, x29, #0x88
00000000004e0a2c	bl	__ZN5ccSetD1Ev
00000000004e0a30	mov	x0, x19
00000000004e0a34	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::OrderTetrahedral(ccSet&)`

- **符号原名**：`__ZN10ccSymm_Imp16OrderTetrahedralER5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：135 行

```asm
00000000004e4224	sub	sp, sp, #0x130
00000000004e4228	stp	x28, x27, [sp, #0xe0]
00000000004e422c	stp	x24, x23, [sp, #0xf0]
00000000004e4230	stp	x22, x21, [sp, #0x100]
00000000004e4234	stp	x20, x19, [sp, #0x110]
00000000004e4238	stp	x29, x30, [sp, #0x120]
00000000004e423c	add	x29, sp, #0x120
00000000004e4240	adrp	x8, 1216 ; 0x9a4000
00000000004e4244	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004e4248	ldr	x8, [x8]
00000000004e424c	stur	x8, [x29, #-0x48]
00000000004e4250	ldr	w8, [x1, #0x50]
00000000004e4254	cmn	w8, #0x1
00000000004e4258	b.eq	0x4e42ac
00000000004e425c	mov	x20, x1
00000000004e4260	mov	x21, x0
00000000004e4264	add	x19, sp, #0x60
00000000004e4268	ldr	w0, [x1, #0x54]
00000000004e426c	tbz	w0, #0x1f, 0x4e427c
00000000004e4270	mov	x0, x20
00000000004e4274	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e4278	str	w0, [x20, #0x54]
00000000004e427c	str	wzr, [sp, #0xc0]
00000000004e4280	movi.2d	v0, #0000000000000000
00000000004e4284	stp	q0, q0, [x19, #0x40]
00000000004e4288	add	w8, w0, w0, lsl #2
00000000004e428c	lsl	w22, w8, #4
00000000004e4290	str	q0, [x19, #0x30]
00000000004e4294	stp	q0, q0, [sp, #0x70]
00000000004e4298	str	q0, [sp, #0x60]
00000000004e429c	cmp	w22, #0x65
00000000004e42a0	b.ge	0x4e42b4
00000000004e42a4	add	x19, sp, #0x60
00000000004e42a8	b	0x4e42c0
00000000004e42ac	mov	w20, #0x0
00000000004e42b0	b	0x4e43bc
00000000004e42b4	mov	x0, x22
00000000004e42b8	bl	0x88928c ; symbol stub for: __Znam
00000000004e42bc	mov	x19, x0
00000000004e42c0	str	x19, [sp, #0xc8]
00000000004e42c4	str	w22, [sp, #0xd0]
00000000004e42c8	add	x0, sp, #0x8
00000000004e42cc	mov	w1, #-0x1
00000000004e42d0	bl	__ZN5ccSetC1Ei
00000000004e42d4	mov	x0, x20
00000000004e42d8	mov	w1, #-0x1
00000000004e42dc	bl	__ZNK5ccSet7NextMemEi
00000000004e42e0	mov	x22, x0
00000000004e42e4	cmn	w0, #0x1
00000000004e42e8	b.eq	0x4e4354
00000000004e42ec	mov	w23, #0x0
00000000004e42f0	mov	x24, x19
00000000004e42f4	mov	x0, x24
00000000004e42f8	mov	x1, x21
00000000004e42fc	mov	x2, x22
00000000004e4300	mov	w3, #0x1
00000000004e4304	bl	__ZN10ccSymm_Imp9TetCenterC2ERS_ib
00000000004e4308	ldr	w8, [x24, #0x44]
00000000004e430c	cmp	w8, #0x1
00000000004e4310	b.gt	0x4e4334
00000000004e4314	mov	x0, x20
00000000004e4318	mov	x1, x22
00000000004e431c	mov	w2, #0x0
00000000004e4320	bl	__ZN5ccSet6SetMemEib
00000000004e4324	add	x0, sp, #0x8
00000000004e4328	mov	x1, x23
00000000004e432c	mov	w2, #0x1
00000000004e4330	bl	__ZN5ccSet6SetMemEib
00000000004e4334	mov	x0, x20
00000000004e4338	mov	x1, x22
00000000004e433c	bl	__ZNK5ccSet7NextMemEi
00000000004e4340	mov	x22, x0
00000000004e4344	add	x24, x24, #0x50
00000000004e4348	add	w23, w23, #0x1
00000000004e434c	cmn	w0, #0x1
00000000004e4350	b.ne	0x4e42f4
00000000004e4354	ldr	w8, [sp, #0x58]
00000000004e4358	cmn	w8, #0x1
00000000004e435c	cset	w20, ne
00000000004e4360	b.eq	0x4e439c
00000000004e4364	add	x0, sp, #0x8
00000000004e4368	mov	w1, #-0x1
00000000004e436c	bl	__ZNK5ccSet7NextMemEi
00000000004e4370	mov	x21, x0
00000000004e4374	mov	w22, #0x50
00000000004e4378	cmn	w21, #0x1
00000000004e437c	b.eq	0x4e439c
00000000004e4380	smaddl	x0, w21, w22, x19
00000000004e4384	bl	__ZN10ccSymm_Imp9TetCenter13CreateRipplesEv
00000000004e4388	add	x0, sp, #0x8
00000000004e438c	mov	x1, x21
00000000004e4390	bl	__ZNK5ccSet7NextMemEi
00000000004e4394	mov	x21, x0
00000000004e4398	b	0x4e4378
00000000004e439c	add	x0, sp, #0x8
00000000004e43a0	bl	__ZN5ccSetD1Ev
00000000004e43a4	ldr	x0, [sp, #0xc8]
00000000004e43a8	add	x8, sp, #0x60
00000000004e43ac	cmp	x0, x8
00000000004e43b0	ccmp	x0, #0x0, #0x4, ne
00000000004e43b4	b.eq	0x4e43bc
00000000004e43b8	bl	0x889274 ; symbol stub for: __ZdaPv
00000000004e43bc	ldur	x8, [x29, #-0x48]
00000000004e43c0	adrp	x9, 1216 ; 0x9a4000
00000000004e43c4	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004e43c8	ldr	x9, [x9]
00000000004e43cc	cmp	x9, x8
00000000004e43d0	b.ne	0x4e43f4
00000000004e43d4	mov	x0, x20
00000000004e43d8	ldp	x29, x30, [sp, #0x120]
00000000004e43dc	ldp	x20, x19, [sp, #0x110]
00000000004e43e0	ldp	x22, x21, [sp, #0x100]
00000000004e43e4	ldp	x24, x23, [sp, #0xf0]
00000000004e43e8	ldp	x28, x27, [sp, #0xe0]
00000000004e43ec	add	sp, sp, #0x130
00000000004e43f0	ret
00000000004e43f4	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000004e43f8	b	0x4e4414
00000000004e43fc	b	0x4e4414
00000000004e4400	mov	x19, x0
00000000004e4404	b	0x4e4420
00000000004e4408	b	0x4e4414
00000000004e440c	b	0x4e4414
00000000004e4410	b	0x4e4414
00000000004e4414	mov	x19, x0
00000000004e4418	add	x0, sp, #0x8
00000000004e441c	bl	__ZN5ccSetD1Ev
00000000004e4420	ldr	x0, [sp, #0xc8]
00000000004e4424	add	x8, sp, #0x60
00000000004e4428	cmp	x0, x8
00000000004e442c	ccmp	x0, #0x0, #0x4, ne
00000000004e4430	b.eq	0x4e4438
00000000004e4434	bl	0x889274 ; symbol stub for: __ZdaPv
00000000004e4438	mov	x0, x19
00000000004e443c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::ComputeRedundantAtoms(bool) const`

- **符号原名**：`__ZNK10ccSymm_Imp21ComputeRedundantAtomsEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：131 行

```asm
00000000004dcb08	sub	sp, sp, #0xf0
00000000004dcb0c	stp	x24, x23, [sp, #0xb0]
00000000004dcb10	stp	x22, x21, [sp, #0xc0]
00000000004dcb14	stp	x20, x19, [sp, #0xd0]
00000000004dcb18	stp	x29, x30, [sp, #0xe0]
00000000004dcb1c	add	x29, sp, #0xe0
00000000004dcb20	mov	x20, x0
00000000004dcb24	cbz	w1, 0x4dcbc8
00000000004dcb28	add	x19, x20, #0xd08
00000000004dcb2c	ldr	w8, [x20, #0xd50]
00000000004dcb30	cbnz	w8, 0x4dcccc
00000000004dcb34	ldr	x0, [x20, #0x18]
00000000004dcb38	ldr	x8, [x0]
00000000004dcb3c	ldr	x8, [x8, #0x130]
00000000004dcb40	blr	x8
00000000004dcb44	mov	x1, x0
00000000004dcb48	add	x0, sp, #0x58
00000000004dcb4c	bl	__ZN5ccSetC1Ei
00000000004dcb50	ldr	w8, [x20, #0x1d8]
00000000004dcb54	cmp	w8, #0x1
00000000004dcb58	b.lt	0x4dcb98
00000000004dcb5c	mov	w21, #0x0
00000000004dcb60	add	x22, x20, #0x1a8
00000000004dcb64	mov	x0, x22
00000000004dcb68	mov	x1, x21
00000000004dcb6c	bl	__ZNK10ccSetArrayixEi
00000000004dcb70	mov	w1, #-0x1
00000000004dcb74	bl	__ZNK5ccSet7NextMemEi
00000000004dcb78	mov	x1, x0
00000000004dcb7c	add	x0, sp, #0x58
00000000004dcb80	mov	w2, #0x1
00000000004dcb84	bl	__ZN5ccSet6SetMemEib
00000000004dcb88	add	w21, w21, #0x1
00000000004dcb8c	ldr	w8, [x20, #0x1d8]
00000000004dcb90	cmp	w21, w8
00000000004dcb94	b.lt	0x4dcb64
00000000004dcb98	add	x0, x20, #0xf8
00000000004dcb9c	mov	x8, sp
00000000004dcba0	add	x1, sp, #0x58
00000000004dcba4	bl	__ZNK5ccSetmiERKS_
00000000004dcba8	mov	x1, sp
00000000004dcbac	mov	x0, x19
00000000004dcbb0	bl	__ZN5ccSetaSERKS_
00000000004dcbb4	mov	x0, sp
00000000004dcbb8	bl	__ZN5ccSetD1Ev
00000000004dcbbc	add	x0, sp, #0x58
00000000004dcbc0	bl	__ZN5ccSetD1Ev
00000000004dcbc4	b	0x4dcccc
00000000004dcbc8	add	x19, x20, #0xcb0
00000000004dcbcc	ldr	w8, [x20, #0xcf8]
00000000004dcbd0	cbnz	w8, 0x4dcccc
00000000004dcbd4	ldr	x0, [x20, #0x18]
00000000004dcbd8	ldr	x8, [x0]
00000000004dcbdc	ldr	x8, [x8, #0x130]
00000000004dcbe0	blr	x8
00000000004dcbe4	mov	x1, x0
00000000004dcbe8	mov	x0, x19
00000000004dcbec	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004dcbf0	ldr	w8, [x20, #0x1d8]
00000000004dcbf4	cmp	w8, #0x1
00000000004dcbf8	b.lt	0x4dcccc
00000000004dcbfc	mov	w21, #0x0
00000000004dcc00	add	x22, x20, #0x1a8
00000000004dcc04	mov	x0, x22
00000000004dcc08	mov	x1, x21
00000000004dcc0c	bl	__ZNK10ccSetArrayixEi
00000000004dcc10	mov	x23, x0
00000000004dcc14	ldr	x0, [x20, #0xd70]
00000000004dcc18	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004dcc1c	ldr	w8, [x0, #0x48]
00000000004dcc20	cmp	w8, #0x1
00000000004dcc24	b.lt	0x4dccbc
00000000004dcc28	mov	w24, #0x0
00000000004dcc2c	ldr	x0, [x20, #0xd70]
00000000004dcc30	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004dcc34	add	x0, x0, #0x18
00000000004dcc38	mov	x1, x24
00000000004dcc3c	bl	__ZNK10ccSetArrayixEi
00000000004dcc40	add	x8, sp, #0x58
00000000004dcc44	mov	x1, x23
00000000004dcc48	bl	__ZNK5ccSetanERKS_
00000000004dcc4c	ldr	w8, [sp, #0xa8]
00000000004dcc50	cmn	w8, #0x1
00000000004dcc54	b.eq	0x4dcc9c
00000000004dcc58	ldr	w0, [sp, #0xac]
00000000004dcc5c	tbz	w0, #0x1f, 0x4dcc6c
00000000004dcc60	add	x0, sp, #0x58
00000000004dcc64	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004dcc68	str	w0, [sp, #0xac]
00000000004dcc6c	cmp	w0, #0x2
00000000004dcc70	b.lt	0x4dcc9c
00000000004dcc74	add	x0, sp, #0x58
00000000004dcc78	mov	w1, #-0x1
00000000004dcc7c	bl	__ZNK5ccSet7NextMemEi
00000000004dcc80	mov	x1, x0
00000000004dcc84	add	x0, sp, #0x58
00000000004dcc88	mov	w2, #0x0
00000000004dcc8c	bl	__ZN5ccSet6SetMemEib
00000000004dcc90	add	x1, sp, #0x58
00000000004dcc94	mov	x0, x19
00000000004dcc98	bl	__ZN5ccSetpLERKS_
00000000004dcc9c	add	x0, sp, #0x58
00000000004dcca0	bl	__ZN5ccSetD1Ev
00000000004dcca4	add	w24, w24, #0x1
00000000004dcca8	ldr	x0, [x20, #0xd70]
00000000004dccac	bl	__ZNK5ccAdj11GetFragInfoEv
00000000004dccb0	ldr	w8, [x0, #0x48]
00000000004dccb4	cmp	w24, w8
00000000004dccb8	b.lt	0x4dcc2c
00000000004dccbc	add	w21, w21, #0x1
00000000004dccc0	ldr	w8, [x20, #0x1d8]
00000000004dccc4	cmp	w21, w8
00000000004dccc8	b.lt	0x4dcc04
00000000004dcccc	mov	x0, x19
00000000004dccd0	ldp	x29, x30, [sp, #0xe0]
00000000004dccd4	ldp	x20, x19, [sp, #0xd0]
00000000004dccd8	ldp	x22, x21, [sp, #0xc0]
00000000004dccdc	ldp	x24, x23, [sp, #0xb0]
00000000004dcce0	add	sp, sp, #0xf0
00000000004dcce4	ret
00000000004dcce8	mov	x19, x0
00000000004dccec	mov	x0, sp
00000000004dccf0	bl	__ZN5ccSetD1Ev
00000000004dccf4	b	0x4dcd04
00000000004dccf8	b	0x4dcd00
00000000004dccfc	b	0x4dcd00
00000000004dcd00	mov	x19, x0
00000000004dcd04	add	x0, sp, #0x58
00000000004dcd08	bl	__ZN5ccSetD1Ev
00000000004dcd0c	mov	x0, x19
00000000004dcd10	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::DumpInputColors() const`

- **符号原名**：`__ZNK10ccSymm_Imp15DumpInputColorsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：122 行

```asm
00000000004e5364	sub	sp, sp, #0x50
00000000004e5368	stp	x22, x21, [sp, #0x20]
00000000004e536c	stp	x20, x19, [sp, #0x30]
00000000004e5370	stp	x29, x30, [sp, #0x40]
00000000004e5374	add	x29, sp, #0x40
00000000004e5378	mov	x19, x0
00000000004e537c	ldr	x8, [x0, #0x428]
00000000004e5380	ldr	x9, [x0, #0x430]
00000000004e5384	cmp	x8, x9
00000000004e5388	b.eq	0x4e5440
00000000004e538c	add	x20, x19, #0x428
00000000004e5390	adrp	x0, 1296 ; 0x9f5000
00000000004e5394	add	x0, x0, #0x968
00000000004e5398	adrp	x1, 1094 ; 0x92b000
00000000004e539c	add	x1, x1, #0xa15 ; literal pool for: "Atom Colors: "
00000000004e53a0	bl	__ZN8ccOutputlsEPKc
00000000004e53a4	mov	x21, x0
00000000004e53a8	mov	x22, sp
00000000004e53ac	mov	x8, sp
00000000004e53b0	mov	x0, x20
00000000004e53b4	bl	__ZNK14ccColoringData8MakeTextEv
00000000004e53b8	ldrsb	w8, [sp, #0x17]
00000000004e53bc	ldr	x9, [sp]
00000000004e53c0	cmp	w8, #0x0
00000000004e53c4	csel	x1, x9, x22, lt
00000000004e53c8	mov	x0, x21
00000000004e53cc	bl	__ZN8ccOutputlsEPKc
00000000004e53d0	mov	x20, x0
00000000004e53d4	ldr	w8, [x0, #0x74]
00000000004e53d8	cbnz	w8, 0x4e5430
00000000004e53dc	ldr	x8, [x20, #0x78]!
00000000004e53e0	ldur	x8, [x8, #-0x18]
00000000004e53e4	add	x0, x20, x8
00000000004e53e8	add	x8, sp, #0x18
00000000004e53ec	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004e53f0	adrp	x1, 1215 ; 0x9a4000
00000000004e53f4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004e53f8	add	x0, sp, #0x18
00000000004e53fc	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004e5400	ldr	x8, [x0]
00000000004e5404	ldr	x8, [x8, #0x38]
00000000004e5408	mov	w1, #0xa
00000000004e540c	blr	x8
00000000004e5410	mov	x21, x0
00000000004e5414	add	x0, sp, #0x18
00000000004e5418	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004e541c	mov	x0, x20
00000000004e5420	mov	x1, x21
00000000004e5424	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004e5428	mov	x0, x20
00000000004e542c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004e5430	ldrsb	w8, [sp, #0x17]
00000000004e5434	tbz	w8, #0x1f, 0x4e5440
00000000004e5438	ldr	x0, [sp]
00000000004e543c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e5440	ldr	x8, [x19, #0x440]
00000000004e5444	ldr	x9, [x19, #0x448]
00000000004e5448	cmp	x8, x9
00000000004e544c	b.eq	0x4e5504
00000000004e5450	add	x19, x19, #0x440
00000000004e5454	adrp	x0, 1296 ; 0x9f5000
00000000004e5458	add	x0, x0, #0x968
00000000004e545c	adrp	x1, 1094 ; 0x92b000
00000000004e5460	add	x1, x1, #0xa23 ; literal pool for: "Bond Colors: "
00000000004e5464	bl	__ZN8ccOutputlsEPKc
00000000004e5468	mov	x20, x0
00000000004e546c	mov	x21, sp
00000000004e5470	mov	x8, sp
00000000004e5474	mov	x0, x19
00000000004e5478	bl	__ZNK14ccColoringData8MakeTextEv
00000000004e547c	ldrsb	w8, [sp, #0x17]
00000000004e5480	ldr	x9, [sp]
00000000004e5484	cmp	w8, #0x0
00000000004e5488	csel	x1, x9, x21, lt
00000000004e548c	mov	x0, x20
00000000004e5490	bl	__ZN8ccOutputlsEPKc
00000000004e5494	mov	x19, x0
00000000004e5498	ldr	w8, [x0, #0x74]
00000000004e549c	cbnz	w8, 0x4e54f4
00000000004e54a0	ldr	x8, [x19, #0x78]!
00000000004e54a4	ldur	x8, [x8, #-0x18]
00000000004e54a8	add	x0, x19, x8
00000000004e54ac	add	x8, sp, #0x18
00000000004e54b0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004e54b4	adrp	x1, 1215 ; 0x9a4000
00000000004e54b8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004e54bc	add	x0, sp, #0x18
00000000004e54c0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004e54c4	ldr	x8, [x0]
00000000004e54c8	ldr	x8, [x8, #0x38]
00000000004e54cc	mov	w1, #0xa
00000000004e54d0	blr	x8
00000000004e54d4	mov	x20, x0
00000000004e54d8	add	x0, sp, #0x18
00000000004e54dc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004e54e0	mov	x0, x19
00000000004e54e4	mov	x1, x20
00000000004e54e8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004e54ec	mov	x0, x19
00000000004e54f0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004e54f4	ldrsb	w8, [sp, #0x17]
00000000004e54f8	tbz	w8, #0x1f, 0x4e5504
00000000004e54fc	ldr	x0, [sp]
00000000004e5500	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e5504	ldp	x29, x30, [sp, #0x40]
00000000004e5508	ldp	x20, x19, [sp, #0x30]
00000000004e550c	ldp	x22, x21, [sp, #0x20]
00000000004e5510	add	sp, sp, #0x50
00000000004e5514	ret
00000000004e5518	b	0x4e551c
00000000004e551c	mov	x19, x0
00000000004e5520	add	x0, sp, #0x18
00000000004e5524	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004e5528	b	0x4e5534
00000000004e552c	b	0x4e5530
00000000004e5530	mov	x19, x0
00000000004e5534	ldrsb	w8, [sp, #0x17]
00000000004e5538	tbz	w8, #0x1f, 0x4e5544
00000000004e553c	ldr	x0, [sp]
00000000004e5540	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e5544	mov	x0, x19
00000000004e5548	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::MakeForcedDistinct_EitherDb(ccSet const&, int, ccSet const&, std::__1::vector<int, std::__1::allocator<int>>&) const`

- **符号原名**：`__ZNK10ccSymm_Imp27MakeForcedDistinct_EitherDbERK5ccSetiS2_RNSt3__16vectorIiNS3_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
00000000004e12e8	sub	sp, sp, #0x110
00000000004e12ec	stp	x28, x27, [sp, #0xb0]
00000000004e12f0	stp	x26, x25, [sp, #0xc0]
00000000004e12f4	stp	x24, x23, [sp, #0xd0]
00000000004e12f8	stp	x22, x21, [sp, #0xe0]
00000000004e12fc	stp	x20, x19, [sp, #0xf0]
00000000004e1300	stp	x29, x30, [sp, #0x100]
00000000004e1304	add	x29, sp, #0x100
00000000004e1308	ldr	x8, [x4]
00000000004e130c	str	x8, [x4, #0x8]
00000000004e1310	ldr	w8, [x1, #0x50]
00000000004e1314	cmn	w8, #0x1
00000000004e1318	b.eq	0x4e1458
00000000004e131c	mov	x19, x4
00000000004e1320	mov	x20, x3
00000000004e1324	mov	x21, x2
00000000004e1328	mov	x22, x1
00000000004e132c	mov	x23, x0
00000000004e1330	ldrsw	x1, [x0, #0xda8]
00000000004e1334	adrp	x2, 1158 ; 0x967000
00000000004e1338	add	x2, x2, #0xc30
00000000004e133c	mov	x0, x4
00000000004e1340	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000004e1344	mov	x0, x22
00000000004e1348	mov	w1, #-0x1
00000000004e134c	bl	__ZNK5ccSet7NextMemEi
00000000004e1350	cmn	w0, #0x1
00000000004e1354	b.eq	0x4e1458
00000000004e1358	mov	x24, x0
00000000004e135c	mov	w27, #-0x2
00000000004e1360	cmp	w24, w21
00000000004e1364	b.eq	0x4e1440
00000000004e1368	ldr	x8, [x23, #0xd70]
00000000004e136c	ldr	x0, [x8, #0x18]
00000000004e1370	ldr	x8, [x0]
00000000004e1374	ldr	x8, [x8, #0x1a8]
00000000004e1378	mov	x1, x24
00000000004e137c	blr	x8
00000000004e1380	ldp	w26, w25, [x0, #0x14]
00000000004e1384	mov	x0, x20
00000000004e1388	mov	x1, x24
00000000004e138c	bl	__ZNK5ccSet5IsMemEi
00000000004e1390	tbz	w0, #0x0, 0x4e13ac
00000000004e1394	sxtw	x8, w26
00000000004e1398	sxtw	x9, w25
00000000004e139c	ldr	x10, [x19]
00000000004e13a0	str	w25, [x10, x8, lsl #2]
00000000004e13a4	str	w26, [x10, x9, lsl #2]
00000000004e13a8	b	0x4e1440
00000000004e13ac	ldr	x8, [x23, #0xd80]
00000000004e13b0	add	x0, x8, #0x38
00000000004e13b4	mov	x1, x26
00000000004e13b8	bl	__ZNK10ccSetArrayixEi
00000000004e13bc	mov	x26, x0
00000000004e13c0	ldr	x8, [x23, #0xd80]
00000000004e13c4	add	x0, x8, #0x38
00000000004e13c8	mov	x1, x25
00000000004e13cc	bl	__ZNK10ccSetArrayixEi
00000000004e13d0	mov	x1, x0
00000000004e13d4	mov	x8, sp
00000000004e13d8	mov	x0, x26
00000000004e13dc	bl	__ZNK5ccSetorERKS_
00000000004e13e0	ldr	x8, [x23, #0xd80]
00000000004e13e4	add	x0, x8, #0xa8
00000000004e13e8	mov	x1, x24
00000000004e13ec	bl	__ZNK10ccSetArrayixEi
00000000004e13f0	mov	x1, x0
00000000004e13f4	add	x8, sp, #0x58
00000000004e13f8	mov	x0, sp
00000000004e13fc	bl	__ZNK5ccSetmiERKS_
00000000004e1400	mov	x0, sp
00000000004e1404	bl	__ZN5ccSetD1Ev
00000000004e1408	add	x0, sp, #0x58
00000000004e140c	mov	w1, #-0x1
00000000004e1410	bl	__ZNK5ccSet7NextMemEi
00000000004e1414	mov	x1, x0
00000000004e1418	cmn	w1, #0x1
00000000004e141c	b.eq	0x4e1438
00000000004e1420	ldr	x8, [x19]
00000000004e1424	str	w27, [x8, w1, sxtw #2]
00000000004e1428	add	x0, sp, #0x58
00000000004e142c	bl	__ZNK5ccSet7NextMemEi
00000000004e1430	mov	x1, x0
00000000004e1434	b	0x4e1418
00000000004e1438	add	x0, sp, #0x58
00000000004e143c	bl	__ZN5ccSetD1Ev
00000000004e1440	mov	x0, x22
00000000004e1444	mov	x1, x24
00000000004e1448	bl	__ZNK5ccSet7NextMemEi
00000000004e144c	mov	x24, x0
00000000004e1450	cmn	w0, #0x1
00000000004e1454	b.ne	0x4e1360
00000000004e1458	ldp	x29, x30, [sp, #0x100]
00000000004e145c	ldp	x20, x19, [sp, #0xf0]
00000000004e1460	ldp	x22, x21, [sp, #0xe0]
00000000004e1464	ldp	x24, x23, [sp, #0xd0]
00000000004e1468	ldp	x26, x25, [sp, #0xc0]
00000000004e146c	ldp	x28, x27, [sp, #0xb0]
00000000004e1470	add	sp, sp, #0x110
00000000004e1474	ret
00000000004e1478	b	0x4e1488
00000000004e147c	mov	x19, x0
00000000004e1480	mov	x0, sp
00000000004e1484	b	0x4e1490
00000000004e1488	mov	x19, x0
00000000004e148c	add	x0, sp, #0x58
00000000004e1490	bl	__ZN5ccSetD1Ev
00000000004e1494	mov	x0, x19
00000000004e1498	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::~ccSymm_Imp()`

- **符号原名**：`__ZN10ccSymm_ImpD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
00000000004e9c34	sub	sp, sp, #0x30
00000000004e9c38	stp	x20, x19, [sp, #0x10]
00000000004e9c3c	stp	x29, x30, [sp, #0x20]
00000000004e9c40	add	x29, sp, #0x20
00000000004e9c44	mov	x19, x0
00000000004e9c48	adrp	x8, 1249 ; 0x9ca000
00000000004e9c4c	add	x8, x8, #0xd00
00000000004e9c50	add	x8, x8, #0x10
00000000004e9c54	str	x8, [x0]
00000000004e9c58	add	x0, x0, #0xd60
00000000004e9c5c	bl	__Z13DeleteAndNullI20ccIterativePartitionEvRPT_
00000000004e9c60	add	x20, x19, #0xdb0
00000000004e9c64	add	x0, x19, #0xe28
00000000004e9c68	bl	__ZN5ccSetD1Ev
00000000004e9c6c	add	x0, x19, #0xdd0
00000000004e9c70	bl	__ZN5ccSetD1Ev
00000000004e9c74	str	x20, [sp, #0x8]
00000000004e9c78	add	x0, sp, #0x8
00000000004e9c7c	bl	__ZNSt3__16vectorI18csVectorWithBufferIN12ccRipplePool6RippleELi5EENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004e9c80	add	x0, x19, #0xd08
00000000004e9c84	bl	__ZN5ccSetD1Ev
00000000004e9c88	add	x0, x19, #0xcb0
00000000004e9c8c	bl	__ZN5ccSetD1Ev
00000000004e9c90	ldr	x0, [x19, #0xc98]
00000000004e9c94	cbz	x0, 0x4e9ca0
00000000004e9c98	str	x0, [x19, #0xca0]
00000000004e9c9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e9ca0	ldr	x0, [x19, #0xc80]
00000000004e9ca4	cbz	x0, 0x4e9cb0
00000000004e9ca8	str	x0, [x19, #0xc88]
00000000004e9cac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e9cb0	ldr	x0, [x19, #0xc68]
00000000004e9cb4	cbz	x0, 0x4e9cc0
00000000004e9cb8	str	x0, [x19, #0xc70]
00000000004e9cbc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e9cc0	ldr	x0, [x19, #0xc50]
00000000004e9cc4	cbz	x0, 0x4e9cd0
00000000004e9cc8	str	x0, [x19, #0xc58]
00000000004e9ccc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e9cd0	add	x0, x19, #0xbf8
00000000004e9cd4	bl	__ZN5ccSetD1Ev
00000000004e9cd8	add	x0, x19, #0xba0
00000000004e9cdc	bl	__ZN5ccSetD1Ev
00000000004e9ce0	add	x0, x19, #0xb48
00000000004e9ce4	bl	__ZN5ccSetD1Ev
00000000004e9ce8	add	x0, x19, #0xaf0
00000000004e9cec	bl	__ZN5ccSetD1Ev
00000000004e9cf0	add	x0, x19, #0xa98
00000000004e9cf4	bl	__ZN5ccSetD1Ev
00000000004e9cf8	add	x0, x19, #0xa40
00000000004e9cfc	bl	__ZN5ccSetD1Ev
00000000004e9d00	add	x0, x19, #0x9e8
00000000004e9d04	bl	__ZN5ccSetD1Ev
00000000004e9d08	add	x0, x19, #0x990
00000000004e9d0c	bl	__ZN5ccSetD1Ev
00000000004e9d10	add	x0, x19, #0x930
00000000004e9d14	bl	__ZN5ccSetD1Ev
00000000004e9d18	add	x0, x19, #0x8d8
00000000004e9d1c	bl	__ZN5ccSetD1Ev
00000000004e9d20	add	x0, x19, #0x6b0
00000000004e9d24	bl	__ZN8ccOrbitsD2Ev
00000000004e9d28	add	x0, x19, #0x488
00000000004e9d2c	bl	__ZN8ccOrbitsD2Ev
00000000004e9d30	ldr	x0, [x19, #0x470]
00000000004e9d34	cbz	x0, 0x4e9d40
00000000004e9d38	str	x0, [x19, #0x478]
00000000004e9d3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e9d40	ldr	x0, [x19, #0x458]
00000000004e9d44	cbz	x0, 0x4e9d50
00000000004e9d48	str	x0, [x19, #0x460]
00000000004e9d4c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004e9d50	add	x8, x19, #0x440
00000000004e9d54	str	x8, [sp, #0x8]
00000000004e9d58	add	x0, sp, #0x8
00000000004e9d5c	bl	__ZNSt3__16vectorI10ccSetArrayNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004e9d60	add	x8, x19, #0x428
00000000004e9d64	str	x8, [sp, #0x8]
00000000004e9d68	add	x0, sp, #0x8
00000000004e9d6c	bl	__ZNSt3__16vectorI10ccSetArrayNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004e9d70	add	x0, x19, #0x3d0
00000000004e9d74	bl	__ZN5ccSetD1Ev
00000000004e9d78	add	x0, x19, #0x378
00000000004e9d7c	bl	__ZN5ccSetD1Ev
00000000004e9d80	add	x0, x19, #0x320
00000000004e9d84	bl	__ZN5ccSetD1Ev
00000000004e9d88	add	x0, x19, #0x2c8
00000000004e9d8c	bl	__ZN5ccSetD1Ev
00000000004e9d90	add	x0, x19, #0x270
00000000004e9d94	bl	__ZN5ccSetD1Ev
00000000004e9d98	add	x0, x19, #0x218
00000000004e9d9c	bl	__ZN5ccSetD1Ev
00000000004e9da0	add	x0, x19, #0x1e0
00000000004e9da4	bl	__ZN10ccSetArrayD1Ev
00000000004e9da8	add	x0, x19, #0x1a8
00000000004e9dac	bl	__ZN10ccSetArrayD1Ev
00000000004e9db0	add	x0, x19, #0x150
00000000004e9db4	bl	__ZN5ccSetD1Ev
00000000004e9db8	add	x0, x19, #0xf8
00000000004e9dbc	bl	__ZN5ccSetD1Ev
00000000004e9dc0	add	x0, x19, #0x78
00000000004e9dc4	bl	__ZN5ccSetD1Ev
00000000004e9dc8	add	x0, x19, #0x20
00000000004e9dcc	bl	__ZN5ccSetD1Ev
00000000004e9dd0	mov	x0, x19
00000000004e9dd4	bl	__ZN8ccObjectD2Ev
00000000004e9dd8	ldp	x29, x30, [sp, #0x20]
00000000004e9ddc	ldp	x20, x19, [sp, #0x10]
00000000004e9de0	add	sp, sp, #0x30
00000000004e9de4	ret
```

### `ccSymm_Imp::TetCenter::MaxDegen() const`

- **符号原名**：`__ZNK10ccSymm_Imp9TetCenter8MaxDegenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
00000000004e3ec8	sub	sp, sp, #0x70
00000000004e3ecc	stp	x24, x23, [sp, #0x30]
00000000004e3ed0	stp	x22, x21, [sp, #0x40]
00000000004e3ed4	stp	x20, x19, [sp, #0x50]
00000000004e3ed8	stp	x29, x30, [sp, #0x60]
00000000004e3edc	add	x29, sp, #0x60
00000000004e3ee0	mov	x19, x0
00000000004e3ee4	mov	x22, #0x0
00000000004e3ee8	add	x8, sp, #0x8
00000000004e3eec	add	x21, x8, #0x8
00000000004e3ef0	stp	xzr, xzr, [sp, #0x10]
00000000004e3ef4	str	x21, [sp, #0x8]
00000000004e3ef8	add	x23, x0, #0x4
00000000004e3efc	add	x24, sp, #0x4
00000000004e3f00	adrp	x20, 1217 ; 0x9a4000
00000000004e3f04	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004e3f08	ldrsw	x8, [x23, x22]
00000000004e3f0c	cmn	w8, #0x1
00000000004e3f10	b.eq	0x4e3f28
00000000004e3f14	ldr	x9, [x19, #0x38]
00000000004e3f18	ldr	x10, [x9, #0x590]
00000000004e3f1c	ldrsw	x8, [x10, x8, lsl #2]
00000000004e3f20	ldr	x9, [x9, #0x560]
00000000004e3f24	ldr	w8, [x9, x8, lsl #2]
00000000004e3f28	str	w8, [sp, #0x4]
00000000004e3f2c	str	x24, [sp, #0x28]
00000000004e3f30	add	x0, sp, #0x8
00000000004e3f34	add	x1, sp, #0x4
00000000004e3f38	add	x3, sp, #0x28
00000000004e3f3c	add	x4, sp, #0x20
00000000004e3f40	mov	x2, x20
00000000004e3f44	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004e3f48	ldr	w8, [x0, #0x20]
00000000004e3f4c	add	w8, w8, #0x1
00000000004e3f50	str	w8, [x0, #0x20]
00000000004e3f54	add	x22, x22, #0x4
00000000004e3f58	cmp	x22, #0x10
00000000004e3f5c	b.ne	0x4e3f08
00000000004e3f60	ldr	x8, [sp, #0x8]
00000000004e3f64	mov	w19, #0x1
00000000004e3f68	cmp	x8, x21
00000000004e3f6c	b.eq	0x4e3fc0
00000000004e3f70	ldr	w9, [x8, #0x1c]
00000000004e3f74	cmn	w9, #0x1
00000000004e3f78	b.eq	0x4e3f88
00000000004e3f7c	ldr	w9, [x8, #0x20]
00000000004e3f80	cmp	w9, w19
00000000004e3f84	csel	w19, w9, w19, gt
00000000004e3f88	ldr	x10, [x8, #0x8]
00000000004e3f8c	cbz	x10, 0x4e3fa0
00000000004e3f90	mov	x9, x10
00000000004e3f94	ldr	x10, [x10]
00000000004e3f98	cbnz	x10, 0x4e3f90
00000000004e3f9c	b	0x4e3fb4
00000000004e3fa0	ldr	x9, [x8, #0x10]
00000000004e3fa4	ldr	x10, [x9]
00000000004e3fa8	cmp	x10, x8
00000000004e3fac	mov	x8, x9
00000000004e3fb0	b.ne	0x4e3fa0
00000000004e3fb4	mov	x8, x9
00000000004e3fb8	cmp	x9, x21
00000000004e3fbc	b.ne	0x4e3f70
00000000004e3fc0	ldr	x1, [sp, #0x10]
00000000004e3fc4	add	x0, sp, #0x8
00000000004e3fc8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004e3fcc	mov	x0, x19
00000000004e3fd0	ldp	x29, x30, [sp, #0x60]
00000000004e3fd4	ldp	x20, x19, [sp, #0x50]
00000000004e3fd8	ldp	x22, x21, [sp, #0x40]
00000000004e3fdc	ldp	x24, x23, [sp, #0x30]
00000000004e3fe0	add	sp, sp, #0x70
00000000004e3fe4	ret
00000000004e3fe8	mov	x19, x0
00000000004e3fec	ldr	x1, [sp, #0x10]
00000000004e3ff0	add	x0, sp, #0x8
00000000004e3ff4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004e3ff8	mov	x0, x19
00000000004e3ffc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::FurnishStereoToUnmaskedEitherDb(int, int const*, int const*)`

- **符号原名**：`__ZN10ccSymm_Imp31FurnishStereoToUnmaskedEitherDbEiPKiS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000004e381c	stp	x24, x23, [sp, #-0x40]!
00000000004e3820	stp	x22, x21, [sp, #0x10]
00000000004e3824	stp	x20, x19, [sp, #0x20]
00000000004e3828	stp	x29, x30, [sp, #0x30]
00000000004e382c	add	x29, sp, #0x30
00000000004e3830	mov	x21, x2
00000000004e3834	ldr	w2, [x2]
00000000004e3838	cmn	w2, #0x1
00000000004e383c	b.eq	0x4e38f8
00000000004e3840	mov	x20, x3
00000000004e3844	ldr	w3, [x21, #0x4]
00000000004e3848	cmn	w3, #0x1
00000000004e384c	b.eq	0x4e38f8
00000000004e3850	mov	x19, x0
00000000004e3854	ldr	x0, [x0, #0xda0]
00000000004e3858	bl	__ZNK17ccGraphicalStereo22DoubleBondRelationshipEiii
00000000004e385c	cmp	w0, #0xe
00000000004e3860	cset	w8, eq
00000000004e3864	lsl	w8, w8, #1
00000000004e3868	cmp	w0, #0xd
00000000004e386c	csinc	w8, w8, wzr, ne
00000000004e3870	cmp	w8, #0x0
00000000004e3874	csinc	w23, w8, wzr, ne
00000000004e3878	ldp	w1, w2, [x21]
00000000004e387c	sub	w22, w23, #0x1
00000000004e3880	mov	x0, x19
00000000004e3884	mov	x3, x22
00000000004e3888	bl	__ZN10ccSymm_Imp25CreateOneStereoEntryForDbEiii
00000000004e388c	ldr	w2, [x20, #0x4]
00000000004e3890	cmn	w2, #0x1
00000000004e3894	b.eq	0x4e38ac
00000000004e3898	ldr	w1, [x21]
00000000004e389c	mov	w8, #0x2
00000000004e38a0	sub	w3, w8, w23
00000000004e38a4	mov	x0, x19
00000000004e38a8	bl	__ZN10ccSymm_Imp25CreateOneStereoEntryForDbEiii
00000000004e38ac	ldr	w1, [x20]
00000000004e38b0	cmn	w1, #0x1
00000000004e38b4	b.eq	0x4e38f0
00000000004e38b8	ldr	w2, [x21, #0x4]
00000000004e38bc	mov	w8, #0x2
00000000004e38c0	sub	w3, w8, w23
00000000004e38c4	mov	x0, x19
00000000004e38c8	bl	__ZN10ccSymm_Imp25CreateOneStereoEntryForDbEiii
00000000004e38cc	ldr	w1, [x20]
00000000004e38d0	cmn	w1, #0x1
00000000004e38d4	b.eq	0x4e38f0
00000000004e38d8	ldr	w2, [x20, #0x4]
00000000004e38dc	cmn	w2, #0x1
00000000004e38e0	b.eq	0x4e38f0
00000000004e38e4	mov	x0, x19
00000000004e38e8	mov	x3, x22
00000000004e38ec	bl	__ZN10ccSymm_Imp25CreateOneStereoEntryForDbEiii
00000000004e38f0	mov	w0, #0x1
00000000004e38f4	b	0x4e38fc
00000000004e38f8	mov	w0, #0x0
00000000004e38fc	ldp	x29, x30, [sp, #0x30]
00000000004e3900	ldp	x20, x19, [sp, #0x20]
00000000004e3904	ldp	x22, x21, [sp, #0x10]
00000000004e3908	ldp	x24, x23, [sp], #0x40
00000000004e390c	ret
```

### `ccSymm_Imp::Perceive(bool) const`

- **符号原名**：`__ZNK10ccSymm_Imp8PerceiveEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
00000000004dc87c	sub	sp, sp, #0x40
00000000004dc880	stp	x20, x19, [sp, #0x20]
00000000004dc884	stp	x29, x30, [sp, #0x30]
00000000004dc888	add	x29, sp, #0x30
00000000004dc88c	ldrb	w8, [x0, #0xd4]
00000000004dc890	cbz	w8, 0x4dc89c
00000000004dc894	mov	w19, #0x1
00000000004dc898	b	0x4dc90c
00000000004dc89c	mov	x19, x0
00000000004dc8a0	bl	__ZN20ccIterativePartition18InitializeCountersEv
00000000004dc8a4	ldr	x20, [x19, #0x18]
00000000004dc8a8	bl	__Z6ccGlobv
00000000004dc8ac	ldr	w8, [x0, #0x2e0]
00000000004dc8b0	mov	w9, #0x7530
00000000004dc8b4	cmp	w8, w9
00000000004dc8b8	mov	w10, #-0x1
00000000004dc8bc	ccmp	w8, w10, #0x4, le
00000000004dc8c0	csel	w2, w8, w9, eq
00000000004dc8c4	stp	xzr, xzr, [sp, #0x8]
00000000004dc8c8	strb	wzr, [sp, #0x18]
00000000004dc8cc	add	x0, sp, #0x8
00000000004dc8d0	mov	x1, x20
00000000004dc8d4	mov	w3, #0x0
00000000004dc8d8	bl	__ZN20ccMoleculeOrReaction14InstallTimeout7InstallERKS_ib
00000000004dc8dc	mov	x0, x19
00000000004dc8e0	bl	__ZN10ccSymm_Imp7FindSymEv
00000000004dc8e4	mov	w8, #0x1
00000000004dc8e8	strb	w8, [x19, #0xd4]
00000000004dc8ec	ldr	x0, [x19, #0xd60]
00000000004dc8f0	cbz	x0, 0x4dc8f8
00000000004dc8f4	bl	__ZN20ccIterativePartition15FreeExtraMemoryEv
00000000004dc8f8	mov	w0, #0x0
00000000004dc8fc	bl	__ZN20ccIterativePartition18AccumulateCountersEb
00000000004dc900	mov	w19, #0x1
00000000004dc904	add	x0, sp, #0x8
00000000004dc908	bl	__ZN20ccMoleculeOrReaction14InstallTimeout20RestorePreviousStateEv
00000000004dc90c	mov	x0, x19
00000000004dc910	ldp	x29, x30, [sp, #0x30]
00000000004dc914	ldp	x20, x19, [sp, #0x20]
00000000004dc918	add	sp, sp, #0x40
00000000004dc91c	ret
00000000004dc920	bl	___clang_call_terminate
00000000004dc924	mov	x20, x1
00000000004dc928	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000004dc92c	cmp	w20, #0x2
00000000004dc930	b.ne	0x4dc944
00000000004dc934	mov	w8, #0x1
00000000004dc938	strb	w8, [x19, #0xe8]
00000000004dc93c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000004dc940	b	0x4dc948
00000000004dc944	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000004dc948	mov	w19, #0x0
00000000004dc94c	b	0x4dc904
00000000004dc950	b	0x4dc954
00000000004dc954	mov	x19, x0
00000000004dc958	add	x0, sp, #0x8
00000000004dc95c	bl	__ZN20ccMoleculeOrReaction14InstallTimeout20RestorePreviousStateEv
00000000004dc960	mov	x0, x19
00000000004dc964	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000004dc968	bl	___clang_call_terminate
```

### `ccSymm_Imp::TetCenter::CreateRipples()`

- **符号原名**：`__ZN10ccSymm_Imp9TetCenter13CreateRipplesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
00000000004e4440	stp	x22, x21, [sp, #-0x30]!
00000000004e4444	stp	x20, x19, [sp, #0x10]
00000000004e4448	stp	x29, x30, [sp, #0x20]
00000000004e444c	add	x29, sp, #0x20
00000000004e4450	mov	x19, x0
00000000004e4454	mov	x20, #0x0
00000000004e4458	ldr	w21, [x0, #0x44]
00000000004e445c	mov	w22, #0x5
00000000004e4460	add	w8, w20, #0x9
00000000004e4464	cmp	w21, #0x2
00000000004e4468	csel	w8, w8, w22, lt
00000000004e446c	add	x9, x19, x20, lsl #2
00000000004e4470	ldr	w9, [x9, #0x4]
00000000004e4474	cmn	w9, #0x1
00000000004e4478	b.eq	0x4e4504
00000000004e447c	mov	x10, #0x0
00000000004e4480	add	x11, x19, x10
00000000004e4484	ldr	w12, [x11, #0x14]
00000000004e4488	cmp	w12, w9
00000000004e448c	b.eq	0x4e44a0
00000000004e4490	add	x10, x10, #0x4
00000000004e4494	cmp	x10, #0x10
00000000004e4498	b.ne	0x4e4480
00000000004e449c	b	0x4e4504
00000000004e44a0	ldrsw	x1, [x11, #0x24]
00000000004e44a4	cmn	w1, #0x1
00000000004e44a8	b.eq	0x4e4504
00000000004e44ac	ldr	x11, [x19, #0x38]
00000000004e44b0	ldr	x10, [x11, #0xdb0]
00000000004e44b4	add	x13, x10, x1, lsl #6
00000000004e44b8	ldrsw	x12, [x13]
00000000004e44bc	cbz	w12, 0x4e4504
00000000004e44c0	mov	w10, #0x0
00000000004e44c4	add	x0, x11, #0xdb0
00000000004e44c8	ldr	x11, [x13, #0x8]
00000000004e44cc	lsl	x12, x12, #3
00000000004e44d0	ldr	w13, [x11]
00000000004e44d4	cmp	w13, w9
00000000004e44d8	b.eq	0x4e44f0
00000000004e44dc	add	x11, x11, #0x8
00000000004e44e0	sub	w10, w10, #0x1
00000000004e44e4	subs	x12, x12, #0x8
00000000004e44e8	b.ne	0x4e44d0
00000000004e44ec	b	0x4e4504
00000000004e44f0	cmp	w10, #0x1
00000000004e44f4	b.eq	0x4e4504
00000000004e44f8	neg	w2, w10
00000000004e44fc	and	w3, w8, #0xff
00000000004e4500	bl	__ZN12ccRipplePool18SetBondCodeByIndexEiih
00000000004e4504	add	x20, x20, #0x1
00000000004e4508	cmp	x20, #0x4
00000000004e450c	b.ne	0x4e4460
00000000004e4510	ldp	x29, x30, [sp, #0x20]
00000000004e4514	ldp	x20, x19, [sp, #0x10]
00000000004e4518	ldp	x22, x21, [sp], #0x30
00000000004e451c	ret
```

### `ccSymm_Imp::PerceiveBondCodes()`

- **符号原名**：`__ZN10ccSymm_Imp17PerceiveBondCodesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000004e066c	stp	x24, x23, [sp, #-0x40]!
00000000004e0670	stp	x22, x21, [sp, #0x10]
00000000004e0674	stp	x20, x19, [sp, #0x20]
00000000004e0678	stp	x29, x30, [sp, #0x30]
00000000004e067c	add	x29, sp, #0x30
00000000004e0680	mov	x19, x0
00000000004e0684	ldr	w22, [x0, #0xec]
00000000004e0688	add	x20, x0, #0x78
00000000004e068c	mov	x0, x20
00000000004e0690	mov	w1, #-0x1
00000000004e0694	bl	__ZNK5ccSet7NextMemEi
00000000004e0698	cmn	w0, #0x1
00000000004e069c	b.eq	0x4e0724
00000000004e06a0	mov	x21, x0
00000000004e06a4	mov	w23, #0x3
00000000004e06a8	ldr	x0, [x19, #0x18]
00000000004e06ac	ldr	x8, [x0]
00000000004e06b0	ldr	x8, [x8, #0x1a8]
00000000004e06b4	mov	x1, x21
00000000004e06b8	blr	x8
00000000004e06bc	ldr	w24, [x0, #0x1c]
00000000004e06c0	cmp	w24, #0x5
00000000004e06c4	ccmp	w24, #0x8, #0x4, ne
00000000004e06c8	b.ne	0x4e06f4
00000000004e06cc	mov	w8, #0x5
00000000004e06d0	ldr	x9, [x19, #0xc98]
00000000004e06d4	strb	w8, [x9, w21, sxtw]
00000000004e06d8	mov	x0, x20
00000000004e06dc	mov	x1, x21
00000000004e06e0	bl	__ZNK5ccSet7NextMemEi
00000000004e06e4	mov	x21, x0
00000000004e06e8	cmn	w0, #0x1
00000000004e06ec	b.ne	0x4e06a8
00000000004e06f0	b	0x4e0724
00000000004e06f4	tbnz	w22, #0x9, 0x4e06cc
00000000004e06f8	mov	x0, x19
00000000004e06fc	mov	x1, x21
00000000004e0700	bl	__ZNK10ccSymm_Imp17IsBondDelocalizedEi
00000000004e0704	tbz	w0, #0x0, 0x4e0710
00000000004e0708	mov	w8, #0x4
00000000004e070c	b	0x4e06d0
00000000004e0710	sub	w8, w24, #0x1
00000000004e0714	add	w9, w24, #0x4
00000000004e0718	cmp	w8, #0x4
00000000004e071c	csel	w8, w9, w23, lo
00000000004e0720	b	0x4e06d0
00000000004e0724	ldp	x29, x30, [sp, #0x30]
00000000004e0728	ldp	x20, x19, [sp, #0x20]
00000000004e072c	ldp	x22, x21, [sp, #0x10]
00000000004e0730	ldp	x24, x23, [sp], #0x40
00000000004e0734	ret
```

### `ccSymm_Imp::AlphaAtoms(int) const`

- **符号原名**：`__ZNK10ccSymm_Imp10AlphaAtomsEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
00000000004e554c	sub	sp, sp, #0x90
00000000004e5550	stp	x22, x21, [sp, #0x60]
00000000004e5554	stp	x20, x19, [sp, #0x70]
00000000004e5558	stp	x29, x30, [sp, #0x80]
00000000004e555c	add	x29, sp, #0x80
00000000004e5560	mov	x20, x1
00000000004e5564	mov	x19, x8
00000000004e5568	ldrb	w8, [x0, #0xd68]
00000000004e556c	ldr	x21, [x0, #0xd80]
00000000004e5570	cbz	w8, 0x4e559c
00000000004e5574	add	x0, x21, #0x38
00000000004e5578	mov	x1, x20
00000000004e557c	bl	__ZNK10ccSetArrayixEi
00000000004e5580	mov	x1, x0
00000000004e5584	mov	x0, x19
00000000004e5588	ldp	x29, x30, [sp, #0x80]
00000000004e558c	ldp	x20, x19, [sp, #0x70]
00000000004e5590	ldp	x22, x21, [sp, #0x60]
00000000004e5594	add	sp, sp, #0x90
00000000004e5598	b	__ZN5ccSetC1ERKS_
00000000004e559c	mov	x22, x0
00000000004e55a0	add	x0, x21, #0x70
00000000004e55a4	mov	x1, x20
00000000004e55a8	bl	__ZNK10ccSetArrayixEi
00000000004e55ac	add	x1, x22, #0x78
00000000004e55b0	add	x8, sp, #0x8
00000000004e55b4	bl	__ZNK5ccSetanERKS_
00000000004e55b8	add	x1, sp, #0x8
00000000004e55bc	mov	x8, x19
00000000004e55c0	mov	x0, x21
00000000004e55c4	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
00000000004e55c8	add	x0, sp, #0x8
00000000004e55cc	bl	__ZN5ccSetD1Ev
00000000004e55d0	mov	x0, x19
00000000004e55d4	mov	x1, x20
00000000004e55d8	mov	w2, #0x0
00000000004e55dc	bl	__ZN5ccSet6SetMemEib
00000000004e55e0	ldp	x29, x30, [sp, #0x80]
00000000004e55e4	ldp	x20, x19, [sp, #0x70]
00000000004e55e8	ldp	x22, x21, [sp, #0x60]
00000000004e55ec	add	sp, sp, #0x90
00000000004e55f0	ret
00000000004e55f4	mov	x20, x0
00000000004e55f8	mov	x0, x19
00000000004e55fc	b	0x4e5608
00000000004e5600	mov	x20, x0
00000000004e5604	add	x0, sp, #0x8
00000000004e5608	bl	__ZN5ccSetD1Ev
00000000004e560c	mov	x0, x20
00000000004e5610	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::ConstructInitialOrbits()`

- **符号原名**：`__ZN10ccSymm_Imp22ConstructInitialOrbitsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000004dfa24	sub	sp, sp, #0x50
00000000004dfa28	stp	x22, x21, [sp, #0x20]
00000000004dfa2c	stp	x20, x19, [sp, #0x30]
00000000004dfa30	stp	x29, x30, [sp, #0x40]
00000000004dfa34	add	x29, sp, #0x40
00000000004dfa38	mov	x20, x0
00000000004dfa3c	add	x19, x0, #0x488
00000000004dfa40	ldr	x1, [x0, #0x18]
00000000004dfa44	add	x21, x0, #0x20
00000000004dfa48	add	x22, x0, #0x78
00000000004dfa4c	mov	x0, x19
00000000004dfa50	mov	x2, x21
00000000004dfa54	mov	x3, x22
00000000004dfa58	bl	__ZN8ccOrbits10InitializeERK10ccMoleculePK5ccSetS5_
00000000004dfa5c	stp	xzr, xzr, [sp, #0x8]
00000000004dfa60	str	xzr, [sp, #0x18]
00000000004dfa64	ldr	x0, [x20, #0x18]
00000000004dfa68	ldr	w1, [x20, #0xec]
00000000004dfa6c	ldrh	w5, [x20, #0xf0]
00000000004dfa70	add	x2, sp, #0x8
00000000004dfa74	mov	x3, x21
00000000004dfa78	mov	x4, x22
00000000004dfa7c	bl	__Z20ccCreateAtomCodes_32RK10ccMoleculejRNSt3__16vectorIjNS2_9allocatorIjEEEEPK5ccSetSA_t
00000000004dfa80	add	x1, sp, #0x8
00000000004dfa84	mov	x0, x19
00000000004dfa88	bl	__ZN8ccOrbits25CreateOrbitsFromAtomCodesERKNSt3__16vectorIjNS0_9allocatorIjEEEE
00000000004dfa8c	ldr	x0, [sp, #0x8]
00000000004dfa90	cbz	x0, 0x4dfa9c
00000000004dfa94	str	x0, [sp, #0x10]
00000000004dfa98	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004dfa9c	ldp	x29, x30, [sp, #0x40]
00000000004dfaa0	ldp	x20, x19, [sp, #0x30]
00000000004dfaa4	ldp	x22, x21, [sp, #0x20]
00000000004dfaa8	add	sp, sp, #0x50
00000000004dfaac	ret
00000000004dfab0	mov	x19, x0
00000000004dfab4	ldr	x0, [sp, #0x8]
00000000004dfab8	cbz	x0, 0x4dfac4
00000000004dfabc	str	x0, [sp, #0x10]
00000000004dfac0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004dfac4	mov	x0, x19
00000000004dfac8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::InitialPartititionFromSingletons()`

- **符号原名**：`__ZN10ccSymm_Imp32InitialPartititionFromSingletonsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000004e0738	sub	sp, sp, #0x80
00000000004e073c	stp	x20, x19, [sp, #0x60]
00000000004e0740	stp	x29, x30, [sp, #0x70]
00000000004e0744	add	x29, sp, #0x70
00000000004e0748	ldrh	w8, [x0, #0xf0]
00000000004e074c	cmp	w8, #0x18
00000000004e0750	b.lo	0x4e07a0
00000000004e0754	mov	x19, x0
00000000004e0758	ldr	w0, [x0, #0x74]
00000000004e075c	tbz	w0, #0x1f, 0x4e076c
00000000004e0760	add	x0, x19, #0x20
00000000004e0764	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004e0768	str	w0, [x19, #0x74]
00000000004e076c	cmp	w0, #0x65
00000000004e0770	b.lt	0x4e07a0
00000000004e0774	add	x0, sp, #0x8
00000000004e0778	mov	w1, #-0x1
00000000004e077c	bl	__ZN5ccSetC1Ei
00000000004e0780	add	x0, x19, #0x488
00000000004e0784	ldr	x1, [x19, #0x18]
00000000004e0788	add	x3, x19, #0xc98
00000000004e078c	add	x4, sp, #0x8
00000000004e0790	mov	w2, #0x0
00000000004e0794	bl	__ZN8ccOrbits23PartitionFromSingletonsERK10ccMoleculebRKNSt3__16vectorIhNS3_9allocatorIhEEEEP5ccSet
00000000004e0798	add	x0, sp, #0x8
00000000004e079c	bl	__ZN5ccSetD1Ev
00000000004e07a0	ldp	x29, x30, [sp, #0x70]
00000000004e07a4	ldp	x20, x19, [sp, #0x60]
00000000004e07a8	add	sp, sp, #0x80
00000000004e07ac	ret
00000000004e07b0	mov	x19, x0
00000000004e07b4	add	x0, sp, #0x8
00000000004e07b8	bl	__ZN5ccSetD1Ev
00000000004e07bc	mov	x0, x19
00000000004e07c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::TetCenter::TetCenter(ccSymm_Imp&, int, bool)`

- **符号原名**：`__ZN10ccSymm_Imp9TetCenterC2ERS_ib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000004e4560	stp	x22, x21, [sp, #-0x30]!
00000000004e4564	stp	x20, x19, [sp, #0x10]
00000000004e4568	stp	x29, x30, [sp, #0x20]
00000000004e456c	add	x29, sp, #0x20
00000000004e4570	mov	x20, x3
00000000004e4574	mov	x21, x1
00000000004e4578	mov	x19, x0
00000000004e457c	str	w2, [x0]
00000000004e4580	str	x1, [x0, #0x38]
00000000004e4584	ldr	x8, [x1, #0xd80]
00000000004e4588	add	x0, x8, #0x38
00000000004e458c	mov	x1, x2
00000000004e4590	bl	__ZNK10ccSetArrayixEi
00000000004e4594	add	x1, x21, #0x20
00000000004e4598	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000004e459c	mov	w8, #-0x1
00000000004e45a0	stp	w0, w8, [x19, #0x40]
00000000004e45a4	strb	wzr, [x19, #0x48]
00000000004e45a8	mov	x0, x19
00000000004e45ac	bl	__ZN10ccSymm_Imp9TetCenter20MakeSubstituentsListEv
00000000004e45b0	cbz	w20, 0x4e45bc
00000000004e45b4	mov	x0, x19
00000000004e45b8	bl	__ZN10ccSymm_Imp9TetCenter8SequenceEv
00000000004e45bc	mov	x0, x19
00000000004e45c0	ldp	x29, x30, [sp, #0x20]
00000000004e45c4	ldp	x20, x19, [sp, #0x10]
00000000004e45c8	ldp	x22, x21, [sp], #0x30
00000000004e45cc	ret
```

### `ccSymm_Imp::IsBondDelocalized(int) const`

- **符号原名**：`__ZNK10ccSymm_Imp17IsBondDelocalizedEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000004e3540	stp	x20, x19, [sp, #-0x20]!
00000000004e3544	stp	x29, x30, [sp, #0x10]
00000000004e3548	add	x29, sp, #0x10
00000000004e354c	mov	x19, x1
00000000004e3550	mov	x20, x0
00000000004e3554	ldr	x0, [x0, #0x18]
00000000004e3558	ldr	x8, [x0]
00000000004e355c	ldr	x8, [x8, #0x1a8]
00000000004e3560	blr	x8
00000000004e3564	ldr	w8, [x0, #0x1c]
00000000004e3568	cmp	w8, #0x6
00000000004e356c	b.eq	0x4e3580
00000000004e3570	mov	x0, x20
00000000004e3574	mov	x1, x19
00000000004e3578	bl	__ZNK10ccSymm_Imp16IsBondTautomericEi
00000000004e357c	tbz	w0, #0x0, 0x4e3590
00000000004e3580	mov	w0, #0x1
00000000004e3584	ldp	x29, x30, [sp, #0x10]
00000000004e3588	ldp	x20, x19, [sp], #0x20
00000000004e358c	ret
00000000004e3590	ldr	x0, [x20, #0x18]
00000000004e3594	mov	x1, x19
00000000004e3598	ldp	x29, x30, [sp, #0x10]
00000000004e359c	ldp	x20, x19, [sp], #0x20
00000000004e35a0	b	__ZNK10ccMolecule27IsBondCyclicallyAlternatingEi
```

### `ccSymm_Imp::UniqueAtoms() const`

- **符号原名**：`__ZNK10ccSymm_Imp11UniqueAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000004dc98c	sub	sp, sp, #0x80
00000000004dc990	stp	x20, x19, [sp, #0x60]
00000000004dc994	stp	x29, x30, [sp, #0x70]
00000000004dc998	add	x29, sp, #0x70
00000000004dc99c	mov	x19, x0
00000000004dc9a0	mov	x20, x8
00000000004dc9a4	add	x0, x0, #0xf8
00000000004dc9a8	add	x8, sp, #0x8
00000000004dc9ac	bl	__ZNK5ccSetcoEv
00000000004dc9b0	add	x1, x19, #0x320
00000000004dc9b4	add	x0, sp, #0x8
00000000004dc9b8	mov	x8, x20
00000000004dc9bc	bl	__ZNK5ccSetmiERKS_
00000000004dc9c0	add	x0, sp, #0x8
00000000004dc9c4	bl	__ZN5ccSetD1Ev
00000000004dc9c8	ldp	x29, x30, [sp, #0x70]
00000000004dc9cc	ldp	x20, x19, [sp, #0x60]
00000000004dc9d0	add	sp, sp, #0x80
00000000004dc9d4	ret
00000000004dc9d8	mov	x19, x0
00000000004dc9dc	add	x0, sp, #0x8
00000000004dc9e0	bl	__ZN5ccSetD1Ev
00000000004dc9e4	mov	x0, x19
00000000004dc9e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::UniqueBonds() const`

- **符号原名**：`__ZNK10ccSymm_Imp11UniqueBondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000004dc9f4	sub	sp, sp, #0x80
00000000004dc9f8	stp	x20, x19, [sp, #0x60]
00000000004dc9fc	stp	x29, x30, [sp, #0x70]
00000000004dca00	add	x29, sp, #0x70
00000000004dca04	mov	x19, x0
00000000004dca08	mov	x20, x8
00000000004dca0c	add	x0, x0, #0x150
00000000004dca10	add	x8, sp, #0x8
00000000004dca14	bl	__ZNK5ccSetcoEv
00000000004dca18	add	x1, x19, #0x378
00000000004dca1c	add	x0, sp, #0x8
00000000004dca20	mov	x8, x20
00000000004dca24	bl	__ZNK5ccSetmiERKS_
00000000004dca28	add	x0, sp, #0x8
00000000004dca2c	bl	__ZN5ccSetD1Ev
00000000004dca30	ldp	x29, x30, [sp, #0x70]
00000000004dca34	ldp	x20, x19, [sp, #0x60]
00000000004dca38	add	sp, sp, #0x80
00000000004dca3c	ret
00000000004dca40	mov	x19, x0
00000000004dca44	add	x0, sp, #0x8
00000000004dca48	bl	__ZN5ccSetD1Ev
00000000004dca4c	mov	x0, x19
00000000004dca50	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSymm_Imp::CreateOneStereoEntryForDb(int, int, int)`

- **符号原名**：`__ZN10ccSymm_Imp25CreateOneStereoEntryForDbEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000004e4178	cmp	w1, w2
00000000004e417c	b.ne	0x4e4184
00000000004e4180	ret
00000000004e4184	stp	x22, x21, [sp, #-0x30]!
00000000004e4188	stp	x20, x19, [sp, #0x10]
00000000004e418c	stp	x29, x30, [sp, #0x20]
00000000004e4190	add	x29, sp, #0x20
00000000004e4194	mov	x20, x2
00000000004e4198	mov	x19, x1
00000000004e419c	add	x21, x0, #0xdb0
00000000004e41a0	and	w22, w3, #0xff
00000000004e41a4	mov	x0, x21
00000000004e41a8	mov	x3, x22
00000000004e41ac	bl	__ZN12ccRipplePool17SetBondCodeByAtomEiih
00000000004e41b0	mov	x0, x21
00000000004e41b4	mov	x1, x20
00000000004e41b8	mov	x2, x19
00000000004e41bc	mov	x3, x22
00000000004e41c0	ldp	x29, x30, [sp, #0x20]
00000000004e41c4	ldp	x20, x19, [sp, #0x10]
00000000004e41c8	ldp	x22, x21, [sp], #0x30
00000000004e41cc	b	__ZN12ccRipplePool17SetBondCodeByAtomEiih
```

### `ccSymm_Imp::ForceColoredAtomsAndBondsDistinct()`

- **符号原名**：`__ZN10ccSymm_Imp33ForceColoredAtomsAndBondsDistinctEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000004e061c	ldrb	w8, [x0, #0x5b0]
00000000004e0620	cbz	w8, 0x4e0640
00000000004e0624	add	x8, x0, #0x5e8
00000000004e0628	add	x9, x0, #0x5f0
00000000004e062c	ldr	x8, [x8]
00000000004e0630	ldr	x9, [x9]
00000000004e0634	cmp	x8, x9
00000000004e0638	b.ne	0x4e0650
00000000004e063c	ret
00000000004e0640	ldr	x8, [x0, #0x5b8]
00000000004e0644	ldr	x9, [x0, #0x5c0]
00000000004e0648	cmp	x8, x9
00000000004e064c	b.eq	0x4e0660
00000000004e0650	add	x8, x0, #0x488
00000000004e0654	ldr	x1, [x0, #0x18]
00000000004e0658	mov	x0, x8
00000000004e065c	b	__ZN8ccOrbits10ApplyColorERK10ccMolecule
00000000004e0660	add	x8, x0, #0x5d0
00000000004e0664	add	x9, x0, #0x5d8
00000000004e0668	b	0x4e062c
```

