# 类反汇编规范：`SelfOrganizingSDG`

- **所属子系统**：`03_layout_cleanup`
- **二进制来源**：`CoreChemistry`
- **方法总数**：79

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SelfOrganizingSDG::~SelfOrganizingSDG()` | 16 | Medium |
| `SelfOrganizingSDG::Parameters::Parameters(ccMolecule&, ccStereoCIP const&, int)` | 198 | Complex |
| `SelfOrganizingSDG::Parameters::CollectPoints()` | 44 | Complex |
| `SelfOrganizingSDG::Parameters::PerceiveMolecule()` | 250 | Complex |
| `SelfOrganizingSDG::Parameters::PerceivePlanes()` | 272 | Complex |
| `SelfOrganizingSDG::Parameters::PerceiveChains()` | 492 | Complex |
| `SelfOrganizingSDG::Parameters::Parameters(ccMolecule&, ccStereoCIP const&, int)` | 1 | Trivial/Inline |
| `SelfOrganizingSDG::Parameters::EnsureOutOfXYPlane()` | 258 | Complex |
| `SelfOrganizingSDG::Parameters::IsAtomFrozen(int) const` | 8 | Medium |
| `SelfOrganizingSDG::DistanceConstraint::IsOneSided() const` | 8 | Medium |
| `SelfOrganizingSDG::DistanceConstraint::IsUpperBound() const` | 4 | Trivial/Inline |
| `SelfOrganizingSDG::DistanceConstraint::IsLowerBound() const` | 5 | Medium |
| `SelfOrganizingSDG::DistanceConstraint::IsTorsion() const` | 5 | Medium |
| `SelfOrganizingSDG::DistanceConstraint::IsPlanar() const` | 4 | Trivial/Inline |
| `SelfOrganizingSDG::DistanceConstraint::IsNonBondedLowerBound() const` | 4 | Trivial/Inline |
| `SelfOrganizingSDG::Parameters::MakeAngleType(int, int, int)` | 7 | Medium |
| `SelfOrganizingSDG::Parameters::MakeBondType(int, int)` | 6 | Medium |
| `SelfOrganizingSDG::Parameters::GetDistance(int, int) const` | 23 | Medium |
| `SelfOrganizingSDG::Parameters::SetFrozenAtoms(ccSet const&)` | 34 | Complex |
| `SelfOrganizingSDG::Parameters::MakeTorsionInfo(SelfOrganizingSDG::AtomChain const&, double)` | 110 | Complex |
| `SelfOrganizingSDG::AtomChain::GetAtom(int) const` | 4 | Trivial/Inline |
| `SelfOrganizingSDG::DistancesFromAngles::DistancesFromAngles(SelfOrganizingSDG::DistancesFromAngles::InputData const&)` | 1 | Trivial/Inline |
| `SelfOrganizingSDG::Parameters::AddTorsionConstraint(SelfOrganizingSDG::AtomChain const&, double)` | 84 | Complex |
| `SelfOrganizingSDG::Parameters::AreBothAtomsFrozen(int, int) const` | 16 | Medium |
| `SelfOrganizingSDG::DistanceConstraint::DistanceConstraint(int, int, double, SelfOrganizingSDG::DistanceConstraint::SourceType)` | 15 | Medium |
| `SelfOrganizingSDG::Parameters::AddTorsionConstraintBounds(SelfOrganizingSDG::AtomChain const&)` | 90 | Complex |
| `SelfOrganizingSDG::Parameters::PerceiveBondDistances()` | 87 | Complex |
| `SelfOrganizingSDG::Parameters::AdjustForMulticenters()` | 399 | Complex |
| `SelfOrganizingSDG::Parameters::PerceiveAngleDistances()` | 324 | Complex |
| `SelfOrganizingSDG::Parameters::PerceiveTorsionalBounds()` | 18 | Medium |
| `SelfOrganizingSDG::Parameters::PerceiveTorsionalDistances()` | 625 | Complex |
| `SelfOrganizingSDG::AtomChain::Reverse()` | 15 | Medium |
| `SelfOrganizingSDG::Parameters::GetTorsionAngleInDegrees(SelfOrganizingSDG::AtomChain const&) const` | 17 | Medium |
| `SelfOrganizingSDG::Parameters::PerceiveDistances()` | 23 | Medium |
| `SelfOrganizingSDG::Parameters::PerceiveNonBondedDistances()` | 287 | Complex |
| `SelfOrganizingSDG::AtomChain::AtomChain(int, int)` | 1 | Trivial/Inline |
| `SelfOrganizingSDG::AtomChain::AtomChain(int, int, int)` | 19 | Medium |
| `SelfOrganizingSDG::AtomChain::AtomChain(int, int, int, int)` | 19 | Medium |
| `SelfOrganizingSDG::Parameters::ApplyErrors()` | 71 | Complex |
| `SelfOrganizingSDG::Parameters::RegisterError(SelfOrganizingSDG::DistanceConstraint const&, double, double)` | 119 | Complex |
| `SelfOrganizingSDG::Parameters::CenterPoints()` | 35 | Complex |
| `SelfOrganizingSDG::Parameters::MeasureError(SelfOrganizingSDG::DistanceConstraint const&) const` | 41 | Complex |
| `SelfOrganizingSDG::DistanceConstraint::DistanceConstraint(int, int, double, SelfOrganizingSDG::DistanceConstraint::SourceType)` | 15 | Medium |
| `SelfOrganizingSDG::DistancesFromAngles::DistancesFromAngles(SelfOrganizingSDG::DistancesFromAngles::InputData const&)` | 123 | Complex |
| `SelfOrganizingSDG::AtomChain::AtomChain(int, int)` | 22 | Medium |
| `SelfOrganizingSDG::AtomChain::Add(int)` | 57 | Complex |
| `SelfOrganizingSDG::AtomChain::AtomChain(int, int, int)` | 19 | Medium |
| `SelfOrganizingSDG::AtomChain::AtomChain(int, int, int, int)` | 19 | Medium |
| `SelfOrganizingSDG::Get3DChiralConstraints(ccMolecule&, ccStereoCIP const&)` | 142 | Complex |
| `SelfOrganizingSDG::ChiralConstraint::ChiralConstraint(int, int, int, int, std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>> const&)` | 18 | Medium |
| `SelfOrganizingSDG::AddZCoordinate(ccMolecule&, ccStereoCIP const&, ccSet const&)` | 840 | Complex |
| `SelfOrganizingSDG::FillImplicitHydrogens(ccMolecule&)` | 284 | Complex |
| `SelfOrganizingSDG::CompleteHsIn3D(ccMolecule&)` | 262 | Complex |
| `SelfOrganizingSDG::RestoreCenterAndScale(ccMolecule&) const` | 56 | Complex |
| `SelfOrganizingSDG::ValidateAndNormalizeMulticenters(ccMolecule&)` | 276 | Complex |
| `SelfOrganizingSDG::TestIf3D(ccMolecule&)` | 170 | Complex |
| `SelfOrganizingSDG::CenterAndScale(ccMolecule&)` | 26 | Medium |
| `SelfOrganizingSDG::Ensure2DCoordinates(ccMolecule&)` | 23 | Medium |
| `SelfOrganizingSDG::DoDistanceConstraint(SelfOrganizingSDG::Parameters&, SelfOrganizingSDG::DistanceConstraint const&) const` | 90 | Complex |
| `SelfOrganizingSDG::DoChiralConstraint(SelfOrganizingSDG::Parameters&, SelfOrganizingSDG::ChiralConstraint const&) const` | 168 | Complex |
| `SelfOrganizingSDG::ChiralConstraint::GetError(std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>> const&) const` | 37 | Complex |
| `SelfOrganizingSDG::Run(SelfOrganizingSDG::Parameters&, unsigned long)` | 80 | Complex |
| `SelfOrganizingSDG::GetConvergenceThreshold() const` | 3 | Trivial/Inline |
| `SelfOrganizingSDG::Generate3DCoordinates(ccMolecule&)` | 31 | Medium |
| `SelfOrganizingSDG::Generate3DCoordinates(ccMolecule&, ccSet const&)` | 310 | Complex |
| `SelfOrganizingSDG::PrepareForMinimization(SelfOrganizingSDG::Parameters&) const` | 39 | Complex |
| `SelfOrganizingSDG::Finalize(SelfOrganizingSDG::Parameters&) const` | 24 | Medium |
| `SelfOrganizingSDG::ApplyNewCoordinates(SelfOrganizingSDG::Parameters&) const` | 45 | Complex |
| `SelfOrganizingSDG::AlignBack(SelfOrganizingSDG::Parameters&) const` | 103 | Complex |
| `SelfOrganizingSDG::SelfOrganizingSDG()` | 36 | Complex |
| `SelfOrganizingSDG::SelfOrganizingSDG()` | 1 | Trivial/Inline |
| `SelfOrganizingSDG::IsSourceScalePreserved() const` | 2 | Trivial/Inline |
| `SelfOrganizingSDG::SetScalePreservation(bool)` | 2 | Trivial/Inline |
| `SelfOrganizingSDG::PlanarRegion::AddPoint(int)` | 57 | Complex |
| `SelfOrganizingSDG::ChiralConstraint::GetNormal(std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>> const&) const` | 44 | Complex |
| `SelfOrganizingSDG::ChiralConstraint::GetSignedDistance(std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>> const&) const` | 30 | Medium |
| `SelfOrganizingSDG::ChiralConstraint::ChiralConstraint(int, int, int, int, std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>> const&)` | 18 | Medium |
| `SelfOrganizingSDG::Parameters::~Parameters()` | 72 | Complex |
| `SelfOrganizingSDG::AtomChain* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<SelfOrganizingSDG::AtomChain>, SelfOrganizingSDG::AtomChain*, SelfOrganizingSDG::AtomChain*, SelfOrganizingSDG::AtomChain*>(std::__1::allocator<SelfOrganizingSDG::AtomChain>&, SelfOrganizingSDG::AtomChain*, SelfOrganizingSDG::AtomChain*, SelfOrganizingSDG::AtomChain*)` | 44 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SelfOrganizingSDG::AddZCoordinate(ccMolecule&, ccStereoCIP const&, ccSet const&)`

- **符号原名**：`__ZN17SelfOrganizingSDG14AddZCoordinateER10ccMoleculeRK11ccStereoCIPRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：840 行

```asm
0000000000157764	stp	d13, d12, [sp, #-0x90]!
0000000000157768	stp	d11, d10, [sp, #0x10]
000000000015776c	stp	d9, d8, [sp, #0x20]
0000000000157770	stp	x28, x27, [sp, #0x30]
0000000000157774	stp	x26, x25, [sp, #0x40]
0000000000157778	stp	x24, x23, [sp, #0x50]
000000000015777c	stp	x22, x21, [sp, #0x60]
0000000000157780	stp	x20, x19, [sp, #0x70]
0000000000157784	stp	x29, x30, [sp, #0x80]
0000000000157788	add	x29, sp, #0x80
000000000015778c	sub	sp, sp, #0x190
0000000000157790	mov	x21, x3
0000000000157794	str	x2, [sp, #0x58]
0000000000157798	mov	x23, x1
000000000015779c	mov	x24, x0
00000000001577a0	mov	x20, x8
00000000001577a4	adrp	x8, 2125 ; 0x9a4000
00000000001577a8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001577ac	ldr	x8, [x8]
00000000001577b0	stur	x8, [x29, #-0x90]
00000000001577b4	mov	x22, x20
00000000001577b8	str	xzr, [x22, #0x8]!
00000000001577bc	str	xzr, [x20, #0x10]
00000000001577c0	str	x22, [x20]
00000000001577c4	ldrb	w8, [x0, #0x99]
00000000001577c8	cbz	w8, 0x157828
00000000001577cc	sub	x19, x29, #0xd0
00000000001577d0	sub	x8, x29, #0xd0
00000000001577d4	mov	x0, x24
00000000001577d8	mov	x1, x23
00000000001577dc	ldr	x2, [sp, #0x58]
00000000001577e0	bl	__ZN17SelfOrganizingSDG22Get3DChiralConstraintsER10ccMoleculeRK11ccStereoCIP
00000000001577e4	ldr	x1, [x20, #0x8]
00000000001577e8	mov	x0, x20
00000000001577ec	bl	__ZNSt3__16__treeINS_12__value_typeIiN17SelfOrganizingSDG16ChiralConstraintEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000001577f0	ldp	x8, x1, [x29, #-0xd0]
00000000001577f4	stp	x8, x1, [x20]
00000000001577f8	ldur	x8, [x29, #-0xc0]
00000000001577fc	str	x8, [x20, #0x10]
0000000000157800	cbz	x8, 0x15781c
0000000000157804	add	x8, x19, #0x8
0000000000157808	str	x22, [x1, #0x10]
000000000015780c	stur	x8, [x29, #-0xd0]
0000000000157810	stp	xzr, xzr, [x8]
0000000000157814	mov	x1, #0x0
0000000000157818	b	0x157820
000000000015781c	str	x22, [x20]
0000000000157820	sub	x0, x29, #0xd0
0000000000157824	bl	__ZNSt3__16__treeINS_12__value_typeIiN17SelfOrganizingSDG16ChiralConstraintEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000157828	ldr	d8, [x24, #0x90]
000000000015782c	mov	x0, x23
0000000000157830	mov	w1, #0x20
0000000000157834	mov	w2, #0x10
0000000000157838	mov	w3, #0x0
000000000015783c	mov	x4, #0x0
0000000000157840	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000157844	str	x0, [sp, #0x70]
0000000000157848	mov	x0, x23
000000000015784c	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
0000000000157850	mov	x0, x23
0000000000157854	bl	__ZNK10ccMolecule9GetStereoEv
0000000000157858	mov	x0, x23
000000000015785c	bl	__ZNK10ccMolecule5GetPDEv
0000000000157860	mov	x27, x0
0000000000157864	sub	x8, x29, #0xd0
0000000000157868	add	x19, x8, #0x8
000000000015786c	add	x8, x8, #0x10
0000000000157870	stp	xzr, xzr, [x29, #-0xc0]
0000000000157874	adrp	x9, 2161 ; 0x9c8000
0000000000157878	add	x9, x9, #0xe40
000000000015787c	add	x9, x9, #0x10
0000000000157880	stp	x9, x8, [x29, #-0xd0]
0000000000157884	stur	xzr, [x29, #-0xb0]
0000000000157888	sub	x0, x29, #0xd0
000000000015788c	mov	x1, x23
0000000000157890	bl	__ZN13csForceFields19UniversalForceField16RegisterMoleculeERK10ccMolecule
0000000000157894	str	x22, [sp, #0x50]
0000000000157898	stp	xzr, xzr, [x29, #-0xe8]
000000000015789c	stur	xzr, [x29, #-0xd8]
00000000001578a0	ldp	x1, x2, [x24]
00000000001578a4	sub	x8, x2, x1
00000000001578a8	asr	x8, x8, #3
00000000001578ac	mov	x9, #-0x5555555555555556
00000000001578b0	movk	x9, #0xaaab
00000000001578b4	mul	x3, x8, x9
00000000001578b8	sub	x0, x29, #0xe8
00000000001578bc	bl	__ZNSt3__16vectorI9ccPoint3DNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000001578c0	str	x24, [sp, #0x78]
00000000001578c4	str	x20, [sp, #0x68]
00000000001578c8	sub	x8, x29, #0x100
00000000001578cc	stp	xzr, xzr, [x29, #-0xf8]
00000000001578d0	add	x8, x8, #0x8
00000000001578d4	stur	x8, [x29, #-0x100]
00000000001578d8	add	x8, sp, #0xf8
00000000001578dc	sub	x0, x29, #0xd0
00000000001578e0	bl	__ZNK13csForceFields19UniversalForceField21GetCumuleneParametersEv
00000000001578e4	str	x19, [sp]
00000000001578e8	ldp	x19, x20, [sp, #0xf8]
00000000001578ec	cmp	x19, x20
00000000001578f0	b.eq	0x157950
00000000001578f4	sub	x8, x29, #0xa8
00000000001578f8	add	x26, x8, #0x8
00000000001578fc	adrp	x28, 2125 ; 0x9a4000
0000000000157900	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000157904	ldrb	w8, [x19, #0x10]
0000000000157908	tbz	w8, #0x0, 0x157944
000000000015790c	mov	x1, x19
0000000000157910	ldr	d0, [x1], #0x8
0000000000157914	stur	d0, [x29, #-0xa8]
0000000000157918	str	x1, [sp, #0xd8]
000000000015791c	sub	x0, x29, #0x100
0000000000157920	add	x3, sp, #0xd8
0000000000157924	add	x4, sp, #0xc0
0000000000157928	mov	x2, x28
000000000015792c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000157930	add	x0, x0, #0x28
0000000000157934	sub	x1, x29, #0xa8
0000000000157938	mov	x2, x26
000000000015793c	mov	w3, #0x2
0000000000157940	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPKiS6_EEvT_T0_l
0000000000157944	add	x19, x19, #0x38
0000000000157948	cmp	x19, x20
000000000015794c	b.ne	0x157904
0000000000157950	str	wzr, [sp, #0xf4]
0000000000157954	ldr	x20, [sp, #0x78]
0000000000157958	ldr	w8, [x20, #0x70]
000000000015795c	cmp	w8, #0x1
0000000000157960	ldr	x19, [sp, #0x50]
0000000000157964	b.lt	0x1582a4
0000000000157968	mov	w1, #0x0
000000000015796c	adrp	x8, 2054 ; 0x95d000
0000000000157970	ldr	d0, [x8, #0x370]
0000000000157974	add	x8, sp, #0xd8
0000000000157978	add	x26, x8, #0x8
000000000015797c	fmul	d8, d8, d0
0000000000157980	sub	x8, x29, #0xa8
0000000000157984	add	x22, x8, #0x8
0000000000157988	add	x8, sp, #0xc0
000000000015798c	add	x8, x8, #0x8
0000000000157990	stp	x21, x8, [sp, #0x40]
0000000000157994	add	x8, sp, #0xa8
0000000000157998	add	x8, x8, #0x10
000000000015799c	str	x8, [sp, #0x8]
00000000001579a0	add	x27, x27, #0x5a8
00000000001579a4	add	x8, sp, #0x90
00000000001579a8	orr	x8, x8, #0x4
00000000001579ac	str	x8, [sp, #0x60]
00000000001579b0	mov	w24, #0x18
00000000001579b4	fmov.2d	v0, #0.50000000
00000000001579b8	str	q0, [sp, #0x10]
00000000001579bc	fmov	d9, #0.50000000
00000000001579c0	ldr	x9, [x19]
00000000001579c4	cbz	x9, 0x1579fc
00000000001579c8	mov	x8, x19
00000000001579cc	ldr	w10, [x9, #0x1c]
00000000001579d0	add	x11, x9, #0x8
00000000001579d4	cmp	w10, w1
00000000001579d8	csel	x10, x11, x9, lt
00000000001579dc	csel	x8, x8, x9, lt
00000000001579e0	ldr	x9, [x10]
00000000001579e4	cbnz	x9, 0x1579cc
00000000001579e8	cmp	x8, x19
00000000001579ec	b.eq	0x1579fc
00000000001579f0	ldr	w8, [x8, #0x1c]
00000000001579f4	cmp	w1, w8
00000000001579f8	b.ge	0x158224
00000000001579fc	mov	x0, x21
0000000000157a00	bl	__ZNK5ccSet5IsMemEi
0000000000157a04	tbz	w0, #0x0, 0x158224
0000000000157a08	ldrsw	x1, [sp, #0xf4]
0000000000157a0c	ldr	x8, [sp, #0x70]
0000000000157a10	ldr	x8, [x8, #0x38]
0000000000157a14	mov	w9, #0x38
0000000000157a18	smull	x9, w1, w9
0000000000157a1c	ldr	w20, [x8, x9]
0000000000157a20	ldr	x0, [sp, #0x58]
0000000000157a24	mov	w2, #0x1
0000000000157a28	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
0000000000157a2c	ldr	w8, [sp, #0xf4]
0000000000157a30	tbnz	w8, #0x1f, 0x157a50
0000000000157a34	ldr	x9, [sp, #0x58]
0000000000157a38	ldp	x9, x10, [x9, #0xa8]
0000000000157a3c	sub	x10, x10, x9
0000000000157a40	cmp	x8, x10, asr #2
0000000000157a44	b.hs	0x157a50
0000000000157a48	ldr	w10, [x9, x8, lsl #2]
0000000000157a4c	b	0x157a54
0000000000157a50	mov	w10, #0x0
0000000000157a54	mov	w9, #0x0
0000000000157a58	sub	w11, w0, #0x2
0000000000157a5c	cmp	w11, #0x9
0000000000157a60	b.hi	0x157ac8
0000000000157a64	mov	w28, #0x1
0000000000157a68	adrp	x14, 2054 ; 0x95d000
0000000000157a6c	add	x14, x14, #0x39e
0000000000157a70	adr	x12, #20
0000000000157a74	ldrb	w13, [x14, x11]
0000000000157a78	add	x12, x12, x13, lsl #2
0000000000157a7c	mov	x11, x9
0000000000157a80	br	x12
0000000000157a84	mov	w11, #0x0
0000000000157a88	mov	w9, #0x1
0000000000157a8c	b	0x157acc
0000000000157a90	cmp	w10, #0x1
0000000000157a94	cset	w9, eq
0000000000157a98	cmp	w10, #0x2
0000000000157a9c	b	0x157aac
0000000000157aa0	cmp	w10, #0x2
0000000000157aa4	cset	w9, eq
0000000000157aa8	cmp	w10, #0x1
0000000000157aac	cset	w10, eq
0000000000157ab0	b.ne	0x157abc
0000000000157ab4	mov	w28, #0x1
0000000000157ab8	b	0x157ad0
0000000000157abc	eor	w10, w9, w10
0000000000157ac0	eor	w11, w10, #0x1
0000000000157ac4	b	0x157acc
0000000000157ac8	mov	x11, x9
0000000000157acc	orr	w28, w9, w11
0000000000157ad0	stp	xzr, xzr, [x26]
0000000000157ad4	str	x26, [sp, #0xd8]
0000000000157ad8	stp	xzr, xzr, [x22]
0000000000157adc	stur	x22, [x29, #-0xa8]
0000000000157ae0	ldr	x9, [sp, #0x48]
0000000000157ae4	stp	xzr, xzr, [x9]
0000000000157ae8	stp	xzr, x9, [sp, #0xb8]
0000000000157aec	stp	xzr, xzr, [sp, #0xa8]
0000000000157af0	ldur	x9, [x29, #-0xf8]
0000000000157af4	cbz	x9, 0x157b28
0000000000157af8	ldr	w10, [x9, #0x20]
0000000000157afc	cmp	w8, w10
0000000000157b00	b.lt	0x157b10
0000000000157b04	cmp	w10, w8
0000000000157b08	b.ge	0x157b1c
0000000000157b0c	add	x9, x9, #0x8
0000000000157b10	ldr	x9, [x9]
0000000000157b14	cbnz	x9, 0x157af8
0000000000157b18	b	0x157b28
0000000000157b1c	ldr	x8, [sp, #0x78]
0000000000157b20	ldrb	w8, [x8, #0x99]
0000000000157b24	cbz	w8, 0x157cb8
0000000000157b28	cmp	w20, #0x1
0000000000157b2c	b.lt	0x157d88
0000000000157b30	mov	x21, #0x0
0000000000157b34	ldrsw	x8, [sp, #0xf4]
0000000000157b38	ldr	x9, [sp, #0x70]
0000000000157b3c	ldr	x9, [x9, #0x38]
0000000000157b40	mov	w10, #0x38
0000000000157b44	smaddl	x8, w8, w10, x9
0000000000157b48	ldr	x8, [x8, #0x30]
; ... (truncated 590 instructions)
```

### `SelfOrganizingSDG::Parameters::PerceiveTorsionalDistances()`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters26PerceiveTorsionalDistancesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：625 行

```asm
0000000000155d08	sub	sp, sp, #0x1a0
0000000000155d0c	stp	d13, d12, [sp, #0x110]
0000000000155d10	stp	d11, d10, [sp, #0x120]
0000000000155d14	stp	d9, d8, [sp, #0x130]
0000000000155d18	stp	x28, x27, [sp, #0x140]
0000000000155d1c	stp	x26, x25, [sp, #0x150]
0000000000155d20	stp	x24, x23, [sp, #0x160]
0000000000155d24	stp	x22, x21, [sp, #0x170]
0000000000155d28	stp	x20, x19, [sp, #0x180]
0000000000155d2c	stp	x29, x30, [sp, #0x190]
0000000000155d30	add	x29, sp, #0x190
0000000000155d34	sub	x8, x29, #0xa8
0000000000155d38	add	x8, x8, #0x8
0000000000155d3c	stp	xzr, xzr, [x29, #-0xa0]
0000000000155d40	str	x8, [sp, #0x10]
0000000000155d44	stur	x8, [x29, #-0xa8]
0000000000155d48	ldp	x20, x22, [x0, #0xb0]
0000000000155d4c	cmp	x20, x22
0000000000155d50	b.eq	0x1565d4
0000000000155d54	mov	x19, x0
0000000000155d58	add	x23, sp, #0xb8
0000000000155d5c	adrp	x21, 2127 ; 0x9a4000
0000000000155d60	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000155d64	ldr	x8, [x20]
0000000000155d68	ldp	w10, w11, [x8, #0x4]
0000000000155d6c	cmp	w10, w11
0000000000155d70	b.le	0x155db0
0000000000155d74	ldr	x12, [x20, #0x8]
0000000000155d78	sub	x9, x12, #0x4
0000000000155d7c	cmp	x8, x12
0000000000155d80	ccmp	x9, x8, #0x0, ne
0000000000155d84	b.ls	0x155db0
0000000000155d88	add	x10, x8, #0x4
0000000000155d8c	ldur	w11, [x10, #-0x4]
0000000000155d90	ldr	w12, [x9]
0000000000155d94	stur	w12, [x10, #-0x4]
0000000000155d98	str	w11, [x9], #-0x4
0000000000155d9c	add	x11, x10, #0x4
0000000000155da0	cmp	x10, x9
0000000000155da4	mov	x10, x11
0000000000155da8	b.lo	0x155d8c
0000000000155dac	ldp	w10, w11, [x8, #0x4]
0000000000155db0	mov	w8, w10
0000000000155db4	bfi	x8, x11, #32, #32
0000000000155db8	str	x8, [sp, #0xb8]
0000000000155dbc	stur	x23, [x29, #-0xc0]
0000000000155dc0	sub	x0, x29, #0xa8
0000000000155dc4	add	x1, sp, #0xb8
0000000000155dc8	sub	x3, x29, #0xc0
0000000000155dcc	add	x4, sp, #0xa0
0000000000155dd0	mov	x2, x21
0000000000155dd4	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEENS_6vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS6_EEEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSL_IJEEEEEENS2_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
0000000000155dd8	mov	x8, x0
0000000000155ddc	add	x0, x0, #0x28
0000000000155de0	ldp	x9, x8, [x8, #0x30]
0000000000155de4	cmp	x9, x8
0000000000155de8	b.hs	0x155df8
0000000000155dec	mov	x1, x20
0000000000155df0	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE22__construct_one_at_endB8ue170006IJRS2_EEEvDpOT_
0000000000155df4	b	0x155e00
0000000000155df8	mov	x1, x20
0000000000155dfc	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE24__emplace_back_slow_pathIJRS2_EEEvDpOT_
0000000000155e00	add	x20, x20, #0x18
0000000000155e04	cmp	x20, x22
0000000000155e08	b.ne	0x155d64
0000000000155e0c	ldur	x11, [x29, #-0xa8]
0000000000155e10	ldr	x8, [sp, #0x10]
0000000000155e14	cmp	x11, x8
0000000000155e18	b.eq	0x1565d4
0000000000155e1c	add	x8, sp, #0xb8
0000000000155e20	add	x9, x8, #0x8
0000000000155e24	add	x8, sp, #0xa0
0000000000155e28	add	x8, x8, #0x8
0000000000155e2c	stp	x8, x9, [sp]
0000000000155e30	add	x8, sp, #0x88
0000000000155e34	add	x12, x8, #0x8
0000000000155e38	add	x8, sp, #0x70
0000000000155e3c	add	x13, x8, #0x8
0000000000155e40	add	x8, sp, #0x58
0000000000155e44	add	x20, x8, #0x10
0000000000155e48	mov	x24, #-0x5555555555555556
0000000000155e4c	movk	x24, #0xaaab
0000000000155e50	mov	w25, #0x18
0000000000155e54	movi	d9, #0000000000000000
0000000000155e58	fmov	d10, #30.00000000
0000000000155e5c	adrp	x8, 2056 ; 0x95d000
0000000000155e60	ldr	d8, [x8, #0x328]
0000000000155e64	adrp	x8, 2052 ; 0x959000
0000000000155e68	ldr	d11, [x8, #0x478]
0000000000155e6c	mov	x28, #0x7ffffffffffffff0
0000000000155e70	mov	x27, #0xfffffffffffffff
0000000000155e74	stp	x13, x12, [sp, #0x20]
0000000000155e78	ldrsw	x9, [x11, #0x20]
0000000000155e7c	ldr	x8, [x19, #0x38]
0000000000155e80	lsr	x10, x9, #3
0000000000155e84	and	x10, x10, #0x1ffffffffffffff8
0000000000155e88	ldr	x10, [x8, x10]
0000000000155e8c	lsr	x9, x10, x9
0000000000155e90	tbz	w9, #0x0, 0x155eb4
0000000000155e94	ldrsw	x9, [x11, #0x24]
0000000000155e98	lsr	x10, x9, #3
0000000000155e9c	and	x10, x10, #0x1ffffffffffffff8
0000000000155ea0	ldr	x8, [x8, x10]
0000000000155ea4	lsr	x8, x8, x9
0000000000155ea8	and	w8, w8, #0x1
0000000000155eac	str	w8, [sp, #0x34]
0000000000155eb0	b	0x155eb8
0000000000155eb4	str	wzr, [sp, #0x34]
0000000000155eb8	stp	xzr, xzr, [x29, #-0xc0]
0000000000155ebc	stur	xzr, [x29, #-0xb0]
0000000000155ec0	ldp	x1, x2, [x11, #0x28]
0000000000155ec4	str	x11, [sp, #0x18]
0000000000155ec8	sub	x8, x2, x1
0000000000155ecc	asr	x8, x8, #3
0000000000155ed0	mul	x3, x8, x24
0000000000155ed4	sub	x0, x29, #0xc0
0000000000155ed8	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000155edc	ldr	x8, [sp, #0x8]
0000000000155ee0	stp	xzr, xzr, [x8]
0000000000155ee4	str	x8, [sp, #0xb8]
0000000000155ee8	ldr	x8, [sp]
0000000000155eec	stp	xzr, xzr, [x8]
0000000000155ef0	str	x8, [sp, #0xa0]
0000000000155ef4	ldp	x21, x26, [x29, #-0xc0]
0000000000155ef8	mov	x22, x21
0000000000155efc	cmp	x21, x26
0000000000155f00	b.eq	0x155f88
0000000000155f04	ldr	x8, [x21]
0000000000155f08	ldr	w8, [x8]
0000000000155f0c	str	w8, [sp, #0x70]
0000000000155f10	add	x22, sp, #0x70
0000000000155f14	str	x22, [sp, #0x88]
0000000000155f18	add	x0, sp, #0xb8
0000000000155f1c	add	x1, sp, #0x70
0000000000155f20	add	x3, sp, #0x88
0000000000155f24	add	x4, sp, #0x58
0000000000155f28	adrp	x23, 2127 ; 0x9a4000
0000000000155f2c	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000155f30	mov	x2, x23
0000000000155f34	bl	__ZNSt3__16__treeINS_12__value_typeIimEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000155f38	ldr	x8, [x0, #0x28]
0000000000155f3c	add	x8, x8, #0x1
0000000000155f40	str	x8, [x0, #0x28]
0000000000155f44	ldr	x8, [x21]
0000000000155f48	ldr	w8, [x8, #0xc]
0000000000155f4c	str	w8, [sp, #0x70]
0000000000155f50	str	x22, [sp, #0x88]
0000000000155f54	add	x0, sp, #0xa0
0000000000155f58	add	x1, sp, #0x70
0000000000155f5c	add	x3, sp, #0x88
0000000000155f60	add	x4, sp, #0x58
0000000000155f64	mov	x2, x23
0000000000155f68	bl	__ZNSt3__16__treeINS_12__value_typeIimEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000155f6c	ldr	x8, [x0, #0x28]
0000000000155f70	add	x8, x8, #0x1
0000000000155f74	str	x8, [x0, #0x28]
0000000000155f78	add	x21, x21, #0x18
0000000000155f7c	cmp	x21, x26
0000000000155f80	b.ne	0x155f04
0000000000155f84	ldp	x22, x21, [x29, #-0xc0]
0000000000155f88	ldr	x8, [sp, #0x28]
0000000000155f8c	stp	xzr, xzr, [x8]
0000000000155f90	str	x8, [sp, #0x88]
0000000000155f94	ldr	x8, [sp, #0x20]
0000000000155f98	stp	xzr, xzr, [x8]
0000000000155f9c	str	x8, [sp, #0x70]
0000000000155fa0	cmp	x22, x21
0000000000155fa4	mov	w23, #0x1
0000000000155fa8	b.eq	0x15607c
0000000000155fac	ldr	x8, [x22]
0000000000155fb0	ldr	w8, [x8]
0000000000155fb4	str	w8, [sp, #0x40]
0000000000155fb8	add	x8, sp, #0x40
0000000000155fbc	str	x8, [sp, #0x58]
0000000000155fc0	add	x0, sp, #0x88
0000000000155fc4	add	x1, sp, #0x40
0000000000155fc8	add	x3, sp, #0x58
0000000000155fcc	sub	x4, x29, #0x90
0000000000155fd0	adrp	x2, 2127 ; 0x9a4000
0000000000155fd4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000155fd8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000155fdc	mov	x8, x0
0000000000155fe0	add	x0, x0, #0x28
0000000000155fe4	ldp	x9, x8, [x8, #0x30]
0000000000155fe8	cmp	x9, x8
0000000000155fec	b.hs	0x155ffc
0000000000155ff0	mov	x1, x22
0000000000155ff4	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE22__construct_one_at_endB8ue170006IJRS2_EEEvDpOT_
0000000000155ff8	b	0x156004
0000000000155ffc	mov	x1, x22
0000000000156000	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE24__emplace_back_slow_pathIJRS2_EEEvDpOT_
0000000000156004	ldr	x8, [x22]
0000000000156008	ldr	w8, [x8, #0xc]
000000000015600c	str	w8, [sp, #0x40]
0000000000156010	add	x8, sp, #0x40
0000000000156014	str	x8, [sp, #0x58]
0000000000156018	add	x0, sp, #0x70
000000000015601c	add	x1, sp, #0x40
0000000000156020	add	x3, sp, #0x58
0000000000156024	sub	x4, x29, #0x90
0000000000156028	adrp	x2, 2126 ; 0x9a4000
000000000015602c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000156030	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000156034	mov	x8, x0
0000000000156038	add	x0, x0, #0x28
000000000015603c	ldp	x9, x8, [x8, #0x30]
0000000000156040	cmp	x9, x8
0000000000156044	b.hs	0x156054
0000000000156048	mov	x1, x22
000000000015604c	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE22__construct_one_at_endB8ue170006IJRS2_EEEvDpOT_
0000000000156050	b	0x15605c
0000000000156054	mov	x1, x22
0000000000156058	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE24__emplace_back_slow_pathIJRS2_EEEvDpOT_
000000000015605c	add	x22, x22, #0x18
0000000000156060	cmp	x22, x21
0000000000156064	b.ne	0x155fac
0000000000156068	ldp	x8, x11, [sp, #0x80]
000000000015606c	ldr	x10, [sp, #0x70]
0000000000156070	ldr	x9, [sp, #0x98]
0000000000156074	ldp	x13, x12, [sp, #0x20]
0000000000156078	b	0x156090
000000000015607c	mov	x9, #0x0
0000000000156080	mov	x8, #0x0
0000000000156084	ldp	x13, x12, [sp, #0x20]
0000000000156088	mov	x11, x12
000000000015608c	mov	x10, x13
0000000000156090	cmp	x8, x9
0000000000156094	csel	x22, x10, x11, lo
0000000000156098	csel	x8, x13, x12, lo
000000000015609c	str	x8, [sp, #0x38]
00000000001560a0	cmp	x22, x8
00000000001560a4	b.eq	0x156554
00000000001560a8	stp	xzr, xzr, [sp, #0x58]
00000000001560ac	str	xzr, [sp, #0x68]
00000000001560b0	ldp	x8, x9, [x22, #0x28]
00000000001560b4	cmp	x9, x8
00000000001560b8	b.eq	0x1561d0
00000000001560bc	mov	x21, #0x0
00000000001560c0	mul	x9, x21, x25
00000000001560c4	ldr	x8, [x8, x9]
00000000001560c8	ldr	x9, [x19, #0x110]
00000000001560cc	ldpsw	x10, x11, [x8]
00000000001560d0	smaddl	x0, w10, w25, x9
00000000001560d4	smaddl	x1, w11, w25, x9
00000000001560d8	ldpsw	x10, x8, [x8, #0x8]
00000000001560dc	smaddl	x2, w10, w25, x9
00000000001560e0	smaddl	x3, w8, w25, x9
00000000001560e4	bl	__ZN2cs13GetDihedral3DIdEEdRKNS_15PointTemplate3DIT_EES5_S5_S5_
00000000001560e8	fmul	d0, d0, d11
00000000001560ec	fabs	d12, d0
; ... (truncated 375 instructions)
```

### `SelfOrganizingSDG::Parameters::PerceiveChains()`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters14PerceiveChainsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：492 行

```asm
0000000000153dac	sub	sp, sp, #0x140
0000000000153db0	stp	x28, x27, [sp, #0xe0]
0000000000153db4	stp	x26, x25, [sp, #0xf0]
0000000000153db8	stp	x24, x23, [sp, #0x100]
0000000000153dbc	stp	x22, x21, [sp, #0x110]
0000000000153dc0	stp	x20, x19, [sp, #0x120]
0000000000153dc4	stp	x29, x30, [sp, #0x130]
0000000000153dc8	add	x29, sp, #0x130
0000000000153dcc	mov	x20, x0
0000000000153dd0	mov	x22, #-0x5555555555555556
0000000000153dd4	movk	x22, #0xaaa, lsl #48
0000000000153dd8	mov	x8, x0
0000000000153ddc	ldr	x0, [x8], #0xa8
0000000000153de0	str	x8, [sp, #0x28]
0000000000153de4	mov	w1, #0x20
0000000000153de8	mov	w2, #0x10
0000000000153dec	mov	w3, #0x0
0000000000153df0	mov	x4, #0x0
0000000000153df4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000153df8	mov	x21, x0
0000000000153dfc	mov	x8, x20
0000000000153e00	ldr	x0, [x8], #0x90
0000000000153e04	str	x8, [sp, #0x8]
0000000000153e08	ldr	x8, [x0]
0000000000153e0c	ldr	x8, [x8, #0x130]
0000000000153e10	blr	x8
0000000000153e14	sxtw	x1, w0
0000000000153e18	add	x0, sp, #0x98
0000000000153e1c	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2Em
0000000000153e20	mov	x24, #0x0
0000000000153e24	add	x8, x20, #0x80
0000000000153e28	str	x8, [sp, #0x20]
0000000000153e2c	add	x8, x20, #0x98
0000000000153e30	str	x8, [sp, #0x30]
0000000000153e34	add	x9, x20, #0xb0
0000000000153e38	add	x8, x20, #0xc0
0000000000153e3c	stp	x8, x9, [sp, #0x50]
0000000000153e40	add	x28, x20, #0xc8
0000000000153e44	mov	w19, #0x1
0000000000153e48	mov	w26, #0x38
0000000000153e4c	mov	x23, #-0x5555555555555556
0000000000153e50	movk	x23, #0xaaab
0000000000153e54	str	x20, [sp, #0x60]
0000000000153e58	ldr	x0, [x20]
0000000000153e5c	ldr	x8, [x0]
0000000000153e60	ldr	x8, [x8, #0x130]
0000000000153e64	blr	x8
0000000000153e68	mov	x8, x0
0000000000153e6c	ldr	x0, [sp, #0x98]
0000000000153e70	cmp	x24, w8, sxtw
0000000000153e74	b.ge	0x154494
0000000000153e78	lsr	x10, x24, #6
0000000000153e7c	lsl	x9, x19, x24
0000000000153e80	ldr	x8, [x0, x10, lsl #3]
0000000000153e84	stp	x9, x10, [sp, #0x10]
0000000000153e88	orr	x9, x8, x9
0000000000153e8c	str	x9, [x0, x10, lsl #3]
0000000000153e90	ldr	x8, [x21, #0x38]
0000000000153e94	mul	x10, x24, x26
0000000000153e98	ldr	w10, [x8, x10]
0000000000153e9c	cmp	w10, #0x1
0000000000153ea0	b.lt	0x15447c
0000000000153ea4	mov	x9, #0x0
0000000000153ea8	mov	x10, x9
0000000000153eac	madd	x9, x24, x26, x8
0000000000153eb0	ldr	x9, [x9, #0x28]
0000000000153eb4	str	x10, [sp, #0x48]
0000000000153eb8	ldrsw	x2, [x9, x10, lsl #2]
0000000000153ebc	lsr	x25, x2, #6
0000000000153ec0	lsl	x27, x19, x2
0000000000153ec4	ldr	x9, [x0, x25, lsl #3]
0000000000153ec8	tst	x27, x9
0000000000153ecc	b.ne	0x154454
0000000000153ed0	cmp	x24, x2
0000000000153ed4	str	x2, [sp, #0x78]
0000000000153ed8	b.ge	0x153ffc
0000000000153edc	add	x0, sp, #0x80
0000000000153ee0	mov	x1, x24
0000000000153ee4	bl	__ZN17SelfOrganizingSDG9AtomChainC2Eii
0000000000153ee8	ldp	x8, x9, [x20, #0x88]
0000000000153eec	cmp	x8, x9
0000000000153ef0	b.hs	0x153f20
0000000000153ef4	stp	xzr, xzr, [x8, #0x8]
0000000000153ef8	str	xzr, [x8]
0000000000153efc	ldr	x9, [sp, #0x80]
0000000000153f00	str	x9, [x8]
0000000000153f04	ldr	x9, [sp, #0x88]
0000000000153f08	str	x9, [x8, #0x8]
0000000000153f0c	ldr	x9, [sp, #0x90]
0000000000153f10	str	x9, [x8, #0x10]
0000000000153f14	add	x8, x8, #0x18
0000000000153f18	str	x8, [x20, #0x88]
0000000000153f1c	b	0x153fec
0000000000153f20	ldr	x10, [sp, #0x20]
0000000000153f24	ldr	x10, [x10]
0000000000153f28	sub	x8, x8, x10
0000000000153f2c	asr	x8, x8, #3
0000000000153f30	mul	x19, x8, x23
0000000000153f34	add	x8, x19, #0x1
0000000000153f38	cmp	x8, x22
0000000000153f3c	b.hi	0x1544d4
0000000000153f40	sub	x9, x9, x10
0000000000153f44	asr	x9, x9, #3
0000000000153f48	mul	x9, x9, x23
0000000000153f4c	lsl	x10, x9, #1
0000000000153f50	cmp	x10, x8
0000000000153f54	csel	x8, x10, x8, hi
0000000000153f58	mov	x10, #0x5555555555555555
0000000000153f5c	movk	x10, #0x555, lsl #48
0000000000153f60	cmp	x9, x10
0000000000153f64	csel	x1, x8, x22, lo
0000000000153f68	ldr	x0, [sp, #0x8]
0000000000153f6c	stur	x0, [x29, #-0x60]
0000000000153f70	cbz	x1, 0x153f7c
0000000000153f74	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN17SelfOrganizingSDG9AtomChainEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000153f78	b	0x153f80
0000000000153f7c	mov	x0, #0x0
0000000000153f80	mov	w9, #0x18
0000000000153f84	madd	x8, x19, x9, x0
0000000000153f88	stp	x0, x8, [x29, #-0x80]
0000000000153f8c	madd	x9, x1, x9, x0
0000000000153f90	stp	x8, x9, [x29, #-0x70]
0000000000153f94	stp	xzr, xzr, [x8, #0x8]
0000000000153f98	str	xzr, [x8]
0000000000153f9c	ldr	x9, [sp, #0x80]
0000000000153fa0	str	x9, [x8]
0000000000153fa4	ldr	x9, [sp, #0x88]
0000000000153fa8	str	x9, [x8, #0x8]
0000000000153fac	ldr	x9, [sp, #0x90]
0000000000153fb0	str	x9, [x8, #0x10]
0000000000153fb4	stp	xzr, xzr, [sp, #0x80]
0000000000153fb8	str	xzr, [sp, #0x90]
0000000000153fbc	ldur	x8, [x29, #-0x70]
0000000000153fc0	add	x8, x8, #0x18
0000000000153fc4	stur	x8, [x29, #-0x70]
0000000000153fc8	sub	x1, x29, #0x80
0000000000153fcc	ldr	x0, [sp, #0x20]
0000000000153fd0	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS2_RS4_EE
0000000000153fd4	sub	x0, x29, #0x80
0000000000153fd8	bl	__ZNSt3__114__split_bufferIN17SelfOrganizingSDG9AtomChainERNS_9allocatorIS2_EEED2Ev
0000000000153fdc	ldr	x0, [sp, #0x80]
0000000000153fe0	cbz	x0, 0x153fec
0000000000153fe4	str	x0, [sp, #0x88]
0000000000153fe8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000153fec	ldr	x0, [sp, #0x98]
0000000000153ff0	ldr	x9, [x0, x25, lsl #3]
0000000000153ff4	ldr	x8, [x21, #0x38]
0000000000153ff8	ldr	x2, [sp, #0x78]
0000000000153ffc	stp	x27, x25, [sp, #0x38]
0000000000154000	orr	x9, x9, x27
0000000000154004	str	x9, [x0, x25, lsl #3]
0000000000154008	smull	x9, w2, w26
000000000015400c	ldr	w9, [x8, x9]
0000000000154010	cmp	w9, #0x1
0000000000154014	b.lt	0x15442c
0000000000154018	mov	x22, x2
000000000015401c	mov	x19, #0x0
0000000000154020	mov	w20, #0x1
0000000000154024	smaddl	x9, w22, w26, x8
0000000000154028	ldr	x9, [x9, #0x28]
000000000015402c	ldrsw	x23, [x9, x19, lsl #2]
0000000000154030	lsr	x10, x23, #6
0000000000154034	lsl	x11, x20, x23
0000000000154038	ldr	x9, [x0, x10, lsl #3]
000000000015403c	tst	x11, x9
0000000000154040	b.ne	0x154418
0000000000154044	stp	x11, x10, [sp, #0x68]
0000000000154048	cmp	x24, x23
000000000015404c	b.ge	0x154198
0000000000154050	mov	x0, x21
0000000000154054	mov	x1, x24
0000000000154058	mov	x2, x23
000000000015405c	bl	__ZNK5ccAdj8FindBondEii
0000000000154060	cmn	w0, #0x1
0000000000154064	b.ne	0x154198
0000000000154068	add	x0, sp, #0x80
000000000015406c	mov	x1, x24
0000000000154070	mov	x2, x22
0000000000154074	mov	x3, x23
0000000000154078	bl	__ZN17SelfOrganizingSDG9AtomChainC1Eiii
000000000015407c	ldr	x10, [sp, #0x60]
0000000000154080	ldp	x8, x9, [x10, #0xa0]
0000000000154084	cmp	x8, x9
0000000000154088	b.hs	0x1540b8
000000000015408c	stp	xzr, xzr, [x8, #0x8]
0000000000154090	str	xzr, [x8]
0000000000154094	ldr	x9, [sp, #0x80]
0000000000154098	str	x9, [x8]
000000000015409c	ldr	x9, [sp, #0x88]
00000000001540a0	str	x9, [x8, #0x8]
00000000001540a4	ldr	x9, [sp, #0x90]
00000000001540a8	str	x9, [x8, #0x10]
00000000001540ac	add	x8, x8, #0x18
00000000001540b0	str	x8, [x10, #0xa0]
00000000001540b4	b	0x154198
00000000001540b8	ldr	x10, [sp, #0x30]
00000000001540bc	ldr	x10, [x10]
00000000001540c0	sub	x8, x8, x10
00000000001540c4	asr	x8, x8, #3
00000000001540c8	mov	x12, #-0x5555555555555556
00000000001540cc	movk	x12, #0xaaab
00000000001540d0	mul	x20, x8, x12
00000000001540d4	add	x8, x20, #0x1
00000000001540d8	mov	x11, #-0x5555555555555556
00000000001540dc	movk	x11, #0xaaa, lsl #48
00000000001540e0	cmp	x8, x11
00000000001540e4	b.hi	0x1544c8
00000000001540e8	sub	x9, x9, x10
00000000001540ec	asr	x9, x9, #3
00000000001540f0	mul	x9, x9, x12
00000000001540f4	lsl	x10, x9, #1
00000000001540f8	cmp	x10, x8
00000000001540fc	csel	x8, x10, x8, hi
0000000000154100	mov	x10, #0x5555555555555555
0000000000154104	movk	x10, #0x555, lsl #48
0000000000154108	cmp	x9, x10
000000000015410c	csel	x1, x8, x11, lo
0000000000154110	ldr	x0, [sp, #0x28]
0000000000154114	stur	x0, [x29, #-0x60]
0000000000154118	cbz	x1, 0x154124
000000000015411c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN17SelfOrganizingSDG9AtomChainEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000154120	b	0x154128
0000000000154124	mov	x0, #0x0
0000000000154128	mov	w9, #0x18
000000000015412c	madd	x8, x20, x9, x0
0000000000154130	stp	x0, x8, [x29, #-0x80]
0000000000154134	madd	x9, x1, x9, x0
0000000000154138	stp	x8, x9, [x29, #-0x70]
000000000015413c	stp	xzr, xzr, [x8, #0x8]
0000000000154140	str	xzr, [x8]
0000000000154144	ldr	x9, [sp, #0x80]
0000000000154148	str	x9, [x8]
000000000015414c	ldr	x9, [sp, #0x88]
0000000000154150	str	x9, [x8, #0x8]
0000000000154154	ldr	x9, [sp, #0x90]
0000000000154158	str	x9, [x8, #0x10]
000000000015415c	stp	xzr, xzr, [sp, #0x80]
0000000000154160	str	xzr, [sp, #0x90]
0000000000154164	ldur	x8, [x29, #-0x70]
0000000000154168	add	x8, x8, #0x18
000000000015416c	stur	x8, [x29, #-0x70]
0000000000154170	sub	x1, x29, #0x80
0000000000154174	ldr	x0, [sp, #0x30]
0000000000154178	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS2_RS4_EE
000000000015417c	sub	x0, x29, #0x80
0000000000154180	bl	__ZNSt3__114__split_bufferIN17SelfOrganizingSDG9AtomChainERNS_9allocatorIS2_EEED2Ev
0000000000154184	ldr	x0, [sp, #0x80]
0000000000154188	mov	w20, #0x1
000000000015418c	cbz	x0, 0x154198
0000000000154190	str	x0, [sp, #0x88]
; ... (truncated 242 instructions)
```

### `SelfOrganizingSDG::Parameters::AdjustForMulticenters()`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters21AdjustForMulticentersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：399 行

```asm
0000000000155174	sub	sp, sp, #0x170
0000000000155178	stp	d13, d12, [sp, #0xe0]
000000000015517c	stp	d11, d10, [sp, #0xf0]
0000000000155180	stp	d9, d8, [sp, #0x100]
0000000000155184	stp	x28, x27, [sp, #0x110]
0000000000155188	stp	x26, x25, [sp, #0x120]
000000000015518c	stp	x24, x23, [sp, #0x130]
0000000000155190	stp	x22, x21, [sp, #0x140]
0000000000155194	stp	x20, x19, [sp, #0x150]
0000000000155198	stp	x29, x30, [sp, #0x160]
000000000015519c	add	x29, sp, #0x160
00000000001551a0	mov	x19, x0
00000000001551a4	ldr	x0, [x0]
00000000001551a8	mov	w1, #0x20
00000000001551ac	mov	w2, #0x10
00000000001551b0	mov	w3, #0x0
00000000001551b4	mov	x4, #0x0
00000000001551b8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000001551bc	str	x0, [sp, #0x18]
00000000001551c0	add	x0, x19, #0x1b8
00000000001551c4	add	x8, sp, #0xb0
00000000001551c8	bl	__ZNK13csForceFields19UniversalForceField19GetMulticenterAtomsEv
00000000001551cc	ldp	x25, x8, [sp, #0xb0]
00000000001551d0	str	x8, [sp, #0x10]
00000000001551d4	cmp	x25, x8
00000000001551d8	b.eq	0x155704
00000000001551dc	add	x8, x19, #0xe0
00000000001551e0	str	x8, [sp, #0x50]
00000000001551e4	add	x8, x19, #0xe8
00000000001551e8	str	x8, [sp, #0x8]
00000000001551ec	add	x8, x19, #0x140
00000000001551f0	str	x8, [sp, #0x68]
00000000001551f4	add	x8, x19, #0x148
00000000001551f8	str	x8, [sp, #0x40]
00000000001551fc	add	x8, x19, #0xf8
0000000000155200	str	x8, [sp, #0x28]
0000000000155204	adrp	x8, 2051 ; 0x958000
0000000000155208	ldr	d9, [x8, #0x3d0]
000000000015520c	adrp	x8, 2056 ; 0x95d000
0000000000155210	ldr	d10, [x8, #0x330]
0000000000155214	mov	w21, #0x1
0000000000155218	adrp	x8, 2056 ; 0x95d000
000000000015521c	ldr	d11, [x8, #0x338]
0000000000155220	str	x19, [sp, #0x20]
0000000000155224	ldr	x0, [x19]
0000000000155228	ldr	w1, [x25]
000000000015522c	ldr	x8, [x0]
0000000000155230	ldr	x8, [x8, #0x190]
0000000000155234	blr	x8
0000000000155238	cbz	x0, 0x15525c
000000000015523c	adrp	x1, 2176 ; 0x9d5000
0000000000155240	add	x1, x1, #0x808
0000000000155244	adrp	x2, 2176 ; 0x9d5000
0000000000155248	add	x2, x2, #0xc20
000000000015524c	mov	x3, #0x0
0000000000155250	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000155254	mov	x26, x0
0000000000155258	b	0x155260
000000000015525c	mov	x26, #0x0
0000000000155260	ldrsw	x8, [x25]
0000000000155264	ldr	x9, [sp, #0x18]
0000000000155268	ldr	x9, [x9, #0x38]
000000000015526c	mov	w10, #0x38
0000000000155270	smaddl	x9, w8, w10, x9
0000000000155274	ldr	x9, [x9, #0x28]
0000000000155278	ldr	w10, [x9]
000000000015527c	cmp	w8, w10
0000000000155280	csel	w9, w8, w10, lt
0000000000155284	str	x10, [sp, #0x38]
0000000000155288	csel	w8, w8, w10, gt
000000000015528c	bfi	x9, x8, #32, #32
0000000000155290	str	x9, [sp, #0x70]
0000000000155294	add	x1, sp, #0x70
0000000000155298	ldr	x0, [sp, #0x50]
000000000015529c	bl	__ZNKSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
00000000001552a0	ldr	x8, [sp, #0x8]
00000000001552a4	cmp	x8, x0
00000000001552a8	b.eq	0x1552b4
00000000001552ac	ldr	d12, [x0, #0x28]
00000000001552b0	b	0x1552b8
00000000001552b4	movi	d12, #0000000000000000
00000000001552b8	add	x8, x26, #0x60
00000000001552bc	str	x8, [sp, #0x48]
00000000001552c0	ldr	w0, [x26, #0xb4]
00000000001552c4	tbz	w0, #0x1f, 0x1552d4
00000000001552c8	ldr	x0, [sp, #0x48]
00000000001552cc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001552d0	str	w0, [x26, #0xb4]
00000000001552d4	scvtf	d0, w0
00000000001552d8	fdiv	d0, d9, d0
00000000001552dc	bl	0x889934 ; symbol stub for: _sin
00000000001552e0	fmov	d8, d0
00000000001552e4	ldr	x0, [x19]
00000000001552e8	ldr	x8, [x0]
00000000001552ec	ldr	x8, [x8, #0x130]
00000000001552f0	blr	x8
00000000001552f4	sxtw	x1, w0
00000000001552f8	add	x0, sp, #0x98
00000000001552fc	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2Em
0000000000155300	ldr	x0, [sp, #0x48]
0000000000155304	mov	w1, #-0x1
0000000000155308	bl	__ZNK5ccSet7NextMemEi
000000000015530c	mov	x26, x0
0000000000155310	ldr	x8, [sp, #0x38]
0000000000155314	sxtw	x8, w8
0000000000155318	fdiv	d8, d10, d8
000000000015531c	lsr	x9, x8, #6
0000000000155320	lsl	x8, x21, x8
0000000000155324	stp	x8, x9, [sp, #0x58]
0000000000155328	fmul	d0, d8, d8
000000000015532c	fmul	d1, d12, d12
0000000000155330	fadd	d2, d8, d8
0000000000155334	fmul	d2, d12, d2
0000000000155338	fmul	d2, d2, d11
000000000015533c	fadd	d0, d1, d0
0000000000155340	fadd	d0, d0, d2
0000000000155344	fsqrt	d12, d0
0000000000155348	str	x25, [sp, #0x30]
000000000015534c	cmn	w26, #0x1
0000000000155350	b.eq	0x1556e4
0000000000155354	ldr	x0, [x19]
0000000000155358	ldr	x8, [x0]
000000000015535c	ldr	x8, [x8, #0x1a0]
0000000000155360	mov	x1, x26
0000000000155364	blr	x8
0000000000155368	ldp	w28, w22, [x0, #0x14]
000000000015536c	sxtw	x28, w28
0000000000155370	sxtw	x24, w22
0000000000155374	ldr	x8, [x19, #0x188]
0000000000155378	lsr	x20, x28, #6
000000000015537c	lsl	x27, x21, x28
0000000000155380	ldr	x9, [x8, x20, lsl #3]
0000000000155384	tst	x9, x27
0000000000155388	b.eq	0x1553a0
000000000015538c	lsr	x10, x24, #3
0000000000155390	and	x10, x10, #0x1ffffffffffffff8
0000000000155394	ldr	x10, [x8, x10]
0000000000155398	lsr	x10, x10, x24
000000000015539c	tbnz	w10, #0x0, 0x155420
00000000001553a0	cmp	w28, w22
00000000001553a4	csel	w8, w28, w22, lt
00000000001553a8	csel	w9, w28, w22, gt
00000000001553ac	bfi	x8, x9, #32, #32
00000000001553b0	stur	x8, [x29, #-0x90]
00000000001553b4	sub	x1, x29, #0x90
00000000001553b8	ldr	x0, [sp, #0x68]
00000000001553bc	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEN17SelfOrganizingSDG18DistanceConstraintEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE4findIS3_EENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEERKT_
00000000001553c0	ldr	x8, [sp, #0x40]
00000000001553c4	cmp	x8, x0
00000000001553c8	b.eq	0x155418
00000000001553cc	mov	x8, #0xeb23
00000000001553d0	movk	x8, #0x2a1f, lsl #16
00000000001553d4	movk	x8, #0x116f, lsl #32
00000000001553d8	movk	x8, #0x3ff6, lsl #48
00000000001553dc	str	x8, [x0, #0x30]
00000000001553e0	sub	x8, x29, #0x90
00000000001553e4	str	x8, [sp, #0x70]
00000000001553e8	sub	x1, x29, #0x90
00000000001553ec	add	x3, sp, #0x70
00000000001553f0	sub	x4, x29, #0x98
00000000001553f4	ldr	x0, [sp, #0x50]
00000000001553f8	adrp	x2, 2127 ; 0x9a4000
00000000001553fc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000155400	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS2_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000155404	mov	x8, #0xeb23
0000000000155408	movk	x8, #0x2a1f, lsl #16
000000000015540c	movk	x8, #0x116f, lsl #32
0000000000155410	movk	x8, #0x3ff6, lsl #48
0000000000155414	str	x8, [x0, #0x28]
0000000000155418	ldr	x8, [x19, #0x188]
000000000015541c	ldr	x9, [x8, x20, lsl #3]
0000000000155420	tst	x9, x27
0000000000155424	b.ne	0x155490
0000000000155428	ldr	x9, [sp, #0x98]
000000000015542c	ldr	x9, [x9, x20, lsl #3]
0000000000155430	tst	x9, x27
0000000000155434	b.ne	0x155490
0000000000155438	ldr	w8, [x25]
000000000015543c	cmp	w8, w28
0000000000155440	csel	w21, w8, w28, lt
0000000000155444	csel	w9, w8, w28, gt
0000000000155448	bfi	x21, x9, #32, #32
000000000015544c	str	x21, [sp, #0x70]
0000000000155450	stp	w8, w28, [sp, #0x78]
0000000000155454	str	d8, [sp, #0x80]
0000000000155458	mov	x8, #0x4010000000000000
000000000015545c	str	x8, [sp, #0x88]
0000000000155460	str	wzr, [sp, #0x90]
0000000000155464	add	x1, sp, #0x70
0000000000155468	ldr	x0, [sp, #0x68]
000000000015546c	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEN17SelfOrganizingSDG18DistanceConstraintEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE15__emplace_multiIJNS2_IS3_S5_EEEEENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEDpOT_
0000000000155470	str	x21, [sp, #0x70]
0000000000155474	str	d8, [sp, #0x78]
0000000000155478	add	x1, sp, #0x70
000000000015547c	add	x2, sp, #0x70
0000000000155480	ldr	x0, [sp, #0x50]
0000000000155484	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS2_IS3_dEEEEENS2_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000155488	ldr	x8, [x19, #0x188]
000000000015548c	mov	w21, #0x1
0000000000155490	lsr	x23, x24, #6
0000000000155494	lsl	x24, x21, x24
0000000000155498	ldr	x9, [x8, x23, lsl #3]
000000000015549c	tst	x9, x24
00000000001554a0	b.ne	0x15550c
00000000001554a4	ldr	x9, [sp, #0x98]
00000000001554a8	ldr	x9, [x9, x23, lsl #3]
00000000001554ac	tst	x9, x24
00000000001554b0	b.ne	0x15550c
00000000001554b4	ldr	w8, [x25]
00000000001554b8	cmp	w8, w22
00000000001554bc	csel	w21, w8, w22, lt
00000000001554c0	csel	w9, w8, w22, gt
00000000001554c4	bfi	x21, x9, #32, #32
00000000001554c8	str	x21, [sp, #0x70]
00000000001554cc	stp	w8, w22, [sp, #0x78]
00000000001554d0	str	d8, [sp, #0x80]
00000000001554d4	mov	x8, #0x4010000000000000
00000000001554d8	str	x8, [sp, #0x88]
00000000001554dc	str	wzr, [sp, #0x90]
00000000001554e0	add	x1, sp, #0x70
00000000001554e4	ldr	x0, [sp, #0x68]
00000000001554e8	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEN17SelfOrganizingSDG18DistanceConstraintEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE15__emplace_multiIJNS2_IS3_S5_EEEEENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEDpOT_
00000000001554ec	str	x21, [sp, #0x70]
00000000001554f0	str	d8, [sp, #0x78]
00000000001554f4	add	x1, sp, #0x70
00000000001554f8	add	x2, sp, #0x70
00000000001554fc	ldr	x0, [sp, #0x50]
0000000000155500	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS2_IS3_dEEEEENS2_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000155504	ldr	x8, [x19, #0x188]
0000000000155508	mov	w21, #0x1
000000000015550c	ldr	x9, [x8, x20, lsl #3]
0000000000155510	tst	x9, x27
0000000000155514	b.eq	0x155528
0000000000155518	ldp	x10, x9, [sp, #0x58]
000000000015551c	ldr	x9, [x8, x9, lsl #3]
0000000000155520	tst	x9, x10
0000000000155524	b.ne	0x1555e0
0000000000155528	ldr	x9, [sp, #0x98]
000000000015552c	ldr	x9, [x9, x20, lsl #3]
0000000000155530	tst	x9, x27
0000000000155534	b.ne	0x1555e0
0000000000155538	ldr	x19, [sp, #0x38]
000000000015553c	cmp	w28, w19
0000000000155540	csel	w21, w28, w19, lt
0000000000155544	ldr	w8, [x25]
0000000000155548	mov	x9, x21
000000000015554c	bfi	x9, x8, #32, #32
0000000000155550	str	x9, [sp, #0x70]
0000000000155554	csel	w25, w28, w19, gt
0000000000155558	str	w25, [sp, #0x78]
; ... (truncated 149 instructions)
```

### `SelfOrganizingSDG::Parameters::PerceiveAngleDistances()`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters22PerceiveAngleDistancesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：324 行

```asm
00000000001557b0	sub	sp, sp, #0x1a0
00000000001557b4	stp	d15, d14, [sp, #0x100]
00000000001557b8	stp	d13, d12, [sp, #0x110]
00000000001557bc	stp	d11, d10, [sp, #0x120]
00000000001557c0	stp	d9, d8, [sp, #0x130]
00000000001557c4	stp	x28, x27, [sp, #0x140]
00000000001557c8	stp	x26, x25, [sp, #0x150]
00000000001557cc	stp	x24, x23, [sp, #0x160]
00000000001557d0	stp	x22, x21, [sp, #0x170]
00000000001557d4	stp	x20, x19, [sp, #0x180]
00000000001557d8	stp	x29, x30, [sp, #0x190]
00000000001557dc	add	x29, sp, #0x190
00000000001557e0	mov	x19, x0
00000000001557e4	ldr	x0, [x0]
00000000001557e8	ldr	x8, [x0]
00000000001557ec	ldr	x8, [x8, #0x130]
00000000001557f0	blr	x8
00000000001557f4	sxtw	x1, w0
00000000001557f8	sub	x0, x29, #0xb8
00000000001557fc	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2Em
0000000000155800	str	x19, [sp, #0x38]
0000000000155804	add	x0, x19, #0x1b8
0000000000155808	add	x8, sp, #0x78
000000000015580c	str	x0, [sp, #0x20]
0000000000155810	bl	__ZNK13csForceFields19UniversalForceField19GetMulticenterAtomsEv
0000000000155814	ldp	x0, x8, [sp, #0x78]
0000000000155818	cmp	x0, x8
000000000015581c	b.eq	0x155850
0000000000155820	ldur	x9, [x29, #-0xb8]
0000000000155824	mov	w10, #0x1
0000000000155828	mov	x11, x0
000000000015582c	ldrsw	x12, [x11], #0x4
0000000000155830	lsr	x13, x12, #3
0000000000155834	and	x13, x13, #0x1ffffffffffffff8
0000000000155838	lsl	x12, x10, x12
000000000015583c	ldr	x14, [x9, x13]
0000000000155840	orr	x12, x12, x14
0000000000155844	str	x12, [x9, x13]
0000000000155848	cmp	x11, x8
000000000015584c	b.ne	0x15582c
0000000000155850	cbz	x0, 0x15585c
0000000000155854	str	x0, [sp, #0x80]
0000000000155858	bl	0x889280 ; symbol stub for: __ZdlPv
000000000015585c	ldr	x8, [sp, #0x38]
0000000000155860	ldp	x28, x19, [x8, #0x98]
0000000000155864	cmp	x28, x19
0000000000155868	b.eq	0x155c4c
000000000015586c	ldr	x8, [sp, #0x38]
0000000000155870	add	x10, x8, #0xf8
0000000000155874	add	x21, x8, #0x100
0000000000155878	add	x9, x8, #0xe0
000000000015587c	stp	x9, x10, [sp, #0x40]
0000000000155880	add	x9, x8, #0xe8
0000000000155884	str	x9, [sp, #0x30]
0000000000155888	add	x8, x8, #0x140
000000000015588c	str	x8, [sp, #0x18]
0000000000155890	adrp	x8, 2052 ; 0x959000
0000000000155894	ldr	d8, [x8, #0x478]
0000000000155898	adrp	x8, 2056 ; 0x95d000
000000000015589c	ldr	d9, [x8, #0x328]
00000000001558a0	adrp	x8, 2056 ; 0x95d000
00000000001558a4	ldr	d10, [x8, #0x340]
00000000001558a8	adrp	x8, 2056 ; 0x95d000
00000000001558ac	ldr	d0, [x8, #0x348]
00000000001558b0	str	d0, [sp, #0x8]
00000000001558b4	adrp	x8, 2056 ; 0x95d000
00000000001558b8	ldr	d0, [x8, #0x350]
00000000001558bc	str	d0, [sp]
00000000001558c0	adrp	x8, 2056 ; 0x95d000
00000000001558c4	ldr	d0, [x8, #0x358]
00000000001558c8	str	d0, [sp, #0x10]
00000000001558cc	adrp	x8, 2055 ; 0x95c000
00000000001558d0	ldr	d14, [x8, #0x858]
00000000001558d4	ldr	x8, [x28]
00000000001558d8	ldp	w26, w27, [x8]
00000000001558dc	sxtw	x27, w27
00000000001558e0	ldr	w25, [x8, #0x8]
00000000001558e4	cmp	w26, w25
00000000001558e8	csel	w20, w26, w25, lt
00000000001558ec	csel	w24, w26, w25, gt
00000000001558f0	mov	x8, x20
00000000001558f4	bfi	x8, x27, #32, #32
00000000001558f8	str	x8, [sp, #0xc8]
00000000001558fc	str	w24, [sp, #0xd0]
0000000000155900	add	x1, sp, #0xc8
0000000000155904	ldr	x0, [sp, #0x48]
0000000000155908	bl	__ZNSt3__16__treeINS_12__value_typeINS_5tupleIJiiiEEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
000000000015590c	cmp	x21, x0
0000000000155910	b.ne	0x155bac
0000000000155914	add	x8, sp, #0x78
0000000000155918	ldr	x0, [sp, #0x20]
000000000015591c	mov	x1, x27
0000000000155920	mov	x2, x26
0000000000155924	mov	x3, x25
0000000000155928	bl	__ZNK13csForceFields19UniversalForceField18GetAngleParametersEiii
000000000015592c	sxtw	x22, w26
0000000000155930	sxtw	x23, w25
0000000000155934	ldr	d0, [sp, #0x88]
0000000000155938	fmul	d15, d0, d8
000000000015593c	fcmp	d15, d9
0000000000155940	b.ne	0x155950
0000000000155944	ldr	x8, [sp, #0x38]
0000000000155948	ldr	x8, [x8, #0x20]
000000000015594c	b	0x155968
0000000000155950	mov	x8, #0x405e000000000000
0000000000155954	fmov	d0, x8
0000000000155958	fcmp	d15, d0
000000000015595c	b.eq	0x15597c
0000000000155960	ldr	x8, [sp, #0x38]
0000000000155964	ldr	x8, [x8, #0x38]
0000000000155968	lsr	x9, x27, #3
000000000015596c	and	x9, x9, #0x1ffffffffffffff8
0000000000155970	ldr	x8, [x8, x9]
0000000000155974	lsr	x8, x8, x27
0000000000155978	tbnz	w8, #0x0, 0x15598c
000000000015597c	mov	x8, #0x405e000000000000
0000000000155980	fmov	d0, x8
0000000000155984	fcmp	d15, d0
0000000000155988	b.ne	0x155a38
000000000015598c	ldr	x8, [sp, #0x38]
0000000000155990	ldr	x8, [x8, #0x68]
0000000000155994	add	x9, x8, x22, lsl #2
0000000000155998	add	x10, x8, x27, lsl #2
000000000015599c	ldr	w12, [x10]
00000000001559a0	ldr	w13, [x9]
00000000001559a4	ldr	w11, [x8, x23, lsl #2]
00000000001559a8	cmp	w13, w12
00000000001559ac	csel	w8, w13, w12, gt
00000000001559b0	cmp	w8, w11
00000000001559b4	csel	w8, w8, w11, gt
00000000001559b8	cbz	w8, 0x155a24
00000000001559bc	cmp	w12, w13
00000000001559c0	csel	x9, x10, x9, lt
00000000001559c4	ldr	w9, [x9]
00000000001559c8	cmp	w11, w9
00000000001559cc	csel	w9, w11, w9, lt
00000000001559d0	cmp	w9, #0x5
00000000001559d4	b.hi	0x155a24
00000000001559d8	mov	w10, #0x1
00000000001559dc	str	w10, [sp, #0x2c]
00000000001559e0	adrp	x12, 2056 ; 0x95d000
00000000001559e4	add	x12, x12, #0x398
00000000001559e8	adr	x10, #20
00000000001559ec	ldrb	w11, [x12, x9]
00000000001559f0	add	x10, x10, x11, lsl #2
00000000001559f4	fmov	d15, d10
00000000001559f8	br	x10
00000000001559fc	cmp	w8, #0x3
0000000000155a00	b.eq	0x155c2c
0000000000155a04	cmp	w8, #0x5
0000000000155a08	b.eq	0x155c3c
0000000000155a0c	cmp	w8, #0x4
0000000000155a10	b.ne	0x155a24
0000000000155a14	mov	w8, #0x1
0000000000155a18	str	w8, [sp, #0x2c]
0000000000155a1c	mov	x8, #0x4061000000000000
0000000000155a20	b	0x155a30
0000000000155a24	mov	w8, #0x1
0000000000155a28	str	w8, [sp, #0x2c]
0000000000155a2c	mov	x8, #0x405e000000000000
0000000000155a30	fmov	d15, x8
0000000000155a34	b	0x155a4c
0000000000155a38	str	wzr, [sp, #0x2c]
0000000000155a3c	b	0x155a4c
0000000000155a40	mov	w8, #0x1
0000000000155a44	str	w8, [sp, #0x2c]
0000000000155a48	ldr	d15, [sp, #0x10]
0000000000155a4c	add	x8, sp, #0xc8
0000000000155a50	str	x8, [sp, #0x50]
0000000000155a54	add	x1, sp, #0xc8
0000000000155a58	add	x3, sp, #0x50
0000000000155a5c	sub	x4, x29, #0xa0
0000000000155a60	ldr	x0, [sp, #0x48]
0000000000155a64	adrp	x2, 2127 ; 0x9a4000
0000000000155a68	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000155a6c	bl	__ZNSt3__16__treeINS_12__value_typeINS_5tupleIJiiiEEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS2_IJRKS3_EEENS2_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000155a70	str	d15, [x0, #0x30]
0000000000155a74	cmp	w26, w27
0000000000155a78	csel	w8, w26, w27, lt
0000000000155a7c	cmp	w26, w27
0000000000155a80	csel	w9, w26, w27, gt
0000000000155a84	bfi	x8, x9, #32, #32
0000000000155a88	str	x8, [sp, #0x50]
0000000000155a8c	add	x1, sp, #0x50
0000000000155a90	ldr	x0, [sp, #0x40]
0000000000155a94	bl	__ZNKSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
0000000000155a98	ldr	x8, [sp, #0x30]
0000000000155a9c	cmp	x8, x0
0000000000155aa0	b.eq	0x155aac
0000000000155aa4	ldr	d11, [x0, #0x28]
0000000000155aa8	b	0x155ab0
0000000000155aac	movi	d11, #0000000000000000
0000000000155ab0	cmp	w27, w25
0000000000155ab4	csel	w8, w27, w25, lt
0000000000155ab8	csel	w9, w27, w25, gt
0000000000155abc	bfi	x8, x9, #32, #32
0000000000155ac0	str	x8, [sp, #0x50]
0000000000155ac4	add	x1, sp, #0x50
0000000000155ac8	ldr	x0, [sp, #0x40]
0000000000155acc	bl	__ZNKSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
0000000000155ad0	ldr	x8, [sp, #0x30]
0000000000155ad4	cmp	x8, x0
0000000000155ad8	b.eq	0x155ae4
0000000000155adc	ldr	d0, [x0, #0x28]
0000000000155ae0	b	0x155ae8
0000000000155ae4	movi	d0, #0000000000000000
0000000000155ae8	fmul	d12, d11, d11
0000000000155aec	fmul	d13, d0, d0
0000000000155af0	fadd	d1, d11, d11
0000000000155af4	fmul	d11, d1, d0
0000000000155af8	fmul	d0, d15, d14
0000000000155afc	bl	0x88949c ; symbol stub for: _cos
0000000000155b00	fmul	d0, d0, d11
0000000000155b04	fadd	d1, d12, d13
0000000000155b08	fsub	d0, d1, d0
0000000000155b0c	fsqrt	d15, d0
0000000000155b10	bfi	x20, x24, #32, #32
0000000000155b14	str	x20, [sp, #0x50]
0000000000155b18	str	d15, [sp, #0x58]
0000000000155b1c	add	x1, sp, #0x50
0000000000155b20	add	x2, sp, #0x50
0000000000155b24	ldr	x0, [sp, #0x40]
0000000000155b28	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS2_IS3_dEEEEENS2_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000155b2c	ldr	x8, [sp, #0x38]
0000000000155b30	ldr	x10, [x8, #0x188]
0000000000155b34	lsr	x8, x22, #6
0000000000155b38	mov	w9, #0x1
0000000000155b3c	lsl	x9, x9, x22
0000000000155b40	ldr	x11, [x10, x8, lsl #3]
0000000000155b44	tst	x11, x9
0000000000155b48	b.eq	0x155b60
0000000000155b4c	lsr	x11, x23, #3
0000000000155b50	and	x11, x11, #0x1ffffffffffffff8
0000000000155b54	ldr	x10, [x10, x11]
0000000000155b58	lsr	x10, x10, x23
0000000000155b5c	tbnz	w10, #0x0, 0x155bac
0000000000155b60	ldur	x10, [x29, #-0xb8]
0000000000155b64	ldr	x8, [x10, x8, lsl #3]
0000000000155b68	tst	x8, x9
0000000000155b6c	b.ne	0x155b84
0000000000155b70	lsr	x8, x23, #3
0000000000155b74	and	x8, x8, #0x1ffffffffffffff8
0000000000155b78	ldr	x8, [x10, x8]
0000000000155b7c	lsr	x8, x8, x23
0000000000155b80	tbz	w8, #0x0, 0x155bcc
0000000000155b84	str	x20, [sp, #0x50]
0000000000155b88	stp	w26, w25, [sp, #0x58]
0000000000155b8c	str	d15, [sp, #0x60]
0000000000155b90	mov	x8, #0x4018000000000000
0000000000155b94	str	x8, [sp, #0x68]
; ... (truncated 74 instructions)
```

### `SelfOrganizingSDG::Generate3DCoordinates(ccMolecule&, ccSet const&)`

- **符号原名**：`__ZN17SelfOrganizingSDG21Generate3DCoordinatesER10ccMoleculeRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：310 行

```asm
0000000000159ca0	stp	d9, d8, [sp, #-0x60]!
0000000000159ca4	stp	x28, x27, [sp, #0x10]
0000000000159ca8	stp	x24, x23, [sp, #0x20]
0000000000159cac	stp	x22, x21, [sp, #0x30]
0000000000159cb0	stp	x20, x19, [sp, #0x40]
0000000000159cb4	stp	x29, x30, [sp, #0x50]
0000000000159cb8	add	x29, sp, #0x50
0000000000159cbc	sub	sp, sp, #0x560
0000000000159cc0	mov	x21, x2
0000000000159cc4	mov	x20, x1
0000000000159cc8	mov	x19, x0
0000000000159ccc	ldr	x8, [x1]
0000000000159cd0	ldr	x8, [x8, #0x138]
0000000000159cd4	mov	x0, x1
0000000000159cd8	blr	x8
0000000000159cdc	cbz	w0, 0x15a090
0000000000159ce0	ldr	w0, [x21, #0x54]
0000000000159ce4	tbnz	w0, #0x1f, 0x159cf0
0000000000159ce8	cbnz	w0, 0x159d00
0000000000159cec	b	0x15a090
0000000000159cf0	mov	x0, x21
0000000000159cf4	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000159cf8	str	w0, [x21, #0x54]
0000000000159cfc	cbz	w0, 0x15a090
0000000000159d00	sub	x0, x29, #0xa8
0000000000159d04	mov	x1, x21
0000000000159d08	bl	__ZN5ccSetC1ERKS_
0000000000159d0c	ldr	x8, [x20]
0000000000159d10	ldr	x8, [x8, #0x130]
0000000000159d14	mov	x0, x20
0000000000159d18	blr	x8
0000000000159d1c	mov	x1, x0
0000000000159d20	sub	x0, x29, #0xa8
0000000000159d24	mov	w2, #0x0
0000000000159d28	mov	w3, #0x1
0000000000159d2c	bl	__ZN5ccSet6ResizeEibb
0000000000159d30	mov	x1, x20
0000000000159d34	bl	__ZN17SelfOrganizingSDG19Ensure2DCoordinatesER10ccMolecule
0000000000159d38	mov	x0, x19
0000000000159d3c	mov	x1, x20
0000000000159d40	bl	__ZN17SelfOrganizingSDG8TestIf3DER10ccMolecule
0000000000159d44	ldr	x8, [x20]
0000000000159d48	ldr	x8, [x8, #0x138]
0000000000159d4c	mov	x0, x20
0000000000159d50	blr	x8
0000000000159d54	mov	x1, x0
0000000000159d58	add	x22, x19, #0xa0
0000000000159d5c	mov	x0, x22
0000000000159d60	mov	w2, #0x0
0000000000159d64	mov	w3, #0x1
0000000000159d68	bl	__ZN5ccSet6ResizeEibb
0000000000159d6c	mov	w23, #0x0
0000000000159d70	ldr	x8, [x20]
0000000000159d74	ldr	x8, [x8, #0x138]
0000000000159d78	mov	x0, x20
0000000000159d7c	blr	x8
0000000000159d80	cmp	w23, w0
0000000000159d84	b.ge	0x159dd8
0000000000159d88	ldr	x8, [x20]
0000000000159d8c	ldr	x8, [x8, #0x1a0]
0000000000159d90	mov	x0, x20
0000000000159d94	mov	x1, x23
0000000000159d98	blr	x8
0000000000159d9c	mov	x24, x0
0000000000159da0	ldr	w1, [x0, #0x14]
0000000000159da4	mov	x0, x21
0000000000159da8	bl	__ZNK5ccSet5IsMemEi
0000000000159dac	tbnz	w0, #0x0, 0x159dd0
0000000000159db0	ldr	w1, [x24, #0x18]
0000000000159db4	mov	x0, x21
0000000000159db8	bl	__ZNK5ccSet5IsMemEi
0000000000159dbc	tbnz	w0, #0x0, 0x159dd0
0000000000159dc0	mov	x0, x22
0000000000159dc4	mov	x1, x23
0000000000159dc8	mov	w2, #0x1
0000000000159dcc	bl	__ZN5ccSet6SetMemEib
0000000000159dd0	add	w23, w23, #0x1
0000000000159dd4	b	0x159d70
0000000000159dd8	mov	x0, x19
0000000000159ddc	mov	x1, x20
0000000000159de0	bl	__ZN17SelfOrganizingSDG21FillImplicitHydrogensER10ccMolecule
0000000000159de4	ldr	x8, [x20]
0000000000159de8	ldr	x8, [x8, #0x138]
0000000000159dec	mov	x0, x20
0000000000159df0	blr	x8
0000000000159df4	mov	x1, x0
0000000000159df8	mov	x0, x22
0000000000159dfc	mov	w2, #0x0
0000000000159e00	mov	w3, #0x1
0000000000159e04	bl	__ZN5ccSet6ResizeEibb
0000000000159e08	ldr	x8, [x20]
0000000000159e0c	ldr	x8, [x8, #0x130]
0000000000159e10	mov	x0, x20
0000000000159e14	blr	x8
0000000000159e18	mov	x1, x0
0000000000159e1c	sub	x0, x29, #0xa8
0000000000159e20	mov	w2, #0x1
0000000000159e24	mov	w3, #0x1
0000000000159e28	bl	__ZN5ccSet6ResizeEibb
0000000000159e2c	mov	x0, x20
0000000000159e30	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
0000000000159e34	add	x0, sp, #0x390
0000000000159e38	mov	x1, x20
0000000000159e3c	mov	w2, #0x1
0000000000159e40	mov	w3, #0x1
0000000000159e44	mov	w4, #0x1
0000000000159e48	mov	w5, #0x1
0000000000159e4c	bl	__ZN11ccStereoCIPC1ERK10ccMoleculeNS_29ccCIPCalculateUnspecifiedTypeEbbb
0000000000159e50	add	x8, sp, #0x378
0000000000159e54	add	x2, sp, #0x390
0000000000159e58	sub	x3, x29, #0xa8
0000000000159e5c	mov	x0, x19
0000000000159e60	mov	x1, x20
0000000000159e64	bl	__ZN17SelfOrganizingSDG14AddZCoordinateER10ccMoleculeRK11ccStereoCIPRK5ccSet
0000000000159e68	mov	x0, x19
0000000000159e6c	mov	x1, x20
0000000000159e70	bl	__ZN17SelfOrganizingSDG14CenterAndScaleER10ccMolecule
0000000000159e74	add	x8, sp, #0x360
0000000000159e78	mov	x1, x20
0000000000159e7c	bl	__ZN17SelfOrganizingSDG32ValidateAndNormalizeMulticentersER10ccMolecule
0000000000159e80	ldr	x21, [sp, #0x360]
0000000000159e84	ldr	x22, [sp, #0x368]
0000000000159e88	cmp	x21, x22
0000000000159e8c	b.eq	0x159ea8
0000000000159e90	ldr	w1, [x21]
0000000000159e94	sub	x0, x29, #0xa8
0000000000159e98	mov	w2, #0x1
0000000000159e9c	bl	__ZN5ccSet6SetMemEib
0000000000159ea0	add	x21, x21, #0x4
0000000000159ea4	b	0x159e88
0000000000159ea8	ldr	w3, [x19, #0x70]
0000000000159eac	add	x0, sp, #0x180
0000000000159eb0	mov	x1, x20
0000000000159eb4	bl	__ZN17SelfOrganizingSDG10ParametersC2ER10ccMoleculeRK11ccStereoCIPi
0000000000159eb8	add	x8, sp, #0x128
0000000000159ebc	sub	x0, x29, #0xa8
0000000000159ec0	bl	__ZNK5ccSetcoEv
0000000000159ec4	add	x0, sp, #0x180
0000000000159ec8	add	x1, sp, #0x128
0000000000159ecc	bl	__ZN17SelfOrganizingSDG10Parameters14SetFrozenAtomsERK5ccSet
0000000000159ed0	add	x20, sp, #0x180
0000000000159ed4	add	x0, sp, #0x180
0000000000159ed8	bl	__ZN17SelfOrganizingSDG10Parameters17PerceiveDistancesEv
0000000000159edc	add	x0, x20, #0x158
0000000000159ee0	ldr	x1, [sp, #0x378]
0000000000159ee4	add	x8, sp, #0x378
0000000000159ee8	add	x2, x8, #0x8
0000000000159eec	bl	__ZNSt3__16__treeINS_12__value_typeIiN17SelfOrganizingSDG16ChiralConstraintEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SJ_
0000000000159ef0	ldrb	w8, [x19, #0x99]
0000000000159ef4	cbz	w8, 0x159f18
0000000000159ef8	ldrb	w8, [sp, #0x335]
0000000000159efc	cbnz	w8, 0x159f18
0000000000159f00	add	x0, sp, #0x180
0000000000159f04	bl	__ZN17SelfOrganizingSDG10Parameters26PerceiveTorsionalDistancesEv
0000000000159f08	add	x1, sp, #0x180
0000000000159f0c	mov	w2, #0x64
0000000000159f10	bl	__ZN17SelfOrganizingSDG3RunERNS_10ParametersEm
0000000000159f14	b	0x159f94
0000000000159f18	add	x0, sp, #0x180
0000000000159f1c	bl	__ZN17SelfOrganizingSDG10Parameters18EnsureOutOfXYPlaneEv
0000000000159f20	add	x0, sp, #0x180
0000000000159f24	bl	__ZN17SelfOrganizingSDG10Parameters26PerceiveTorsionalDistancesEv
0000000000159f28	mov	x8, #0x3ff0000000000000
0000000000159f2c	str	x8, [sp, #0x328]
0000000000159f30	mov	w20, #0x32
0000000000159f34	adrp	x8, 2052 ; 0x95d000
0000000000159f38	ldr	d8, [x8, #0x388]
0000000000159f3c	add	x1, sp, #0x180
0000000000159f40	mov	w2, #0x28
0000000000159f44	bl	__ZN17SelfOrganizingSDG3RunERNS_10ParametersEm
0000000000159f48	ldr	d0, [sp, #0x328]
0000000000159f4c	fadd	d0, d0, d8
0000000000159f50	str	d0, [sp, #0x328]
0000000000159f54	subs	w20, w20, #0x1
0000000000159f58	b.ne	0x159f3c
0000000000159f5c	adrp	x8, 2052 ; 0x95d000
0000000000159f60	ldr	q0, [x8, #0x2f0]
0000000000159f64	str	q0, [sp, #0x320]
0000000000159f68	mov	w8, #0x1
0000000000159f6c	strb	w8, [sp, #0x334]
0000000000159f70	mov	w20, #0x32
0000000000159f74	add	x1, sp, #0x180
0000000000159f78	mov	w2, #0x28
0000000000159f7c	bl	__ZN17SelfOrganizingSDG3RunERNS_10ParametersEm
0000000000159f80	ldr	d0, [sp, #0x328]
0000000000159f84	fadd	d0, d0, d8
0000000000159f88	str	d0, [sp, #0x328]
0000000000159f8c	subs	w20, w20, #0x1
0000000000159f90	b.ne	0x159f74
0000000000159f94	add	x1, sp, #0x180
0000000000159f98	bl	__ZNK17SelfOrganizingSDG22PrepareForMinimizationERNS_10ParametersE
0000000000159f9c	ldr	x1, [sp, #0x180]
0000000000159fa0	add	x0, sp, #0x18
0000000000159fa4	add	x2, sp, #0x128
0000000000159fa8	bl	__ZN10csMinimize11MinimizeUFFC1ER10ccMoleculePK5ccSet
0000000000159fac	ldrb	w8, [x19, #0x99]
0000000000159fb0	cbnz	w8, 0x159fd4
0000000000159fb4	add	x8, sp, #0x180
0000000000159fb8	add	x20, x8, #0x1b8
0000000000159fbc	mov	x0, x20
0000000000159fc0	bl	__ZNK13csForceFields19UniversalForceField19HasMulticenterAtomsEv
0000000000159fc4	tbnz	w0, #0x0, 0x159fd4
0000000000159fc8	mov	x0, x20
0000000000159fcc	bl	__ZNK13csForceFields19UniversalForceField12HasCumulenesEv
0000000000159fd0	tbz	w0, #0x0, 0x15a0b0
0000000000159fd4	mov	w8, #0x1f4
0000000000159fd8	add	x0, sp, #0x18
0000000000159fdc	mov	x1, x8
0000000000159fe0	bl	__ZN10csMinimize9Minimizer16SetMaxIterationsEi
0000000000159fe4	adrp	x8, 2047 ; 0x958000
0000000000159fe8	ldr	d0, [x8, #0x5e0]
0000000000159fec	add	x0, sp, #0x18
0000000000159ff0	bl	__ZN10csMinimize9Minimizer21SetConvergenceEpsilonEd
0000000000159ff4	add	x0, sp, #0x18
0000000000159ff8	add	x1, sp, #0x10
0000000000159ffc	add	x2, sp, #0x8
000000000015a000	bl	__ZN10csMinimize11MinimizeUFF8MinimizeERdS1_
000000000015a004	add	x1, sp, #0x180
000000000015a008	mov	x0, x19
000000000015a00c	bl	__ZNK17SelfOrganizingSDG8FinalizeERNS_10ParametersE
000000000015a010	adrp	x8, 2150 ; 0x9c0000
000000000015a014	add	x8, x8, #0x3b0
000000000015a018	add	x8, x8, #0x10
000000000015a01c	str	x8, [sp, #0x18]
000000000015a020	add	x19, sp, #0x18
000000000015a024	add	x0, x19, #0xf8
000000000015a028	ldr	x1, [sp, #0x118]
000000000015a02c	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000015a030	adrp	x8, 2150 ; 0x9c0000
000000000015a034	add	x8, x8, #0x408
000000000015a038	add	x8, x8, #0x10
000000000015a03c	str	x8, [sp, #0xe0]
000000000015a040	add	x0, x19, #0xd0
000000000015a044	ldr	x1, [sp, #0xf0]
000000000015a048	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000015a04c	add	x0, sp, #0x18
000000000015a050	bl	__ZN10csMinimize9MinimizerD2Ev
000000000015a054	add	x0, sp, #0x128
000000000015a058	bl	__ZN5ccSetD1Ev
000000000015a05c	add	x0, sp, #0x180
000000000015a060	bl	__ZN17SelfOrganizingSDG10ParametersD2Ev
000000000015a064	ldr	x0, [sp, #0x360]
000000000015a068	cbz	x0, 0x15a074
000000000015a06c	str	x0, [sp, #0x368]
000000000015a070	bl	0x889280 ; symbol stub for: __ZdlPv
000000000015a074	ldr	x1, [sp, #0x380]
000000000015a078	add	x0, sp, #0x378
000000000015a07c	bl	__ZNSt3__16__treeINS_12__value_typeIiN17SelfOrganizingSDG16ChiralConstraintEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000015a080	add	x0, sp, #0x390
000000000015a084	bl	__ZN11ccStereoCIPD1Ev
; ... (truncated 60 instructions)
```

### `SelfOrganizingSDG::Parameters::PerceiveNonBondedDistances()`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters26PerceiveNonBondedDistancesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：287 行

```asm
00000000001567a8	sub	sp, sp, #0x140
00000000001567ac	stp	d11, d10, [sp, #0xc0]
00000000001567b0	stp	d9, d8, [sp, #0xd0]
00000000001567b4	stp	x28, x27, [sp, #0xe0]
00000000001567b8	stp	x26, x25, [sp, #0xf0]
00000000001567bc	stp	x24, x23, [sp, #0x100]
00000000001567c0	stp	x22, x21, [sp, #0x110]
00000000001567c4	stp	x20, x19, [sp, #0x120]
00000000001567c8	stp	x29, x30, [sp, #0x130]
00000000001567cc	add	x29, sp, #0x130
00000000001567d0	mov	x19, x0
00000000001567d4	ldr	x0, [x0]
00000000001567d8	mov	w1, #0x20
00000000001567dc	mov	w2, #0x10
00000000001567e0	mov	w3, #0x0
00000000001567e4	mov	x4, #0x0
00000000001567e8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000001567ec	mov	x20, x0
00000000001567f0	ldr	x0, [x19]
00000000001567f4	ldr	x8, [x0]
00000000001567f8	ldr	x8, [x8, #0x130]
00000000001567fc	blr	x8
0000000000156800	sxtw	x1, w0
0000000000156804	sub	x0, x29, #0x90
0000000000156808	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEEC2Em
000000000015680c	add	x8, sp, #0x88
0000000000156810	add	x8, x8, #0x8
0000000000156814	stp	xzr, xzr, [sp, #0x90]
0000000000156818	str	x8, [sp, #0x88]
000000000015681c	ldr	x0, [x19]
0000000000156820	ldr	x8, [x0]
0000000000156824	ldr	x8, [x8, #0x130]
0000000000156828	blr	x8
000000000015682c	sxtw	x1, w0
0000000000156830	add	x0, sp, #0x70
0000000000156834	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
0000000000156838	mov	x23, #0x0
000000000015683c	mov	x21, #0x0
0000000000156840	add	x22, x19, #0x1b8
0000000000156844	ldr	x0, [x19]
0000000000156848	ldr	x8, [x0]
000000000015684c	ldr	x8, [x8, #0x130]
0000000000156850	blr	x8
0000000000156854	cmp	x21, w0, sxtw
0000000000156858	b.ge	0x1568ac
000000000015685c	mov	x0, x22
0000000000156860	mov	x1, x21
0000000000156864	bl	__ZNK13csForceFields19UniversalForceField11GetAtomTypeEi
0000000000156868	bl	__ZN13csForceFields13UFFAtomicData24GetAtomicDataForAtomTypeENS_11UFFAtomTypeE
000000000015686c	ldr	d0, [x0, #0x68]
0000000000156870	ldur	x8, [x29, #-0x90]
0000000000156874	add	x1, x8, x23
0000000000156878	str	d0, [x1]
000000000015687c	add	x0, sp, #0x88
0000000000156880	mov	x2, x1
0000000000156884	bl	__ZNSt3__16__treeIdNS_4lessIdEENS_9allocatorIdEEE25__emplace_unique_key_argsIdJRKdEEENS_4pairINS_15__tree_iteratorIdPNS_11__tree_nodeIdPvEElEEbEERKT_DpOT0_
0000000000156888	mov	x0, x20
000000000015688c	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000156890	mov	x1, x21
0000000000156894	bl	__ZNK10ccFragInfo15GetAtomsFragNumEi
0000000000156898	ldr	x8, [sp, #0x70]
000000000015689c	str	w0, [x8, x21, lsl #2]
00000000001568a0	add	x21, x21, #0x1
00000000001568a4	add	x23, x23, #0x8
00000000001568a8	b	0x156844
00000000001568ac	add	x8, sp, #0x58
00000000001568b0	add	x8, x8, #0x8
00000000001568b4	stp	xzr, xzr, [sp, #0x60]
00000000001568b8	str	x8, [sp, #0x20]
00000000001568bc	str	x8, [sp, #0x58]
00000000001568c0	ldp	x21, x22, [x19, #0x170]
00000000001568c4	cmp	x21, x22
00000000001568c8	b.eq	0x1569a0
00000000001568cc	add	x20, x19, #0xc8
00000000001568d0	add	x23, x19, #0xd0
00000000001568d4	stp	xzr, xzr, [sp, #0x30]
00000000001568d8	str	xzr, [sp, #0x28]
00000000001568dc	ldp	x1, x2, [x21]
00000000001568e0	sub	x8, x2, x1
00000000001568e4	asr	x3, x8, #2
00000000001568e8	add	x0, sp, #0x28
00000000001568ec	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000001568f0	ldp	x0, x8, [sp, #0x28]
00000000001568f4	cmp	x8, x0
00000000001568f8	b.eq	0x156994
00000000001568fc	mov	x24, #0x0
0000000000156900	mov	x25, x24
0000000000156904	add	x24, x24, #0x1
0000000000156908	sub	x9, x8, x0
000000000015690c	cmp	x24, x9, asr #2
0000000000156910	b.hs	0x15696c
0000000000156914	mov	x26, x24
0000000000156918	ldr	w8, [x0, x25, lsl #2]
000000000015691c	ldr	w9, [x0, x26, lsl #2]
0000000000156920	cmp	w8, w9
0000000000156924	csel	w10, w8, w9, lt
0000000000156928	csel	w8, w8, w9, gt
000000000015692c	bfi	x10, x8, #32, #32
0000000000156930	str	x10, [sp, #0x50]
0000000000156934	add	x1, sp, #0x50
0000000000156938	mov	x0, x20
000000000015693c	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000156940	cmp	x23, x0
0000000000156944	b.eq	0x156958
0000000000156948	add	x0, sp, #0x58
000000000015694c	add	x1, sp, #0x50
0000000000156950	add	x2, sp, #0x50
0000000000156954	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS1_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000156958	add	x26, x26, #0x1
000000000015695c	ldp	x0, x8, [sp, #0x28]
0000000000156960	sub	x9, x8, x0
0000000000156964	cmp	x26, x9, asr #2
0000000000156968	b.lo	0x156918
000000000015696c	asr	x9, x9, #2
0000000000156970	cmp	x24, x9
0000000000156974	b.lo	0x156900
0000000000156978	cbz	x0, 0x156984
000000000015697c	str	x0, [sp, #0x30]
0000000000156980	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000156984	add	x21, x21, #0x18
0000000000156988	cmp	x21, x22
000000000015698c	b.ne	0x1568d4
0000000000156990	b	0x1569a0
0000000000156994	mov	x0, x8
0000000000156998	cbnz	x0, 0x15697c
000000000015699c	b	0x156984
00000000001569a0	ldr	w8, [x19, #0x1b0]
00000000001569a4	cmp	w8, #0x1
00000000001569a8	b.lt	0x156b40
00000000001569ac	mov	x24, #0x0
00000000001569b0	mov	x25, #0x0
00000000001569b4	add	x20, x19, #0xe0
00000000001569b8	add	x26, x19, #0xe8
00000000001569bc	add	x8, x19, #0x140
00000000001569c0	str	x8, [sp, #0x18]
00000000001569c4	adrp	x8, 2055 ; 0x95d000
00000000001569c8	ldr	d8, [x8, #0x360]
00000000001569cc	fmov	d9, #0.50000000
00000000001569d0	mov	w23, #0x1
00000000001569d4	add	x8, x25, #0x1
00000000001569d8	stp	x8, x24, [sp, #0x8]
00000000001569dc	lsr	x28, x25, #6
00000000001569e0	mov	w8, #0x1
00000000001569e4	lsl	x21, x8, x25
00000000001569e8	mov	x27, x23
00000000001569ec	ldr	x0, [x19]
00000000001569f0	ldr	x8, [x0]
00000000001569f4	ldr	x8, [x8, #0x130]
00000000001569f8	blr	x8
00000000001569fc	cmp	x27, w0, sxtw
0000000000156a00	b.ge	0x156b28
0000000000156a04	ldr	x8, [x19, #0x188]
0000000000156a08	ldr	x9, [x8, x28, lsl #3]
0000000000156a0c	tst	x9, x21
0000000000156a10	b.eq	0x156a28
0000000000156a14	lsr	x9, x27, #3
0000000000156a18	and	x9, x9, #0x1ffffffffffffff8
0000000000156a1c	ldr	x8, [x8, x9]
0000000000156a20	lsr	x8, x8, x27
0000000000156a24	tbnz	w8, #0x0, 0x156b1c
0000000000156a28	ldr	x8, [sp, #0x70]
0000000000156a2c	ldr	w9, [x8, x25, lsl #2]
0000000000156a30	ldr	w8, [x8, x27, lsl #2]
0000000000156a34	cmp	w9, w8
0000000000156a38	b.ne	0x156b1c
0000000000156a3c	cmp	w25, w27
0000000000156a40	csel	w8, w25, w27, lt
0000000000156a44	csel	w9, w25, w27, gt
0000000000156a48	bfi	x8, x9, #32, #32
0000000000156a4c	str	x8, [sp, #0x50]
0000000000156a50	add	x1, sp, #0x50
0000000000156a54	mov	x0, x20
0000000000156a58	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
0000000000156a5c	mov	x22, x0
0000000000156a60	add	x0, sp, #0x58
0000000000156a64	add	x1, sp, #0x50
0000000000156a68	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000156a6c	cmp	x26, x22
0000000000156a70	b.ne	0x156b1c
0000000000156a74	ldr	x8, [sp, #0x20]
0000000000156a78	cmp	x8, x0
0000000000156a7c	b.ne	0x156b1c
0000000000156a80	ldr	x8, [x19, #0x110]
0000000000156a84	mov	w9, #0x18
0000000000156a88	madd	x9, x25, x9, x8
0000000000156a8c	add	x8, x8, x24
0000000000156a90	ldp	d0, d1, [x8, #0x18]
0000000000156a94	ldp	d2, d3, [x9]
0000000000156a98	fsub	d0, d0, d2
0000000000156a9c	fsub	d1, d1, d3
0000000000156aa0	ldr	d2, [x8, #0x28]
0000000000156aa4	ldr	d3, [x9, #0x10]
0000000000156aa8	fsub	d2, d2, d3
0000000000156aac	fmul	d1, d1, d1
0000000000156ab0	fmadd	d0, d0, d0, d1
0000000000156ab4	fmadd	d0, d2, d2, d0
0000000000156ab8	fcmp	d0, d8
0000000000156abc	b.pl	0x156b1c
0000000000156ac0	ldur	x8, [x29, #-0x90]
0000000000156ac4	ldr	d0, [x8, x25, lsl #3]
0000000000156ac8	ldr	d1, [x8, x27, lsl #3]
0000000000156acc	fadd	d0, d0, d1
0000000000156ad0	fmul	d10, d0, d9
0000000000156ad4	ldr	x8, [sp, #0x50]
0000000000156ad8	str	x8, [sp, #0x28]
0000000000156adc	str	d10, [sp, #0x30]
0000000000156ae0	add	x1, sp, #0x28
0000000000156ae4	add	x2, sp, #0x28
0000000000156ae8	mov	x0, x20
0000000000156aec	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS2_IS3_dEEEEENS2_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000156af0	ldr	x8, [sp, #0x50]
0000000000156af4	str	x8, [sp, #0x28]
0000000000156af8	stp	w25, w27, [sp, #0x30]
0000000000156afc	str	d10, [sp, #0x38]
0000000000156b00	mov	x8, #0x4008000000000000
0000000000156b04	str	x8, [sp, #0x40]
0000000000156b08	mov	w8, #0x5
0000000000156b0c	str	w8, [sp, #0x48]
0000000000156b10	add	x1, sp, #0x28
0000000000156b14	ldr	x0, [sp, #0x18]
0000000000156b18	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEN17SelfOrganizingSDG18DistanceConstraintEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE15__emplace_multiIJNS2_IS3_S5_EEEEENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEDpOT_
0000000000156b1c	add	x27, x27, #0x1
0000000000156b20	add	x24, x24, #0x18
0000000000156b24	b	0x1569ec
0000000000156b28	ldrsw	x8, [x19, #0x1b0]
0000000000156b2c	add	x23, x23, #0x1
0000000000156b30	ldp	x25, x24, [sp, #0x8]
0000000000156b34	add	x24, x24, #0x18
0000000000156b38	cmp	x25, x8
0000000000156b3c	b.lt	0x1569d4
0000000000156b40	ldr	x1, [sp, #0x60]
0000000000156b44	add	x0, sp, #0x58
0000000000156b48	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000156b4c	ldr	x0, [sp, #0x70]
0000000000156b50	cbz	x0, 0x156b5c
0000000000156b54	str	x0, [sp, #0x78]
0000000000156b58	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000156b5c	ldr	x1, [sp, #0x90]
0000000000156b60	add	x0, sp, #0x88
0000000000156b64	bl	__ZNSt3__16__treeIdNS_4lessIdEENS_9allocatorIdEEE7destroyEPNS_11__tree_nodeIdPvEE
0000000000156b68	ldur	x0, [x29, #-0x90]
0000000000156b6c	cbz	x0, 0x156b78
0000000000156b70	stur	x0, [x29, #-0x88]
0000000000156b74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000156b78	ldp	x29, x30, [sp, #0x130]
0000000000156b7c	ldp	x20, x19, [sp, #0x120]
0000000000156b80	ldp	x22, x21, [sp, #0x110]
0000000000156b84	ldp	x24, x23, [sp, #0x100]
0000000000156b88	ldp	x26, x25, [sp, #0xf0]
0000000000156b8c	ldp	x28, x27, [sp, #0xe0]
; ... (truncated 37 instructions)
```

### `SelfOrganizingSDG::FillImplicitHydrogens(ccMolecule&)`

- **符号原名**：`__ZN17SelfOrganizingSDG21FillImplicitHydrogensER10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：284 行

```asm
0000000000158484	sub	sp, sp, #0xa0
0000000000158488	stp	x28, x27, [sp, #0x40]
000000000015848c	stp	x26, x25, [sp, #0x50]
0000000000158490	stp	x24, x23, [sp, #0x60]
0000000000158494	stp	x22, x21, [sp, #0x70]
0000000000158498	stp	x20, x19, [sp, #0x80]
000000000015849c	stp	x29, x30, [sp, #0x90]
00000000001584a0	add	x29, sp, #0x90
00000000001584a4	mov	x19, x1
00000000001584a8	mov	x20, x0
00000000001584ac	add	x8, x0, #0xa0
00000000001584b0	ldr	w9, [x0, #0xf0]
00000000001584b4	cmn	w9, #0x1
00000000001584b8	csel	x1, xzr, x8, eq
00000000001584bc	ldr	x8, [x19]
00000000001584c0	ldr	x8, [x8, #0xb8]
00000000001584c4	mov	x0, x19
00000000001584c8	mov	w2, #0x1
00000000001584cc	blr	x8
00000000001584d0	str	d0, [x20, #0x90]
00000000001584d4	add	x21, x20, #0x18
00000000001584d8	mov	x0, x21
00000000001584dc	bl	__ZN5ccSet5clearEv
00000000001584e0	ldr	x8, [x19]
00000000001584e4	ldr	x8, [x8, #0x130]
00000000001584e8	mov	x0, x19
00000000001584ec	blr	x8
00000000001584f0	mov	x1, x0
00000000001584f4	str	x21, [sp, #0x8]
00000000001584f8	mov	x0, x21
00000000001584fc	mov	w2, #0x0
0000000000158500	mov	w3, #0x1
0000000000158504	bl	__ZN5ccSet6ResizeEibb
0000000000158508	ldr	x8, [x19]
000000000015850c	ldr	x8, [x8, #0x130]
0000000000158510	mov	x0, x19
0000000000158514	blr	x8
0000000000158518	str	w0, [x20, #0x70]
000000000015851c	mov	x0, x20
0000000000158520	mov	x1, x19
0000000000158524	bl	__ZN17SelfOrganizingSDG14CompleteHsIn3DER10ccMolecule
0000000000158528	add	x8, sp, #0x18
000000000015852c	add	x27, x8, #0x8
0000000000158530	stp	xzr, xzr, [sp, #0x20]
0000000000158534	str	x27, [sp, #0x18]
0000000000158538	ldrb	w8, [x20, #0x99]
000000000015853c	cbnz	w8, 0x15873c
0000000000158540	mov	x0, x19
0000000000158544	mov	w1, #0x0
0000000000158548	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000015854c	mov	x24, x0
0000000000158550	mov	x0, x19
0000000000158554	bl	__ZNK10ccMolecule9GetStereoEv
0000000000158558	mov	x22, x0
000000000015855c	mov	x23, #0x0
0000000000158560	add	x24, x24, #0x4c0
0000000000158564	mov	w28, #0x1
0000000000158568	mov	x21, #0x8080
000000000015856c	movk	x21, #0x2, lsl #32
0000000000158570	movk	x21, #0x8, lsl #48
0000000000158574	ldr	x8, [x19]
0000000000158578	ldr	x8, [x8, #0x138]
000000000015857c	mov	x0, x19
0000000000158580	blr	x8
0000000000158584	cmp	x23, w0, sxtw
0000000000158588	b.ge	0x158724
000000000015858c	mov	x0, x19
0000000000158590	bl	__ZNK10ccMolecule5GetPDEv
0000000000158594	mov	x26, x0
0000000000158598	ldr	x8, [x19]
000000000015859c	ldr	x8, [x8, #0x1a0]
00000000001585a0	mov	x0, x19
00000000001585a4	mov	x1, x23
00000000001585a8	blr	x8
00000000001585ac	ldp	w1, w8, [x0, #0x14]
00000000001585b0	stp	w8, w1, [sp, #0x10]
00000000001585b4	add	x26, x26, #0x5a8
00000000001585b8	mov	x0, x26
00000000001585bc	bl	__ZNK5ccSet5IsMemEi
00000000001585c0	cbz	w0, 0x1585d4
00000000001585c4	ldr	w1, [sp, #0x10]
00000000001585c8	mov	x0, x26
00000000001585cc	bl	__ZNK5ccSet5IsMemEi
00000000001585d0	cbz	w0, 0x158600
00000000001585d4	ldr	w1, [sp, #0x14]
00000000001585d8	mov	x0, x26
00000000001585dc	bl	__ZNK5ccSet5IsMemEi
00000000001585e0	tbz	w0, #0x0, 0x1585ec
00000000001585e4	mov	w26, #0x0
00000000001585e8	b	0x158604
00000000001585ec	ldr	w1, [sp, #0x10]
00000000001585f0	mov	x0, x26
00000000001585f4	bl	__ZNK5ccSet5IsMemEi
00000000001585f8	mov	x26, x0
00000000001585fc	b	0x158604
0000000000158600	mov	w26, #0x1
0000000000158604	mov	x0, x24
0000000000158608	mov	x1, x23
000000000015860c	bl	__ZNK5ccSet5IsMemEi
0000000000158610	tbz	w0, #0x0, 0x15861c
0000000000158614	cbnz	w26, 0x15864c
0000000000158618	b	0x15871c
000000000015861c	ldp	x8, x9, [x22, #0x198]
0000000000158620	sub	x9, x9, x8
0000000000158624	cmp	x23, x9, asr #2
0000000000158628	b.hs	0x158634
000000000015862c	ldr	w8, [x8, x23, lsl #2]
0000000000158630	b	0x158638
0000000000158634	mov	w8, #0x4
0000000000158638	sub	w8, w8, #0x1
000000000015863c	cmp	w8, #0x2
0000000000158640	cset	w8, lo
0000000000158644	orr	w8, w8, w26
0000000000158648	tbz	w8, #0x0, 0x15871c
000000000015864c	ldr	w1, [sp, #0x14]
0000000000158650	ldr	x8, [x19]
0000000000158654	ldr	x8, [x8, #0x190]
0000000000158658	mov	x0, x19
000000000015865c	blr	x8
0000000000158660	mov	x26, x0
0000000000158664	ldr	w25, [x0, #0x14]
0000000000158668	cmp	w25, #0x33
000000000015866c	lsl	x8, x28, x25
0000000000158670	and	x8, x8, x21
0000000000158674	ccmp	x8, #0x0, #0x4, ls
0000000000158678	b.ne	0x158684
000000000015867c	cmp	w25, #0x53
0000000000158680	b.ne	0x1586b4
0000000000158684	add	x8, sp, #0x14
0000000000158688	str	x8, [sp, #0x38]
000000000015868c	add	x0, sp, #0x18
0000000000158690	add	x1, sp, #0x14
0000000000158694	add	x3, sp, #0x38
0000000000158698	add	x4, sp, #0x30
000000000015869c	adrp	x2, 2124 ; 0x9a4000
00000000001586a0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001586a4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001586a8	str	w25, [x0, #0x20]
00000000001586ac	mov	w8, #0x6
00000000001586b0	str	w8, [x26, #0x14]
00000000001586b4	ldr	w1, [sp, #0x10]
00000000001586b8	ldr	x8, [x19]
00000000001586bc	ldr	x8, [x8, #0x190]
00000000001586c0	mov	x0, x19
00000000001586c4	blr	x8
00000000001586c8	mov	x26, x0
00000000001586cc	ldr	w25, [x0, #0x14]
00000000001586d0	cmp	w25, #0x33
00000000001586d4	b.hi	0x1586e4
00000000001586d8	lsl	x8, x28, x25
00000000001586dc	tst	x8, x21
00000000001586e0	b.ne	0x1586ec
00000000001586e4	cmp	w25, #0x53
00000000001586e8	b.ne	0x15871c
00000000001586ec	add	x8, sp, #0x10
00000000001586f0	str	x8, [sp, #0x38]
00000000001586f4	add	x0, sp, #0x18
00000000001586f8	add	x1, sp, #0x10
00000000001586fc	add	x3, sp, #0x38
0000000000158700	add	x4, sp, #0x30
0000000000158704	adrp	x2, 2124 ; 0x9a4000
0000000000158708	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000015870c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000158710	str	w25, [x0, #0x20]
0000000000158714	mov	w8, #0x6
0000000000158718	str	w8, [x26, #0x14]
000000000015871c	add	x23, x23, #0x1
0000000000158720	b	0x158574
0000000000158724	ldr	x8, [sp, #0x28]
0000000000158728	cbz	x8, 0x15873c
000000000015872c	ldr	x8, [x19]
0000000000158730	ldr	x8, [x8, #0x28]
0000000000158734	mov	x0, x19
0000000000158738	blr	x8
000000000015873c	mov	x0, x19
0000000000158740	mov	x1, #0x0
0000000000158744	bl	__Z23ccMakeHydrogensExplicitR10ccMoleculePKNSt3__16vectorIiNS1_9allocatorIiEEEE
0000000000158748	ldr	x8, [sp, #0x28]
000000000015874c	cbz	x8, 0x1587c0
0000000000158750	ldr	x21, [sp, #0x18]
0000000000158754	cmp	x21, x27
0000000000158758	b.eq	0x1587b0
000000000015875c	ldr	w1, [x21, #0x1c]
0000000000158760	ldr	x8, [x19]
0000000000158764	ldr	x8, [x8, #0x190]
0000000000158768	mov	x0, x19
000000000015876c	blr	x8
0000000000158770	ldr	w8, [x21, #0x20]
0000000000158774	str	w8, [x0, #0x14]
0000000000158778	ldr	x9, [x21, #0x8]
000000000015877c	cbz	x9, 0x158790
0000000000158780	mov	x8, x9
0000000000158784	ldr	x9, [x9]
0000000000158788	cbnz	x9, 0x158780
000000000015878c	b	0x1587a4
0000000000158790	ldr	x8, [x21, #0x10]
0000000000158794	ldr	x9, [x8]
0000000000158798	cmp	x9, x21
000000000015879c	mov	x21, x8
00000000001587a0	b.ne	0x158790
00000000001587a4	mov	x21, x8
00000000001587a8	cmp	x8, x27
00000000001587ac	b.ne	0x15875c
00000000001587b0	ldr	x8, [x19]
00000000001587b4	ldr	x8, [x8, #0x28]
00000000001587b8	mov	x0, x19
00000000001587bc	blr	x8
00000000001587c0	ldr	x8, [x19]
00000000001587c4	ldr	x8, [x8, #0x130]
00000000001587c8	mov	x0, x19
00000000001587cc	blr	x8
00000000001587d0	mov	x1, x0
00000000001587d4	ldr	x0, [sp, #0x8]
00000000001587d8	mov	w2, #0x1
00000000001587dc	mov	w3, #0x1
00000000001587e0	bl	__ZN5ccSet6ResizeEibb
00000000001587e4	ldr	x8, [x19]
00000000001587e8	ldr	x8, [x8, #0x130]
00000000001587ec	mov	x0, x19
00000000001587f0	blr	x8
00000000001587f4	sxtw	x1, w0
00000000001587f8	mov	x0, x20
00000000001587fc	bl	__ZNSt3__16vectorI9ccPoint3DNS_9allocatorIS1_EEE6resizeEm
0000000000158800	ldrsw	x21, [x20, #0x70]
0000000000158804	add	x8, x21, x21, lsl #1
0000000000158808	lsl	x22, x8, #3
000000000015880c	ldr	x8, [x19]
0000000000158810	ldr	x8, [x8, #0x130]
0000000000158814	mov	x0, x19
0000000000158818	blr	x8
000000000015881c	ldr	x8, [x19]
0000000000158820	cmp	x21, w0, sxtw
0000000000158824	b.ge	0x15885c
0000000000158828	ldr	x8, [x8, #0x190]
000000000015882c	mov	x0, x19
0000000000158830	mov	x1, x21
0000000000158834	blr	x8
0000000000158838	ldr	x8, [x20]
000000000015883c	add	x8, x8, x22
0000000000158840	ldur	q0, [x0, #0x18]
0000000000158844	str	q0, [x8]
0000000000158848	ldr	d0, [x0, #0x28]
000000000015884c	str	d0, [x8, #0x10]
0000000000158850	add	x21, x21, #0x1
0000000000158854	add	x22, x22, #0x18
0000000000158858	b	0x15880c
000000000015885c	ldr	x8, [x8, #0x130]
0000000000158860	mov	x0, x19
0000000000158864	blr	x8
0000000000158868	ldr	w8, [x20, #0x70]
; ... (truncated 34 instructions)
```

### `SelfOrganizingSDG::ValidateAndNormalizeMulticenters(ccMolecule&)`

- **符号原名**：`__ZN17SelfOrganizingSDG32ValidateAndNormalizeMulticentersER10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：276 行

```asm
0000000000158dec	sub	sp, sp, #0xe0
0000000000158df0	stp	x28, x27, [sp, #0x80]
0000000000158df4	stp	x26, x25, [sp, #0x90]
0000000000158df8	stp	x24, x23, [sp, #0xa0]
0000000000158dfc	stp	x22, x21, [sp, #0xb0]
0000000000158e00	stp	x20, x19, [sp, #0xc0]
0000000000158e04	stp	x29, x30, [sp, #0xd0]
0000000000158e08	add	x29, sp, #0xd0
0000000000158e0c	mov	x20, x1
0000000000158e10	mov	x19, x8
0000000000158e14	mov	x0, x1
0000000000158e18	mov	w1, #0x20
0000000000158e1c	mov	w2, #0x10
0000000000158e20	mov	w3, #0x0
0000000000158e24	mov	x4, #0x0
0000000000158e28	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000158e2c	mov	x21, x0
0000000000158e30	mov	x0, x20
0000000000158e34	mov	w1, #0x0
0000000000158e38	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000158e3c	mov	x23, x0
0000000000158e40	mov	x0, x20
0000000000158e44	bl	__ZNK10ccMolecule18GetAromaticityInfoEv
0000000000158e48	mov	x22, x0
0000000000158e4c	ldr	w24, [x23, #0x64c]
0000000000158e50	tbz	w24, #0x1f, 0x158e64
0000000000158e54	add	x0, x23, #0x5f8
0000000000158e58	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000158e5c	mov	x24, x0
0000000000158e60	str	w0, [x23, #0x64c]
0000000000158e64	mov	x0, x22
0000000000158e68	bl	__ZNK17ccAromaticityInfo19FindAromaticSystemsEv
0000000000158e6c	ldr	x8, [x22, #0x18]
0000000000158e70	str	x8, [sp, #0x8]
0000000000158e74	stp	xzr, xzr, [x19, #0x8]
0000000000158e78	str	xzr, [x19]
0000000000158e7c	cbz	w24, 0x1591a0
0000000000158e80	sxtw	x1, w24
0000000000158e84	add	x0, sp, #0x68
0000000000158e88	bl	__ZNSt3__16vectorI9ccPoint3DNS_9allocatorIS1_EEEC2Em
0000000000158e8c	cmp	w24, #0x1
0000000000158e90	b.lt	0x158f50
0000000000158e94	mov	x22, #0x0
0000000000158e98	mov	w26, w24
0000000000158e9c	mov	w27, #0x18
0000000000158ea0	ldr	x8, [x23, #0x420]
0000000000158ea4	ldr	x24, [x8, x22, lsl #3]
0000000000158ea8	ldr	x28, [sp, #0x68]
0000000000158eac	mov	x0, x24
0000000000158eb0	mov	w1, #-0x1
0000000000158eb4	bl	__ZNK5ccSet7NextMemEi
0000000000158eb8	mov	x25, x0
0000000000158ebc	madd	x28, x22, x27, x28
0000000000158ec0	cmn	w25, #0x1
0000000000158ec4	b.eq	0x158f10
0000000000158ec8	ldr	x8, [x20]
0000000000158ecc	ldr	x8, [x8, #0x190]
0000000000158ed0	mov	x0, x20
0000000000158ed4	mov	x1, x25
0000000000158ed8	blr	x8
0000000000158edc	ldur	q0, [x0, #0x18]
0000000000158ee0	ldr	q1, [x28]
0000000000158ee4	fadd.2d	v0, v0, v1
0000000000158ee8	str	q0, [x28]
0000000000158eec	ldr	d0, [x0, #0x28]
0000000000158ef0	ldr	d1, [x28, #0x10]
0000000000158ef4	fadd	d0, d0, d1
0000000000158ef8	str	d0, [x28, #0x10]
0000000000158efc	mov	x0, x24
0000000000158f00	mov	x1, x25
0000000000158f04	bl	__ZNK5ccSet7NextMemEi
0000000000158f08	mov	x25, x0
0000000000158f0c	b	0x158ec0
0000000000158f10	ldr	w0, [x24, #0x54]
0000000000158f14	tbz	w0, #0x1f, 0x158f24
0000000000158f18	mov	x0, x24
0000000000158f1c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000158f20	str	w0, [x24, #0x54]
0000000000158f24	scvtf	d0, w0
0000000000158f28	ldr	q1, [x28]
0000000000158f2c	dup.2d	v2, v0[0]
0000000000158f30	fdiv.2d	v1, v1, v2
0000000000158f34	str	q1, [x28]
0000000000158f38	ldr	d1, [x28, #0x10]
0000000000158f3c	fdiv	d0, d1, d0
0000000000158f40	str	d0, [x28, #0x10]
0000000000158f44	add	x22, x22, #0x1
0000000000158f48	cmp	x22, x26
0000000000158f4c	b.ne	0x158ea0
0000000000158f50	ldr	x8, [x20]
0000000000158f54	ldr	x8, [x8, #0x138]
0000000000158f58	mov	x0, x20
0000000000158f5c	blr	x8
0000000000158f60	mov	x23, #0x0
0000000000158f64	adrp	x24, 2173 ; 0x9d5000
0000000000158f68	add	x24, x24, #0x808
0000000000158f6c	add	x8, x19, #0x10
0000000000158f70	str	x8, [sp]
0000000000158f74	adrp	x26, 2173 ; 0x9d5000
0000000000158f78	add	x26, x26, #0xc20
0000000000158f7c	mov	w22, #0x38
0000000000158f80	ldr	x8, [x20]
0000000000158f84	ldr	x8, [x8, #0x130]
0000000000158f88	mov	x0, x20
0000000000158f8c	blr	x8
0000000000158f90	cmp	x23, w0, sxtw
0000000000158f94	b.ge	0x159190
0000000000158f98	ldr	x8, [x20]
0000000000158f9c	ldr	x8, [x8, #0x190]
0000000000158fa0	mov	x0, x20
0000000000158fa4	mov	x1, x23
0000000000158fa8	blr	x8
0000000000158fac	cbz	x0, 0x1590fc
0000000000158fb0	mov	x1, x24
0000000000158fb4	mov	x2, x26
0000000000158fb8	mov	x3, #0x0
0000000000158fbc	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000158fc0	cbz	x0, 0x1590fc
0000000000158fc4	ldr	x8, [x21, #0x38]
0000000000158fc8	mul	x9, x23, x22
0000000000158fcc	ldr	w9, [x8, x9]
0000000000158fd0	cmp	w9, #0x1
0000000000158fd4	b.ne	0x1590f0
0000000000158fd8	mov	x27, x0
0000000000158fdc	madd	x8, x23, x22, x8
0000000000158fe0	ldr	x8, [x8, #0x28]
0000000000158fe4	ldr	w1, [x8]
0000000000158fe8	ldr	x8, [x20]
0000000000158fec	ldr	x8, [x8, #0x190]
0000000000158ff0	mov	x0, x20
0000000000158ff4	blr	x8
0000000000158ff8	mov	x28, x0
0000000000158ffc	ldr	w0, [x0, #0x14]
0000000000159000	bl	__ZN15ccPeriodicTable7IsMetalEi
0000000000159004	tbz	w0, #0x0, 0x159010
0000000000159008	mov	w25, #0x1
000000000015900c	b	0x15901c
0000000000159010	ldr	w8, [x28, #0x14]
0000000000159014	cmp	w8, #0xe0
0000000000159018	cset	w25, eq
000000000015901c	mov	x0, x28
0000000000159020	mov	x1, x24
0000000000159024	mov	x2, x26
0000000000159028	mov	x3, #0x0
000000000015902c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000159030	cbnz	w25, 0x159038
0000000000159034	cbz	x0, 0x1590f0
0000000000159038	ldr	x8, [x20]
000000000015903c	ldr	x8, [x8, #0x130]
0000000000159040	mov	x0, x20
0000000000159044	blr	x8
0000000000159048	mov	x1, x0
000000000015904c	add	x0, sp, #0x10
0000000000159050	bl	__ZN5ccSetC1Ei
0000000000159054	add	x27, x27, #0x60
0000000000159058	mov	x0, x27
000000000015905c	mov	w1, #-0x1
0000000000159060	bl	__ZNK5ccSet7NextMemEi
0000000000159064	mov	x28, x0
0000000000159068	cmn	w28, #0x1
000000000015906c	b.eq	0x1590bc
0000000000159070	ldr	x8, [x20]
0000000000159074	ldr	x8, [x8, #0x1a0]
0000000000159078	mov	x0, x20
000000000015907c	mov	x1, x28
0000000000159080	blr	x8
0000000000159084	mov	x25, x0
0000000000159088	ldr	w1, [x0, #0x14]
000000000015908c	add	x0, sp, #0x10
0000000000159090	mov	w2, #0x1
0000000000159094	bl	__ZN5ccSet6SetMemEib
0000000000159098	ldr	w1, [x25, #0x18]
000000000015909c	add	x0, sp, #0x10
00000000001590a0	mov	w2, #0x1
00000000001590a4	bl	__ZN5ccSet6SetMemEib
00000000001590a8	mov	x0, x27
00000000001590ac	mov	x1, x28
00000000001590b0	bl	__ZNK5ccSet7NextMemEi
00000000001590b4	mov	x28, x0
00000000001590b8	b	0x159068
00000000001590bc	add	x1, sp, #0x10
00000000001590c0	ldr	x0, [sp, #0x8]
00000000001590c4	bl	__ZNK5ccSet8ContainsERKS_
00000000001590c8	mov	x25, x0
00000000001590cc	add	x0, sp, #0x10
00000000001590d0	bl	__ZN5ccSetD1Ev
00000000001590d4	tbz	w25, #0x0, 0x1590f0
00000000001590d8	ldp	x9, x8, [x19, #0x8]
00000000001590dc	cmp	x9, x8
00000000001590e0	b.hs	0x159104
00000000001590e4	str	w23, [x9], #0x4
00000000001590e8	str	x9, [x19, #0x8]
00000000001590ec	b	0x1590fc
00000000001590f0	mov	x0, x20
00000000001590f4	mov	x1, x23
00000000001590f8	bl	__ZN10ccMolecule19ConvertToSimpleAtomEi
00000000001590fc	add	x23, x23, #0x1
0000000000159100	b	0x158f80
0000000000159104	ldr	x0, [x19]
0000000000159108	sub	x10, x9, x0
000000000015910c	asr	x25, x10, #2
0000000000159110	add	x10, x25, #0x1
0000000000159114	lsr	x11, x10, #62
0000000000159118	cbnz	x11, 0x1591c0
000000000015911c	sub	x8, x8, x0
0000000000159120	asr	x11, x8, #1
0000000000159124	cmp	x11, x10
0000000000159128	csel	x10, x11, x10, hi
000000000015912c	mov	x11, #0x7ffffffffffffffc
0000000000159130	cmp	x8, x11
0000000000159134	mov	x8, #0x3fffffffffffffff
0000000000159138	csel	x1, x10, x8, lo
000000000015913c	cbz	x1, 0x159154
0000000000159140	ldr	x0, [sp]
0000000000159144	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000159148	mov	x8, x0
000000000015914c	ldp	x0, x9, [x19]
0000000000159150	b	0x159158
0000000000159154	mov	x8, #0x0
0000000000159158	add	x10, x8, x25, lsl #2
000000000015915c	mov	x11, x10
0000000000159160	str	w23, [x11], #0x4
0000000000159164	cmp	x9, x0
0000000000159168	b.eq	0x159178
000000000015916c	ldr	w12, [x9, #-0x4]!
0000000000159170	str	w12, [x10, #-0x4]!
0000000000159174	b	0x159164
0000000000159178	add	x8, x8, x1, lsl #2
000000000015917c	stp	x10, x11, [x19]
0000000000159180	str	x8, [x19, #0x10]
0000000000159184	cbz	x0, 0x1590fc
0000000000159188	bl	0x889280 ; symbol stub for: __ZdlPv
000000000015918c	b	0x1590fc
0000000000159190	ldr	x0, [sp, #0x68]
0000000000159194	cbz	x0, 0x1591a0
0000000000159198	str	x0, [sp, #0x70]
000000000015919c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001591a0	ldp	x29, x30, [sp, #0xd0]
00000000001591a4	ldp	x20, x19, [sp, #0xc0]
00000000001591a8	ldp	x22, x21, [sp, #0xb0]
00000000001591ac	ldp	x24, x23, [sp, #0xa0]
00000000001591b0	ldp	x26, x25, [sp, #0x90]
00000000001591b4	ldp	x28, x27, [sp, #0x80]
00000000001591b8	add	sp, sp, #0xe0
00000000001591bc	ret
00000000001591c0	mov	x0, x19
00000000001591c4	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000001591c8	brk	#0x1
00000000001591cc	b	0x159210
00000000001591d0	b	0x159210
; ... (truncated 26 instructions)
```

### `SelfOrganizingSDG::Parameters::PerceivePlanes()`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters14PerceivePlanesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：272 行

```asm
000000000015396c	stp	x28, x27, [sp, #-0x50]!
0000000000153970	stp	x24, x23, [sp, #0x10]
0000000000153974	stp	x22, x21, [sp, #0x20]
0000000000153978	stp	x20, x19, [sp, #0x30]
000000000015397c	stp	x29, x30, [sp, #0x40]
0000000000153980	add	x29, sp, #0x40
0000000000153984	sub	sp, sp, #0x210
0000000000153988	mov	x19, x0
000000000015398c	ldr	x0, [x0]
0000000000153990	mov	w1, #0x20
0000000000153994	mov	w2, #0x10
0000000000153998	mov	w3, #0x0
000000000015399c	mov	x4, #0x0
00000000001539a0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000001539a4	mov	x20, x0
00000000001539a8	ldr	x0, [x19]
00000000001539ac	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000001539b0	mov	x22, x0
00000000001539b4	ldr	x0, [x19]
00000000001539b8	bl	__ZNK10ccMolecule18GetAromaticityInfoEv
00000000001539bc	ldr	x0, [x19]
00000000001539c0	bl	__ZNK10ccMolecule16GetAromaticBondsEv
00000000001539c4	mov	x21, x0
00000000001539c8	ldr	x0, [x19]
00000000001539cc	ldr	x8, [x0]
00000000001539d0	ldr	x8, [x8, #0x130]
00000000001539d4	blr	x8
00000000001539d8	mov	x1, x0
00000000001539dc	sub	x0, x29, #0x98
00000000001539e0	bl	__ZN5ccSetC1Ei
00000000001539e4	ldr	x0, [x19]
00000000001539e8	ldr	x8, [x0]
00000000001539ec	ldr	x8, [x8, #0x130]
00000000001539f0	blr	x8
00000000001539f4	mov	x1, x0
00000000001539f8	sub	x0, x29, #0xf0
00000000001539fc	bl	__ZN5ccSetC1Ei
0000000000153a00	ldr	x0, [x19]
0000000000153a04	ldr	x8, [x0]
0000000000153a08	ldr	x8, [x8, #0x130]
0000000000153a0c	blr	x8
0000000000153a10	mov	x1, x0
0000000000153a14	add	x0, sp, #0x108
0000000000153a18	bl	__ZN5ccSetC1Ei
0000000000153a1c	ldr	x8, [x19, #0x40]
0000000000153a20	cmp	w8, #0x1
0000000000153a24	b.lt	0x153a64
0000000000153a28	mov	x23, #0x0
0000000000153a2c	ldr	x9, [x19, #0x38]
0000000000153a30	lsr	x10, x23, #3
0000000000153a34	and	x10, x10, #0x1ffffffffffffff8
0000000000153a38	ldr	x9, [x9, x10]
0000000000153a3c	lsr	x9, x9, x23
0000000000153a40	tbz	w9, #0x0, 0x153a58
0000000000153a44	sub	x0, x29, #0x98
0000000000153a48	mov	x1, x23
0000000000153a4c	mov	w2, #0x1
0000000000153a50	bl	__ZN5ccSet6SetMemEib
0000000000153a54	ldr	x8, [x19, #0x40]
0000000000153a58	add	x23, x23, #0x1
0000000000153a5c	cmp	x23, w8, sxtw
0000000000153a60	b.lt	0x153a2c
0000000000153a64	add	x8, sp, #0xb0
0000000000153a68	sub	x1, x29, #0x98
0000000000153a6c	mov	x0, x20
0000000000153a70	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
0000000000153a74	mov	w23, #0x0
0000000000153a78	ldr	x0, [x19]
0000000000153a7c	ldr	x8, [x0]
0000000000153a80	ldr	x8, [x8, #0x138]
0000000000153a84	blr	x8
0000000000153a88	cmp	w23, w0
0000000000153a8c	b.ge	0x153af0
0000000000153a90	mov	x0, x21
0000000000153a94	mov	x1, x23
0000000000153a98	bl	__ZNK5ccSet5IsMemEi
0000000000153a9c	tbnz	w0, #0x0, 0x153ae8
0000000000153aa0	ldr	x0, [x19]
0000000000153aa4	ldr	x8, [x0]
0000000000153aa8	ldr	x8, [x8, #0x1a0]
0000000000153aac	mov	x1, x23
0000000000153ab0	blr	x8
0000000000153ab4	mov	x24, x0
0000000000153ab8	ldr	w1, [x0, #0x14]
0000000000153abc	sub	x0, x29, #0x98
0000000000153ac0	bl	__ZNK5ccSet5IsMemEi
0000000000153ac4	cbz	w0, 0x153ae8
0000000000153ac8	ldr	w1, [x24, #0x18]
0000000000153acc	sub	x0, x29, #0x98
0000000000153ad0	bl	__ZNK5ccSet5IsMemEi
0000000000153ad4	cbz	w0, 0x153ae8
0000000000153ad8	sub	x0, x29, #0x98
0000000000153adc	mov	x1, x23
0000000000153ae0	mov	w2, #0x0
0000000000153ae4	bl	__ZN5ccSet6SetMemEib
0000000000153ae8	add	w23, w23, #0x1
0000000000153aec	b	0x153a78
0000000000153af0	sub	x0, x29, #0x98
0000000000153af4	mov	w1, #-0x1
0000000000153af8	bl	__ZNK5ccSet7NextMemEi
0000000000153afc	mov	x21, x0
0000000000153b00	add	x22, x22, #0x38
0000000000153b04	add	x23, x19, #0x170
0000000000153b08	cmn	w21, #0x1
0000000000153b0c	b.eq	0x153ccc
0000000000153b10	add	x0, sp, #0x108
0000000000153b14	mov	x1, x21
0000000000153b18	bl	__ZNK5ccSet5IsMemEi
0000000000153b1c	tbnz	w0, #0x0, 0x153cb8
0000000000153b20	add	x8, sp, #0x58
0000000000153b24	add	x2, sp, #0xb0
0000000000153b28	mov	x0, x20
0000000000153b2c	mov	x1, x21
0000000000153b30	bl	__ZNK5ccAdj21AtomsConnectedByBondsEiRK5ccSet
0000000000153b34	mov	x8, sp
0000000000153b38	add	x1, sp, #0x58
0000000000153b3c	mov	x0, x20
0000000000153b40	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
0000000000153b44	add	x0, sp, #0xb0
0000000000153b48	mov	x1, sp
0000000000153b4c	bl	__ZN5ccSetmIERKS_
0000000000153b50	mov	x0, sp
0000000000153b54	bl	__ZN5ccSetD1Ev
0000000000153b58	sub	x0, x29, #0xf0
0000000000153b5c	bl	__ZN5ccSet5clearEv
0000000000153b60	add	x0, sp, #0x58
0000000000153b64	mov	w1, #-0x1
0000000000153b68	bl	__ZNK5ccSet7NextMemEi
0000000000153b6c	mov	x24, x0
0000000000153b70	cmn	w24, #0x1
0000000000153b74	b.eq	0x153ba4
0000000000153b78	mov	x0, x22
0000000000153b7c	mov	x1, x24
0000000000153b80	bl	__ZNK10ccSetArrayixEi
0000000000153b84	mov	x1, x0
0000000000153b88	sub	x0, x29, #0xf0
0000000000153b8c	bl	__ZN5ccSetpLERKS_
0000000000153b90	add	x0, sp, #0x58
0000000000153b94	mov	x1, x24
0000000000153b98	bl	__ZNK5ccSet7NextMemEi
0000000000153b9c	mov	x24, x0
0000000000153ba0	b	0x153b70
0000000000153ba4	sub	x0, x29, #0xf0
0000000000153ba8	add	x1, sp, #0x58
0000000000153bac	bl	__ZN5ccSetmIERKS_
0000000000153bb0	ldr	w0, [sp, #0xac]
0000000000153bb4	tbz	w0, #0x1f, 0x153bc4
0000000000153bb8	add	x0, sp, #0x58
0000000000153bbc	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000153bc0	str	w0, [sp, #0xac]
0000000000153bc4	cmp	w0, #0x2
0000000000153bc8	b.gt	0x153bf4
0000000000153bcc	add	x0, sp, #0x58
0000000000153bd0	sub	x1, x29, #0xf0
0000000000153bd4	bl	__ZN5ccSetpLERKS_
0000000000153bd8	ldr	w0, [sp, #0xac]
0000000000153bdc	tbz	w0, #0x1f, 0x153bec
0000000000153be0	add	x0, sp, #0x58
0000000000153be4	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000153be8	str	w0, [sp, #0xac]
0000000000153bec	cmp	w0, #0x3
0000000000153bf0	b.lt	0x153ca4
0000000000153bf4	stp	xzr, xzr, [sp]
0000000000153bf8	str	xzr, [sp, #0x10]
0000000000153bfc	add	x0, sp, #0x58
0000000000153c00	mov	w1, #-0x1
0000000000153c04	bl	__ZNK5ccSet7NextMemEi
0000000000153c08	mov	x24, x0
0000000000153c0c	cmn	w24, #0x1
0000000000153c10	b.eq	0x153c34
0000000000153c14	mov	x0, sp
0000000000153c18	mov	x1, x24
0000000000153c1c	bl	__ZN17SelfOrganizingSDG12PlanarRegion8AddPointEi
0000000000153c20	add	x0, sp, #0x58
0000000000153c24	mov	x1, x24
0000000000153c28	bl	__ZNK5ccSet7NextMemEi
0000000000153c2c	mov	x24, x0
0000000000153c30	b	0x153c0c
0000000000153c34	sub	x0, x29, #0xf0
0000000000153c38	mov	w1, #-0x1
0000000000153c3c	bl	__ZNK5ccSet7NextMemEi
0000000000153c40	mov	x24, x0
0000000000153c44	cmn	w24, #0x1
0000000000153c48	b.eq	0x153c6c
0000000000153c4c	mov	x0, sp
0000000000153c50	mov	x1, x24
0000000000153c54	bl	__ZN17SelfOrganizingSDG12PlanarRegion8AddPointEi
0000000000153c58	sub	x0, x29, #0xf0
0000000000153c5c	mov	x1, x24
0000000000153c60	bl	__ZNK5ccSet7NextMemEi
0000000000153c64	mov	x24, x0
0000000000153c68	b	0x153c44
0000000000153c6c	ldp	x8, x9, [x19, #0x178]
0000000000153c70	cmp	x8, x9
0000000000153c74	b.hs	0x153c88
0000000000153c78	mov	x1, sp
0000000000153c7c	mov	x0, x23
0000000000153c80	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG12PlanarRegionENS_9allocatorIS2_EEE22__construct_one_at_endB8ue170006IJRS2_EEEvDpOT_
0000000000153c84	b	0x153c94
0000000000153c88	mov	x1, sp
0000000000153c8c	mov	x0, x23
0000000000153c90	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG12PlanarRegionENS_9allocatorIS2_EEE24__emplace_back_slow_pathIJRS2_EEEvDpOT_
0000000000153c94	ldr	x0, [sp]
0000000000153c98	cbz	x0, 0x153ca4
0000000000153c9c	str	x0, [sp, #0x8]
0000000000153ca0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000153ca4	add	x0, sp, #0x108
0000000000153ca8	add	x1, sp, #0x58
0000000000153cac	bl	__ZN5ccSetpLERKS_
0000000000153cb0	add	x0, sp, #0x58
0000000000153cb4	bl	__ZN5ccSetD1Ev
0000000000153cb8	sub	x0, x29, #0x98
0000000000153cbc	mov	x1, x21
0000000000153cc0	bl	__ZNK5ccSet7NextMemEi
0000000000153cc4	mov	x21, x0
0000000000153cc8	b	0x153b08
0000000000153ccc	add	x0, sp, #0xb0
0000000000153cd0	bl	__ZN5ccSetD1Ev
0000000000153cd4	add	x0, sp, #0x108
0000000000153cd8	bl	__ZN5ccSetD1Ev
0000000000153cdc	sub	x0, x29, #0xf0
0000000000153ce0	bl	__ZN5ccSetD1Ev
0000000000153ce4	sub	x0, x29, #0x98
0000000000153ce8	bl	__ZN5ccSetD1Ev
0000000000153cec	add	sp, sp, #0x210
0000000000153cf0	ldp	x29, x30, [sp, #0x40]
0000000000153cf4	ldp	x20, x19, [sp, #0x30]
0000000000153cf8	ldp	x22, x21, [sp, #0x20]
0000000000153cfc	ldp	x24, x23, [sp, #0x10]
0000000000153d00	ldp	x28, x27, [sp], #0x50
0000000000153d04	ret
0000000000153d08	b	0x153d54
0000000000153d0c	b	0x153d20
0000000000153d10	mov	x19, x0
0000000000153d14	b	0x153d94
0000000000153d18	mov	x19, x0
0000000000153d1c	b	0x153d9c
0000000000153d20	mov	x19, x0
0000000000153d24	b	0x153d8c
0000000000153d28	b	0x153d78
0000000000153d2c	mov	x19, x0
0000000000153d30	mov	x0, sp
0000000000153d34	bl	__ZN5ccSetD1Ev
0000000000153d38	b	0x153d7c
0000000000153d3c	b	0x153d78
0000000000153d40	b	0x153d54
0000000000153d44	b	0x153d60
0000000000153d48	b	0x153d54
0000000000153d4c	b	0x153d54
0000000000153d50	b	0x153d78
; ... (truncated 22 instructions)
```

### `SelfOrganizingSDG::CompleteHsIn3D(ccMolecule&)`

- **符号原名**：`__ZN17SelfOrganizingSDG14CompleteHsIn3DER10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：262 行

```asm
00000000001588f4	sub	sp, sp, #0xe0
00000000001588f8	stp	d15, d14, [sp, #0x40]
00000000001588fc	stp	d13, d12, [sp, #0x50]
0000000000158900	stp	d11, d10, [sp, #0x60]
0000000000158904	stp	d9, d8, [sp, #0x70]
0000000000158908	stp	x28, x27, [sp, #0x80]
000000000015890c	stp	x26, x25, [sp, #0x90]
0000000000158910	stp	x24, x23, [sp, #0xa0]
0000000000158914	stp	x22, x21, [sp, #0xb0]
0000000000158918	stp	x20, x19, [sp, #0xc0]
000000000015891c	stp	x29, x30, [sp, #0xd0]
0000000000158920	add	x29, sp, #0xd0
0000000000158924	mov	x19, x1
0000000000158928	mov	x21, x0
000000000015892c	ldr	x8, [x1]
0000000000158930	ldr	x8, [x8, #0x130]
0000000000158934	mov	x0, x1
0000000000158938	blr	x8
000000000015893c	ldrb	w8, [x21, #0x99]
0000000000158940	cbz	w8, 0x158cb4
0000000000158944	str	w0, [sp, #0xc]
0000000000158948	ldr	d8, [x21, #0x90]
000000000015894c	mov	x0, x19
0000000000158950	mov	w1, #0x20
0000000000158954	mov	w2, #0x10
0000000000158958	mov	w3, #0x0
000000000015895c	mov	x4, #0x0
0000000000158960	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000158964	mov	x21, x0
0000000000158968	mov	x0, x19
000000000015896c	bl	__ZNK10ccMolecule14GetValenceInfoEv
0000000000158970	mov	x22, x0
0000000000158974	ldr	x8, [x19]
0000000000158978	ldr	x8, [x8, #0x130]
000000000015897c	mov	x0, x19
0000000000158980	blr	x8
0000000000158984	cmp	w0, #0x1
0000000000158988	b.lt	0x158c88
000000000015898c	mov	x23, #0x0
0000000000158990	adrp	x8, 2053 ; 0x95d000
0000000000158994	ldr	d0, [x8, #0x378]
0000000000158998	fmul	d8, d8, d0
000000000015899c	mov	w24, w0
00000000001589a0	mov	w25, #0x38
00000000001589a4	adrp	x8, 2050 ; 0x95a000
00000000001589a8	ldr	d9, [x8, #0x688]
00000000001589ac	mov	x26, #-0x5555555555555556
00000000001589b0	movk	x26, #0xaaab
00000000001589b4	ldr	x8, [x22, #0x60]
00000000001589b8	ldrb	w27, [x8, x23]
00000000001589bc	cmp	w27, #0x10
00000000001589c0	b.lo	0x158c7c
00000000001589c4	ldr	x8, [x19]
00000000001589c8	ldr	x8, [x8, #0x190]
00000000001589cc	mov	x0, x19
00000000001589d0	mov	x1, x23
00000000001589d4	blr	x8
00000000001589d8	ldp	d10, d11, [x0, #0x18]
00000000001589dc	ldr	d12, [x0, #0x28]
00000000001589e0	ldr	x8, [x21, #0x38]
00000000001589e4	mul	x9, x23, x25
00000000001589e8	ldr	w8, [x8, x9]
00000000001589ec	stp	xzr, xzr, [sp, #0x28]
00000000001589f0	str	xzr, [sp, #0x38]
00000000001589f4	cmp	w8, #0x1
00000000001589f8	b.lt	0x158a9c
00000000001589fc	mov	x28, #0x0
0000000000158a00	lsl	x20, x8, #2
0000000000158a04	movi	d13, #0000000000000000
0000000000158a08	movi	d15, #0000000000000000
0000000000158a0c	movi	d14, #0000000000000000
0000000000158a10	ldr	x8, [x21, #0x38]
0000000000158a14	madd	x8, x23, x25, x8
0000000000158a18	ldr	x8, [x8, #0x28]
0000000000158a1c	ldr	w1, [x8, x28]
0000000000158a20	ldr	x8, [x19]
0000000000158a24	ldr	x8, [x8, #0x190]
0000000000158a28	mov	x0, x19
0000000000158a2c	blr	x8
0000000000158a30	ldp	d0, d2, [x0, #0x18]
0000000000158a34	fsub	d1, d0, d10
0000000000158a38	fsub	d0, d2, d11
0000000000158a3c	ldr	d2, [x0, #0x28]
0000000000158a40	fsub	d2, d2, d12
0000000000158a44	stp	d1, d0, [sp, #0x10]
0000000000158a48	str	d2, [sp, #0x20]
0000000000158a4c	ldp	x8, x9, [sp, #0x30]
0000000000158a50	cmp	x8, x9
0000000000158a54	b.hs	0x158a6c
0000000000158a58	stp	d1, d0, [x8]
0000000000158a5c	str	d2, [x8, #0x10]
0000000000158a60	add	x8, x8, #0x18
0000000000158a64	str	x8, [sp, #0x30]
0000000000158a68	b	0x158a78
0000000000158a6c	add	x0, sp, #0x28
0000000000158a70	add	x1, sp, #0x10
0000000000158a74	bl	__ZNSt3__16vectorI9ccPoint3DNS_9allocatorIS1_EEE24__emplace_back_slow_pathIJRKN2cs15PointTemplate3DIdEEEEEvDpOT_
0000000000158a78	ldp	d0, d1, [sp, #0x10]
0000000000158a7c	fadd	d13, d13, d0
0000000000158a80	fadd	d15, d15, d1
0000000000158a84	ldr	d0, [sp, #0x20]
0000000000158a88	fadd	d14, d14, d0
0000000000158a8c	add	x28, x28, #0x4
0000000000158a90	cmp	x20, x28
0000000000158a94	b.ne	0x158a10
0000000000158a98	b	0x158aa8
0000000000158a9c	movi	d14, #0000000000000000
0000000000158aa0	movi	d15, #0000000000000000
0000000000158aa4	movi	d13, #0000000000000000
0000000000158aa8	fmul	d0, d15, d15
0000000000158aac	fmadd	d0, d13, d13, d0
0000000000158ab0	fmadd	d0, d14, d14, d0
0000000000158ab4	fsqrt	d0, d0
0000000000158ab8	fcmp	d0, d9
0000000000158abc	b.le	0x158ad0
0000000000158ac0	fdiv	d0, d8, d0
0000000000158ac4	fmul	d13, d13, d0
0000000000158ac8	fmul	d15, d15, d0
0000000000158acc	fmul	d14, d14, d0
0000000000158ad0	lsr	w20, w27, #4
0000000000158ad4	fsub	d0, d10, d13
0000000000158ad8	fsub	d1, d11, d15
0000000000158adc	fsub	d2, d12, d14
0000000000158ae0	stp	d0, d1, [sp, #0x10]
0000000000158ae4	str	d2, [sp, #0x20]
0000000000158ae8	cmp	w20, #0x3
0000000000158aec	b.eq	0x158b00
0000000000158af0	cmp	w20, #0x2
0000000000158af4	b.eq	0x158b74
0000000000158af8	cmp	w20, #0x1
0000000000158afc	b.ne	0x158c6c
0000000000158b00	mov	w0, #0x1
0000000000158b04	bl	__ZN10ccMolecule8MakeAtomEiddd
0000000000158b08	mov	x1, x0
0000000000158b0c	mov	x0, x19
0000000000158b10	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
0000000000158b14	mov	x1, x0
0000000000158b18	mov	x0, x23
0000000000158b1c	mov	w2, #0x1
0000000000158b20	bl	__ZN10ccMolecule8MakeBondEiii
0000000000158b24	mov	x1, x0
0000000000158b28	mov	x0, x19
0000000000158b2c	bl	__ZN10ccMolecule8AddABondEP6ccBond
0000000000158b30	cmp	w20, #0x2
0000000000158b34	b.eq	0x158b74
0000000000158b38	cmp	w20, #0x3
0000000000158b3c	b.ne	0x158c6c
0000000000158b40	ldp	x8, x9, [sp, #0x30]
0000000000158b44	cmp	x8, x9
0000000000158b48	b.hs	0x158b68
0000000000158b4c	ldr	q0, [sp, #0x10]
0000000000158b50	str	q0, [x8]
0000000000158b54	ldr	d0, [sp, #0x20]
0000000000158b58	str	d0, [x8, #0x10]
0000000000158b5c	add	x8, x8, #0x18
0000000000158b60	str	x8, [sp, #0x30]
0000000000158b64	b	0x158b74
0000000000158b68	add	x0, sp, #0x28
0000000000158b6c	add	x1, sp, #0x10
0000000000158b70	bl	__ZNSt3__16vectorI9ccPoint3DNS_9allocatorIS1_EEE24__emplace_back_slow_pathIJRN2cs15PointTemplate3DIdEEEEEvDpOT_
0000000000158b74	ldp	x8, x9, [sp, #0x28]
0000000000158b78	sub	x9, x9, x8
0000000000158b7c	asr	x9, x9, #3
0000000000158b80	mul	x9, x9, x26
0000000000158b84	cmp	x9, #0x2
0000000000158b88	b.lo	0x158c6c
0000000000158b8c	ldp	d2, d1, [x8, #0x20]
0000000000158b90	ldp	d3, d4, [x8, #0x10]
0000000000158b94	fneg	d0, d3
0000000000158b98	fmul	d0, d2, d0
0000000000158b9c	ldp	d6, d5, [x8]
0000000000158ba0	fmadd	d0, d5, d1, d0
0000000000158ba4	fneg	d7, d6
0000000000158ba8	fmul	d1, d1, d7
0000000000158bac	fmadd	d1, d3, d4, d1
0000000000158bb0	fneg	d3, d5
0000000000158bb4	fmul	d3, d4, d3
0000000000158bb8	fmadd	d2, d6, d2, d3
0000000000158bbc	fmul	d3, d1, d1
0000000000158bc0	fmadd	d3, d0, d0, d3
0000000000158bc4	fmadd	d3, d2, d2, d3
0000000000158bc8	fsqrt	d3, d3
0000000000158bcc	fcmp	d3, d9
0000000000158bd0	b.le	0x158be0
0000000000158bd4	fdiv	d0, d0, d3
0000000000158bd8	fdiv	d1, d1, d3
0000000000158bdc	fdiv	d2, d2, d3
0000000000158be0	fmul	d10, d8, d0
0000000000158be4	fmul	d11, d8, d1
0000000000158be8	fmul	d12, d8, d2
0000000000158bec	ldp	d13, d14, [sp, #0x10]
0000000000158bf0	fadd	d0, d10, d13
0000000000158bf4	fadd	d1, d11, d14
0000000000158bf8	ldr	d15, [sp, #0x20]
0000000000158bfc	fadd	d2, d12, d15
0000000000158c00	mov	w0, #0x1
0000000000158c04	bl	__ZN10ccMolecule8MakeAtomEiddd
0000000000158c08	mov	x1, x0
0000000000158c0c	mov	x0, x19
0000000000158c10	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
0000000000158c14	mov	x1, x0
0000000000158c18	mov	x0, x23
0000000000158c1c	mov	w2, #0x1
0000000000158c20	bl	__ZN10ccMolecule8MakeBondEiii
0000000000158c24	mov	x1, x0
0000000000158c28	mov	x0, x19
0000000000158c2c	bl	__ZN10ccMolecule8AddABondEP6ccBond
0000000000158c30	fsub	d0, d13, d10
0000000000158c34	fsub	d1, d14, d11
0000000000158c38	fsub	d2, d15, d12
0000000000158c3c	mov	w0, #0x1
0000000000158c40	bl	__ZN10ccMolecule8MakeAtomEiddd
0000000000158c44	mov	x1, x0
0000000000158c48	mov	x0, x19
0000000000158c4c	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
0000000000158c50	mov	x1, x0
0000000000158c54	mov	x0, x23
0000000000158c58	mov	w2, #0x1
0000000000158c5c	bl	__ZN10ccMolecule8MakeBondEiii
0000000000158c60	mov	x1, x0
0000000000158c64	mov	x0, x19
0000000000158c68	bl	__ZN10ccMolecule8AddABondEP6ccBond
0000000000158c6c	ldr	x0, [sp, #0x28]
0000000000158c70	cbz	x0, 0x158c7c
0000000000158c74	str	x0, [sp, #0x30]
0000000000158c78	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000158c7c	add	x23, x23, #0x1
0000000000158c80	cmp	x23, x24
0000000000158c84	b.ne	0x1589b4
0000000000158c88	ldr	x8, [x19]
0000000000158c8c	ldr	x8, [x8, #0x130]
0000000000158c90	mov	x0, x19
0000000000158c94	blr	x8
0000000000158c98	ldr	w8, [sp, #0xc]
0000000000158c9c	cmp	w0, w8
0000000000158ca0	b.eq	0x158cb4
0000000000158ca4	ldr	x8, [x19]
0000000000158ca8	ldr	x8, [x8, #0x28]
0000000000158cac	mov	x0, x19
0000000000158cb0	blr	x8
0000000000158cb4	ldp	x29, x30, [sp, #0xd0]
0000000000158cb8	ldp	x20, x19, [sp, #0xc0]
0000000000158cbc	ldp	x22, x21, [sp, #0xb0]
0000000000158cc0	ldp	x24, x23, [sp, #0xa0]
0000000000158cc4	ldp	x26, x25, [sp, #0x90]
0000000000158cc8	ldp	x28, x27, [sp, #0x80]
0000000000158ccc	ldp	d9, d8, [sp, #0x70]
0000000000158cd0	ldp	d11, d10, [sp, #0x60]
0000000000158cd4	ldp	d13, d12, [sp, #0x50]
0000000000158cd8	ldp	d15, d14, [sp, #0x40]
; ... (truncated 12 instructions)
```

### `SelfOrganizingSDG::Parameters::EnsureOutOfXYPlane()`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters18EnsureOutOfXYPlaneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：258 行

```asm
0000000000154560	stp	d9, d8, [sp, #-0x60]!
0000000000154564	stp	x28, x27, [sp, #0x10]
0000000000154568	stp	x24, x23, [sp, #0x20]
000000000015456c	stp	x22, x21, [sp, #0x30]
0000000000154570	stp	x20, x19, [sp, #0x40]
0000000000154574	stp	x29, x30, [sp, #0x50]
0000000000154578	add	x29, sp, #0x50
000000000015457c	sub	sp, sp, #0xa00
0000000000154580	mov	x19, x0
0000000000154584	sub	x8, x29, #0x68
0000000000154588	add	x21, x8, #0x8
000000000015458c	stp	xzr, xzr, [x29, #-0x60]
0000000000154590	stur	x21, [x29, #-0x68]
0000000000154594	ldp	x22, x23, [x0, #0x170]
0000000000154598	cmp	x22, x23
000000000015459c	b.eq	0x1545cc
00000000001545a0	ldp	x20, x24, [x22]
00000000001545a4	cmp	x20, x24
00000000001545a8	b.eq	0x1545c4
00000000001545ac	sub	x0, x29, #0x68
00000000001545b0	mov	x1, x20
00000000001545b4	mov	x2, x20
00000000001545b8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000001545bc	add	x20, x20, #0x4
00000000001545c0	b	0x1545a4
00000000001545c4	add	x22, x22, #0x18
00000000001545c8	b	0x154598
00000000001545cc	ldr	x0, [x19]
00000000001545d0	mov	w1, #0x20
00000000001545d4	mov	w2, #0x10
00000000001545d8	mov	w3, #0x0
00000000001545dc	mov	x4, #0x0
00000000001545e0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000001545e4	mov	x20, x0
00000000001545e8	mov	w23, #0x0
00000000001545ec	mov	w22, #0x38
00000000001545f0	str	w23, [sp]
00000000001545f4	ldr	x0, [x19]
00000000001545f8	ldr	x8, [x0]
00000000001545fc	ldr	x8, [x8, #0x130]
0000000000154600	blr	x8
0000000000154604	cmp	w23, w0
0000000000154608	b.ge	0x1546d8
000000000015460c	ldur	x12, [x29, #-0x60]
0000000000154610	cbz	x12, 0x15465c
0000000000154614	ldr	w8, [sp]
0000000000154618	mov	x13, x21
000000000015461c	mov	x9, x12
0000000000154620	mov	x10, x13
0000000000154624	ldr	w11, [x12, #0x1c]
0000000000154628	add	x12, x12, #0x8
000000000015462c	cmp	w11, w8
0000000000154630	csel	x12, x12, x9, lt
0000000000154634	csel	x13, x13, x9, lt
0000000000154638	ldr	x12, [x12]
000000000015463c	cbnz	x12, 0x15461c
0000000000154640	cmp	x13, x21
0000000000154644	b.eq	0x15465c
0000000000154648	cmp	w11, w8
000000000015464c	csel	x9, x10, x9, lt
0000000000154650	ldr	w9, [x9, #0x1c]
0000000000154654	cmp	w8, w9
0000000000154658	b.ge	0x1546cc
000000000015465c	ldrsw	x8, [sp]
0000000000154660	ldr	x9, [x20, #0x38]
0000000000154664	smull	x10, w8, w22
0000000000154668	ldr	w10, [x9, x10]
000000000015466c	cmp	w10, #0x1
0000000000154670	b.lt	0x1546bc
0000000000154674	mov	x23, #0x0
0000000000154678	ldr	x0, [x19]
000000000015467c	madd	x8, x8, x22, x9
0000000000154680	ldr	x8, [x8, #0x28]
0000000000154684	ldr	w1, [x8, x23, lsl #2]
0000000000154688	ldr	x8, [x0]
000000000015468c	ldr	x8, [x8, #0x190]
0000000000154690	blr	x8
0000000000154694	ldr	d0, [x0, #0x28]
0000000000154698	fcmp	d0, #0.0
000000000015469c	b.ne	0x1546cc
00000000001546a0	add	x23, x23, #0x1
00000000001546a4	ldrsw	x8, [sp]
00000000001546a8	ldr	x9, [x20, #0x38]
00000000001546ac	smull	x10, w8, w22
00000000001546b0	ldrsw	x10, [x9, x10]
00000000001546b4	cmp	x23, x10
00000000001546b8	b.lt	0x154678
00000000001546bc	sub	x0, x29, #0x68
00000000001546c0	mov	x1, sp
00000000001546c4	mov	x2, sp
00000000001546c8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000001546cc	ldr	w8, [sp]
00000000001546d0	add	w23, w8, #0x1
00000000001546d4	b	0x1545f0
00000000001546d8	ldur	x8, [x29, #-0x58]
00000000001546dc	cbz	x8, 0x15481c
00000000001546e0	mov	w8, #0x8965
00000000001546e4	movk	w8, #0x6c07, lsl #16
00000000001546e8	adrp	x9, 2057 ; 0x95d000
00000000001546ec	ldr	q0, [x9, #0x2e0]
00000000001546f0	mov	x10, #0xe747
00000000001546f4	movk	x10, #0x5ba1, lsl #16
00000000001546f8	movk	x10, #0x3054, lsl #32
00000000001546fc	movk	x10, #0x3d9f, lsl #48
0000000000154700	mov	x9, sp
0000000000154704	str	q0, [sp]
0000000000154708	str	x10, [sp, #0x10]
000000000015470c	add	x20, x9, #0x18
0000000000154710	mov	w11, #0x1571
0000000000154714	mov	w10, #0x1
0000000000154718	mov	w12, #0x7
000000000015471c	eor	w11, w11, w11, lsr #30
0000000000154720	mul	w13, w11, w8
0000000000154724	add	w11, w13, w10
0000000000154728	add	w13, w12, w13
000000000015472c	sub	w13, w13, #0x6
0000000000154730	str	w13, [x9, x12, lsl #2]
0000000000154734	add	x10, x10, #0x1
0000000000154738	add	x12, x12, #0x1
000000000015473c	cmp	x12, #0x276
0000000000154740	b.ne	0x15471c
0000000000154744	mov	w9, #0x600c
0000000000154748	movk	w9, #0x12f, lsl #16
000000000015474c	str	w9, [sp, #0x18]
0000000000154750	mov	w10, #0x1
0000000000154754	mov	w11, #0x7
0000000000154758	mov	x12, sp
000000000015475c	eor	w9, w9, w9, lsr #30
0000000000154760	mul	w13, w9, w8
0000000000154764	add	w9, w13, w10
0000000000154768	add	w13, w11, w13
000000000015476c	sub	w13, w13, #0x6
0000000000154770	str	w13, [x12, x11, lsl #2]
0000000000154774	add	x10, x10, #0x1
0000000000154778	add	x11, x11, #0x1
000000000015477c	cmp	x11, #0x276
0000000000154780	b.ne	0x15475c
0000000000154784	str	xzr, [sp, #0x9d8]
0000000000154788	ldur	x23, [x29, #-0x68]
000000000015478c	cmp	x23, x21
0000000000154790	b.eq	0x15481c
0000000000154794	mov	w22, #0x18
0000000000154798	ldrsw	x8, [x23, #0x1c]
000000000015479c	ldr	x9, [x19, #0x188]
00000000001547a0	lsr	x10, x8, #3
00000000001547a4	and	x10, x10, #0x1ffffffffffffff8
00000000001547a8	ldr	x9, [x9, x10]
00000000001547ac	lsr	x8, x9, x8
00000000001547b0	tbnz	w8, #0x0, 0x1547e4
00000000001547b4	mov	x0, x20
00000000001547b8	bl	__ZNSt3__123mersenne_twister_engineIjLm32ELm624ELm397ELm31ELj2567483615ELm11ELj4294967295ELm7ELj2636928640ELm15ELj4022730752ELm18ELj1812433253EEclEv
00000000001547bc	ucvtf	d0, w0
00000000001547c0	ldr	d1, [sp, #0x10]
00000000001547c4	ldr	d2, [sp]
00000000001547c8	fmadd	d0, d0, d1, d2
00000000001547cc	ldrsw	x8, [x23, #0x1c]
00000000001547d0	ldr	x9, [x19, #0x110]
00000000001547d4	smaddl	x8, w8, w22, x9
00000000001547d8	ldr	d1, [x8, #0x10]
00000000001547dc	fadd	d0, d0, d1
00000000001547e0	str	d0, [x8, #0x10]
00000000001547e4	ldr	x9, [x23, #0x8]
00000000001547e8	cbz	x9, 0x1547fc
00000000001547ec	mov	x8, x9
00000000001547f0	ldr	x9, [x9]
00000000001547f4	cbnz	x9, 0x1547ec
00000000001547f8	b	0x154810
00000000001547fc	ldr	x8, [x23, #0x10]
0000000000154800	ldr	x9, [x8]
0000000000154804	cmp	x9, x23
0000000000154808	mov	x23, x8
000000000015480c	b.ne	0x1547fc
0000000000154810	mov	x23, x8
0000000000154814	cmp	x8, x21
0000000000154818	b.ne	0x154798
000000000015481c	mov	x9, #0x0
0000000000154820	adrp	x8, 2155 ; 0x9bf000
0000000000154824	add	x8, x8, #0x638
0000000000154828	add	x8, x8, #0x10
000000000015482c	str	x8, [sp]
0000000000154830	mov	x8, sp
0000000000154834	mov	x10, #0x3ff0000000000000
0000000000154838	mov	x11, sp
000000000015483c	cmp	x9, #0x2
0000000000154840	b.hi	0x154868
0000000000154844	mov	w12, #0x28
0000000000154848	mov	w13, #0x2
000000000015484c	str	xzr, [x11, x12]
0000000000154850	str	xzr, [x11, x13, lsl #3]
0000000000154854	add	x13, x13, #0x1
0000000000154858	add	x14, x9, x13
000000000015485c	add	x12, x12, #0x20
0000000000154860	cmp	x14, #0x5
0000000000154864	b.ne	0x15484c
0000000000154868	add	x12, x8, x9, lsl #5
000000000015486c	add	x12, x12, x9, lsl #3
0000000000154870	add	x13, x9, #0x1
0000000000154874	str	x10, [x12, #0x8]
0000000000154878	add	x11, x11, #0x28
000000000015487c	mov	x9, x13
0000000000154880	cmp	x13, #0x4
0000000000154884	b.ne	0x15483c
0000000000154888	adrp	x8, 2057 ; 0x95d000
000000000015488c	ldr	d8, [x8, #0x320]
0000000000154890	mov	x0, sp
0000000000154894	fmov	d0, d8
0000000000154898	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByXEd
000000000015489c	mov	x0, sp
00000000001548a0	fmov	d0, d8
00000000001548a4	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByYEd
00000000001548a8	ldp	x8, x9, [x19, #0x110]
00000000001548ac	cmp	x8, x9
00000000001548b0	b.eq	0x15490c
00000000001548b4	ldr	d0, [sp, #0x8]
00000000001548b8	ldp	d1, d2, [x8]
00000000001548bc	ldr	d3, [sp, #0x28]
00000000001548c0	fmul	d3, d2, d3
00000000001548c4	fmadd	d0, d1, d0, d3
00000000001548c8	ldr	d3, [x8, #0x10]
00000000001548cc	ldr	d4, [sp, #0x48]
00000000001548d0	fmadd	d0, d3, d4, d0
00000000001548d4	ldr	d4, [sp, #0x68]
00000000001548d8	fadd	d0, d0, d4
00000000001548dc	ldr	q4, [sp, #0x10]
00000000001548e0	ldr	q5, [sp, #0x30]
00000000001548e4	fmul.2d	v2, v5, v2[0]
00000000001548e8	fmla.2d	v2, v4, v1[0]
00000000001548ec	ldr	q1, [sp, #0x50]
00000000001548f0	fmla.2d	v2, v1, v3[0]
00000000001548f4	ldr	q1, [sp, #0x70]
00000000001548f8	fadd.2d	v1, v1, v2
00000000001548fc	str	d0, [x8]
0000000000154900	stur	q1, [x8, #0x8]
0000000000154904	add	x8, x8, #0x18
0000000000154908	b	0x1548ac
000000000015490c	ldur	x1, [x29, #-0x60]
0000000000154910	sub	x0, x29, #0x68
0000000000154914	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000154918	add	sp, sp, #0xa00
000000000015491c	ldp	x29, x30, [sp, #0x50]
0000000000154920	ldp	x20, x19, [sp, #0x40]
0000000000154924	ldp	x22, x21, [sp, #0x30]
0000000000154928	ldp	x24, x23, [sp, #0x20]
000000000015492c	ldp	x28, x27, [sp, #0x10]
0000000000154930	ldp	d9, d8, [sp], #0x60
0000000000154934	ret
0000000000154938	b	0x154950
000000000015493c	b	0x154950
0000000000154940	b	0x154950
0000000000154944	b	0x154950
; ... (truncated 8 instructions)
```

### `SelfOrganizingSDG::Parameters::PerceiveMolecule()`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters16PerceiveMoleculeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：250 行

```asm
0000000000153584	sub	sp, sp, #0x120
0000000000153588	stp	x28, x27, [sp, #0xc0]
000000000015358c	stp	x26, x25, [sp, #0xd0]
0000000000153590	stp	x24, x23, [sp, #0xe0]
0000000000153594	stp	x22, x21, [sp, #0xf0]
0000000000153598	stp	x20, x19, [sp, #0x100]
000000000015359c	stp	x29, x30, [sp, #0x110]
00000000001535a0	add	x29, sp, #0x110
00000000001535a4	mov	x19, x0
00000000001535a8	add	x20, x0, #0x188
00000000001535ac	ldr	x0, [x0]
00000000001535b0	ldr	x8, [x0]
00000000001535b4	ldr	x8, [x8, #0x130]
00000000001535b8	blr	x8
00000000001535bc	sxtw	x1, w0
00000000001535c0	mov	x0, x20
00000000001535c4	mov	w2, #0x0
00000000001535c8	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEE6resizeEmb
00000000001535cc	ldr	x0, [x19]
00000000001535d0	mov	w1, #0x0
00000000001535d4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001535d8	mov	x20, x0
00000000001535dc	ldr	x0, [x19]
00000000001535e0	bl	__ZNK10ccMolecule18GetAromaticityInfoEv
00000000001535e4	mov	x21, x0
00000000001535e8	bl	__ZNK17ccAromaticityInfo19FindAromaticSystemsEv
00000000001535ec	ldr	x22, [x21, #0x20]
00000000001535f0	ldr	x0, [x19]
00000000001535f4	mov	w1, #0x20
00000000001535f8	mov	w2, #0x10
00000000001535fc	mov	w3, #0x0
0000000000153600	mov	x4, #0x0
0000000000153604	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000153608	mov	x21, x0
000000000015360c	ldr	x0, [x19]
0000000000153610	ldr	x8, [x0]
0000000000153614	ldr	x8, [x8, #0x130]
0000000000153618	blr	x8
000000000015361c	cmp	w0, #0x1
0000000000153620	b.lt	0x153678
0000000000153624	mov	x23, #0x0
0000000000153628	add	x24, x20, #0x468
000000000015362c	mov	w25, #0x1
0000000000153630	mov	x0, x24
0000000000153634	mov	x1, x23
0000000000153638	bl	__ZNK5ccSet5IsMemEi
000000000015363c	cbz	w0, 0x15365c
0000000000153640	ldr	x8, [x19, #0x20]
0000000000153644	lsr	x9, x23, #3
0000000000153648	and	x9, x9, #0x1ffffffffffffff8
000000000015364c	lsl	x10, x25, x23
0000000000153650	ldr	x11, [x8, x9]
0000000000153654	orr	x10, x11, x10
0000000000153658	str	x10, [x8, x9]
000000000015365c	add	x23, x23, #0x1
0000000000153660	ldr	x0, [x19]
0000000000153664	ldr	x8, [x0]
0000000000153668	ldr	x8, [x8, #0x130]
000000000015366c	blr	x8
0000000000153670	cmp	x23, w0, sxtw
0000000000153674	b.lt	0x153630
0000000000153678	mov	x0, x22
000000000015367c	mov	w1, #-0x1
0000000000153680	bl	__ZNK5ccSet7NextMemEi
0000000000153684	cmn	w0, #0x1
0000000000153688	b.eq	0x1536c8
000000000015368c	mov	x1, x0
0000000000153690	mov	w23, #0x1
0000000000153694	sxtw	x8, w1
0000000000153698	ldr	x9, [x19, #0x38]
000000000015369c	lsr	x10, x8, #3
00000000001536a0	and	x10, x10, #0x1ffffffffffffff8
00000000001536a4	lsl	x8, x23, x8
00000000001536a8	ldr	x11, [x9, x10]
00000000001536ac	orr	x8, x11, x8
00000000001536b0	str	x8, [x9, x10]
00000000001536b4	mov	x0, x22
00000000001536b8	bl	__ZNK5ccSet7NextMemEi
00000000001536bc	mov	x1, x0
00000000001536c0	cmn	w0, #0x1
00000000001536c4	b.ne	0x153694
00000000001536c8	ldr	x0, [x19]
00000000001536cc	ldr	x8, [x0]
00000000001536d0	ldr	x8, [x8, #0x138]
00000000001536d4	blr	x8
00000000001536d8	cmp	w0, #0x1
00000000001536dc	b.lt	0x153770
00000000001536e0	mov	w22, #0x0
00000000001536e4	mov	w23, #0x1
00000000001536e8	mov	w24, #0x4c
00000000001536ec	ldr	x0, [x19]
00000000001536f0	ldr	x8, [x0]
00000000001536f4	ldr	x8, [x8, #0x1a0]
00000000001536f8	mov	x1, x22
00000000001536fc	blr	x8
0000000000153700	ldr	w8, [x0, #0x1c]
0000000000153704	cmp	w8, #0x6
0000000000153708	lsl	w8, w23, w8
000000000015370c	and	w8, w8, w24
0000000000153710	ccmp	w8, #0x0, #0x4, ls
0000000000153714	b.eq	0x153754
0000000000153718	ldrsw	x8, [x0, #0x18]
000000000015371c	ldr	x9, [x19, #0x38]
0000000000153720	lsr	x10, x8, #3
0000000000153724	and	x10, x10, #0x1ffffffffffffff8
0000000000153728	lsl	x8, x23, x8
000000000015372c	ldr	x11, [x9, x10]
0000000000153730	orr	x8, x8, x11
0000000000153734	str	x8, [x9, x10]
0000000000153738	ldrsw	x8, [x0, #0x14]
000000000015373c	lsr	x10, x8, #3
0000000000153740	and	x10, x10, #0x1ffffffffffffff8
0000000000153744	lsl	x8, x23, x8
0000000000153748	ldr	x11, [x9, x10]
000000000015374c	orr	x8, x8, x11
0000000000153750	str	x8, [x9, x10]
0000000000153754	add	w22, w22, #0x1
0000000000153758	ldr	x0, [x19]
000000000015375c	ldr	x8, [x0]
0000000000153760	ldr	x8, [x8, #0x138]
0000000000153764	blr	x8
0000000000153768	cmp	w22, w0
000000000015376c	b.lt	0x1536ec
0000000000153770	ldr	x0, [x19]
0000000000153774	ldr	x8, [x0]
0000000000153778	ldr	x8, [x8, #0x130]
000000000015377c	blr	x8
0000000000153780	cmp	w0, #0x1
0000000000153784	b.lt	0x153858
0000000000153788	mov	x22, #0x0
000000000015378c	mov	w23, #0x38
0000000000153790	mov	w24, #0x1
0000000000153794	mov	w25, #0x180
0000000000153798	movk	w25, #0x1, lsl #16
000000000015379c	ldr	x8, [x21, #0x38]
00000000001537a0	mul	x9, x22, x23
00000000001537a4	ldr	w27, [x8, x9]
00000000001537a8	ldr	x8, [x19, #0x38]
00000000001537ac	lsr	x26, x22, #6
00000000001537b0	lsl	x28, x24, x22
00000000001537b4	ldr	x8, [x8, x26, lsl #3]
00000000001537b8	and	x8, x8, x28
00000000001537bc	cmp	x8, #0x0
00000000001537c0	ccmp	w27, #0x3, #0x0, eq
00000000001537c4	b.gt	0x15383c
00000000001537c8	ldr	x0, [x19]
00000000001537cc	ldr	x8, [x0]
00000000001537d0	ldr	x8, [x8, #0x190]
00000000001537d4	mov	x1, x22
00000000001537d8	blr	x8
00000000001537dc	ldr	w8, [x0, #0x14]
00000000001537e0	cmp	w8, #0x10
00000000001537e4	lsl	w8, w24, w8
00000000001537e8	and	w8, w8, w25
00000000001537ec	ccmp	w8, #0x0, #0x4, ls
00000000001537f0	ccmp	w27, #0x1, #0x8, ne
00000000001537f4	b.lt	0x15383c
00000000001537f8	ldr	x8, [x21, #0x38]
00000000001537fc	madd	x8, x22, x23, x8
0000000000153800	ldr	x9, [x8, #0x28]
0000000000153804	ldr	x8, [x19, #0x38]
0000000000153808	ldrsw	x10, [x9]
000000000015380c	lsr	x11, x10, #3
0000000000153810	and	x11, x11, #0x1ffffffffffffff8
0000000000153814	ldr	x11, [x8, x11]
0000000000153818	lsr	x10, x11, x10
000000000015381c	tbnz	w10, #0x0, 0x153830
0000000000153820	add	x9, x9, #0x4
0000000000153824	subs	x27, x27, #0x1
0000000000153828	b.ne	0x153808
000000000015382c	b	0x15383c
0000000000153830	ldr	x9, [x8, x26, lsl #3]
0000000000153834	orr	x9, x9, x28
0000000000153838	str	x9, [x8, x26, lsl #3]
000000000015383c	add	x22, x22, #0x1
0000000000153840	ldr	x0, [x19]
0000000000153844	ldr	x8, [x0]
0000000000153848	ldr	x8, [x8, #0x130]
000000000015384c	blr	x8
0000000000153850	cmp	x22, w0, sxtw
0000000000153854	b.lt	0x15379c
0000000000153858	mov	w21, #0x5
000000000015385c	add	x8, sp, #0x60
0000000000153860	mov	x0, x20
0000000000153864	mov	x1, x21
0000000000153868	mov	w2, #0x0
000000000015386c	bl	__ZNK10ccRingInfo11RingsOfSizeEiNS_8RingTypeE
0000000000153870	add	x8, sp, #0x8
0000000000153874	mov	x0, x20
0000000000153878	mov	x1, x21
000000000015387c	mov	w2, #0x0
0000000000153880	bl	__ZNK10ccRingInfo11RingsOfSizeEiNS_8RingTypeE
0000000000153884	add	x0, sp, #0x60
0000000000153888	mov	w1, #-0x1
000000000015388c	bl	__ZNK5ccSet7NextMemEi
0000000000153890	mov	x23, x0
0000000000153894	add	x0, sp, #0x8
0000000000153898	bl	__ZN5ccSetD1Ev
000000000015389c	add	x0, sp, #0x60
00000000001538a0	bl	__ZN5ccSetD1Ev
00000000001538a4	cmn	w23, #0x1
00000000001538a8	b.eq	0x153914
00000000001538ac	sxtw	x22, w23
00000000001538b0	ldr	x8, [x20, #0x420]
00000000001538b4	ldr	x0, [x8, w23, sxtw #3]
00000000001538b8	mov	w1, #-0x1
00000000001538bc	bl	__ZNK5ccSet7NextMemEi
00000000001538c0	cmn	w0, #0x1
00000000001538c4	b.eq	0x1538ec
00000000001538c8	mov	x1, x0
00000000001538cc	ldr	x8, [x19, #0x68]
00000000001538d0	str	w21, [x8, w1, sxtw #2]
00000000001538d4	ldr	x8, [x20, #0x420]
00000000001538d8	ldr	x0, [x8, x22, lsl #3]
00000000001538dc	bl	__ZNK5ccSet7NextMemEi
00000000001538e0	mov	x1, x0
00000000001538e4	cmn	w0, #0x1
00000000001538e8	b.ne	0x1538cc
00000000001538ec	add	x8, sp, #0x60
00000000001538f0	mov	x0, x20
00000000001538f4	mov	x1, x21
00000000001538f8	mov	w2, #0x0
00000000001538fc	bl	__ZNK10ccRingInfo11RingsOfSizeEiNS_8RingTypeE
0000000000153900	add	x0, sp, #0x60
0000000000153904	mov	x1, x22
0000000000153908	bl	__ZNK5ccSet7NextMemEi
000000000015390c	mov	x23, x0
0000000000153910	b	0x15389c
0000000000153914	sub	w8, w21, #0x1
0000000000153918	cmp	w21, #0x3
000000000015391c	mov	x21, x8
0000000000153920	b.hi	0x15385c
0000000000153924	ldp	x29, x30, [sp, #0x110]
0000000000153928	ldp	x20, x19, [sp, #0x100]
000000000015392c	ldp	x22, x21, [sp, #0xf0]
0000000000153930	ldp	x24, x23, [sp, #0xe0]
0000000000153934	ldp	x26, x25, [sp, #0xd0]
0000000000153938	ldp	x28, x27, [sp, #0xc0]
000000000015393c	add	sp, sp, #0x120
0000000000153940	ret
0000000000153944	mov	x19, x0
0000000000153948	add	x0, sp, #0x8
000000000015394c	bl	__ZN5ccSetD1Ev
0000000000153950	b	0x15395c
0000000000153954	b	0x153958
0000000000153958	mov	x19, x0
000000000015395c	add	x0, sp, #0x60
0000000000153960	bl	__ZN5ccSetD1Ev
0000000000153964	mov	x0, x19
0000000000153968	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SelfOrganizingSDG::Parameters::Parameters(ccMolecule&, ccStereoCIP const&, int)`

- **符号原名**：`__ZN17SelfOrganizingSDG10ParametersC2ER10ccMoleculeRK11ccStereoCIPi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：198 行

```asm
00000000001531bc	sub	sp, sp, #0xd0
00000000001531c0	stp	x28, x27, [sp, #0x70]
00000000001531c4	stp	x26, x25, [sp, #0x80]
00000000001531c8	stp	x24, x23, [sp, #0x90]
00000000001531cc	stp	x22, x21, [sp, #0xa0]
00000000001531d0	stp	x20, x19, [sp, #0xb0]
00000000001531d4	stp	x29, x30, [sp, #0xc0]
00000000001531d8	add	x29, sp, #0xc0
00000000001531dc	mov	x23, x3
00000000001531e0	mov	x19, x1
00000000001531e4	mov	x21, x0
00000000001531e8	stp	x1, xzr, [x0]
00000000001531ec	stp	xzr, xzr, [x0, #0x10]
00000000001531f0	add	x20, x0, #0x20
00000000001531f4	ldr	x8, [x1]
00000000001531f8	ldr	x8, [x8, #0x130]
00000000001531fc	mov	x0, x1
0000000000153200	blr	x8
0000000000153204	sxtw	x1, w0
0000000000153208	str	x20, [sp, #0x60]
000000000015320c	mov	x0, x20
0000000000153210	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2Em
0000000000153214	ldr	x8, [x19]
0000000000153218	ldr	x8, [x8, #0x130]
000000000015321c	mov	x0, x19
0000000000153220	blr	x8
0000000000153224	add	x20, x21, #0x38
0000000000153228	sxtw	x1, w0
000000000015322c	mov	x0, x20
0000000000153230	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2Em
0000000000153234	ldr	x8, [x19]
0000000000153238	ldr	x8, [x8, #0x138]
000000000015323c	mov	x0, x19
0000000000153240	str	x20, [sp, #0x58]
0000000000153244	blr	x8
0000000000153248	add	x22, x21, #0x50
000000000015324c	sxtw	x1, w0
0000000000153250	mov	x0, x22
0000000000153254	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2Em
0000000000153258	str	x22, [sp, #0x50]
000000000015325c	ldr	x8, [x19]
0000000000153260	ldr	x8, [x8, #0x130]
0000000000153264	mov	x0, x19
0000000000153268	blr	x8
000000000015326c	add	x8, x21, #0x68
0000000000153270	sxtw	x1, w0
0000000000153274	str	x8, [sp, #0x48]
0000000000153278	mov	x0, x8
000000000015327c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
0000000000153280	movi.2d	v0, #0000000000000000
0000000000153284	mov	x8, x21
0000000000153288	str	q0, [x8, #0x80]!
000000000015328c	str	x8, [sp, #0x38]
0000000000153290	mov	x22, x21
0000000000153294	str	q0, [x22, #0xb0]!
0000000000153298	mov	x28, x21
000000000015329c	str	xzr, [x28, #0xd0]!
00000000001532a0	mov	x24, x21
00000000001532a4	str	x28, [x24, #0xc8]!
00000000001532a8	str	xzr, [x21, #0xd8]
00000000001532ac	add	x8, x21, #0x98
00000000001532b0	str	x8, [sp, #0x40]
00000000001532b4	stp	q0, q0, [x21, #0x90]
00000000001532b8	str	xzr, [x21, #0xc0]
00000000001532bc	mov	x19, x21
00000000001532c0	str	xzr, [x19, #0xe8]!
00000000001532c4	mov	x25, x21
00000000001532c8	str	x19, [x25, #0xe0]!
00000000001532cc	str	xzr, [x21, #0xf0]
00000000001532d0	add	x8, x21, #0x100
00000000001532d4	mov	x27, x21
00000000001532d8	str	x8, [sp, #0x30]
00000000001532dc	str	x8, [x27, #0xf8]!
00000000001532e0	stp	xzr, xzr, [x21, #0x100]
00000000001532e4	add	x9, x21, #0x110
00000000001532e8	add	x8, x21, #0x128
00000000001532ec	stp	x8, x9, [sp, #0x20]
00000000001532f0	add	x9, x21, #0x140
00000000001532f4	add	x20, x21, #0x148
00000000001532f8	stp	q0, q0, [x21, #0x120]
00000000001532fc	str	q0, [x21, #0x110]
0000000000153300	stp	x20, xzr, [x21, #0x140]
0000000000153304	add	x8, x21, #0x158
0000000000153308	stp	x8, x9, [sp, #0x10]
000000000015330c	add	x26, x21, #0x160
0000000000153310	stp	xzr, xzr, [x21, #0x160]
0000000000153314	stp	xzr, x26, [x21, #0x150]
0000000000153318	add	x8, x21, #0x170
000000000015331c	str	x8, [sp, #0x8]
0000000000153320	stp	q0, q0, [x21, #0x170]
0000000000153324	fmov.2d	v1, #1.00000000
0000000000153328	stp	q0, q1, [x21, #0x190]
000000000015332c	str	w23, [x21, #0x1b0]
0000000000153330	strh	wzr, [x21, #0x1b4]
0000000000153334	add	x0, x21, #0x1b8
0000000000153338	add	x23, x21, #0x1c0
000000000015333c	add	x8, x21, #0x1c8
0000000000153340	adrp	x9, 2165 ; 0x9c8000
0000000000153344	add	x9, x9, #0xe40
0000000000153348	stp	xzr, xzr, [x21, #0x1c8]
000000000015334c	add	x9, x9, #0x10
0000000000153350	stp	x9, x8, [x21, #0x1b8]
0000000000153354	str	xzr, [x21, #0x1d8]
0000000000153358	ldr	x1, [x21]
000000000015335c	bl	__ZN13csForceFields19UniversalForceField16RegisterMoleculeERK10ccMolecule
0000000000153360	mov	x0, x21
0000000000153364	bl	__ZN17SelfOrganizingSDG10Parameters13CollectPointsEv
0000000000153368	mov	x0, x21
000000000015336c	bl	__ZN17SelfOrganizingSDG10Parameters16PerceiveMoleculeEv
0000000000153370	mov	x0, x21
0000000000153374	bl	__ZN17SelfOrganizingSDG10Parameters14PerceivePlanesEv
0000000000153378	mov	x0, x21
000000000015337c	bl	__ZN17SelfOrganizingSDG10Parameters14PerceiveChainsEv
0000000000153380	mov	x0, x21
0000000000153384	ldp	x29, x30, [sp, #0xc0]
0000000000153388	ldp	x20, x19, [sp, #0xb0]
000000000015338c	ldp	x22, x21, [sp, #0xa0]
0000000000153390	ldp	x24, x23, [sp, #0x90]
0000000000153394	ldp	x26, x25, [sp, #0x80]
0000000000153398	ldp	x28, x27, [sp, #0x70]
000000000015339c	add	sp, sp, #0xd0
00000000001533a0	ret
00000000001533a4	str	x0, [sp]
00000000001533a8	b	0x15349c
00000000001533ac	str	x0, [sp]
00000000001533b0	b	0x1534ac
00000000001533b4	str	x0, [sp]
00000000001533b8	b	0x1534bc
00000000001533bc	str	x0, [sp]
00000000001533c0	adrp	x8, 2157 ; 0x9c0000
00000000001533c4	add	x8, x8, #0x408
00000000001533c8	add	x8, x8, #0x10
00000000001533cc	str	x8, [x21, #0x1b8]
00000000001533d0	ldr	x1, [x21, #0x1c8]
00000000001533d4	mov	x0, x23
00000000001533d8	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001533dc	ldr	x0, [x21, #0x188]
00000000001533e0	cbz	x0, 0x1533e8
00000000001533e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001533e8	ldr	x8, [sp, #0x8]
00000000001533ec	stur	x8, [x29, #-0x58]
00000000001533f0	sub	x0, x29, #0x58
00000000001533f4	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG12PlanarRegionENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000001533f8	ldr	x1, [x26]
00000000001533fc	ldr	x0, [sp, #0x10]
0000000000153400	bl	__ZNSt3__16__treeINS_12__value_typeIiN17SelfOrganizingSDG16ChiralConstraintEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000153404	ldr	x1, [x20]
0000000000153408	ldr	x0, [sp, #0x18]
000000000015340c	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEN17SelfOrganizingSDG18DistanceConstraintEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000153410	ldr	x8, [sp, #0x20]
0000000000153414	stur	x8, [x29, #-0x58]
0000000000153418	sub	x0, x29, #0x58
000000000015341c	bl	__ZNSt3__16vectorINS0_INS_4pairId9ccPoint3DEENS_9allocatorIS3_EEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000153420	ldr	x8, [sp, #0x28]
0000000000153424	ldr	x0, [x8]
0000000000153428	cbz	x0, 0x153434
000000000015342c	str	x0, [x21, #0x118]
0000000000153430	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000153434	ldr	x8, [sp, #0x30]
0000000000153438	ldr	x1, [x8]
000000000015343c	mov	x0, x27
0000000000153440	bl	__ZNSt3__16__treeINS_12__value_typeINS_5tupleIJiiiEEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000153444	ldr	x1, [x19]
0000000000153448	mov	x0, x25
000000000015344c	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000153450	ldr	x1, [x28]
0000000000153454	mov	x0, x24
0000000000153458	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000015345c	stur	x22, [x29, #-0x58]
0000000000153460	sub	x0, x29, #0x58
0000000000153464	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000153468	ldr	x8, [sp, #0x40]
000000000015346c	stur	x8, [x29, #-0x58]
0000000000153470	sub	x0, x29, #0x58
0000000000153474	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000153478	ldr	x8, [sp, #0x38]
000000000015347c	stur	x8, [x29, #-0x58]
0000000000153480	sub	x0, x29, #0x58
0000000000153484	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000153488	ldr	x8, [sp, #0x48]
000000000015348c	ldr	x0, [x8]
0000000000153490	cbz	x0, 0x15349c
0000000000153494	str	x0, [x21, #0x70]
0000000000153498	bl	0x889280 ; symbol stub for: __ZdlPv
000000000015349c	ldr	x8, [sp, #0x50]
00000000001534a0	ldr	x0, [x8]
00000000001534a4	cbz	x0, 0x1534ac
00000000001534a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001534ac	ldr	x8, [sp, #0x58]
00000000001534b0	ldr	x0, [x8]
00000000001534b4	cbz	x0, 0x1534bc
00000000001534b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001534bc	ldr	x8, [sp, #0x60]
00000000001534c0	ldr	x0, [x8]
00000000001534c4	cbz	x0, 0x1534cc
00000000001534c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001534cc	ldr	x0, [sp]
00000000001534d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SelfOrganizingSDG::TestIf3D(ccMolecule&)`

- **符号原名**：`__ZN17SelfOrganizingSDG8TestIf3DER10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：170 行

```asm
000000000015923c	stp	d13, d12, [sp, #-0x70]!
0000000000159240	stp	d11, d10, [sp, #0x10]
0000000000159244	stp	d9, d8, [sp, #0x20]
0000000000159248	stp	x28, x27, [sp, #0x30]
000000000015924c	stp	x22, x21, [sp, #0x40]
0000000000159250	stp	x20, x19, [sp, #0x50]
0000000000159254	stp	x29, x30, [sp, #0x60]
0000000000159258	add	x29, sp, #0x60
000000000015925c	sub	sp, sp, #0x250
0000000000159260	mov	x20, x1
0000000000159264	mov	x19, x0
0000000000159268	ldr	x8, [x1]
000000000015926c	ldr	x8, [x8, #0x130]
0000000000159270	mov	x0, x1
0000000000159274	blr	x8
0000000000159278	sxtw	x1, w0
000000000015927c	sub	x0, x29, #0x78
0000000000159280	bl	__ZNSt3__16vectorI9ccPoint3DNS_9allocatorIS1_EEEC2Em
0000000000159284	mov	x22, #0x0
0000000000159288	mov	x21, #0x0
000000000015928c	stp	xzr, xzr, [x19, #0x78]
0000000000159290	str	xzr, [x19, #0x88]
0000000000159294	ldr	x8, [x20]
0000000000159298	ldr	x8, [x8, #0x130]
000000000015929c	mov	x0, x20
00000000001592a0	blr	x8
00000000001592a4	cmp	x21, w0, sxtw
00000000001592a8	b.ge	0x1592fc
00000000001592ac	ldr	x8, [x20]
00000000001592b0	ldr	x8, [x8, #0x190]
00000000001592b4	mov	x0, x20
00000000001592b8	mov	x1, x21
00000000001592bc	blr	x8
00000000001592c0	ldur	x8, [x29, #-0x78]
00000000001592c4	add	x8, x8, x22
00000000001592c8	ldr	d0, [x0, #0x28]
00000000001592cc	str	d0, [x8, #0x10]
00000000001592d0	ldur	q1, [x0, #0x18]
00000000001592d4	str	q1, [x8]
00000000001592d8	ldur	q2, [x19, #0x78]
00000000001592dc	fadd.2d	v1, v1, v2
00000000001592e0	stur	q1, [x19, #0x78]
00000000001592e4	ldr	d1, [x19, #0x88]
00000000001592e8	fadd	d0, d0, d1
00000000001592ec	str	d0, [x19, #0x88]
00000000001592f0	add	x21, x21, #0x1
00000000001592f4	add	x22, x22, #0x18
00000000001592f8	b	0x159294
00000000001592fc	sub	x8, x29, #0x78
0000000000159300	cmp	x8, x19
0000000000159304	b.eq	0x159328
0000000000159308	ldp	x1, x2, [x29, #-0x78]
000000000015930c	sub	x8, x2, x1
0000000000159310	asr	x8, x8, #3
0000000000159314	mov	x9, #-0x5555555555555556
0000000000159318	movk	x9, #0xaaab
000000000015931c	mul	x3, x8, x9
0000000000159320	mov	x0, x19
0000000000159324	bl	__ZNSt3__16vectorI9ccPoint3DNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000159328	ldr	x8, [x20]
000000000015932c	ldr	x8, [x8, #0x130]
0000000000159330	mov	x0, x20
0000000000159334	blr	x8
0000000000159338	cmp	w0, #0x2
000000000015933c	b.lt	0x159370
0000000000159340	ldr	x8, [x20]
0000000000159344	ldr	x8, [x8, #0x130]
0000000000159348	mov	x0, x20
000000000015934c	blr	x8
0000000000159350	scvtf	d0, w0
0000000000159354	dup.2d	v1, v0[0]
0000000000159358	ldur	q2, [x19, #0x78]
000000000015935c	fdiv.2d	v1, v2, v1
0000000000159360	stur	q1, [x19, #0x78]
0000000000159364	ldr	d1, [x19, #0x88]
0000000000159368	fdiv	d0, d1, d0
000000000015936c	str	d0, [x19, #0x88]
0000000000159370	ldp	x8, x9, [x29, #-0x78]
0000000000159374	cmp	x8, x9
0000000000159378	b.eq	0x1593d8
000000000015937c	ldp	d0, d1, [x19, #0x78]
0000000000159380	movi	d13, #0000000000000000
0000000000159384	movi	d8, #0000000000000000
0000000000159388	movi	d9, #0000000000000000
000000000015938c	movi	d11, #0000000000000000
0000000000159390	ldr	d2, [x19, #0x88]
0000000000159394	movi	d10, #0000000000000000
0000000000159398	movi	d12, #0000000000000000
000000000015939c	ldp	d3, d4, [x8]
00000000001593a0	fsub	d3, d3, d0
00000000001593a4	fsub	d4, d4, d1
00000000001593a8	ldr	d5, [x8, #0x10]
00000000001593ac	fsub	d5, d5, d2
00000000001593b0	fmadd	d13, d3, d3, d13
00000000001593b4	fmadd	d11, d4, d4, d11
00000000001593b8	fmadd	d8, d5, d5, d8
00000000001593bc	fmadd	d12, d3, d4, d12
00000000001593c0	fmadd	d10, d3, d5, d10
00000000001593c4	fmadd	d9, d4, d5, d9
00000000001593c8	add	x8, x8, #0x18
00000000001593cc	cmp	x8, x9
00000000001593d0	b.ne	0x15939c
00000000001593d4	b	0x1593f0
00000000001593d8	movi	d12, #0000000000000000
00000000001593dc	movi	d10, #0000000000000000
00000000001593e0	movi	d11, #0000000000000000
00000000001593e4	movi	d9, #0000000000000000
00000000001593e8	movi	d8, #0000000000000000
00000000001593ec	movi	d13, #0000000000000000
00000000001593f0	stp	xzr, xzr, [x29, #-0x90]
00000000001593f4	stur	xzr, [x29, #-0x80]
00000000001593f8	sub	x0, x29, #0x90
00000000001593fc	mov	w1, #0x9
0000000000159400	mov	w2, #0x3
0000000000159404	mov	w3, #0x3
0000000000159408	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015940c	ldur	x8, [x29, #-0x90]
0000000000159410	str	d13, [x8]
0000000000159414	ldur	x9, [x29, #-0x88]
0000000000159418	add	x10, x8, x9, lsl #3
000000000015941c	str	d12, [x10]
0000000000159420	add	x9, x8, x9, lsl #4
0000000000159424	str	d10, [x9]
0000000000159428	str	d12, [x8, #0x8]
000000000015942c	str	d11, [x10, #0x8]
0000000000159430	str	d9, [x9, #0x8]
0000000000159434	str	d10, [x8, #0x10]
0000000000159438	str	d9, [x10, #0x10]
000000000015943c	str	d8, [x9, #0x10]
0000000000159440	mov	x0, sp
0000000000159444	sub	x1, x29, #0x90
0000000000159448	mov	w2, #0x8
000000000015944c	bl	__ZN5Eigen9JacobiSVDINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELi2EEC2ERKS2_j
0000000000159450	ldr	x8, [sp, #0x30]
0000000000159454	ldr	d0, [x8, #0x10]
0000000000159458	adrp	x8, 2052 ; 0x95d000
000000000015945c	ldr	d1, [x8, #0x288]
0000000000159460	fcmp	d0, d1
0000000000159464	cset	w8, ge
0000000000159468	strb	w8, [x19, #0x99]
000000000015946c	mov	x0, sp
0000000000159470	bl	__ZN5Eigen9JacobiSVDINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELi2EED2Ev
0000000000159474	ldur	x0, [x29, #-0x90]
0000000000159478	bl	0x889574 ; symbol stub for: _free
000000000015947c	ldur	x0, [x29, #-0x78]
0000000000159480	cbz	x0, 0x15948c
0000000000159484	stur	x0, [x29, #-0x70]
0000000000159488	bl	0x889280 ; symbol stub for: __ZdlPv
000000000015948c	add	sp, sp, #0x250
0000000000159490	ldp	x29, x30, [sp, #0x60]
0000000000159494	ldp	x20, x19, [sp, #0x50]
0000000000159498	ldp	x22, x21, [sp, #0x40]
000000000015949c	ldp	x28, x27, [sp, #0x30]
00000000001594a0	ldp	d9, d8, [sp, #0x20]
00000000001594a4	ldp	d11, d10, [sp, #0x10]
00000000001594a8	ldp	d13, d12, [sp], #0x70
00000000001594ac	ret
00000000001594b0	b	0x1594b4
00000000001594b4	mov	x19, x0
00000000001594b8	ldur	x0, [x29, #-0x90]
00000000001594bc	bl	0x889574 ; symbol stub for: _free
00000000001594c0	b	0x1594cc
00000000001594c4	b	0x1594c8
00000000001594c8	mov	x19, x0
00000000001594cc	ldur	x0, [x29, #-0x78]
00000000001594d0	cbz	x0, 0x1594dc
00000000001594d4	stur	x0, [x29, #-0x70]
00000000001594d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001594dc	mov	x0, x19
00000000001594e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SelfOrganizingSDG::DoChiralConstraint(SelfOrganizingSDG::Parameters&, SelfOrganizingSDG::ChiralConstraint const&) const`

- **符号原名**：`__ZNK17SelfOrganizingSDG18DoChiralConstraintERNS_10ParametersERKNS_16ChiralConstraintE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：168 行

```asm
0000000000159710	sub	sp, sp, #0x80
0000000000159714	stp	d11, d10, [sp, #0x40]
0000000000159718	stp	d9, d8, [sp, #0x50]
000000000015971c	stp	x20, x19, [sp, #0x60]
0000000000159720	stp	x29, x30, [sp, #0x70]
0000000000159724	add	x29, sp, #0x70
0000000000159728	mov	x19, x2
000000000015972c	mov	x20, x1
0000000000159730	add	x1, x1, #0x110
0000000000159734	add	x8, sp, #0x28
0000000000159738	mov	x0, x2
000000000015973c	bl	__ZNK17SelfOrganizingSDG16ChiralConstraint8GetErrorERKNSt3__16vectorI9ccPoint3DNS1_9allocatorIS3_EEEE
0000000000159740	ldp	d10, d9, [sp, #0x28]
0000000000159744	ldr	d8, [sp, #0x38]
0000000000159748	fcmp	d10, #0.0
000000000015974c	b.ne	0x159760
0000000000159750	fcmp	d9, #0.0
0000000000159754	b.ne	0x159760
0000000000159758	fcmp	d8, #0.0
000000000015975c	b.eq	0x159818
0000000000159760	ldrsw	x10, [x19]
0000000000159764	ldr	x8, [x20, #0x188]
0000000000159768	lsr	x9, x10, #3
000000000015976c	and	x9, x9, #0x1ffffffffffffff8
0000000000159770	ldr	x9, [x8, x9]
0000000000159774	lsr	x9, x9, x10
0000000000159778	tbnz	w9, #0x0, 0x159818
000000000015977c	ldrsw	x9, [x19, #0x4]
0000000000159780	lsr	x11, x9, #3
0000000000159784	and	x11, x11, #0x1ffffffffffffff8
0000000000159788	ldr	x11, [x8, x11]
000000000015978c	lsr	x11, x11, x9
0000000000159790	tbnz	w11, #0x0, 0x1597c4
0000000000159794	ldrsw	x11, [x19, #0x8]
0000000000159798	lsr	x12, x11, #3
000000000015979c	and	x12, x12, #0x1ffffffffffffff8
00000000001597a0	ldr	x12, [x8, x12]
00000000001597a4	lsr	x11, x12, x11
00000000001597a8	tbnz	w11, #0x0, 0x1597c4
00000000001597ac	ldrsw	x11, [x19, #0xc]
00000000001597b0	lsr	x12, x11, #3
00000000001597b4	and	x12, x12, #0x1ffffffffffffff8
00000000001597b8	ldr	x8, [x8, x12]
00000000001597bc	lsr	x8, x8, x11
00000000001597c0	tbz	w8, #0x0, 0x159830
00000000001597c4	ldr	x8, [x20, #0x128]
00000000001597c8	mov	w9, #0x1
00000000001597cc	str	w9, [sp, #0x8]
00000000001597d0	stp	d10, d9, [sp, #0x10]
00000000001597d4	str	d8, [sp, #0x20]
00000000001597d8	mov	w9, #0x18
00000000001597dc	smaddl	x9, w10, w9, x8
00000000001597e0	ldp	x11, x12, [x9, #0x8]!
00000000001597e4	cmp	x11, x12
00000000001597e8	b.hs	0x159808
00000000001597ec	mov	x8, #0x3ff0000000000000
00000000001597f0	str	x8, [x11]
00000000001597f4	stp	d10, d9, [x11, #0x8]
00000000001597f8	str	d8, [x11, #0x18]
00000000001597fc	add	x8, x11, #0x20
0000000000159800	str	x8, [x9]
0000000000159804	b	0x159818
0000000000159808	mov	w9, #0x18
000000000015980c	smaddl	x0, w10, w9, x8
0000000000159810	add	x1, sp, #0x8
0000000000159814	bl	__ZNSt3__16vectorINS_4pairId9ccPoint3DEENS_9allocatorIS3_EEE24__emplace_back_slow_pathIJNS1_IiS2_EEEEEvDpOT_
0000000000159818	ldp	x29, x30, [sp, #0x70]
000000000015981c	ldp	x20, x19, [sp, #0x60]
0000000000159820	ldp	d9, d8, [sp, #0x50]
0000000000159824	ldp	d11, d10, [sp, #0x40]
0000000000159828	add	sp, sp, #0x80
000000000015982c	ret
0000000000159830	ldr	x8, [x20, #0x128]
0000000000159834	fmov	d2, #0.50000000
0000000000159838	fmul	d0, d10, d2
000000000015983c	fmul	d1, d9, d2
0000000000159840	fmul	d2, d8, d2
0000000000159844	mov	w11, #0x1
0000000000159848	str	w11, [sp, #0x8]
000000000015984c	stp	d0, d1, [sp, #0x10]
0000000000159850	str	d2, [sp, #0x20]
0000000000159854	mov	w11, #0x18
0000000000159858	smaddl	x11, w10, w11, x8
000000000015985c	ldp	x12, x13, [x11, #0x8]!
0000000000159860	cmp	x12, x13
0000000000159864	b.hs	0x159884
0000000000159868	mov	x10, #0x3ff0000000000000
000000000015986c	str	x10, [x12]
0000000000159870	stp	d0, d1, [x12, #0x8]
0000000000159874	str	d2, [x12, #0x18]
0000000000159878	add	x10, x12, #0x20
000000000015987c	str	x10, [x11]
0000000000159880	b	0x15989c
0000000000159884	mov	w9, #0x18
0000000000159888	smaddl	x0, w10, w9, x8
000000000015988c	add	x1, sp, #0x8
0000000000159890	bl	__ZNSt3__16vectorINS_4pairId9ccPoint3DEENS_9allocatorIS3_EEE24__emplace_back_slow_pathIJNS1_IiN2cs15PointTemplate3DIdEEEEEEEvDpOT_
0000000000159894	ldrsw	x9, [x19, #0x4]
0000000000159898	ldr	x8, [x20, #0x128]
000000000015989c	fmov	d0, #-0.50000000
00000000001598a0	fmul	d10, d10, d0
00000000001598a4	fmul	d9, d9, d0
00000000001598a8	fmul	d8, d8, d0
00000000001598ac	mov	w10, #0x1
00000000001598b0	str	w10, [sp, #0x8]
00000000001598b4	stp	d10, d9, [sp, #0x10]
00000000001598b8	str	d8, [sp, #0x20]
00000000001598bc	mov	w10, #0x18
00000000001598c0	smaddl	x10, w9, w10, x8
00000000001598c4	ldp	x11, x12, [x10, #0x8]!
00000000001598c8	cmp	x11, x12
00000000001598cc	b.hs	0x1598ec
00000000001598d0	mov	x9, #0x3ff0000000000000
00000000001598d4	str	x9, [x11]
00000000001598d8	stp	d10, d9, [x11, #0x8]
00000000001598dc	str	d8, [x11, #0x18]
00000000001598e0	add	x9, x11, #0x20
00000000001598e4	str	x9, [x10]
00000000001598e8	b	0x159900
00000000001598ec	mov	w10, #0x18
00000000001598f0	smaddl	x0, w9, w10, x8
00000000001598f4	add	x1, sp, #0x8
00000000001598f8	bl	__ZNSt3__16vectorINS_4pairId9ccPoint3DEENS_9allocatorIS3_EEE24__emplace_back_slow_pathIJNS1_IiN2cs15PointTemplate3DIdEEEEEEEvDpOT_
00000000001598fc	ldr	x8, [x20, #0x128]
0000000000159900	ldrsw	x9, [x19, #0x8]
0000000000159904	mov	w10, #0x1
0000000000159908	str	w10, [sp, #0x8]
000000000015990c	stp	d10, d9, [sp, #0x10]
0000000000159910	str	d8, [sp, #0x20]
0000000000159914	mov	w10, #0x18
0000000000159918	smaddl	x10, w9, w10, x8
000000000015991c	ldp	x11, x12, [x10, #0x8]!
0000000000159920	cmp	x11, x12
0000000000159924	b.hs	0x159944
0000000000159928	mov	x9, #0x3ff0000000000000
000000000015992c	str	x9, [x11]
0000000000159930	stp	d10, d9, [x11, #0x8]
0000000000159934	str	d8, [x11, #0x18]
0000000000159938	add	x9, x11, #0x20
000000000015993c	str	x9, [x10]
0000000000159940	b	0x159958
0000000000159944	mov	w10, #0x18
0000000000159948	smaddl	x0, w9, w10, x8
000000000015994c	add	x1, sp, #0x8
0000000000159950	bl	__ZNSt3__16vectorINS_4pairId9ccPoint3DEENS_9allocatorIS3_EEE24__emplace_back_slow_pathIJNS1_IiN2cs15PointTemplate3DIdEEEEEEEvDpOT_
0000000000159954	ldr	x8, [x20, #0x128]
0000000000159958	ldrsw	x9, [x19, #0xc]
000000000015995c	mov	w10, #0x1
0000000000159960	str	w10, [sp, #0x8]
0000000000159964	stp	d10, d9, [sp, #0x10]
0000000000159968	str	d8, [sp, #0x20]
000000000015996c	mov	w10, #0x18
0000000000159970	smaddl	x10, w9, w10, x8
0000000000159974	ldp	x11, x12, [x10, #0x8]!
0000000000159978	cmp	x11, x12
000000000015997c	b.hs	0x15999c
0000000000159980	mov	x8, #0x3ff0000000000000
0000000000159984	str	x8, [x11]
0000000000159988	stp	d10, d9, [x11, #0x8]
000000000015998c	str	d8, [x11, #0x18]
0000000000159990	add	x8, x11, #0x20
0000000000159994	str	x8, [x10]
0000000000159998	b	0x159818
000000000015999c	mov	w10, #0x18
00000000001599a0	smaddl	x0, w9, w10, x8
00000000001599a4	add	x1, sp, #0x8
00000000001599a8	bl	__ZNSt3__16vectorINS_4pairId9ccPoint3DEENS_9allocatorIS3_EEE24__emplace_back_slow_pathIJNS1_IiN2cs15PointTemplate3DIdEEEEEEEvDpOT_
00000000001599ac	b	0x159818
```

### `SelfOrganizingSDG::Get3DChiralConstraints(ccMolecule&, ccStereoCIP const&)`

- **符号原名**：`__ZN17SelfOrganizingSDG22Get3DChiralConstraintsER10ccMoleculeRK11ccStereoCIP`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：142 行

```asm
00000000001574e4	sub	sp, sp, #0xb0
00000000001574e8	stp	x28, x27, [sp, #0x50]
00000000001574ec	stp	x26, x25, [sp, #0x60]
00000000001574f0	stp	x24, x23, [sp, #0x70]
00000000001574f4	stp	x22, x21, [sp, #0x80]
00000000001574f8	stp	x20, x19, [sp, #0x90]
00000000001574fc	stp	x29, x30, [sp, #0xa0]
0000000000157500	add	x29, sp, #0xa0
0000000000157504	str	x2, [sp, #0x10]
0000000000157508	mov	x21, x1
000000000015750c	mov	x22, x0
0000000000157510	mov	x19, x8
0000000000157514	mov	x0, x1
0000000000157518	mov	w1, #0x20
000000000015751c	mov	w2, #0x10
0000000000157520	mov	w3, #0x0
0000000000157524	mov	x4, #0x0
0000000000157528	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000015752c	mov	x23, x0
0000000000157530	mov	x0, x21
0000000000157534	bl	__ZNK10ccMolecule5GetPDEv
0000000000157538	str	xzr, [x19, #0x10]
000000000015753c	mov	x8, x19
0000000000157540	str	xzr, [x8, #0x8]!
0000000000157544	str	x19, [sp, #0x20]
0000000000157548	str	x8, [x19]
000000000015754c	ldr	w8, [x22, #0x70]
0000000000157550	cmp	w8, #0x1
0000000000157554	b.lt	0x1576d4
0000000000157558	mov	x24, #0x0
000000000015755c	add	x25, x0, #0x5a8
0000000000157560	add	x8, sp, #0x38
0000000000157564	orr	x8, x8, #0x4
0000000000157568	str	x8, [sp, #0x18]
000000000015756c	mov	w27, #0x38
0000000000157570	mov	x0, x25
0000000000157574	mov	x1, x24
0000000000157578	bl	__ZNK5ccSet5IsMemEi
000000000015757c	tbnz	w0, #0x0, 0x1576c4
0000000000157580	ldr	x8, [x23, #0x38]
0000000000157584	mul	x9, x24, x27
0000000000157588	ldr	w28, [x8, x9]
000000000015758c	sub	w8, w28, #0x3
0000000000157590	cmp	w8, #0x1
0000000000157594	b.hi	0x1576c4
0000000000157598	mov	x26, #0x0
000000000015759c	mov	w20, #0x0
00000000001575a0	lsl	x19, x28, #2
00000000001575a4	ldr	x8, [x23, #0x38]
00000000001575a8	madd	x8, x24, x27, x8
00000000001575ac	ldr	x8, [x8, #0x28]
00000000001575b0	ldr	w1, [x8, x26]
00000000001575b4	ldr	x8, [x21]
00000000001575b8	ldr	x8, [x8, #0x190]
00000000001575bc	mov	x0, x21
00000000001575c0	blr	x8
00000000001575c4	ldr	d0, [x0, #0x28]
00000000001575c8	fcmp	d0, #0.0
00000000001575cc	cinc	w20, w20, ne
00000000001575d0	add	x26, x26, #0x4
00000000001575d4	cmp	x19, x26
00000000001575d8	b.ne	0x1575a4
00000000001575dc	cmp	w20, #0x2
00000000001575e0	b.lo	0x1576c4
00000000001575e4	ldr	x0, [sp, #0x10]
00000000001575e8	mov	x1, x24
00000000001575ec	mov	w2, #0x1
00000000001575f0	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
00000000001575f4	cmp	w0, #0xb
00000000001575f8	b.hi	0x1576c4
00000000001575fc	mov	w8, #0x1
0000000000157600	lsl	w8, w8, w0
0000000000157604	mov	w9, #0xc3c
0000000000157608	tst	w8, w9
000000000015760c	b.eq	0x1576c4
0000000000157610	ldr	x8, [x23, #0x38]
0000000000157614	madd	x8, x24, x27, x8
0000000000157618	ldr	x8, [x8, #0x28]
000000000015761c	ldr	w19, [x8, #0x8]
0000000000157620	ldr	d0, [x8]
0000000000157624	str	q0, [sp]
0000000000157628	rev64.2s	v0, v0
000000000015762c	str	d0, [sp, #0x28]
0000000000157630	stp	w24, w19, [sp, #0x30]
0000000000157634	add	x0, sp, #0x28
0000000000157638	mov	x1, x22
000000000015763c	bl	__ZNK17SelfOrganizingSDG16ChiralConstraint17GetSignedDistanceERKNSt3__16vectorI9ccPoint3DNS1_9allocatorIS3_EEEE
0000000000157640	fcmp	d0, #0.0
0000000000157644	b.pl	0x157654
0000000000157648	str	w19, [sp, #0x2c]
000000000015764c	ldr	q0, [sp]
0000000000157650	str	s0, [sp, #0x34]
0000000000157654	str	w24, [sp, #0x38]
0000000000157658	ldur	q0, [sp, #0x28]
000000000015765c	ldp	x8, x0, [sp, #0x18]
0000000000157660	str	q0, [x8]
0000000000157664	add	x1, sp, #0x38
0000000000157668	bl	__ZNSt3__16__treeINS_12__value_typeIiN17SelfOrganizingSDG16ChiralConstraintEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE15__emplace_multiIJNS_4pairIiS3_EEEEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
000000000015766c	cmp	w28, #0x4
0000000000157670	b.ne	0x1576c4
0000000000157674	ldr	x8, [x23, #0x38]
0000000000157678	madd	x8, x24, x27, x8
000000000015767c	ldr	x8, [x8, #0x28]
0000000000157680	ldr	w19, [x8]
0000000000157684	ldp	w20, w9, [x8, #0x8]
0000000000157688	stp	w9, w19, [sp, #0x28]
000000000015768c	stp	w24, w20, [sp, #0x30]
0000000000157690	add	x0, sp, #0x28
0000000000157694	mov	x1, x22
0000000000157698	bl	__ZNK17SelfOrganizingSDG16ChiralConstraint17GetSignedDistanceERKNSt3__16vectorI9ccPoint3DNS1_9allocatorIS3_EEEE
000000000015769c	fcmp	d0, #0.0
00000000001576a0	b.pl	0x1576ac
00000000001576a4	str	w20, [sp, #0x2c]
00000000001576a8	str	w19, [sp, #0x34]
00000000001576ac	str	w24, [sp, #0x38]
00000000001576b0	ldur	q0, [sp, #0x28]
00000000001576b4	ldp	x8, x0, [sp, #0x18]
00000000001576b8	str	q0, [x8]
00000000001576bc	add	x1, sp, #0x38
00000000001576c0	bl	__ZNSt3__16__treeINS_12__value_typeIiN17SelfOrganizingSDG16ChiralConstraintEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE15__emplace_multiIJNS_4pairIiS3_EEEEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
00000000001576c4	add	x24, x24, #0x1
00000000001576c8	ldrsw	x8, [x22, #0x70]
00000000001576cc	cmp	x24, x8
00000000001576d0	b.lt	0x157570
00000000001576d4	ldp	x29, x30, [sp, #0xa0]
00000000001576d8	ldp	x20, x19, [sp, #0x90]
00000000001576dc	ldp	x22, x21, [sp, #0x80]
00000000001576e0	ldp	x24, x23, [sp, #0x70]
00000000001576e4	ldp	x26, x25, [sp, #0x60]
00000000001576e8	ldp	x28, x27, [sp, #0x50]
00000000001576ec	add	sp, sp, #0xb0
00000000001576f0	ret
00000000001576f4	b	0x157704
00000000001576f8	b	0x157704
00000000001576fc	b	0x157704
0000000000157700	b	0x157704
0000000000157704	mov	x20, x0
0000000000157708	ldr	x0, [sp, #0x20]
000000000015770c	ldr	x1, [x0, #0x8]
0000000000157710	bl	__ZNSt3__16__treeINS_12__value_typeIiN17SelfOrganizingSDG16ChiralConstraintEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000157714	mov	x0, x20
0000000000157718	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SelfOrganizingSDG::DistancesFromAngles::DistancesFromAngles(SelfOrganizingSDG::DistancesFromAngles::InputData const&)`

- **符号原名**：`__ZN17SelfOrganizingSDG19DistancesFromAnglesC2ERKNS0_9InputDataE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：123 行

```asm
0000000000157124	sub	sp, sp, #0xd0
0000000000157128	stp	d11, d10, [sp, #0x90]
000000000015712c	stp	d9, d8, [sp, #0xa0]
0000000000157130	stp	x20, x19, [sp, #0xb0]
0000000000157134	stp	x29, x30, [sp, #0xc0]
0000000000157138	add	x29, sp, #0xc0
000000000015713c	mov	x20, x1
0000000000157140	mov	x19, x0
0000000000157144	str	xzr, [x0, #0x70]
0000000000157148	movi.2d	v0, #0000000000000000
000000000015714c	stp	q0, q0, [x0, #0x50]
0000000000157150	stp	q0, q0, [x0, #0x30]
0000000000157154	stp	q0, q0, [x0, #0x10]
0000000000157158	str	q0, [x0]
000000000015715c	adrp	x8, 2053 ; 0x95c000
0000000000157160	ldr	d0, [x8, #0x858]
0000000000157164	ldp	d9, d1, [x1, #0x10]
0000000000157168	fmul	d8, d1, d0
000000000015716c	ldr	d1, [x1, #0x20]
0000000000157170	fmul	d0, d1, d0
0000000000157174	bl	0x889388 ; symbol stub for: ___sincos_stret
0000000000157178	fmul	d1, d9, d1
000000000015717c	fmul	d0, d9, d0
0000000000157180	stp	d1, d0, [x19, #0x60]
0000000000157184	ldr	d9, [x20, #0x8]
0000000000157188	str	d9, [x19, #0x30]
000000000015718c	ldr	d10, [x20]
0000000000157190	fmov	d0, d8
0000000000157194	bl	0x889388 ; symbol stub for: ___sincos_stret
0000000000157198	mov	x8, #0x0
000000000015719c	fmsub	d1, d10, d1, d9
00000000001571a0	fmul	d0, d0, d10
00000000001571a4	adrp	x9, 2152 ; 0x9bf000
00000000001571a8	add	x9, x9, #0x638
00000000001571ac	stp	d1, d0, [x19, #0x18]
00000000001571b0	add	x9, x9, #0x10
00000000001571b4	str	x9, [sp, #0x8]
00000000001571b8	add	x9, sp, #0x8
00000000001571bc	mov	x10, #0x3ff0000000000000
00000000001571c0	add	x11, sp, #0x8
00000000001571c4	cmp	x8, #0x2
00000000001571c8	b.hi	0x1571f0
00000000001571cc	mov	w12, #0x28
00000000001571d0	mov	w13, #0x2
00000000001571d4	str	xzr, [x11, x12]
00000000001571d8	str	xzr, [x11, x13, lsl #3]
00000000001571dc	add	x13, x13, #0x1
00000000001571e0	add	x14, x8, x13
00000000001571e4	add	x12, x12, #0x20
00000000001571e8	cmp	x14, #0x5
00000000001571ec	b.ne	0x1571d4
00000000001571f0	add	x12, x9, x8, lsl #5
00000000001571f4	add	x12, x12, x8, lsl #3
00000000001571f8	add	x13, x8, #0x1
00000000001571fc	str	x10, [x12, #0x8]
0000000000157200	add	x11, x11, #0x28
0000000000157204	mov	x8, x13
0000000000157208	cmp	x13, #0x4
000000000015720c	b.ne	0x1571c4
0000000000157210	ldr	d0, [x20, #0x28]
0000000000157214	adrp	x8, 2054 ; 0x95d000
0000000000157218	ldr	d1, [x8, #0x368]
000000000015721c	fmul	d0, d0, d1
0000000000157220	add	x0, sp, #0x8
0000000000157224	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByXEd
0000000000157228	ldp	d0, d1, [x19, #0x68]
000000000015722c	ldr	d2, [sp, #0x30]
0000000000157230	ldp	d5, d3, [sp, #0x18]
0000000000157234	fmul	d2, d0, d2
0000000000157238	ldr	d4, [sp, #0x10]
000000000015723c	ldp	d7, d6, [x19, #0x58]
0000000000157240	fmadd	d2, d6, d4, d2
0000000000157244	ldp	d4, d16, [sp, #0x50]
0000000000157248	fmadd	d2, d1, d4, d2
000000000015724c	ldr	d4, [sp, #0x70]
0000000000157250	ldr	d17, [sp, #0x60]
0000000000157254	fadd	d2, d2, d4
0000000000157258	ldp	d4, d18, [sp, #0x38]
000000000015725c	fmul	d4, d0, d4
0000000000157260	fmadd	d4, d6, d5, d4
0000000000157264	fmadd	d4, d1, d16, d4
0000000000157268	ldp	d5, d16, [sp, #0x78]
000000000015726c	fadd	d4, d5, d4
0000000000157270	fmul	d0, d0, d18
0000000000157274	fmadd	d0, d6, d3, d0
0000000000157278	fmadd	d0, d1, d17, d0
000000000015727c	fadd	d0, d16, d0
0000000000157280	ldp	d1, d3, [x19, #0x18]
0000000000157284	ldp	d5, d6, [x19, #0x48]
0000000000157288	fsub	d5, d1, d5
000000000015728c	fsub	d6, d3, d6
0000000000157290	ldp	d16, d17, [x19, #0x28]
0000000000157294	fsub	d7, d16, d7
0000000000157298	fmul	d6, d6, d6
000000000015729c	fmadd	d5, d5, d5, d6
00000000001572a0	fmadd	d5, d7, d7, d5
00000000001572a4	fsub	d6, d17, d2
00000000001572a8	ldp	d7, d17, [x19, #0x38]
00000000001572ac	fsub	d7, d7, d4
00000000001572b0	fmul	d7, d7, d7
00000000001572b4	fmadd	d6, d6, d6, d7
00000000001572b8	stp	d2, d4, [x19, #0x60]
00000000001572bc	str	d0, [x19, #0x70]
00000000001572c0	fsqrt	d5, d5
00000000001572c4	fsub	d7, d17, d0
00000000001572c8	fmadd	d6, d7, d7, d6
00000000001572cc	fsqrt	d6, d6
00000000001572d0	stp	d5, d6, [x19]
00000000001572d4	fsub	d1, d1, d2
00000000001572d8	fsub	d2, d3, d4
00000000001572dc	fsub	d0, d16, d0
00000000001572e0	fmul	d2, d2, d2
00000000001572e4	fmadd	d1, d1, d1, d2
00000000001572e8	fmadd	d0, d0, d0, d1
00000000001572ec	fsqrt	d0, d0
00000000001572f0	str	d0, [x19, #0x10]
00000000001572f4	mov	x0, x19
00000000001572f8	ldp	x29, x30, [sp, #0xc0]
00000000001572fc	ldp	x20, x19, [sp, #0xb0]
0000000000157300	ldp	d9, d8, [sp, #0xa0]
0000000000157304	ldp	d11, d10, [sp, #0x90]
0000000000157308	add	sp, sp, #0xd0
000000000015730c	ret
```

### `SelfOrganizingSDG::Parameters::RegisterError(SelfOrganizingSDG::DistanceConstraint const&, double, double)`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters13RegisterErrorERKNS_18DistanceConstraintEdd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：119 行

```asm
0000000000156ddc	sub	sp, sp, #0x60
0000000000156de0	stp	d9, d8, [sp, #0x30]
0000000000156de4	stp	x20, x19, [sp, #0x40]
0000000000156de8	stp	x29, x30, [sp, #0x50]
0000000000156dec	add	x29, sp, #0x50
0000000000156df0	ldrb	w8, [x0, #0x1b4]
0000000000156df4	ldr	d2, [x1, #0x10]
0000000000156df8	cmp	w8, #0x0
0000000000156dfc	fmov	d3, #1.00000000
0000000000156e00	fcsel	d8, d3, d2, eq
0000000000156e04	fcmp	d8, #0.0
0000000000156e08	b.ls	0x156fa4
0000000000156e0c	mov	x20, x1
0000000000156e10	mov	x19, x0
0000000000156e14	ldpsw	x10, x8, [x1]
0000000000156e18	fdiv	d0, d1, d0
0000000000156e1c	ldr	x9, [x0, #0x110]
0000000000156e20	mov	w11, #0x18
0000000000156e24	smaddl	x12, w8, w11, x9
0000000000156e28	smaddl	x9, w10, w11, x9
0000000000156e2c	ldr	q1, [x9]
0000000000156e30	ldr	q2, [x12]
0000000000156e34	fsub.2d	v1, v1, v2
0000000000156e38	ldr	d2, [x9, #0x10]
0000000000156e3c	ldr	d3, [x12, #0x10]
0000000000156e40	fsub	d2, d2, d3
0000000000156e44	fmul.2d	v3, v1, v0[0]
0000000000156e48	fmul	d9, d0, d2
0000000000156e4c	ldr	x9, [x0, #0x188]
0000000000156e50	lsr	x11, x10, #3
0000000000156e54	and	x11, x11, #0x1ffffffffffffff8
0000000000156e58	ldr	x12, [x9, x11]
0000000000156e5c	lsr	x11, x8, #3
0000000000156e60	and	x11, x11, #0x1ffffffffffffff8
0000000000156e64	mov	w13, #0x1
0000000000156e68	lsl	x13, x13, x8
0000000000156e6c	ldr	x9, [x9, x11]
0000000000156e70	and	x11, x9, x13
0000000000156e74	lsr	x9, x12, x10
0000000000156e78	tbz	w9, #0x0, 0x156e90
0000000000156e7c	cbnz	x11, 0x156fa4
0000000000156e80	ldr	x9, [x19, #0x128]
0000000000156e84	fneg.2d	v0, v3
0000000000156e88	fneg	d1, d9
0000000000156e8c	b	0x156f5c
0000000000156e90	ldr	x9, [x19, #0x128]
0000000000156e94	cbz	x11, 0x156ed0
0000000000156e98	str	d8, [sp, #0x10]
0000000000156e9c	stur	q3, [sp, #0x18]
0000000000156ea0	str	d9, [sp, #0x28]
0000000000156ea4	mov	w8, #0x18
0000000000156ea8	smaddl	x8, w10, w8, x9
0000000000156eac	ldp	x11, x12, [x8, #0x8]!
0000000000156eb0	cmp	x11, x12
0000000000156eb4	b.hs	0x156f18
0000000000156eb8	str	d8, [x11]
0000000000156ebc	stur	q3, [x11, #0x8]
0000000000156ec0	str	d9, [x11, #0x18]
0000000000156ec4	add	x9, x11, #0x20
0000000000156ec8	str	x9, [x8]
0000000000156ecc	b	0x156fa4
0000000000156ed0	fmov.2d	v0, #0.50000000
0000000000156ed4	fmul.2d	v0, v3, v0
0000000000156ed8	fmov	d1, #0.50000000
0000000000156edc	fmul	d1, d9, d1
0000000000156ee0	str	d8, [sp, #0x10]
0000000000156ee4	stur	q0, [sp, #0x18]
0000000000156ee8	str	d1, [sp, #0x28]
0000000000156eec	mov	w11, #0x18
0000000000156ef0	smaddl	x11, w10, w11, x9
0000000000156ef4	ldp	x12, x13, [x11, #0x8]!
0000000000156ef8	cmp	x12, x13
0000000000156efc	b.hs	0x156f2c
0000000000156f00	str	d8, [x12]
0000000000156f04	stur	q0, [x12, #0x8]
0000000000156f08	str	d1, [x12, #0x18]
0000000000156f0c	add	x10, x12, #0x20
0000000000156f10	str	x10, [x11]
0000000000156f14	b	0x156f4c
0000000000156f18	mov	w8, #0x18
0000000000156f1c	smaddl	x0, w10, w8, x9
0000000000156f20	add	x1, sp, #0x10
0000000000156f24	bl	__ZNSt3__16vectorINS_4pairId9ccPoint3DEENS_9allocatorIS3_EEE24__emplace_back_slow_pathIJS3_EEEvDpOT_
0000000000156f28	b	0x156fa4
0000000000156f2c	mov	w8, #0x18
0000000000156f30	smaddl	x0, w10, w8, x9
0000000000156f34	add	x1, sp, #0x10
0000000000156f38	str	q3, [sp]
0000000000156f3c	bl	__ZNSt3__16vectorINS_4pairId9ccPoint3DEENS_9allocatorIS3_EEE24__emplace_back_slow_pathIJNS1_IdN2cs15PointTemplate3DIdEEEEEEEvDpOT_
0000000000156f40	ldr	q3, [sp]
0000000000156f44	ldrsw	x8, [x20, #0x4]
0000000000156f48	ldr	x9, [x19, #0x128]
0000000000156f4c	fmov.2d	v0, #-0.50000000
0000000000156f50	fmul.2d	v0, v3, v0
0000000000156f54	fmov	d1, #-0.50000000
0000000000156f58	fmul	d1, d9, d1
0000000000156f5c	str	d8, [sp, #0x10]
0000000000156f60	stur	q0, [sp, #0x18]
0000000000156f64	str	d1, [sp, #0x28]
0000000000156f68	mov	w10, #0x18
0000000000156f6c	smaddl	x10, w8, w10, x9
0000000000156f70	ldp	x11, x12, [x10, #0x8]!
0000000000156f74	cmp	x11, x12
0000000000156f78	b.hs	0x156f94
0000000000156f7c	str	d8, [x11]
0000000000156f80	stur	q0, [x11, #0x8]
0000000000156f84	str	d1, [x11, #0x18]
0000000000156f88	add	x8, x11, #0x20
0000000000156f8c	str	x8, [x10]
0000000000156f90	b	0x156fa4
0000000000156f94	mov	w10, #0x18
0000000000156f98	smaddl	x0, w8, w10, x9
0000000000156f9c	add	x1, sp, #0x10
0000000000156fa0	bl	__ZNSt3__16vectorINS_4pairId9ccPoint3DEENS_9allocatorIS3_EEE24__emplace_back_slow_pathIJNS1_IdN2cs15PointTemplate3DIdEEEEEEEvDpOT_
0000000000156fa4	ldp	x29, x30, [sp, #0x50]
0000000000156fa8	ldp	x20, x19, [sp, #0x40]
0000000000156fac	ldp	d9, d8, [sp, #0x30]
0000000000156fb0	add	sp, sp, #0x60
0000000000156fb4	ret
```

### `SelfOrganizingSDG::Parameters::MakeTorsionInfo(SelfOrganizingSDG::AtomChain const&, double)`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters15MakeTorsionInfoERKNS_9AtomChainEd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：110 行

```asm
0000000000154b18	sub	sp, sp, #0xa0
0000000000154b1c	stp	d9, d8, [sp, #0x50]
0000000000154b20	stp	x24, x23, [sp, #0x60]
0000000000154b24	stp	x22, x21, [sp, #0x70]
0000000000154b28	stp	x20, x19, [sp, #0x80]
0000000000154b2c	stp	x29, x30, [sp, #0x90]
0000000000154b30	add	x29, sp, #0x90
0000000000154b34	mov	x20, x1
0000000000154b38	mov	x21, x0
0000000000154b3c	mov	x19, x8
0000000000154b40	stp	xzr, xzr, [sp, #0x28]
0000000000154b44	str	d0, [sp, #0x38]
0000000000154b48	ldr	x8, [x1]
0000000000154b4c	ldp	w9, w8, [x8]
0000000000154b50	add	x22, x0, #0xe0
0000000000154b54	cmp	w9, w8
0000000000154b58	csel	w10, w9, w8, lt
0000000000154b5c	csel	w8, w9, w8, gt
0000000000154b60	bfi	x10, x8, #32, #32
0000000000154b64	str	x10, [sp]
0000000000154b68	mov	x1, sp
0000000000154b6c	mov	x0, x22
0000000000154b70	bl	__ZNKSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
0000000000154b74	add	x24, x21, #0xe8
0000000000154b78	movi	d8, #0000000000000000
0000000000154b7c	movi	d0, #0000000000000000
0000000000154b80	cmp	x24, x0
0000000000154b84	b.eq	0x154b8c
0000000000154b88	ldr	d0, [x0, #0x28]
0000000000154b8c	str	d0, [sp, #0x10]
0000000000154b90	ldr	x8, [x20]
0000000000154b94	ldp	w9, w8, [x8, #0x4]
0000000000154b98	cmp	w9, w8
0000000000154b9c	csel	w10, w9, w8, lt
0000000000154ba0	csel	w8, w9, w8, gt
0000000000154ba4	bfi	x10, x8, #32, #32
0000000000154ba8	str	x10, [sp]
0000000000154bac	mov	x1, sp
0000000000154bb0	mov	x0, x22
0000000000154bb4	bl	__ZNKSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
0000000000154bb8	cmp	x24, x0
0000000000154bbc	b.eq	0x154bc4
0000000000154bc0	ldr	d8, [x0, #0x28]
0000000000154bc4	str	d8, [sp, #0x18]
0000000000154bc8	ldr	x8, [x20]
0000000000154bcc	ldp	w9, w8, [x8, #0x8]
0000000000154bd0	cmp	w9, w8
0000000000154bd4	csel	w10, w9, w8, lt
0000000000154bd8	csel	w8, w9, w8, gt
0000000000154bdc	bfi	x10, x8, #32, #32
0000000000154be0	str	x10, [sp]
0000000000154be4	mov	x23, sp
0000000000154be8	mov	x1, sp
0000000000154bec	mov	x0, x22
0000000000154bf0	bl	__ZNKSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
0000000000154bf4	cmp	x24, x0
0000000000154bf8	b.eq	0x154c04
0000000000154bfc	ldr	d0, [x0, #0x28]
0000000000154c00	b	0x154c08
0000000000154c04	movi	d0, #0000000000000000
0000000000154c08	str	d0, [sp, #0x20]
0000000000154c0c	add	x21, x21, #0xf8
0000000000154c10	ldr	x8, [x20]
0000000000154c14	ldr	w10, [x8]
0000000000154c18	ldp	w8, w9, [x8, #0x4]
0000000000154c1c	cmp	w10, w9
0000000000154c20	csel	w11, w10, w9, lt
0000000000154c24	csel	w9, w10, w9, gt
0000000000154c28	bfi	x11, x8, #32, #32
0000000000154c2c	str	x11, [sp]
0000000000154c30	str	w9, [sp, #0x8]
0000000000154c34	str	x23, [sp, #0x48]
0000000000154c38	adrp	x22, 2128 ; 0x9a4000
0000000000154c3c	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000154c40	mov	x1, sp
0000000000154c44	add	x3, sp, #0x48
0000000000154c48	add	x4, sp, #0x40
0000000000154c4c	mov	x0, x21
0000000000154c50	mov	x2, x22
0000000000154c54	bl	__ZNSt3__16__treeINS_12__value_typeINS_5tupleIJiiiEEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS2_IJOS3_EEENS2_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000154c58	ldr	d0, [x0, #0x30]
0000000000154c5c	str	d0, [sp, #0x28]
0000000000154c60	ldr	x8, [x20]
0000000000154c64	ldr	w10, [x8, #0x4]
0000000000154c68	ldp	w8, w9, [x8, #0x8]
0000000000154c6c	cmp	w10, w9
0000000000154c70	csel	w11, w10, w9, lt
0000000000154c74	csel	w9, w10, w9, gt
0000000000154c78	bfi	x11, x8, #32, #32
0000000000154c7c	str	x11, [sp]
0000000000154c80	str	w9, [sp, #0x8]
0000000000154c84	str	x23, [sp, #0x48]
0000000000154c88	mov	x1, sp
0000000000154c8c	add	x3, sp, #0x48
0000000000154c90	add	x4, sp, #0x40
0000000000154c94	mov	x0, x21
0000000000154c98	mov	x2, x22
0000000000154c9c	bl	__ZNSt3__16__treeINS_12__value_typeINS_5tupleIJiiiEEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS2_IJOS3_EEENS2_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000154ca0	ldr	d0, [x0, #0x30]
0000000000154ca4	str	d0, [sp, #0x30]
0000000000154ca8	add	x1, sp, #0x10
0000000000154cac	mov	x0, x19
0000000000154cb0	bl	__ZN17SelfOrganizingSDG19DistancesFromAnglesC2ERKNS0_9InputDataE
0000000000154cb4	ldp	x29, x30, [sp, #0x90]
0000000000154cb8	ldp	x20, x19, [sp, #0x80]
0000000000154cbc	ldp	x22, x21, [sp, #0x70]
0000000000154cc0	ldp	x24, x23, [sp, #0x60]
0000000000154cc4	ldp	d9, d8, [sp, #0x50]
0000000000154cc8	add	sp, sp, #0xa0
0000000000154ccc	ret
```

### `SelfOrganizingSDG::AlignBack(SelfOrganizingSDG::Parameters&) const`

- **符号原名**：`__ZNK17SelfOrganizingSDG9AlignBackERNS_10ParametersE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：103 行

```asm
000000000015a36c	sub	sp, sp, #0x170
000000000015a370	stp	d9, d8, [sp, #0x110]
000000000015a374	stp	x26, x25, [sp, #0x120]
000000000015a378	stp	x24, x23, [sp, #0x130]
000000000015a37c	stp	x22, x21, [sp, #0x140]
000000000015a380	stp	x20, x19, [sp, #0x150]
000000000015a384	stp	x29, x30, [sp, #0x160]
000000000015a388	add	x29, sp, #0x160
000000000015a38c	mov	x19, x1
000000000015a390	mov	x20, x0
000000000015a394	ldr	x0, [x1]
000000000015a398	ldr	x8, [x0]
000000000015a39c	ldr	x8, [x8, #0x130]
000000000015a3a0	blr	x8
000000000015a3a4	cmp	w0, #0x1
000000000015a3a8	b.lt	0x15a4e8
000000000015a3ac	mov	x22, x0
000000000015a3b0	add	x0, sp, #0x20
000000000015a3b4	bl	__ZN2cs7AlignerC1Ev
000000000015a3b8	mov	x21, #0x0
000000000015a3bc	mov	w25, #0x18
000000000015a3c0	fmov	d8, #1.00000000
000000000015a3c4	adrp	x8, 2051 ; 0x95d000
000000000015a3c8	ldr	d9, [x8, #0x390]
000000000015a3cc	mov	w24, w22
000000000015a3d0	ldr	x0, [x19]
000000000015a3d4	ldr	x8, [x0]
000000000015a3d8	ldr	x8, [x8, #0x190]
000000000015a3dc	mov	x1, x21
000000000015a3e0	blr	x8
000000000015a3e4	add	x22, x0, #0x18
000000000015a3e8	ldr	x8, [x20]
000000000015a3ec	madd	x23, x21, x25, x8
000000000015a3f0	add	x0, sp, #0x20
000000000015a3f4	fmov	d0, #1.00000000
000000000015a3f8	mov	x1, x22
000000000015a3fc	mov	x2, x23
000000000015a400	bl	__ZN2cs7Aligner7AddPairERKNS_15PointTemplate3DIdEES4_d
000000000015a404	ldr	x8, [x19, #0x188]
000000000015a408	lsr	x9, x21, #3
000000000015a40c	and	x9, x9, #0x1ffffffffffffff8
000000000015a410	ldr	x8, [x8, x9]
000000000015a414	lsr	x8, x8, x21
000000000015a418	tst	x8, #0x1
000000000015a41c	fcsel	d0, d8, d9, eq
000000000015a420	add	x0, sp, #0x20
000000000015a424	mov	x1, x22
000000000015a428	mov	x2, x23
000000000015a42c	bl	__ZN2cs7Aligner7AddPairERKNS_15PointTemplate3DIdEES4_d
000000000015a430	add	x21, x21, #0x1
000000000015a434	cmp	x21, x24
000000000015a438	b.ne	0x15a3d0
000000000015a43c	add	x0, sp, #0x20
000000000015a440	bl	__ZN2cs7Aligner16ComputeAlignmentEv
000000000015a444	add	x0, sp, #0x20
000000000015a448	bl	__ZNK2cs7Aligner12GetTransformEv
000000000015a44c	mov	x21, x0
000000000015a450	mov	x22, #0x0
000000000015a454	mov	w23, #0x10
000000000015a458	ldr	x0, [x19]
000000000015a45c	ldr	x8, [x0]
000000000015a460	ldr	x8, [x8, #0x190]
000000000015a464	mov	x1, x22
000000000015a468	blr	x8
000000000015a46c	ldur	q0, [x0, #0x18]
000000000015a470	str	q0, [sp]
000000000015a474	ldr	d0, [x0, #0x28]
000000000015a478	str	d0, [sp, #0x10]
000000000015a47c	mov	x1, sp
000000000015a480	mov	x0, x21
000000000015a484	bl	__ZNK2cs9Transform14TransformPointERNS_15PointTemplate3DIdEE
000000000015a488	ldr	x8, [x19, #0x188]
000000000015a48c	lsr	x9, x22, #3
000000000015a490	and	x9, x9, #0x1ffffffffffffff8
000000000015a494	ldr	x8, [x8, x9]
000000000015a498	lsr	x8, x8, x22
000000000015a49c	tbz	w8, #0x0, 0x15a4b4
000000000015a4a0	ldr	x8, [x20]
000000000015a4a4	ldr	d0, [x8, x23]
000000000015a4a8	fcmp	d0, #0.0
000000000015a4ac	b.ne	0x15a4b4
000000000015a4b0	str	xzr, [sp, #0x10]
000000000015a4b4	ldr	x0, [x19]
000000000015a4b8	ldr	x8, [x0]
000000000015a4bc	ldr	x8, [x8, #0x190]
000000000015a4c0	mov	x1, x22
000000000015a4c4	blr	x8
000000000015a4c8	ldr	q0, [sp]
000000000015a4cc	stur	q0, [x0, #0x18]
000000000015a4d0	ldr	d0, [sp, #0x10]
000000000015a4d4	str	d0, [x0, #0x28]
000000000015a4d8	add	x22, x22, #0x1
000000000015a4dc	add	x23, x23, #0x18
000000000015a4e0	cmp	x24, x22
000000000015a4e4	b.ne	0x15a458
000000000015a4e8	ldp	x29, x30, [sp, #0x160]
000000000015a4ec	ldp	x20, x19, [sp, #0x150]
000000000015a4f0	ldp	x22, x21, [sp, #0x140]
000000000015a4f4	ldp	x24, x23, [sp, #0x130]
000000000015a4f8	ldp	x26, x25, [sp, #0x120]
000000000015a4fc	ldp	d9, d8, [sp, #0x110]
000000000015a500	add	sp, sp, #0x170
000000000015a504	ret
```

### `SelfOrganizingSDG::Parameters::AddTorsionConstraintBounds(SelfOrganizingSDG::AtomChain const&)`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters26AddTorsionConstraintBoundsERKNS_9AtomChainE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
0000000000154eb0	sub	sp, sp, #0x150
0000000000154eb4	stp	x22, x21, [sp, #0x120]
0000000000154eb8	stp	x20, x19, [sp, #0x130]
0000000000154ebc	stp	x29, x30, [sp, #0x140]
0000000000154ec0	add	x29, sp, #0x140
0000000000154ec4	mov	x19, x1
0000000000154ec8	mov	x20, x0
0000000000154ecc	ldr	x8, [x1]
0000000000154ed0	ldr	w9, [x8]
0000000000154ed4	ldr	w8, [x8, #0xc]
0000000000154ed8	cmp	w9, w8
0000000000154edc	csel	w10, w9, w8, lt
0000000000154ee0	csel	w8, w9, w8, gt
0000000000154ee4	bfi	x10, x8, #32, #32
0000000000154ee8	stur	x10, [x29, #-0x28]
0000000000154eec	add	x8, sp, #0xa0
0000000000154ef0	movi	d0, #0000000000000000
0000000000154ef4	bl	__ZN17SelfOrganizingSDG10Parameters15MakeTorsionInfoERKNS_9AtomChainEd
0000000000154ef8	adrp	x8, 2057 ; 0x95d000
0000000000154efc	ldr	d0, [x8, #0x328]
0000000000154f00	add	x8, sp, #0x28
0000000000154f04	mov	x0, x20
0000000000154f08	mov	x1, x19
0000000000154f0c	bl	__ZN17SelfOrganizingSDG10Parameters15MakeTorsionInfoERKNS_9AtomChainEd
0000000000154f10	add	x21, x20, #0xe0
0000000000154f14	sub	x1, x29, #0x28
0000000000154f18	mov	x0, x21
0000000000154f1c	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
0000000000154f20	add	x8, x20, #0xe8
0000000000154f24	cmp	x8, x0
0000000000154f28	b.ne	0x155004
0000000000154f2c	ldr	d0, [sp, #0xb0]
0000000000154f30	ldr	d1, [sp, #0x38]
0000000000154f34	fadd	d0, d0, d1
0000000000154f38	fmov	d1, #0.50000000
0000000000154f3c	fmul	d0, d0, d1
0000000000154f40	ldur	x8, [x29, #-0x28]
0000000000154f44	str	x8, [sp]
0000000000154f48	str	d0, [sp, #0x8]
0000000000154f4c	mov	x1, sp
0000000000154f50	mov	x2, sp
0000000000154f54	mov	x0, x21
0000000000154f58	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS2_IS3_dEEEEENS2_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000154f5c	ldr	x9, [x19]
0000000000154f60	ldrsw	x8, [x9]
0000000000154f64	ldr	x10, [x20, #0x188]
0000000000154f68	lsr	x11, x8, #3
0000000000154f6c	and	x11, x11, #0x1ffffffffffffff8
0000000000154f70	ldr	x11, [x10, x11]
0000000000154f74	ldr	w9, [x9, #0xc]
0000000000154f78	lsr	x11, x11, x8
0000000000154f7c	tbz	w11, #0x0, 0x154f98
0000000000154f80	sxtw	x11, w9
0000000000154f84	lsr	x12, x11, #3
0000000000154f88	and	x12, x12, #0x1ffffffffffffff8
0000000000154f8c	ldr	x10, [x10, x12]
0000000000154f90	lsr	x10, x10, x11
0000000000154f94	tbnz	w10, #0x0, 0x155004
0000000000154f98	add	x20, x20, #0x140
0000000000154f9c	ldr	d0, [sp, #0xb0]
0000000000154fa0	ldur	x10, [x29, #-0x28]
0000000000154fa4	str	x10, [sp]
0000000000154fa8	stp	w8, w9, [sp, #0x8]
0000000000154fac	str	d0, [sp, #0x10]
0000000000154fb0	mov	x21, #0x4008000000000000
0000000000154fb4	str	x21, [sp, #0x18]
0000000000154fb8	mov	w8, #0x3
0000000000154fbc	str	w8, [sp, #0x20]
0000000000154fc0	mov	x1, sp
0000000000154fc4	mov	x0, x20
0000000000154fc8	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEN17SelfOrganizingSDG18DistanceConstraintEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE15__emplace_multiIJNS2_IS3_S5_EEEEENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEDpOT_
0000000000154fcc	ldr	x8, [x19]
0000000000154fd0	ldr	w9, [x8]
0000000000154fd4	ldr	w8, [x8, #0xc]
0000000000154fd8	ldr	d0, [sp, #0x38]
0000000000154fdc	ldur	x10, [x29, #-0x28]
0000000000154fe0	str	x10, [sp]
0000000000154fe4	stp	w9, w8, [sp, #0x8]
0000000000154fe8	str	d0, [sp, #0x10]
0000000000154fec	str	x21, [sp, #0x18]
0000000000154ff0	mov	w8, #0x4
0000000000154ff4	str	w8, [sp, #0x20]
0000000000154ff8	mov	x1, sp
0000000000154ffc	mov	x0, x20
0000000000155000	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEN17SelfOrganizingSDG18DistanceConstraintEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE15__emplace_multiIJNS2_IS3_S5_EEEEENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEDpOT_
0000000000155004	ldp	x29, x30, [sp, #0x140]
0000000000155008	ldp	x20, x19, [sp, #0x130]
000000000015500c	ldp	x22, x21, [sp, #0x120]
0000000000155010	add	sp, sp, #0x150
0000000000155014	ret
```

### `SelfOrganizingSDG::DoDistanceConstraint(SelfOrganizingSDG::Parameters&, SelfOrganizingSDG::DistanceConstraint const&) const`

- **符号原名**：`__ZNK17SelfOrganizingSDG20DoDistanceConstraintERNS_10ParametersERKNS_18DistanceConstraintE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
00000000001595a8	sub	sp, sp, #0x40
00000000001595ac	stp	x22, x21, [sp, #0x10]
00000000001595b0	stp	x20, x19, [sp, #0x20]
00000000001595b4	stp	x29, x30, [sp, #0x30]
00000000001595b8	add	x29, sp, #0x30
00000000001595bc	mov	x19, x2
00000000001595c0	mov	x20, x1
00000000001595c4	mov	x0, x1
00000000001595c8	mov	x1, x2
00000000001595cc	bl	__ZNK17SelfOrganizingSDG10Parameters12MeasureErrorERKNS_18DistanceConstraintE
00000000001595d0	fcmp	d0, #0.0
00000000001595d4	b.eq	0x1596fc
00000000001595d8	fmov	d1, d0
00000000001595dc	ldr	x10, [x20, #0x110]
00000000001595e0	mov	w11, #0x18
00000000001595e4	ldpsw	x8, x9, [x19]
00000000001595e8	smaddl	x22, w8, w11, x10
00000000001595ec	smaddl	x21, w9, w11, x10
00000000001595f0	ldp	d0, d2, [x21]
00000000001595f4	ldp	d3, d4, [x22]
00000000001595f8	fsub	d0, d0, d3
00000000001595fc	fsub	d2, d2, d4
0000000000159600	ldr	d3, [x21, #0x10]
0000000000159604	ldr	d4, [x22, #0x10]
0000000000159608	fsub	d3, d3, d4
000000000015960c	fmul	d2, d2, d2
0000000000159610	fmadd	d0, d0, d0, d2
0000000000159614	fmadd	d0, d3, d3, d0
0000000000159618	fsqrt	d0, d0
000000000015961c	adrp	x10, 2050 ; 0x95b000
0000000000159620	ldr	d2, [x10, #0xbb0]
0000000000159624	fcmp	d0, d2
0000000000159628	b.pl	0x159660
000000000015962c	add	x0, x20, #0xe0
0000000000159630	cmp	w8, w9
0000000000159634	csel	w10, w8, w9, lt
0000000000159638	csel	w8, w8, w9, gt
000000000015963c	bfi	x10, x8, #32, #32
0000000000159640	str	x10, [sp, #0x8]
0000000000159644	add	x1, sp, #0x8
0000000000159648	bl	__ZNKSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
000000000015964c	add	x8, x20, #0xe8
0000000000159650	cmp	x8, x0
0000000000159654	b.eq	0x15967c
0000000000159658	ldr	d0, [x0, #0x28]
000000000015965c	b	0x159680
0000000000159660	mov	x0, x20
0000000000159664	mov	x1, x19
0000000000159668	ldp	x29, x30, [sp, #0x30]
000000000015966c	ldp	x20, x19, [sp, #0x20]
0000000000159670	ldp	x22, x21, [sp, #0x10]
0000000000159674	add	sp, sp, #0x40
0000000000159678	b	__ZN17SelfOrganizingSDG10Parameters13RegisterErrorERKNS_18DistanceConstraintEdd
000000000015967c	movi	d0, #0000000000000000
0000000000159680	fmul	d0, d0, d0
0000000000159684	fmov	d1, #6.00000000
0000000000159688	fdiv	d0, d0, d1
000000000015968c	fsqrt	d0, d0
0000000000159690	ldrsw	x9, [x19]
0000000000159694	ldr	x8, [x20, #0x188]
0000000000159698	lsr	x10, x9, #3
000000000015969c	and	x10, x10, #0x1ffffffffffffff8
00000000001596a0	ldr	x10, [x8, x10]
00000000001596a4	lsr	x9, x10, x9
00000000001596a8	tbnz	w9, #0x0, 0x1596c8
00000000001596ac	dup.2d	v1, v0[0]
00000000001596b0	ldr	q2, [x22]
00000000001596b4	fadd.2d	v1, v1, v2
00000000001596b8	str	q1, [x22]
00000000001596bc	ldr	d1, [x22, #0x10]
00000000001596c0	fadd	d1, d0, d1
00000000001596c4	str	d1, [x22, #0x10]
00000000001596c8	ldrsw	x9, [x19, #0x4]
00000000001596cc	lsr	x10, x9, #3
00000000001596d0	and	x10, x10, #0x1ffffffffffffff8
00000000001596d4	ldr	x8, [x8, x10]
00000000001596d8	lsr	x8, x8, x9
00000000001596dc	tbnz	w8, #0x0, 0x1596fc
00000000001596e0	dup.2d	v1, v0[0]
00000000001596e4	ldr	q2, [x21]
00000000001596e8	fsub.2d	v1, v2, v1
00000000001596ec	str	q1, [x21]
00000000001596f0	ldr	d1, [x21, #0x10]
00000000001596f4	fsub	d0, d1, d0
00000000001596f8	str	d0, [x21, #0x10]
00000000001596fc	ldp	x29, x30, [sp, #0x30]
0000000000159700	ldp	x20, x19, [sp, #0x20]
0000000000159704	ldp	x22, x21, [sp, #0x10]
0000000000159708	add	sp, sp, #0x40
000000000015970c	ret
```

### `SelfOrganizingSDG::Parameters::PerceiveBondDistances()`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters21PerceiveBondDistancesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：87 行

```asm
0000000000155018	sub	sp, sp, #0xa0
000000000015501c	stp	d9, d8, [sp, #0x30]
0000000000155020	stp	x28, x27, [sp, #0x40]
0000000000155024	stp	x26, x25, [sp, #0x50]
0000000000155028	stp	x24, x23, [sp, #0x60]
000000000015502c	stp	x22, x21, [sp, #0x70]
0000000000155030	stp	x20, x19, [sp, #0x80]
0000000000155034	stp	x29, x30, [sp, #0x90]
0000000000155038	add	x29, sp, #0x90
000000000015503c	ldp	x26, x27, [x0, #0x80]
0000000000155040	cmp	x26, x27
0000000000155044	b.eq	0x155150
0000000000155048	mov	x19, x0
000000000015504c	add	x20, x0, #0x1b8
0000000000155050	add	x21, x0, #0xe0
0000000000155054	add	x28, x0, #0xe8
0000000000155058	add	x22, x0, #0x140
000000000015505c	ldr	x8, [x26]
0000000000155060	ldp	w23, w24, [x8]
0000000000155064	ldr	x0, [x19]
0000000000155068	ldr	x8, [x0]
000000000015506c	ldr	x8, [x8, #0x190]
0000000000155070	mov	x1, x23
0000000000155074	blr	x8
0000000000155078	mov	x25, x0
000000000015507c	ldr	x0, [x19]
0000000000155080	ldr	x8, [x0]
0000000000155084	ldr	x8, [x8, #0x190]
0000000000155088	mov	x1, x24
000000000015508c	blr	x8
0000000000155090	mov	x2, x0
0000000000155094	mov	x0, x20
0000000000155098	mov	x1, x25
000000000015509c	bl	__ZNK13csForceFields19UniversalForceField25GetHarmonicBondParametersERK6ccAtomS3_
00000000001550a0	fmov	d8, d0
00000000001550a4	cmp	w23, w24
00000000001550a8	csel	w8, w23, w24, lt
00000000001550ac	csel	w9, w23, w24, gt
00000000001550b0	bfi	x8, x9, #32, #32
00000000001550b4	str	x8, [sp, #0x28]
00000000001550b8	add	x1, sp, #0x28
00000000001550bc	mov	x0, x21
00000000001550c0	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
00000000001550c4	cmp	x28, x0
00000000001550c8	b.ne	0x155150
00000000001550cc	ldr	x8, [sp, #0x28]
00000000001550d0	sxtw	x25, w23
00000000001550d4	str	x8, [sp]
00000000001550d8	str	d8, [sp, #0x8]
00000000001550dc	mov	x1, sp
00000000001550e0	mov	x2, sp
00000000001550e4	mov	x0, x21
00000000001550e8	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS2_IS3_dEEEEENS2_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000001550ec	ldr	x8, [x19, #0x188]
00000000001550f0	lsr	x9, x25, #3
00000000001550f4	and	x9, x9, #0x1ffffffffffffff8
00000000001550f8	ldr	x9, [x8, x9]
00000000001550fc	lsr	x9, x9, x25
0000000000155100	tbz	w9, #0x0, 0x15511c
0000000000155104	sxtw	x9, w24
0000000000155108	lsr	x10, x9, #3
000000000015510c	and	x10, x10, #0x1ffffffffffffff8
0000000000155110	ldr	x8, [x8, x10]
0000000000155114	lsr	x8, x8, x9
0000000000155118	tbnz	w8, #0x0, 0x155144
000000000015511c	ldr	x8, [sp, #0x28]
0000000000155120	str	x8, [sp]
0000000000155124	stp	w23, w24, [sp, #0x8]
0000000000155128	str	d8, [sp, #0x10]
000000000015512c	mov	x8, #0x4010000000000000
0000000000155130	str	x8, [sp, #0x18]
0000000000155134	str	wzr, [sp, #0x20]
0000000000155138	mov	x1, sp
000000000015513c	mov	x0, x22
0000000000155140	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEN17SelfOrganizingSDG18DistanceConstraintEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE15__emplace_multiIJNS2_IS3_S5_EEEEENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEDpOT_
0000000000155144	add	x26, x26, #0x18
0000000000155148	cmp	x26, x27
000000000015514c	b.ne	0x15505c
0000000000155150	ldp	x29, x30, [sp, #0x90]
0000000000155154	ldp	x20, x19, [sp, #0x80]
0000000000155158	ldp	x22, x21, [sp, #0x70]
000000000015515c	ldp	x24, x23, [sp, #0x60]
0000000000155160	ldp	x26, x25, [sp, #0x50]
0000000000155164	ldp	x28, x27, [sp, #0x40]
0000000000155168	ldp	d9, d8, [sp, #0x30]
000000000015516c	add	sp, sp, #0xa0
0000000000155170	ret
```

### `SelfOrganizingSDG::Parameters::AddTorsionConstraint(SelfOrganizingSDG::AtomChain const&, double)`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters20AddTorsionConstraintERKNS_9AtomChainEd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：84 行

```asm
0000000000154ce4	sub	sp, sp, #0xd0
0000000000154ce8	stp	x22, x21, [sp, #0xa0]
0000000000154cec	stp	x20, x19, [sp, #0xb0]
0000000000154cf0	stp	x29, x30, [sp, #0xc0]
0000000000154cf4	add	x29, sp, #0xc0
0000000000154cf8	mov	x20, x1
0000000000154cfc	mov	x19, x0
0000000000154d00	add	x8, sp, #0x28
0000000000154d04	bl	__ZN17SelfOrganizingSDG10Parameters15MakeTorsionInfoERKNS_9AtomChainEd
0000000000154d08	ldr	x8, [x20]
0000000000154d0c	ldr	w9, [x8]
0000000000154d10	ldr	w8, [x8, #0xc]
0000000000154d14	cmp	w9, w8
0000000000154d18	csel	w21, w9, w8, lt
0000000000154d1c	csel	w8, w9, w8, gt
0000000000154d20	bfi	x21, x8, #32, #32
0000000000154d24	add	x0, x19, #0xe0
0000000000154d28	ldr	x8, [sp, #0x38]
0000000000154d2c	stp	x21, x8, [sp]
0000000000154d30	mov	x1, sp
0000000000154d34	mov	x2, sp
0000000000154d38	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS2_IS3_dEEEEENS2_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000154d3c	ldr	x11, [x20]
0000000000154d40	ldrsw	x9, [x11]
0000000000154d44	ldr	w8, [x11, #0xc]
0000000000154d48	sxtw	x10, w8
0000000000154d4c	ldr	x12, [x19, #0x188]
0000000000154d50	lsr	x13, x9, #6
0000000000154d54	mov	w14, #0x1
0000000000154d58	lsl	x14, x14, x9
0000000000154d5c	ldr	x15, [x12, x13, lsl #3]
0000000000154d60	tst	x15, x14
0000000000154d64	b.eq	0x154d7c
0000000000154d68	lsr	x15, x10, #3
0000000000154d6c	and	x15, x15, #0x1ffffffffffffff8
0000000000154d70	ldr	x12, [x12, x15]
0000000000154d74	lsr	x12, x12, x10
0000000000154d78	tbnz	w12, #0x0, 0x154e20
0000000000154d7c	ldr	x12, [x19, #0x38]
0000000000154d80	ldr	x13, [x12, x13, lsl #3]
0000000000154d84	tst	x13, x14
0000000000154d88	b.eq	0x154df4
0000000000154d8c	ldrsw	x13, [x11, #0x4]
0000000000154d90	lsr	x14, x13, #3
0000000000154d94	and	x14, x14, #0x1ffffffffffffff8
0000000000154d98	ldr	x14, [x12, x14]
0000000000154d9c	lsr	x13, x14, x13
0000000000154da0	tbz	w13, #0x0, 0x154df4
0000000000154da4	ldrsw	x11, [x11, #0x8]
0000000000154da8	lsr	x13, x11, #3
0000000000154dac	and	x13, x13, #0x1ffffffffffffff8
0000000000154db0	ldr	x13, [x12, x13]
0000000000154db4	lsr	x11, x13, x11
0000000000154db8	tbz	w11, #0x0, 0x154df4
0000000000154dbc	lsr	x11, x10, #3
0000000000154dc0	and	x11, x11, #0x1ffffffffffffff8
0000000000154dc4	ldr	x11, [x12, x11]
0000000000154dc8	lsr	x10, x11, x10
0000000000154dcc	tbz	w10, #0x0, 0x154df4
0000000000154dd0	ldr	d0, [sp, #0x38]
0000000000154dd4	add	x0, x19, #0x140
0000000000154dd8	str	x21, [sp]
0000000000154ddc	stp	w9, w8, [sp, #0x8]
0000000000154de0	str	d0, [sp, #0x10]
0000000000154de4	mov	x8, #0x4014000000000000
0000000000154de8	str	x8, [sp, #0x18]
0000000000154dec	mov	w8, #0x6
0000000000154df0	b	0x154e14
0000000000154df4	ldr	d0, [sp, #0x38]
0000000000154df8	add	x0, x19, #0x140
0000000000154dfc	str	x21, [sp]
0000000000154e00	stp	w9, w8, [sp, #0x8]
0000000000154e04	str	d0, [sp, #0x10]
0000000000154e08	mov	x8, #0x3ff0000000000000
0000000000154e0c	str	x8, [sp, #0x18]
0000000000154e10	mov	w8, #0x2
0000000000154e14	str	w8, [sp, #0x20]
0000000000154e18	mov	x1, sp
0000000000154e1c	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEN17SelfOrganizingSDG18DistanceConstraintEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE15__emplace_multiIJNS2_IS3_S5_EEEEENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEDpOT_
0000000000154e20	ldp	x29, x30, [sp, #0xc0]
0000000000154e24	ldp	x20, x19, [sp, #0xb0]
0000000000154e28	ldp	x22, x21, [sp, #0xa0]
0000000000154e2c	add	sp, sp, #0xd0
0000000000154e30	ret
```

### `SelfOrganizingSDG::Run(SelfOrganizingSDG::Parameters&, unsigned long)`

- **符号原名**：`__ZN17SelfOrganizingSDG3RunERNS_10ParametersEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
0000000000159a44	cbz	x2, 0x159b7c
0000000000159a48	stp	d9, d8, [sp, #-0x60]!
0000000000159a4c	stp	x26, x25, [sp, #0x10]
0000000000159a50	stp	x24, x23, [sp, #0x20]
0000000000159a54	stp	x22, x21, [sp, #0x30]
0000000000159a58	stp	x20, x19, [sp, #0x40]
0000000000159a5c	stp	x29, x30, [sp, #0x50]
0000000000159a60	add	x29, sp, #0x50
0000000000159a64	mov	x19, x2
0000000000159a68	mov	x20, x1
0000000000159a6c	mov	x22, #0x0
0000000000159a70	add	x21, x1, #0x128
0000000000159a74	add	x23, x1, #0x160
0000000000159a78	adrp	x8, 2052 ; 0x95d000
0000000000159a7c	ldr	d8, [x8, #0x380]
0000000000159a80	add	x24, x1, #0x148
0000000000159a84	mov	x0, x21
0000000000159a88	bl	__ZNSt3__16vectorINS0_INS_4pairId9ccPoint3DEENS_9allocatorIS3_EEEENS4_IS6_EEE7__clearB8ue170006Ev
0000000000159a8c	ldr	x0, [x20]
0000000000159a90	ldr	x8, [x0]
0000000000159a94	ldr	x8, [x8, #0x130]
0000000000159a98	blr	x8
0000000000159a9c	sxtw	x1, w0
0000000000159aa0	mov	x0, x21
0000000000159aa4	bl	__ZNSt3__16vectorINS0_INS_4pairId9ccPoint3DEENS_9allocatorIS3_EEEENS4_IS6_EEE6resizeEm
0000000000159aa8	ldr	x25, [x20, #0x158]
0000000000159aac	cmp	x25, x23
0000000000159ab0	b.eq	0x159af8
0000000000159ab4	add	x2, x25, #0x20
0000000000159ab8	mov	x1, x20
0000000000159abc	bl	__ZNK17SelfOrganizingSDG18DoChiralConstraintERNS_10ParametersERKNS_16ChiralConstraintE
0000000000159ac0	ldr	x9, [x25, #0x8]
0000000000159ac4	cbz	x9, 0x159ad8
0000000000159ac8	mov	x8, x9
0000000000159acc	ldr	x9, [x9]
0000000000159ad0	cbnz	x9, 0x159ac8
0000000000159ad4	b	0x159aec
0000000000159ad8	ldr	x8, [x25, #0x10]
0000000000159adc	ldr	x9, [x8]
0000000000159ae0	cmp	x9, x25
0000000000159ae4	mov	x25, x8
0000000000159ae8	b.ne	0x159ad8
0000000000159aec	mov	x25, x8
0000000000159af0	cmp	x8, x23
0000000000159af4	b.ne	0x159ab4
0000000000159af8	ldr	x25, [x20, #0x140]
0000000000159afc	cmp	x25, x24
0000000000159b00	b.eq	0x159b48
0000000000159b04	add	x2, x25, #0x28
0000000000159b08	mov	x1, x20
0000000000159b0c	bl	__ZNK17SelfOrganizingSDG20DoDistanceConstraintERNS_10ParametersERKNS_18DistanceConstraintE
0000000000159b10	ldr	x9, [x25, #0x8]
0000000000159b14	cbz	x9, 0x159b28
0000000000159b18	mov	x8, x9
0000000000159b1c	ldr	x9, [x9]
0000000000159b20	cbnz	x9, 0x159b18
0000000000159b24	b	0x159b3c
0000000000159b28	ldr	x8, [x25, #0x10]
0000000000159b2c	ldr	x9, [x8]
0000000000159b30	cmp	x9, x25
0000000000159b34	mov	x25, x8
0000000000159b38	b.ne	0x159b28
0000000000159b3c	mov	x25, x8
0000000000159b40	cmp	x8, x24
0000000000159b44	b.ne	0x159b04
0000000000159b48	mov	x0, x20
0000000000159b4c	bl	__ZN17SelfOrganizingSDG10Parameters11ApplyErrorsEv
0000000000159b50	add	x22, x22, #0x1
0000000000159b54	fcmp	d0, d8
0000000000159b58	ccmp	x22, x19, #0x4, pl
0000000000159b5c	b.ne	0x159a84
0000000000159b60	ldp	x29, x30, [sp, #0x50]
0000000000159b64	ldp	x20, x19, [sp, #0x40]
0000000000159b68	ldp	x22, x21, [sp, #0x30]
0000000000159b6c	ldp	x24, x23, [sp, #0x20]
0000000000159b70	ldp	x26, x25, [sp, #0x10]
0000000000159b74	ldp	d9, d8, [sp], #0x60
0000000000159b78	ret
0000000000159b7c	movi	d0, #0000000000000000
0000000000159b80	ret
```

### `SelfOrganizingSDG::Parameters::~Parameters()`

- **符号原名**：`__ZN17SelfOrganizingSDG10ParametersD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
000000000015af20	sub	sp, sp, #0x30
000000000015af24	stp	x20, x19, [sp, #0x10]
000000000015af28	stp	x29, x30, [sp, #0x20]
000000000015af2c	add	x29, sp, #0x20
000000000015af30	mov	x19, x0
000000000015af34	adrp	x8, 2150 ; 0x9c0000
000000000015af38	add	x8, x8, #0x408
000000000015af3c	add	x8, x8, #0x10
000000000015af40	str	x8, [x0, #0x1b8]
000000000015af44	add	x0, x0, #0x1c0
000000000015af48	ldr	x1, [x19, #0x1c8]
000000000015af4c	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000015af50	ldr	x0, [x19, #0x188]
000000000015af54	cbz	x0, 0x15af5c
000000000015af58	bl	0x889280 ; symbol stub for: __ZdlPv
000000000015af5c	add	x8, x19, #0x170
000000000015af60	str	x8, [sp, #0x8]
000000000015af64	add	x0, sp, #0x8
000000000015af68	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG12PlanarRegionENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000015af6c	add	x0, x19, #0x158
000000000015af70	ldr	x1, [x19, #0x160]
000000000015af74	bl	__ZNSt3__16__treeINS_12__value_typeIiN17SelfOrganizingSDG16ChiralConstraintEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000015af78	add	x0, x19, #0x140
000000000015af7c	ldr	x1, [x19, #0x148]
000000000015af80	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEN17SelfOrganizingSDG18DistanceConstraintEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000015af84	add	x8, x19, #0x128
000000000015af88	str	x8, [sp, #0x8]
000000000015af8c	add	x0, sp, #0x8
000000000015af90	bl	__ZNSt3__16vectorINS0_INS_4pairId9ccPoint3DEENS_9allocatorIS3_EEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000015af94	ldr	x0, [x19, #0x110]
000000000015af98	cbz	x0, 0x15afa4
000000000015af9c	str	x0, [x19, #0x118]
000000000015afa0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000015afa4	add	x0, x19, #0xf8
000000000015afa8	ldr	x1, [x19, #0x100]
000000000015afac	bl	__ZNSt3__16__treeINS_12__value_typeINS_5tupleIJiiiEEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000015afb0	add	x0, x19, #0xe0
000000000015afb4	ldr	x1, [x19, #0xe8]
000000000015afb8	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000015afbc	add	x0, x19, #0xc8
000000000015afc0	ldr	x1, [x19, #0xd0]
000000000015afc4	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000015afc8	add	x8, x19, #0xb0
000000000015afcc	str	x8, [sp, #0x8]
000000000015afd0	add	x0, sp, #0x8
000000000015afd4	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000015afd8	add	x8, x19, #0x98
000000000015afdc	str	x8, [sp, #0x8]
000000000015afe0	add	x0, sp, #0x8
000000000015afe4	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000015afe8	add	x8, x19, #0x80
000000000015afec	str	x8, [sp, #0x8]
000000000015aff0	add	x0, sp, #0x8
000000000015aff4	bl	__ZNSt3__16vectorIN17SelfOrganizingSDG9AtomChainENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000015aff8	ldr	x0, [x19, #0x68]
000000000015affc	cbz	x0, 0x15b008
000000000015b000	str	x0, [x19, #0x70]
000000000015b004	bl	0x889280 ; symbol stub for: __ZdlPv
000000000015b008	ldr	x0, [x19, #0x50]
000000000015b00c	cbz	x0, 0x15b014
000000000015b010	bl	0x889280 ; symbol stub for: __ZdlPv
000000000015b014	ldr	x0, [x19, #0x38]
000000000015b018	cbz	x0, 0x15b020
000000000015b01c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000015b020	ldr	x0, [x19, #0x20]
000000000015b024	cbz	x0, 0x15b02c
000000000015b028	bl	0x889280 ; symbol stub for: __ZdlPv
000000000015b02c	mov	x0, x19
000000000015b030	ldp	x29, x30, [sp, #0x20]
000000000015b034	ldp	x20, x19, [sp, #0x10]
000000000015b038	add	sp, sp, #0x30
000000000015b03c	ret
```

### `SelfOrganizingSDG::Parameters::ApplyErrors()`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters11ApplyErrorsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
0000000000156cc0	stp	d9, d8, [sp, #-0x30]!
0000000000156cc4	stp	x20, x19, [sp, #0x10]
0000000000156cc8	stp	x29, x30, [sp, #0x20]
0000000000156ccc	add	x29, sp, #0x20
0000000000156cd0	ldp	x8, x9, [x0, #0x128]
0000000000156cd4	cmp	x8, x9
0000000000156cd8	b.eq	0x156dc8
0000000000156cdc	mov	x19, x0
0000000000156ce0	mov	x10, #0x0
0000000000156ce4	movi	d8, #0000000000000000
0000000000156ce8	mov	w11, #0x18
0000000000156cec	ldp	x12, x13, [x8]
0000000000156cf0	cmp	x12, x13
0000000000156cf4	b.eq	0x156d80
0000000000156cf8	movi	d0, #0000000000000000
0000000000156cfc	movi	d1, #0000000000000000
0000000000156d00	movi	d2, #0000000000000000
0000000000156d04	movi	d3, #0000000000000000
0000000000156d08	ldp	d4, d5, [x12]
0000000000156d0c	fmul	d5, d4, d5
0000000000156d10	ldp	d6, d7, [x12, #0x10]
0000000000156d14	fmul	d6, d4, d6
0000000000156d18	fmul	d7, d4, d7
0000000000156d1c	fadd	d1, d1, d5
0000000000156d20	fadd	d2, d2, d6
0000000000156d24	fadd	d3, d3, d7
0000000000156d28	fadd	d0, d0, d4
0000000000156d2c	add	x12, x12, #0x20
0000000000156d30	cmp	x12, x13
0000000000156d34	b.ne	0x156d08
0000000000156d38	fcmp	d0, #0.0
0000000000156d3c	b.le	0x156d80
0000000000156d40	fdiv	d1, d1, d0
0000000000156d44	fdiv	d2, d2, d0
0000000000156d48	fdiv	d0, d3, d0
0000000000156d4c	fmul	d3, d2, d2
0000000000156d50	fmadd	d3, d1, d1, d3
0000000000156d54	fmadd	d3, d0, d0, d3
0000000000156d58	fadd	d8, d8, d3
0000000000156d5c	ldr	x12, [x19, #0x110]
0000000000156d60	madd	x12, x10, x11, x12
0000000000156d64	ldp	d3, d4, [x12]
0000000000156d68	fadd	d1, d1, d3
0000000000156d6c	fadd	d2, d2, d4
0000000000156d70	stp	d1, d2, [x12]
0000000000156d74	ldr	d1, [x12, #0x10]
0000000000156d78	fadd	d0, d0, d1
0000000000156d7c	str	d0, [x12, #0x10]
0000000000156d80	add	x10, x10, #0x1
0000000000156d84	add	x8, x8, #0x18
0000000000156d88	cmp	x8, x9
0000000000156d8c	b.ne	0x156cec
0000000000156d90	ldr	x0, [x19]
0000000000156d94	ldr	x8, [x0]
0000000000156d98	ldr	x8, [x8, #0x130]
0000000000156d9c	blr	x8
0000000000156da0	cmp	w0, #0x1
0000000000156da4	b.le	0x156dc0
0000000000156da8	ldr	x0, [x19]
0000000000156dac	ldr	x8, [x0]
0000000000156db0	ldr	x8, [x8, #0x130]
0000000000156db4	blr	x8
0000000000156db8	scvtf	d0, w0
0000000000156dbc	fdiv	d8, d8, d0
0000000000156dc0	fsqrt	d0, d8
0000000000156dc4	b	0x156dcc
0000000000156dc8	movi	d0, #0000000000000000
0000000000156dcc	ldp	x29, x30, [sp, #0x20]
0000000000156dd0	ldp	x20, x19, [sp, #0x10]
0000000000156dd4	ldp	d9, d8, [sp], #0x30
0000000000156dd8	ret
```

### `SelfOrganizingSDG::AtomChain::Add(int)`

- **符号原名**：`__ZN17SelfOrganizingSDG9AtomChain3AddEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
0000000000157368	stp	x22, x21, [sp, #-0x30]!
000000000015736c	stp	x20, x19, [sp, #0x10]
0000000000157370	stp	x29, x30, [sp, #0x20]
0000000000157374	add	x29, sp, #0x20
0000000000157378	mov	x20, x1
000000000015737c	mov	x19, x0
0000000000157380	mov	x8, x0
0000000000157384	ldr	x10, [x8, #0x10]!
0000000000157388	ldur	x9, [x8, #-0x8]
000000000015738c	cmp	x9, x10
0000000000157390	b.hs	0x1573a0
0000000000157394	str	w20, [x9], #0x4
0000000000157398	str	x9, [x19, #0x8]
000000000015739c	b	0x157434
00000000001573a0	ldr	x0, [x19]
00000000001573a4	sub	x11, x9, x0
00000000001573a8	asr	x21, x11, #2
00000000001573ac	add	x11, x21, #0x1
00000000001573b0	lsr	x12, x11, #62
00000000001573b4	cbnz	x12, 0x157444
00000000001573b8	mov	x12, #0x7ffffffffffffffc
00000000001573bc	sub	x10, x10, x0
00000000001573c0	asr	x13, x10, #1
00000000001573c4	cmp	x13, x11
00000000001573c8	csel	x11, x13, x11, hi
00000000001573cc	cmp	x10, x12
00000000001573d0	mov	x10, #0x3fffffffffffffff
00000000001573d4	csel	x1, x11, x10, lo
00000000001573d8	cbz	x1, 0x1573f0
00000000001573dc	mov	x0, x8
00000000001573e0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000001573e4	mov	x8, x0
00000000001573e8	ldp	x0, x9, [x19]
00000000001573ec	b	0x1573f4
00000000001573f0	mov	x8, #0x0
00000000001573f4	add	x10, x8, x21, lsl #2
00000000001573f8	add	x8, x8, x1, lsl #2
00000000001573fc	mov	x11, x10
0000000000157400	str	w20, [x11], #0x4
0000000000157404	cmp	x9, x0
0000000000157408	b.eq	0x157418
000000000015740c	ldr	w12, [x9, #-0x4]!
0000000000157410	str	w12, [x10, #-0x4]!
0000000000157414	b	0x157404
0000000000157418	stp	x10, x11, [x19]
000000000015741c	str	x8, [x19, #0x10]
0000000000157420	cbz	x0, 0x157434
0000000000157424	ldp	x29, x30, [sp, #0x20]
0000000000157428	ldp	x20, x19, [sp, #0x10]
000000000015742c	ldp	x22, x21, [sp], #0x30
0000000000157430	b	0x889280 ; symbol stub for: __ZdlPv
0000000000157434	ldp	x29, x30, [sp, #0x20]
0000000000157438	ldp	x20, x19, [sp, #0x10]
000000000015743c	ldp	x22, x21, [sp], #0x30
0000000000157440	ret
0000000000157444	mov	x0, x19
0000000000157448	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `SelfOrganizingSDG::PlanarRegion::AddPoint(int)`

- **符号原名**：`__ZN17SelfOrganizingSDG12PlanarRegion8AddPointEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
000000000015a5ac	stp	x22, x21, [sp, #-0x30]!
000000000015a5b0	stp	x20, x19, [sp, #0x10]
000000000015a5b4	stp	x29, x30, [sp, #0x20]
000000000015a5b8	add	x29, sp, #0x20
000000000015a5bc	mov	x20, x1
000000000015a5c0	mov	x19, x0
000000000015a5c4	mov	x8, x0
000000000015a5c8	ldr	x10, [x8, #0x10]!
000000000015a5cc	ldur	x9, [x8, #-0x8]
000000000015a5d0	cmp	x9, x10
000000000015a5d4	b.hs	0x15a5e4
000000000015a5d8	str	w20, [x9], #0x4
000000000015a5dc	str	x9, [x19, #0x8]
000000000015a5e0	b	0x15a678
000000000015a5e4	ldr	x0, [x19]
000000000015a5e8	sub	x11, x9, x0
000000000015a5ec	asr	x21, x11, #2
000000000015a5f0	add	x11, x21, #0x1
000000000015a5f4	lsr	x12, x11, #62
000000000015a5f8	cbnz	x12, 0x15a688
000000000015a5fc	mov	x12, #0x7ffffffffffffffc
000000000015a600	sub	x10, x10, x0
000000000015a604	asr	x13, x10, #1
000000000015a608	cmp	x13, x11
000000000015a60c	csel	x11, x13, x11, hi
000000000015a610	cmp	x10, x12
000000000015a614	mov	x10, #0x3fffffffffffffff
000000000015a618	csel	x1, x11, x10, lo
000000000015a61c	cbz	x1, 0x15a634
000000000015a620	mov	x0, x8
000000000015a624	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000015a628	mov	x8, x0
000000000015a62c	ldp	x0, x9, [x19]
000000000015a630	b	0x15a638
000000000015a634	mov	x8, #0x0
000000000015a638	add	x10, x8, x21, lsl #2
000000000015a63c	add	x8, x8, x1, lsl #2
000000000015a640	mov	x11, x10
000000000015a644	str	w20, [x11], #0x4
000000000015a648	cmp	x9, x0
000000000015a64c	b.eq	0x15a65c
000000000015a650	ldr	w12, [x9, #-0x4]!
000000000015a654	str	w12, [x10, #-0x4]!
000000000015a658	b	0x15a648
000000000015a65c	stp	x10, x11, [x19]
000000000015a660	str	x8, [x19, #0x10]
000000000015a664	cbz	x0, 0x15a678
000000000015a668	ldp	x29, x30, [sp, #0x20]
000000000015a66c	ldp	x20, x19, [sp, #0x10]
000000000015a670	ldp	x22, x21, [sp], #0x30
000000000015a674	b	0x889280 ; symbol stub for: __ZdlPv
000000000015a678	ldp	x29, x30, [sp, #0x20]
000000000015a67c	ldp	x20, x19, [sp, #0x10]
000000000015a680	ldp	x22, x21, [sp], #0x30
000000000015a684	ret
000000000015a688	mov	x0, x19
000000000015a68c	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `SelfOrganizingSDG::RestoreCenterAndScale(ccMolecule&) const`

- **符号原名**：`__ZNK17SelfOrganizingSDG21RestoreCenterAndScaleER10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
0000000000158d0c	stp	x22, x21, [sp, #-0x30]!
0000000000158d10	stp	x20, x19, [sp, #0x10]
0000000000158d14	stp	x29, x30, [sp, #0x20]
0000000000158d18	add	x29, sp, #0x20
0000000000158d1c	mov	x19, x1
0000000000158d20	mov	x20, x0
0000000000158d24	ldrb	w8, [x0, #0x98]
0000000000158d28	cbz	w8, 0x158d70
0000000000158d2c	mov	x0, x19
0000000000158d30	bl	__ZN10ccMolecule14CenterAtOriginEv
0000000000158d34	add	x8, x20, #0xa0
0000000000158d38	ldr	w9, [x20, #0xf0]
0000000000158d3c	cmn	w9, #0x1
0000000000158d40	csel	x1, xzr, x8, eq
0000000000158d44	ldr	x8, [x19]
0000000000158d48	ldr	x8, [x8, #0xb8]
0000000000158d4c	mov	x0, x19
0000000000158d50	mov	w2, #0x1
0000000000158d54	blr	x8
0000000000158d58	ldr	d1, [x20, #0x90]
0000000000158d5c	ldr	x8, [x19]
0000000000158d60	ldr	x8, [x8, #0xa8]
0000000000158d64	fdiv	d0, d1, d0
0000000000158d68	mov	x0, x19
0000000000158d6c	blr	x8
0000000000158d70	ldr	x8, [x19]
0000000000158d74	ldr	x8, [x8, #0x130]
0000000000158d78	mov	x0, x19
0000000000158d7c	blr	x8
0000000000158d80	cmp	w0, #0x1
0000000000158d84	b.lt	0x158ddc
0000000000158d88	mov	w21, #0x0
0000000000158d8c	ldr	x8, [x19]
0000000000158d90	ldr	x8, [x8, #0x190]
0000000000158d94	mov	x0, x19
0000000000158d98	mov	x1, x21
0000000000158d9c	blr	x8
0000000000158da0	ldr	d0, [x0, #0x28]
0000000000158da4	ldr	d1, [x20, #0x88]
0000000000158da8	fadd	d0, d0, d1
0000000000158dac	ldur	q1, [x0, #0x18]
0000000000158db0	ldur	q2, [x20, #0x78]
0000000000158db4	fadd.2d	v1, v1, v2
0000000000158db8	stur	q1, [x0, #0x18]
0000000000158dbc	str	d0, [x0, #0x28]
0000000000158dc0	add	w21, w21, #0x1
0000000000158dc4	ldr	x8, [x19]
0000000000158dc8	ldr	x8, [x8, #0x130]
0000000000158dcc	mov	x0, x19
0000000000158dd0	blr	x8
0000000000158dd4	cmp	w21, w0
0000000000158dd8	b.lt	0x158d8c
0000000000158ddc	ldp	x29, x30, [sp, #0x20]
0000000000158de0	ldp	x20, x19, [sp, #0x10]
0000000000158de4	ldp	x22, x21, [sp], #0x30
0000000000158de8	ret
```

### `SelfOrganizingSDG::ApplyNewCoordinates(SelfOrganizingSDG::Parameters&) const`

- **符号原名**：`__ZNK17SelfOrganizingSDG19ApplyNewCoordinatesERNS_10ParametersE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
000000000015a2b8	stp	x22, x21, [sp, #-0x30]!
000000000015a2bc	stp	x20, x19, [sp, #0x10]
000000000015a2c0	stp	x29, x30, [sp, #0x20]
000000000015a2c4	add	x29, sp, #0x20
000000000015a2c8	mov	x19, x1
000000000015a2cc	mov	x21, x0
000000000015a2d0	ldr	x1, [x1]
000000000015a2d4	bl	__ZNK17SelfOrganizingSDG21RestoreCenterAndScaleER10ccMolecule
000000000015a2d8	ldr	x0, [x19]
000000000015a2dc	ldr	x8, [x0]
000000000015a2e0	ldr	x8, [x8, #0x138]
000000000015a2e4	blr	x8
000000000015a2e8	cmp	w0, #0x1
000000000015a2ec	b.lt	0x15a358
000000000015a2f0	mov	w20, #0x0
000000000015a2f4	add	x21, x21, #0xa0
000000000015a2f8	mov	x0, x21
000000000015a2fc	mov	x1, x20
000000000015a300	bl	__ZNK5ccSet5IsMemEi
000000000015a304	tbnz	w0, #0x0, 0x15a33c
000000000015a308	ldr	x0, [x19]
000000000015a30c	ldr	x8, [x0]
000000000015a310	ldr	x8, [x8, #0x1a0]
000000000015a314	mov	x1, x20
000000000015a318	blr	x8
000000000015a31c	ldr	w8, [x0, #0x20]
000000000015a320	sub	w9, w8, #0x1
000000000015a324	cmp	w9, #0x7
000000000015a328	ccmp	w8, #0x9, #0x4, hs
000000000015a32c	b.ne	0x15a33c
000000000015a330	mov	w1, #0x0
000000000015a334	mov	w2, #-0x1
000000000015a338	bl	__ZN6ccBond10SetGStereoE13ccGStereoCodei
000000000015a33c	add	w20, w20, #0x1
000000000015a340	ldr	x0, [x19]
000000000015a344	ldr	x8, [x0]
000000000015a348	ldr	x8, [x8, #0x138]
000000000015a34c	blr	x8
000000000015a350	cmp	w20, w0
000000000015a354	b.lt	0x15a2f8
000000000015a358	ldr	x0, [x19]
000000000015a35c	ldp	x29, x30, [sp, #0x20]
000000000015a360	ldp	x20, x19, [sp, #0x10]
000000000015a364	ldp	x22, x21, [sp], #0x30
000000000015a368	b	__ZN10ccMolecule14OnChangeCoordsEv
```

### `SelfOrganizingSDG::Parameters::CollectPoints()`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters13CollectPointsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000001534d4	stp	x22, x21, [sp, #-0x30]!
00000000001534d8	stp	x20, x19, [sp, #0x10]
00000000001534dc	stp	x29, x30, [sp, #0x20]
00000000001534e0	add	x29, sp, #0x20
00000000001534e4	mov	x19, x0
00000000001534e8	add	x20, x0, #0x110
00000000001534ec	ldr	x0, [x0]
00000000001534f0	ldr	x8, [x0]
00000000001534f4	ldr	x8, [x8, #0x130]
00000000001534f8	blr	x8
00000000001534fc	sxtw	x1, w0
0000000000153500	mov	x0, x20
0000000000153504	bl	__ZNSt3__16vectorI9ccPoint3DNS_9allocatorIS1_EEE6resizeEm
0000000000153508	ldr	x0, [x19]
000000000015350c	ldr	x8, [x0]
0000000000153510	ldr	x8, [x8, #0x130]
0000000000153514	blr	x8
0000000000153518	cmp	w0, #0x1
000000000015351c	b.lt	0x153574
0000000000153520	mov	x21, #0x0
0000000000153524	mov	x20, #0x0
0000000000153528	ldr	x0, [x19]
000000000015352c	ldr	x8, [x0]
0000000000153530	ldr	x8, [x8, #0x190]
0000000000153534	mov	x1, x20
0000000000153538	blr	x8
000000000015353c	ldr	x8, [x19, #0x110]
0000000000153540	add	x8, x8, x21
0000000000153544	ldur	q0, [x0, #0x18]
0000000000153548	str	q0, [x8]
000000000015354c	ldr	d0, [x0, #0x28]
0000000000153550	str	d0, [x8, #0x10]
0000000000153554	add	x20, x20, #0x1
0000000000153558	ldr	x0, [x19]
000000000015355c	ldr	x8, [x0]
0000000000153560	ldr	x8, [x8, #0x130]
0000000000153564	blr	x8
0000000000153568	add	x21, x21, #0x18
000000000015356c	cmp	x20, w0, sxtw
0000000000153570	b.lt	0x153528
0000000000153574	ldp	x29, x30, [sp, #0x20]
0000000000153578	ldp	x20, x19, [sp, #0x10]
000000000015357c	ldp	x22, x21, [sp], #0x30
0000000000153580	ret
```

### `SelfOrganizingSDG::ChiralConstraint::GetNormal(std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>> const&) const`

- **符号原名**：`__ZNK17SelfOrganizingSDG16ChiralConstraint9GetNormalERKNSt3__16vectorI9ccPoint3DNS1_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
000000000015a690	ldr	x9, [x1]
000000000015a694	mov	w10, #0x18
000000000015a698	ldpsw	x11, x12, [x0, #0x4]
000000000015a69c	smaddl	x11, w11, w10, x9
000000000015a6a0	smaddl	x12, w12, w10, x9
000000000015a6a4	ldp	d0, d1, [x11]
000000000015a6a8	ldp	d2, d3, [x12]
000000000015a6ac	fsub	d4, d0, d2
000000000015a6b0	fsub	d5, d1, d3
000000000015a6b4	ldr	d0, [x11, #0x10]
000000000015a6b8	ldr	d1, [x12, #0x10]
000000000015a6bc	fsub	d6, d0, d1
000000000015a6c0	ldrsw	x11, [x0, #0xc]
000000000015a6c4	smaddl	x9, w11, w10, x9
000000000015a6c8	ldp	d0, d7, [x9]
000000000015a6cc	fsub	d2, d0, d2
000000000015a6d0	fsub	d3, d7, d3
000000000015a6d4	ldr	d0, [x9, #0x10]
000000000015a6d8	fsub	d1, d0, d1
000000000015a6dc	fneg	d0, d6
000000000015a6e0	fmul	d0, d3, d0
000000000015a6e4	fmadd	d0, d5, d1, d0
000000000015a6e8	fneg	d7, d4
000000000015a6ec	fmul	d1, d1, d7
000000000015a6f0	fmadd	d1, d6, d2, d1
000000000015a6f4	fneg	d5, d5
000000000015a6f8	fmul	d2, d2, d5
000000000015a6fc	fmadd	d2, d4, d3, d2
000000000015a700	stp	d0, d1, [x8]
000000000015a704	str	d2, [x8, #0x10]
000000000015a708	fmul	d3, d1, d1
000000000015a70c	fmadd	d3, d0, d0, d3
000000000015a710	fmadd	d3, d2, d2, d3
000000000015a714	fsqrt	d3, d3
000000000015a718	adrp	x9, 2048 ; 0x95a000
000000000015a71c	ldr	d4, [x9, #0x688]
000000000015a720	fcmp	d3, d4
000000000015a724	b.le	0x15a73c
000000000015a728	fdiv	d0, d0, d3
000000000015a72c	fdiv	d1, d1, d3
000000000015a730	stp	d0, d1, [x8]
000000000015a734	fdiv	d0, d2, d3
000000000015a738	str	d0, [x8, #0x10]
000000000015a73c	ret
```

### `SelfOrganizingSDG::AtomChain* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<SelfOrganizingSDG::AtomChain>, SelfOrganizingSDG::AtomChain*, SelfOrganizingSDG::AtomChain*, SelfOrganizingSDG::AtomChain*>(std::__1::allocator<SelfOrganizingSDG::AtomChain>&, SelfOrganizingSDG::AtomChain*, SelfOrganizingSDG::AtomChain*, SelfOrganizingSDG::AtomChain*)`

- **符号原名**：`__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorIN17SelfOrganizingSDG9AtomChainEEEPS3_S5_S5_EET2_RT_T0_T1_S6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
000000000015c0dc	sub	sp, sp, #0x60
000000000015c0e0	stp	x22, x21, [sp, #0x30]
000000000015c0e4	stp	x20, x19, [sp, #0x40]
000000000015c0e8	stp	x29, x30, [sp, #0x50]
000000000015c0ec	add	x29, sp, #0x50
000000000015c0f0	mov	x19, x3
000000000015c0f4	stp	x3, x3, [sp, #0x20]
000000000015c0f8	add	x8, sp, #0x20
000000000015c0fc	stp	x0, x8, [sp]
000000000015c100	add	x8, sp, #0x28
000000000015c104	str	x8, [sp, #0x10]
000000000015c108	strb	wzr, [sp, #0x18]
000000000015c10c	cmp	x1, x2
000000000015c110	b.eq	0x15c150
000000000015c114	mov	x20, x2
000000000015c118	mov	x21, x1
000000000015c11c	stp	xzr, xzr, [x19, #0x8]
000000000015c120	str	xzr, [x19]
000000000015c124	ldp	x1, x2, [x21]
000000000015c128	sub	x8, x2, x1
000000000015c12c	asr	x3, x8, #2
000000000015c130	mov	x0, x19
000000000015c134	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000015c138	ldr	x8, [sp, #0x28]
000000000015c13c	add	x19, x8, #0x18
000000000015c140	str	x19, [sp, #0x28]
000000000015c144	add	x21, x21, #0x18
000000000015c148	cmp	x21, x20
000000000015c14c	b.ne	0x15c11c
000000000015c150	mov	w8, #0x1
000000000015c154	strb	w8, [sp, #0x18]
000000000015c158	mov	x0, sp
000000000015c15c	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN17SelfOrganizingSDG9AtomChainEEEPS4_EEED2B8ue170006Ev
000000000015c160	mov	x0, x19
000000000015c164	ldp	x29, x30, [sp, #0x50]
000000000015c168	ldp	x20, x19, [sp, #0x40]
000000000015c16c	ldp	x22, x21, [sp, #0x30]
000000000015c170	add	sp, sp, #0x60
000000000015c174	ret
000000000015c178	mov	x19, x0
000000000015c17c	mov	x0, sp
000000000015c180	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN17SelfOrganizingSDG9AtomChainEEEPS4_EEED2B8ue170006Ev
000000000015c184	mov	x0, x19
000000000015c188	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SelfOrganizingSDG::Parameters::MeasureError(SelfOrganizingSDG::DistanceConstraint const&) const`

- **符号原名**：`__ZNK17SelfOrganizingSDG10Parameters12MeasureErrorERKNS_18DistanceConstraintE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
0000000000157044	ldr	d1, [x1, #0x8]
0000000000157048	ldr	w8, [x1, #0x18]
000000000015704c	cmp	w8, #0x5
0000000000157050	b.ne	0x15705c
0000000000157054	ldr	d0, [x0, #0x1a0]
0000000000157058	fmul	d1, d1, d0
000000000015705c	ldr	x9, [x0, #0x110]
0000000000157060	mov	w10, #0x18
0000000000157064	ldpsw	x11, x12, [x1]
0000000000157068	smaddl	x11, w11, w10, x9
000000000015706c	smaddl	x9, w12, w10, x9
0000000000157070	ldp	d0, d2, [x9]
0000000000157074	ldp	d3, d4, [x11]
0000000000157078	fsub	d0, d0, d3
000000000015707c	fsub	d2, d2, d4
0000000000157080	ldr	d3, [x9, #0x10]
0000000000157084	ldr	d4, [x11, #0x10]
0000000000157088	fsub	d3, d3, d4
000000000015708c	fmul	d2, d2, d2
0000000000157090	fmadd	d0, d0, d0, d2
0000000000157094	fmadd	d0, d3, d3, d0
0000000000157098	fsqrt	d2, d0
000000000015709c	fabd	d3, d1, d2
00000000001570a0	movi	d0, #0000000000000000
00000000001570a4	adrp	x9, 2052 ; 0x95b000
00000000001570a8	ldr	d4, [x9, #0xbb0]
00000000001570ac	fcmp	d3, d4
00000000001570b0	b.mi	0x1570d8
00000000001570b4	cmp	w8, #0x5
00000000001570b8	b.eq	0x1570cc
00000000001570bc	cmp	w8, #0x4
00000000001570c0	b.eq	0x1570dc
00000000001570c4	cmp	w8, #0x3
00000000001570c8	b.ne	0x1570d4
00000000001570cc	fcmp	d2, d1
00000000001570d0	b.ge	0x1570d8
00000000001570d4	fsub	d0, d1, d2
00000000001570d8	ret
00000000001570dc	fcmp	d2, d1
00000000001570e0	b.hi	0x1570d4
00000000001570e4	b	0x1570d8
```

### `SelfOrganizingSDG::PrepareForMinimization(SelfOrganizingSDG::Parameters&) const`

- **符号原名**：`__ZNK17SelfOrganizingSDG22PrepareForMinimizationERNS_10ParametersE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
000000000015a178	stp	x22, x21, [sp, #-0x30]!
000000000015a17c	stp	x20, x19, [sp, #0x10]
000000000015a180	stp	x29, x30, [sp, #0x20]
000000000015a184	add	x29, sp, #0x20
000000000015a188	mov	x19, x1
000000000015a18c	mov	x0, x1
000000000015a190	bl	__ZN17SelfOrganizingSDG10Parameters12CenterPointsEv
000000000015a194	ldr	x0, [x19]
000000000015a198	ldr	x8, [x0]
000000000015a19c	ldr	x8, [x8, #0x130]
000000000015a1a0	blr	x8
000000000015a1a4	cmp	w0, #0x1
000000000015a1a8	b.lt	0x15a200
000000000015a1ac	mov	x21, #0x0
000000000015a1b0	mov	x20, #0x0
000000000015a1b4	ldr	x0, [x19]
000000000015a1b8	ldr	x8, [x0]
000000000015a1bc	ldr	x8, [x8, #0x190]
000000000015a1c0	mov	x1, x20
000000000015a1c4	blr	x8
000000000015a1c8	ldr	x8, [x19, #0x110]
000000000015a1cc	add	x8, x8, x21
000000000015a1d0	ldr	q0, [x8]
000000000015a1d4	stur	q0, [x0, #0x18]
000000000015a1d8	ldr	d0, [x8, #0x10]
000000000015a1dc	str	d0, [x0, #0x28]
000000000015a1e0	add	x20, x20, #0x1
000000000015a1e4	ldr	x0, [x19]
000000000015a1e8	ldr	x8, [x0]
000000000015a1ec	ldr	x8, [x8, #0x130]
000000000015a1f0	blr	x8
000000000015a1f4	add	x21, x21, #0x18
000000000015a1f8	cmp	x20, w0, sxtw
000000000015a1fc	b.lt	0x15a1b4
000000000015a200	ldr	x0, [x19]
000000000015a204	ldp	x29, x30, [sp, #0x20]
000000000015a208	ldp	x20, x19, [sp, #0x10]
000000000015a20c	ldp	x22, x21, [sp], #0x30
000000000015a210	b	__ZN10ccMolecule14OnChangeCoordsEv
```

### `SelfOrganizingSDG::ChiralConstraint::GetError(std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>> const&) const`

- **符号原名**：`__ZNK17SelfOrganizingSDG16ChiralConstraint8GetErrorERKNSt3__16vectorI9ccPoint3DNS1_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000001599b0	sub	sp, sp, #0x60
00000000001599b4	stp	x22, x21, [sp, #0x30]
00000000001599b8	stp	x20, x19, [sp, #0x40]
00000000001599bc	stp	x29, x30, [sp, #0x50]
00000000001599c0	add	x29, sp, #0x50
00000000001599c4	mov	x20, x1
00000000001599c8	mov	x21, x0
00000000001599cc	mov	x19, x8
00000000001599d0	bl	__ZNK17SelfOrganizingSDG16ChiralConstraint17GetSignedDistanceERKNSt3__16vectorI9ccPoint3DNS1_9allocatorIS3_EEEE
00000000001599d4	adrp	x8, 2052 ; 0x95d000
00000000001599d8	ldr	d1, [x8, #0x370]
00000000001599dc	fsub	d0, d1, d0
00000000001599e0	movi	d1, #0000000000000000
00000000001599e4	fmaxnm	d1, d0, d1
00000000001599e8	adrp	x8, 2050 ; 0x95b000
00000000001599ec	ldr	d0, [x8, #0xbb0]
00000000001599f0	fcmp	d1, d0
00000000001599f4	b.le	0x159a28
00000000001599f8	add	x8, sp, #0x10
00000000001599fc	mov	x0, x21
0000000000159a00	mov	x1, x20
0000000000159a04	str	q1, [sp]
0000000000159a08	bl	__ZNK17SelfOrganizingSDG16ChiralConstraint9GetNormalERKNSt3__16vectorI9ccPoint3DNS1_9allocatorIS3_EEEE
0000000000159a0c	ldr	d0, [sp, #0x20]
0000000000159a10	ldp	q2, q1, [sp]
0000000000159a14	fmul	d0, d2, d0
0000000000159a18	fmul.2d	v1, v1, v2[0]
0000000000159a1c	str	q1, [x19]
0000000000159a20	str	d0, [x19, #0x10]
0000000000159a24	b	0x159a30
0000000000159a28	stp	xzr, xzr, [x19]
0000000000159a2c	str	xzr, [x19, #0x10]
0000000000159a30	ldp	x29, x30, [sp, #0x50]
0000000000159a34	ldp	x20, x19, [sp, #0x40]
0000000000159a38	ldp	x22, x21, [sp, #0x30]
0000000000159a3c	add	sp, sp, #0x60
0000000000159a40	ret
```

### `SelfOrganizingSDG::SelfOrganizingSDG()`

- **符号原名**：`__ZN17SelfOrganizingSDGC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000015a508	stp	x22, x21, [sp, #-0x30]!
000000000015a50c	stp	x20, x19, [sp, #0x10]
000000000015a510	stp	x29, x30, [sp, #0x20]
000000000015a514	add	x29, sp, #0x20
000000000015a518	mov	x19, x0
000000000015a51c	stp	xzr, xzr, [x0]
000000000015a520	str	xzr, [x0, #0x10]
000000000015a524	add	x20, x0, #0x18
000000000015a528	mov	x0, x20
000000000015a52c	mov	w1, #-0x1
000000000015a530	bl	__ZN5ccSetC1Ei
000000000015a534	str	wzr, [x19, #0x70]
000000000015a538	stp	xzr, xzr, [x19, #0x78]
000000000015a53c	mov	x8, #0x3ff0000000000000
000000000015a540	stp	xzr, x8, [x19, #0x88]
000000000015a544	mov	w8, #0x1
000000000015a548	add	x0, x19, #0xa0
000000000015a54c	strh	w8, [x19, #0x98]
000000000015a550	mov	w1, #-0x1
000000000015a554	bl	__ZN5ccSetC1Ei
000000000015a558	mov	x0, x19
000000000015a55c	ldp	x29, x30, [sp, #0x20]
000000000015a560	ldp	x20, x19, [sp, #0x10]
000000000015a564	ldp	x22, x21, [sp], #0x30
000000000015a568	ret
000000000015a56c	mov	x21, x0
000000000015a570	mov	x0, x20
000000000015a574	bl	__ZN5ccSetD1Ev
000000000015a578	b	0x15a580
000000000015a57c	mov	x21, x0
000000000015a580	ldr	x0, [x19]
000000000015a584	cbz	x0, 0x15a590
000000000015a588	str	x0, [x19, #0x8]
000000000015a58c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000015a590	mov	x0, x21
000000000015a594	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SelfOrganizingSDG::Parameters::CenterPoints()`

- **符号原名**：`__ZN17SelfOrganizingSDG10Parameters12CenterPointsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
0000000000156fb8	ldp	x9, x8, [x0, #0x110]
0000000000156fbc	sub	x10, x8, x9
0000000000156fc0	asr	x10, x10, #3
0000000000156fc4	mov	x11, #-0x5555555555555556
0000000000156fc8	movk	x11, #0xaaab
0000000000156fcc	mul	x10, x10, x11
0000000000156fd0	cmp	x10, #0x2
0000000000156fd4	ccmp	x9, x8, #0x4, hs
0000000000156fd8	b.eq	0x157040
0000000000156fdc	movi.2d	v1, #0000000000000000
0000000000156fe0	movi	d0, #0000000000000000
0000000000156fe4	mov	x11, x9
0000000000156fe8	ldr	q2, [x11]
0000000000156fec	fadd.2d	v1, v1, v2
0000000000156ff0	ldr	d2, [x11, #0x10]
0000000000156ff4	fadd	d0, d0, d2
0000000000156ff8	add	x11, x11, #0x18
0000000000156ffc	cmp	x11, x8
0000000000157000	b.ne	0x156fe8
0000000000157004	cmp	x9, x8
0000000000157008	b.eq	0x157040
000000000015700c	ucvtf	d2, x10
0000000000157010	dup.2d	v3, v2[0]
0000000000157014	fdiv.2d	v1, v1, v3
0000000000157018	fdiv	d0, d0, d2
000000000015701c	ldr	q2, [x9]
0000000000157020	fsub.2d	v2, v2, v1
0000000000157024	str	q2, [x9]
0000000000157028	ldr	d2, [x9, #0x10]
000000000015702c	fsub	d2, d2, d0
0000000000157030	str	d2, [x9, #0x10]
0000000000157034	add	x9, x9, #0x18
0000000000157038	cmp	x9, x8
000000000015703c	b.ne	0x15701c
0000000000157040	ret
```

