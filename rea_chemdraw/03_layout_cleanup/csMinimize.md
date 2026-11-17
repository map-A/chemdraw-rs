# 类反汇编规范：`csMinimize`

- **所属子系统**：`03_layout_cleanup`
- **二进制来源**：`CoreChemistry`
- **方法总数**：127

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csMinimize::VirtualPointCentroid::UpdateCoordinates()` | 34 | Complex |
| `csMinimize::VirtualPointCentroid::PropagateGradients()` | 25 | Medium |
| `csMinimize::VirtualPointCentroid::~VirtualPointCentroid()` | 19 | Medium |
| `csMinimize::VirtualPointCentroid::~VirtualPointCentroid()` | 19 | Medium |
| `csMinimize::MinimizeUFF::MinimizeUFF(ccMolecule&, ccSet const*)` | 65 | Complex |
| `csMinimize::MinimizeUFF::BuildPoints()` | 350 | Complex |
| `csMinimize::MinimizeUFF::BuildBondTerms(csMinimize::MinimizeUFF::BondTermFunctionalForm)` | 60 | Complex |
| `csMinimize::MinimizeUFF::BuildAngleTerms()` | 110 | Complex |
| `csMinimize::MinimizeUFF::BuildDihedralTerms()` | 391 | Complex |
| `csMinimize::MinimizeUFF::BuildCumulatedDieneDihedralTerms()` | 363 | Complex |
| `csMinimize::MinimizeUFF::BuildInversionTerms()` | 291 | Complex |
| `csMinimize::MinimizeUFF::BuildVDWTerms()` | 175 | Complex |
| `csMinimize::Minimizer::~Minimizer()` | 38 | Complex |
| `csMinimize::MinimizeUFF::MinimizeUFF(ccMolecule&, ccSet const*)` | 1 | Trivial/Inline |
| `csMinimize::VirtualPointCentroid::AddFixedPoint(csMinimize::Point*)` | 55 | Complex |
| `csMinimize::VirtualPointCentroid::AddVariablePoint(csMinimize::VariablePoint*)` | 55 | Complex |
| `csMinimize::MinimizeUFF::AddBondTerm(ccBond const&, csMinimize::MinimizeUFF::BondTermFunctionalForm)` | 227 | Complex |
| `csMinimize::MinimizeUFF::AddAngleTerm(int, int, int)` | 302 | Complex |
| `csMinimize::MinimizeUFF::GatherNeighbors(int, int, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&)` | 213 | Complex |
| `csMinimize::MinimizeUFF::AddVDWTerm(int, int)` | 174 | Complex |
| `csMinimize::MinimizeUFF::operator()(Eigen::Matrix<double, -1, 1, 0, -1, 1> const&, Eigen::Matrix<double, -1, 1, 0, -1, 1>&)` | 95 | Complex |
| `csMinimize::MinimizeUFF::Minimize(double&, double&)` | 137 | Complex |
| `csMinimize::MinimizeUFF::SinglePointEnergyAndGradient(Eigen::Matrix<double, -1, 1, 0, -1, 1>&, Eigen::Matrix<double, -1, 1, 0, -1, 1>&)` | 17 | Medium |
| `csMinimize::MinimizeUFF::DumpTerm(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 132 | Complex |
| `csMinimize::MinimizeUFF::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, csMinimize::MinimizeUFF::TermMask)` | 63 | Complex |
| `csMinimize::MinimizeUFF::~MinimizeUFF()` | 20 | Medium |
| `csMinimize::MinimizeUFF::~MinimizeUFF()` | 21 | Medium |
| `csMinimize::VariablePoint::~VariablePoint()` | 1 | Trivial/Inline |
| `csMinimize::VariablePoint::~VariablePoint()` | 1 | Trivial/Inline |
| `csMinimize::Point::~Point()` | 1 | Trivial/Inline |
| `csMinimize::Point::~Point()` | 1 | Trivial/Inline |
| `csMinimize::DihedralCosineExpansionTerm::DihedralCosineExpansionTerm(std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, double, double, double, double)` | 27 | Medium |
| `csMinimize::DihedralTerm::Report()` | 74 | Complex |
| `csMinimize::InversionTerm::InversionTerm(std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&)` | 30 | Medium |
| `csMinimize::InversionTerm::Report()` | 194 | Complex |
| `csMinimize::VDWTerm::Report()` | 74 | Complex |
| `csMinimize::MinimizerPreparation::RestoreCenterAndScale()` | 49 | Complex |
| `csMinimize::MinimizerPreparation::CenterAndScale()` | 40 | Complex |
| `csMinimize::MinimizerPreparation::InitializeForMinimization()` | 1 | Trivial/Inline |
| `csMinimize::MinimizerPreparation::FinalizeAfterMinimization()` | 1 | Trivial/Inline |
| `csMinimize::Minimizer::Minimizer(ccMolecule&, ccSet const*)` | 114 | Complex |
| `csMinimize::Minimizer::FreezeAtom(int, bool)` | 13 | Medium |
| `csMinimize::Minimizer::GetMinimizedMolecule()` | 2 | Trivial/Inline |
| `csMinimize::Minimizer::GetMaxIterations() const` | 2 | Trivial/Inline |
| `csMinimize::Minimizer::SetMaxIterations(int)` | 2 | Trivial/Inline |
| `csMinimize::Minimizer::GetConvergenceEpsilon() const` | 2 | Trivial/Inline |
| `csMinimize::Minimizer::SetConvergenceEpsilon(double)` | 2 | Trivial/Inline |
| `csMinimize::Minimizer::CopyMolCoordinatesToPointCoordinates()` | 48 | Complex |
| `csMinimize::Minimizer::CopyPointCoordinatesToMolCoordinates()` | 50 | Complex |
| `csMinimize::Minimizer::CopyPointCoordinatesToBFGSCoordinates(Eigen::Matrix<double, -1, 1, 0, -1, 1>&)` | 37 | Complex |
| `csMinimize::Minimizer::PropagateVirtualPointGradients()` | 14 | Medium |
| `csMinimize::Minimizer::CopyBFGSCoordinatesToPointCoordinates(Eigen::Matrix<double, -1, 1, 0, -1, 1> const&)` | 40 | Complex |
| `csMinimize::Minimizer::UpdateVirtualPointCoordinates()` | 14 | Medium |
| `csMinimize::Minimizer::CopyPointsGradientsToBFGSGradients(Eigen::Matrix<double, -1, 1, 0, -1, 1>&)` | 33 | Complex |
| `csMinimize::Minimizer::ValidateGradient()` | 152 | Complex |
| `csMinimize::Minimizer::GetEnergyTermNames()` | 83 | Complex |
| `csMinimize::Minimizer::CreateTermTotalEnergy(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 77 | Complex |
| `csMinimize::Minimizer::IncrementTermTotalEnergy(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double)` | 57 | Complex |
| `csMinimize::Minimizer::GetTermTotalEnergy(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 52 | Complex |
| `csMinimize::Minimizer::ResetAllTermTotalEnergy()` | 20 | Medium |
| `csMinimize::Minimizer::IsAtomFrozen(int) const` | 8 | Medium |
| `csMinimize::Minimizer::IsAtomPairFrozen(int, int) const` | 16 | Medium |
| `csMinimize::DihedralCosineExpansionTerm::ComputeEnergyAndGradient()` | 624 | Complex |
| `csMinimize::DihedralCosineExpansionTerm::~DihedralCosineExpansionTerm()` | 26 | Medium |
| `csMinimize::DihedralCosineExpansionTerm::~DihedralCosineExpansionTerm()` | 27 | Medium |
| `csMinimize::DihedralCosineExpansionTerm::GetName()` | 12 | Medium |
| `csMinimize::DihedralCosineExpansionTerm::Report()` | 307 | Complex |
| `csMinimize::AngleThreeFourierTerm::AngleThreeFourierTerm(std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, double, double, double, double, double)` | 22 | Medium |
| `csMinimize::AngleTerm::AngleTerm(std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&)` | 23 | Medium |
| `csMinimize::AngleThreeFourierTerm::AngleThreeFourierTerm(std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, double, double, double, double, double)` | 22 | Medium |
| `csMinimize::AngleThreeFourierTerm::ComputeEnergyAndGradient()` | 213 | Complex |
| `csMinimize::AngleThreeFourierTerm::~AngleThreeFourierTerm()` | 19 | Medium |
| `csMinimize::AngleThreeFourierTerm::~AngleThreeFourierTerm()` | 19 | Medium |
| `csMinimize::AngleThreeFourierTerm::GetName()` | 12 | Medium |
| `csMinimize::AngleThreeFourierTerm::Report()` | 371 | Complex |
| `csMinimize::AngleTerm::Report()` | 135 | Complex |
| `csMinimize::BondMorseTerm::BondMorseTerm(std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, double, double, double)` | 22 | Medium |
| `csMinimize::BondMorseTerm::BondMorseTerm(std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, double, double, double)` | 22 | Medium |
| `csMinimize::BondMorseTerm::ComputeEnergyAndGradient()` | 102 | Complex |
| `csMinimize::BondMorseTerm::~BondMorseTerm()` | 17 | Medium |
| `csMinimize::BondMorseTerm::~BondMorseTerm()` | 17 | Medium |
| `csMinimize::BondMorseTerm::GetName()` | 12 | Medium |
| `csMinimize::BondMorseTerm::Report()` | 252 | Complex |
| `csMinimize::BondTerm::Report()` | 74 | Complex |
| `csMinimize::AngleSimpleFourierTerm::AngleSimpleFourierTerm(std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, double, double, double, double)` | 18 | Medium |
| `csMinimize::AngleSimpleFourierTerm::AngleSimpleFourierTerm(std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, double, double, double, double)` | 18 | Medium |
| `csMinimize::AngleSimpleFourierTerm::ComputeEnergyAndGradient()` | 223 | Complex |
| `csMinimize::AngleSimpleFourierTerm::~AngleSimpleFourierTerm()` | 19 | Medium |
| `csMinimize::AngleSimpleFourierTerm::~AngleSimpleFourierTerm()` | 19 | Medium |
| `csMinimize::AngleSimpleFourierTerm::GetName()` | 12 | Medium |
| `csMinimize::AngleSimpleFourierTerm::Report()` | 310 | Complex |
| `csMinimize::AngleSimpleCosineTerm::AngleSimpleCosineTerm(std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, double, double, double, double)` | 21 | Medium |
| `csMinimize::AngleSimpleCosineTerm::AngleSimpleCosineTerm(std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, double, double, double, double)` | 21 | Medium |
| `csMinimize::AngleSimpleCosineTerm::ComputeEnergyAndGradient()` | 222 | Complex |
| `csMinimize::AngleSimpleCosineTerm::~AngleSimpleCosineTerm()` | 19 | Medium |
| `csMinimize::AngleSimpleCosineTerm::~AngleSimpleCosineTerm()` | 19 | Medium |
| `csMinimize::AngleSimpleCosineTerm::GetName()` | 12 | Medium |
| `csMinimize::AngleSimpleCosineTerm::Report()` | 310 | Complex |
| `csMinimize::InversionThreeFourierTerm::ComputeEnergyAndGradient()` | 638 | Complex |
| `csMinimize::InversionThreeFourierTerm::~InversionThreeFourierTerm()` | 21 | Medium |
| `csMinimize::InversionThreeFourierTerm::~InversionThreeFourierTerm()` | 21 | Medium |
| `csMinimize::InversionThreeFourierTerm::GetName()` | 12 | Medium |
| `csMinimize::InversionThreeFourierTerm::Report()` | 307 | Complex |
| `csMinimize::VDWLennardJonesTerm::ComputeEnergyAndGradient()` | 96 | Complex |
| `csMinimize::VDWLennardJonesTerm::~VDWLennardJonesTerm()` | 17 | Medium |
| `csMinimize::VDWLennardJonesTerm::~VDWLennardJonesTerm()` | 17 | Medium |
| `csMinimize::VDWLennardJonesTerm::GetName()` | 12 | Medium |
| `csMinimize::VDWLennardJonesTerm::Report()` | 191 | Complex |
| `csMinimize::BondHarmonicTerm::BondHarmonicTerm(std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, double, double)` | 22 | Medium |
| `csMinimize::BondHarmonicTerm::BondHarmonicTerm(std::__1::shared_ptr<csMinimize::Point>&, std::__1::shared_ptr<csMinimize::Point>&, double, double)` | 22 | Medium |
| `csMinimize::BondHarmonicTerm::ComputeEnergyAndGradient()` | 87 | Complex |
| `csMinimize::BondHarmonicTerm::~BondHarmonicTerm()` | 17 | Medium |
| `csMinimize::BondHarmonicTerm::~BondHarmonicTerm()` | 17 | Medium |
| `csMinimize::BondHarmonicTerm::GetName()` | 12 | Medium |
| `csMinimize::BondHarmonicTerm::Report()` | 191 | Complex |
| `csMinimize::Minimizer::~Minimizer()` | 1 | Trivial/Inline |
| `csMinimize::Minimizer::~Minimizer()` | 1 | Trivial/Inline |
| `csMinimize::DihedralTerm::~DihedralTerm()` | 1 | Trivial/Inline |
| `csMinimize::DihedralTerm::~DihedralTerm()` | 1 | Trivial/Inline |
| `csMinimize::InversionTerm::~InversionTerm()` | 1 | Trivial/Inline |
| `csMinimize::InversionTerm::~InversionTerm()` | 1 | Trivial/Inline |
| `csMinimize::VDWTerm::~VDWTerm()` | 1 | Trivial/Inline |
| `csMinimize::VDWTerm::~VDWTerm()` | 1 | Trivial/Inline |
| `csMinimize::AngleTerm::~AngleTerm()` | 1 | Trivial/Inline |
| `csMinimize::AngleTerm::~AngleTerm()` | 1 | Trivial/Inline |
| `csMinimize::BondTerm::~BondTerm()` | 1 | Trivial/Inline |
| `csMinimize::BondTerm::~BondTerm()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csMinimize::InversionThreeFourierTerm::ComputeEnergyAndGradient()`

- **符号原名**：`__ZN10csMinimize25InversionThreeFourierTerm24ComputeEnergyAndGradientEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：638 行

```asm
000000000063efb0	sub	sp, sp, #0x170
000000000063efb4	stp	d15, d14, [sp, #0xd0]
000000000063efb8	stp	d13, d12, [sp, #0xe0]
000000000063efbc	stp	d11, d10, [sp, #0xf0]
000000000063efc0	stp	d9, d8, [sp, #0x100]
000000000063efc4	stp	x28, x27, [sp, #0x110]
000000000063efc8	stp	x26, x25, [sp, #0x120]
000000000063efcc	stp	x24, x23, [sp, #0x130]
000000000063efd0	stp	x22, x21, [sp, #0x140]
000000000063efd4	stp	x20, x19, [sp, #0x150]
000000000063efd8	stp	x29, x30, [sp, #0x160]
000000000063efdc	add	x29, sp, #0x160
000000000063efe0	mov	x19, x0
000000000063efe4	ldr	d1, [x0, #0x50]
000000000063efe8	ldr	d0, [x0, #0x58]
000000000063efec	str	d0, [sp, #0x10]
000000000063eff0	ldr	d0, [x0, #0x60]
000000000063eff4	str	d0, [sp, #0x70]
000000000063eff8	ldr	d0, [x0, #0x68]
000000000063effc	stp	d0, d1, [sp, #0x30]
000000000063f000	ldp	x8, x20, [x0, #0x10]
000000000063f004	cbz	x20, 0x63f07c
000000000063f008	add	x9, x20, #0x8
000000000063f00c	mov	w10, #0x1
000000000063f010	ldadd	x10, x10, [x9]
000000000063f014	ldr	d8, [x8, #0x10]
000000000063f018	mov	x8, #-0x1
000000000063f01c	ldaddal	x8, x8, [x9]
000000000063f020	cbnz	x8, 0x63f03c
000000000063f024	ldr	x8, [x20]
000000000063f028	ldr	x8, [x8, #0x10]
000000000063f02c	mov	x0, x20
000000000063f030	blr	x8
000000000063f034	mov	x0, x20
000000000063f038	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000063f03c	ldp	x8, x20, [x19, #0x10]
000000000063f040	cbz	x20, 0x63f080
000000000063f044	add	x9, x20, #0x8
000000000063f048	mov	w10, #0x1
000000000063f04c	ldadd	x10, x10, [x9]
000000000063f050	ldr	d11, [x8, #0x18]
000000000063f054	mov	x8, #-0x1
000000000063f058	ldaddal	x8, x8, [x9]
000000000063f05c	cbnz	x8, 0x63f084
000000000063f060	ldr	x8, [x20]
000000000063f064	ldr	x8, [x8, #0x10]
000000000063f068	mov	x0, x20
000000000063f06c	blr	x8
000000000063f070	mov	x0, x20
000000000063f074	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000063f078	b	0x63f084
000000000063f07c	ldr	d8, [x8, #0x10]
000000000063f080	ldr	d11, [x8, #0x18]
000000000063f084	ldp	x8, x20, [x19, #0x10]
000000000063f088	cbz	x20, 0x63f0c8
000000000063f08c	add	x9, x20, #0x8
000000000063f090	mov	w10, #0x1
000000000063f094	ldadd	x10, x10, [x9]
000000000063f098	ldr	d0, [x8, #0x20]
000000000063f09c	str	d0, [sp, #0x18]
000000000063f0a0	mov	x8, #-0x1
000000000063f0a4	ldaddal	x8, x8, [x9]
000000000063f0a8	cbnz	x8, 0x63f0d0
000000000063f0ac	ldr	x8, [x20]
000000000063f0b0	ldr	x8, [x8, #0x10]
000000000063f0b4	mov	x0, x20
000000000063f0b8	blr	x8
000000000063f0bc	mov	x0, x20
000000000063f0c0	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000063f0c4	b	0x63f0d0
000000000063f0c8	ldr	d0, [x8, #0x20]
000000000063f0cc	str	d0, [sp, #0x18]
000000000063f0d0	ldp	d1, d0, [sp, #0x30]
000000000063f0d4	fneg	d2, d0
000000000063f0d8	fmov	d0, #-2.00000000
000000000063f0dc	fmul	d0, d1, d0
000000000063f0e0	stp	d0, d2, [sp]
000000000063f0e4	movi	d9, #0000000000000000
000000000063f0e8	mov	w24, #0x3
000000000063f0ec	adrp	x25, 933 ; 0x9e4000
000000000063f0f0	add	x25, x25, #0x390
000000000063f0f4	adrp	x26, 933 ; 0x9e4000
000000000063f0f8	add	x26, x26, #0x398
000000000063f0fc	mov	x27, #-0x1
000000000063f100	adrp	x20, 895 ; 0x9be000
000000000063f104	add	x20, x20, #0xc48
000000000063f108	adrp	x21, 895 ; 0x9be000
000000000063f10c	add	x21, x21, #0xc58
000000000063f110	mov	w28, #0x1
000000000063f114	stp	d11, d8, [sp, #0x20]
000000000063f118	ldp	x8, x22, [x19, #0x20]
000000000063f11c	str	d9, [sp, #0x68]
000000000063f120	cbz	x22, 0x63f18c
000000000063f124	add	x9, x22, #0x8
000000000063f128	ldadd	x28, x10, [x9]
000000000063f12c	ldr	d0, [x8, #0x10]
000000000063f130	stur	d0, [x29, #-0xa0]
000000000063f134	ldaddal	x27, x8, [x9]
000000000063f138	cbnz	x8, 0x63f154
000000000063f13c	ldr	x8, [x22]
000000000063f140	ldr	x8, [x8, #0x10]
000000000063f144	mov	x0, x22
000000000063f148	blr	x8
000000000063f14c	mov	x0, x22
000000000063f150	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000063f154	ldp	x8, x22, [x19, #0x20]
000000000063f158	cbz	x22, 0x63f194
000000000063f15c	add	x9, x22, #0x8
000000000063f160	ldadd	x28, x10, [x9]
000000000063f164	ldr	d9, [x8, #0x18]
000000000063f168	ldaddal	x27, x8, [x9]
000000000063f16c	cbnz	x8, 0x63f198
000000000063f170	ldr	x8, [x22]
000000000063f174	ldr	x8, [x8, #0x10]
000000000063f178	mov	x0, x22
000000000063f17c	blr	x8
000000000063f180	mov	x0, x22
000000000063f184	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000063f188	b	0x63f198
000000000063f18c	ldr	d0, [x8, #0x10]
000000000063f190	stur	d0, [x29, #-0xa0]
000000000063f194	ldr	d9, [x8, #0x18]
000000000063f198	ldp	x8, x22, [x19, #0x20]
000000000063f19c	cbz	x22, 0x63f1d0
000000000063f1a0	add	x9, x22, #0x8
000000000063f1a4	ldadd	x28, x10, [x9]
000000000063f1a8	ldr	d10, [x8, #0x20]
000000000063f1ac	ldaddal	x27, x8, [x9]
000000000063f1b0	cbnz	x8, 0x63f1d4
000000000063f1b4	ldr	x8, [x22]
000000000063f1b8	ldr	x8, [x8, #0x10]
000000000063f1bc	mov	x0, x22
000000000063f1c0	blr	x8
000000000063f1c4	mov	x0, x22
000000000063f1c8	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000063f1cc	b	0x63f1d4
000000000063f1d0	ldr	d10, [x8, #0x20]
000000000063f1d4	ldp	x8, x22, [x19, #0x30]
000000000063f1d8	cbz	x22, 0x63f240
000000000063f1dc	add	x9, x22, #0x8
000000000063f1e0	ldadd	x28, x10, [x9]
000000000063f1e4	ldr	d11, [x8, #0x10]
000000000063f1e8	ldaddal	x27, x8, [x9]
000000000063f1ec	cbnz	x8, 0x63f208
000000000063f1f0	ldr	x8, [x22]
000000000063f1f4	ldr	x8, [x8, #0x10]
000000000063f1f8	mov	x0, x22
000000000063f1fc	blr	x8
000000000063f200	mov	x0, x22
000000000063f204	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000063f208	ldp	x8, x22, [x19, #0x30]
000000000063f20c	cbz	x22, 0x63f244
000000000063f210	add	x9, x22, #0x8
000000000063f214	ldadd	x28, x10, [x9]
000000000063f218	ldr	d12, [x8, #0x18]
000000000063f21c	ldaddal	x27, x8, [x9]
000000000063f220	cbnz	x8, 0x63f248
000000000063f224	ldr	x8, [x22]
000000000063f228	ldr	x8, [x8, #0x10]
000000000063f22c	mov	x0, x22
000000000063f230	blr	x8
000000000063f234	mov	x0, x22
000000000063f238	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000063f23c	b	0x63f248
000000000063f240	ldr	d11, [x8, #0x10]
000000000063f244	ldr	d12, [x8, #0x18]
000000000063f248	ldp	x8, x22, [x19, #0x30]
000000000063f24c	cbz	x22, 0x63f280
000000000063f250	add	x9, x22, #0x8
000000000063f254	ldadd	x28, x10, [x9]
000000000063f258	ldr	d13, [x8, #0x20]
000000000063f25c	ldaddal	x27, x8, [x9]
000000000063f260	cbnz	x8, 0x63f284
000000000063f264	ldr	x8, [x22]
000000000063f268	ldr	x8, [x8, #0x10]
000000000063f26c	mov	x0, x22
000000000063f270	blr	x8
000000000063f274	mov	x0, x22
000000000063f278	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000063f27c	b	0x63f284
000000000063f280	ldr	d13, [x8, #0x20]
000000000063f284	ldp	x8, x22, [x19, #0x40]
000000000063f288	cbz	x22, 0x63f2f0
000000000063f28c	add	x9, x22, #0x8
000000000063f290	ldadd	x28, x10, [x9]
000000000063f294	ldr	d14, [x8, #0x10]
000000000063f298	ldaddal	x27, x8, [x9]
000000000063f29c	cbnz	x8, 0x63f2b8
000000000063f2a0	ldr	x8, [x22]
000000000063f2a4	ldr	x8, [x8, #0x10]
000000000063f2a8	mov	x0, x22
000000000063f2ac	blr	x8
000000000063f2b0	mov	x0, x22
000000000063f2b4	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000063f2b8	ldp	x8, x22, [x19, #0x40]
000000000063f2bc	cbz	x22, 0x63f2f4
000000000063f2c0	add	x9, x22, #0x8
000000000063f2c4	ldadd	x28, x10, [x9]
000000000063f2c8	ldr	d15, [x8, #0x18]
000000000063f2cc	ldaddal	x27, x8, [x9]
000000000063f2d0	cbnz	x8, 0x63f2f8
000000000063f2d4	ldr	x8, [x22]
000000000063f2d8	ldr	x8, [x8, #0x10]
000000000063f2dc	mov	x0, x22
000000000063f2e0	blr	x8
000000000063f2e4	mov	x0, x22
000000000063f2e8	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000063f2ec	b	0x63f2f8
000000000063f2f0	ldr	d14, [x8, #0x10]
000000000063f2f4	ldr	d15, [x8, #0x18]
000000000063f2f8	ldp	x8, x22, [x19, #0x40]
000000000063f2fc	cbz	x22, 0x63f330
000000000063f300	add	x9, x22, #0x8
000000000063f304	ldadd	x28, x10, [x9]
000000000063f308	ldr	d8, [x8, #0x20]
000000000063f30c	ldaddal	x27, x8, [x9]
000000000063f310	cbnz	x8, 0x63f334
000000000063f314	ldr	x8, [x22]
000000000063f318	ldr	x8, [x8, #0x10]
000000000063f31c	mov	x0, x22
000000000063f320	blr	x8
000000000063f324	mov	x0, x22
000000000063f328	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000063f32c	b	0x63f334
000000000063f330	ldr	d8, [x8, #0x20]
000000000063f334	ldp	d3, d2, [sp, #0x20]
000000000063f338	fsub	d5, d11, d2
000000000063f33c	fsub	d6, d12, d3
000000000063f340	ldr	d4, [sp, #0x18]
000000000063f344	fsub	d7, d13, d4
000000000063f348	fmul	d0, d6, d6
000000000063f34c	fmadd	d0, d5, d5, d0
000000000063f350	fmadd	d1, d7, d7, d0
000000000063f354	ldr	d0, [x25]
000000000063f358	fcmp	d1, d0
000000000063f35c	b.ls	0x63f8e4
000000000063f360	fsub	d16, d14, d2
000000000063f364	fsub	d17, d15, d3
000000000063f368	fsub	d18, d8, d4
000000000063f36c	fmul	d1, d17, d17
000000000063f370	fmadd	d1, d16, d16, d1
000000000063f374	fmadd	d1, d18, d18, d1
000000000063f378	fcmp	d1, d0
000000000063f37c	b.ls	0x63f900
000000000063f380	ldur	d1, [x29, #-0xa0]
000000000063f384	fsub	d19, d1, d2
000000000063f388	fsub	d15, d9, d3
000000000063f38c	fsub	d3, d10, d4
000000000063f390	fmul	d1, d15, d15
000000000063f394	fmadd	d1, d19, d19, d1
; ... (truncated 388 instructions)
```

### `csMinimize::DihedralCosineExpansionTerm::ComputeEnergyAndGradient()`

- **符号原名**：`__ZN10csMinimize27DihedralCosineExpansionTerm24ComputeEnergyAndGradientEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：624 行

```asm
00000000002f8390	stp	d15, d14, [sp, #-0xa0]!
00000000002f8394	stp	d13, d12, [sp, #0x10]
00000000002f8398	stp	d11, d10, [sp, #0x20]
00000000002f839c	stp	d9, d8, [sp, #0x30]
00000000002f83a0	stp	x28, x27, [sp, #0x40]
00000000002f83a4	stp	x26, x25, [sp, #0x50]
00000000002f83a8	stp	x24, x23, [sp, #0x60]
00000000002f83ac	stp	x22, x21, [sp, #0x70]
00000000002f83b0	stp	x20, x19, [sp, #0x80]
00000000002f83b4	stp	x29, x30, [sp, #0x90]
00000000002f83b8	add	x29, sp, #0x90
00000000002f83bc	sub	sp, sp, #0x240
00000000002f83c0	mov	x19, x0
00000000002f83c4	ldr	x0, [x0, #0x28]
00000000002f83c8	ldp	d8, d9, [x0, #0x10]
00000000002f83cc	ldr	d10, [x0, #0x20]
00000000002f83d0	adrp	x21, 1734 ; 0x9be000
00000000002f83d4	add	x21, x21, #0xc48
00000000002f83d8	adrp	x22, 1734 ; 0x9be000
00000000002f83dc	add	x22, x22, #0xc58
00000000002f83e0	mov	x1, x21
00000000002f83e4	mov	x2, x22
00000000002f83e8	mov	x3, #0x0
00000000002f83ec	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002f83f0	mov	x20, x0
00000000002f83f4	ldr	x0, [x19, #0x38]
00000000002f83f8	ldp	d11, d12, [x0, #0x10]
00000000002f83fc	ldr	d13, [x0, #0x20]
00000000002f8400	mov	x1, x21
00000000002f8404	mov	x2, x22
00000000002f8408	mov	x3, #0x0
00000000002f840c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002f8410	str	d8, [sp, #0x128]
00000000002f8414	stur	d11, [x29, #-0x100]
00000000002f8418	fsub	d15, d11, d8
00000000002f841c	stp	d10, d9, [sp, #0x118]
00000000002f8420	stp	d13, d12, [sp, #0x1c0]
00000000002f8424	fsub	d31, d12, d9
00000000002f8428	fsub	d8, d13, d10
00000000002f842c	fmul	d0, d31, d31
00000000002f8430	str	d0, [sp, #0x28]
00000000002f8434	fmadd	d0, d15, d15, d0
00000000002f8438	fmadd	d0, d8, d8, d0
00000000002f843c	adrp	x8, 1772 ; 0x9e4000
00000000002f8440	add	x8, x8, #0x390
00000000002f8444	ldr	d1, [x8]
00000000002f8448	fcmp	d0, d1
00000000002f844c	b.mi	0x2f8d10
00000000002f8450	ldp	x8, x9, [x19, #0x10]
00000000002f8454	str	x9, [sp, #0x30]
00000000002f8458	cmp	x8, x9
00000000002f845c	b.eq	0x2f8c54
00000000002f8460	mov	x21, x0
00000000002f8464	str	d1, [sp, #0x170]
00000000002f8468	fneg	d30, d31
00000000002f846c	fneg	d29, d8
00000000002f8470	fneg	d0, d15
00000000002f8474	stur	d0, [x29, #-0xa8]
00000000002f8478	fmul	d3, d15, d15
00000000002f847c	fmul	d4, d8, d8
00000000002f8480	fmov	d0, #2.00000000
00000000002f8484	ldr	d1, [sp, #0x118]
00000000002f8488	ldr	d2, [sp, #0x1c0]
00000000002f848c	fnmsub	d5, d1, d0, d2
00000000002f8490	ldr	d1, [sp, #0x120]
00000000002f8494	ldr	d2, [sp, #0x1c8]
00000000002f8498	fnmsub	d1, d1, d0, d2
00000000002f849c	stp	d1, d5, [sp, #0x8]
00000000002f84a0	ldr	d1, [sp, #0x128]
00000000002f84a4	ldur	d2, [x29, #-0x100]
00000000002f84a8	fnmsub	d0, d1, d0, d2
00000000002f84ac	str	d0, [sp]
00000000002f84b0	fmov	d1, #-2.00000000
00000000002f84b4	fmul	d5, d15, d1
00000000002f84b8	ldr	d0, [sp, #0x28]
00000000002f84bc	fadd	d6, d0, d4
00000000002f84c0	fmul	d2, d31, d1
00000000002f84c4	stp	d2, d5, [sp, #0x60]
00000000002f84c8	stp	d4, d3, [sp, #0x18]
00000000002f84cc	fadd	d2, d3, d4
00000000002f84d0	stp	d2, d6, [sp, #0x108]
00000000002f84d4	fmul	d1, d8, d1
00000000002f84d8	fadd	d0, d3, d0
00000000002f84dc	str	d0, [sp, #0x100]
00000000002f84e0	fadd	d0, d15, d15
00000000002f84e4	stp	d0, d1, [sp, #0x50]
00000000002f84e8	fadd	d1, d31, d31
00000000002f84ec	adrp	x22, 1734 ; 0x9be000
00000000002f84f0	add	x22, x22, #0xc48
00000000002f84f4	fadd	d0, d8, d8
00000000002f84f8	stp	d0, d1, [sp, #0x40]
00000000002f84fc	movi	d12, #0000000000000000
00000000002f8500	adrp	x23, 1734 ; 0x9be000
00000000002f8504	add	x23, x23, #0xc58
00000000002f8508	adrp	x28, 1636 ; 0x95c000
00000000002f850c	str	d15, [sp, #0x130]
00000000002f8510	stur	d31, [x29, #-0xb0]
00000000002f8514	stp	d30, d8, [sp, #0x160]
00000000002f8518	str	d29, [sp, #0x158]
00000000002f851c	fmov	d13, d31
00000000002f8520	str	x8, [sp, #0x38]
00000000002f8524	ldr	x0, [x8]
00000000002f8528	ldp	d8, d9, [x0, #0x10]
00000000002f852c	ldr	d10, [x0, #0x20]
00000000002f8530	mov	x1, x22
00000000002f8534	mov	x2, x23
00000000002f8538	mov	x3, #0x0
00000000002f853c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002f8540	ldr	d0, [sp, #0x128]
00000000002f8544	fsub	d1, d8, d0
00000000002f8548	ldr	d0, [sp, #0x120]
00000000002f854c	fsub	d2, d9, d0
00000000002f8550	ldr	d0, [sp, #0x118]
00000000002f8554	fsub	d3, d10, d0
00000000002f8558	stp	d2, d1, [sp, #0x180]
00000000002f855c	fmul	d0, d2, d2
00000000002f8560	fmadd	d1, d1, d1, d0
00000000002f8564	str	d3, [sp, #0x178]
00000000002f8568	fmadd	d1, d3, d3, d1
00000000002f856c	ldr	d2, [sp, #0x170]
00000000002f8570	fcmp	d1, d2
00000000002f8574	b.mi	0x2f8cf4
00000000002f8578	ldp	x27, x26, [x19, #0x48]
00000000002f857c	cmp	x27, x26
00000000002f8580	fmov	d31, d13
00000000002f8584	b.eq	0x2f8c40
00000000002f8588	mov	x24, x0
00000000002f858c	ldp	d23, d22, [sp, #0x178]
00000000002f8590	fneg	d1, d23
00000000002f8594	str	d1, [sp, #0xf8]
00000000002f8598	fmul	d1, d31, d1
00000000002f859c	ldr	d17, [sp, #0x168]
00000000002f85a0	fmadd	d2, d22, d17, d1
00000000002f85a4	ldr	d21, [sp, #0x188]
00000000002f85a8	fneg	d1, d21
00000000002f85ac	str	d1, [sp, #0xf0]
00000000002f85b0	fmul	d1, d17, d1
00000000002f85b4	fmadd	d3, d23, d15, d1
00000000002f85b8	fneg	d1, d22
00000000002f85bc	str	d1, [sp, #0xe8]
00000000002f85c0	fmul	d1, d15, d1
00000000002f85c4	fmadd	d4, d21, d31, d1
00000000002f85c8	fmul	d1, d3, d3
00000000002f85cc	fmadd	d1, d2, d2, d1
00000000002f85d0	fmadd	d1, d4, d4, d1
00000000002f85d4	str	d1, [sp, #0x150]
00000000002f85d8	fsqrt	d24, d1
00000000002f85dc	ldp	d7, d16, [sp, #0x158]
00000000002f85e0	fmul	d1, d3, d7
00000000002f85e4	fmadd	d1, d31, d4, d1
00000000002f85e8	str	d1, [sp, #0x1a0]
00000000002f85ec	ldur	d1, [x29, #-0xa8]
00000000002f85f0	stp	d4, d3, [sp, #0x138]
00000000002f85f4	fmul	d1, d4, d1
00000000002f85f8	fmadd	d4, d17, d2, d1
00000000002f85fc	str	d2, [sp, #0x148]
00000000002f8600	fmul	d1, d2, d16
00000000002f8604	fmadd	d1, d15, d3, d1
00000000002f8608	stp	d1, d4, [sp, #0x190]
00000000002f860c	fmul	d1, d21, d21
00000000002f8610	fmul	d2, d23, d23
00000000002f8614	fmul	d3, d15, d21
00000000002f8618	fmul	d4, d31, d22
00000000002f861c	fmul	d5, d17, d23
00000000002f8620	ldp	d6, d20, [sp, #0x10]
00000000002f8624	fsub	d6, d6, d10
00000000002f8628	fmov	d29, d7
00000000002f862c	ldr	d7, [sp, #0x8]
00000000002f8630	fsub	d7, d7, d9
00000000002f8634	fmov	d30, d16
00000000002f8638	ldr	d16, [sp]
00000000002f863c	fsub	d16, d16, d8
00000000002f8640	fmov	d8, d17
00000000002f8644	fadd	d25, d4, d5
00000000002f8648	fsub	d17, d25, d20
00000000002f864c	ldr	d19, [sp, #0x28]
00000000002f8650	fsub	d18, d17, d19
00000000002f8654	fneg	d17, d16
00000000002f8658	stp	d17, d18, [sp, #0xd0]
00000000002f865c	fadd	d17, d0, d2
00000000002f8660	ldr	d18, [sp, #0x110]
00000000002f8664	fmul	d18, d18, d21
00000000002f8668	fmadd	d18, d15, d17, d18
00000000002f866c	str	d25, [sp, #0xe0]
00000000002f8670	fnmadd	d16, d16, d25, d18
00000000002f8674	fdiv	d25, d16, d24
00000000002f8678	fadd	d18, d3, d5
00000000002f867c	fsub	d5, d18, d20
00000000002f8680	ldr	d16, [sp, #0x20]
00000000002f8684	fsub	d5, d5, d16
00000000002f8688	str	d5, [sp, #0xb8]
00000000002f868c	fadd	d2, d1, d2
00000000002f8690	ldr	d5, [sp, #0x108]
00000000002f8694	fmul	d5, d5, d22
00000000002f8698	fmadd	d5, d31, d2, d5
00000000002f869c	stp	d18, d25, [sp, #0xc0]
00000000002f86a0	fnmadd	d5, d7, d18, d5
00000000002f86a4	fneg	d7, d7
00000000002f86a8	fdiv	d5, d5, d24
00000000002f86ac	stp	d5, d7, [sp, #0xa8]
00000000002f86b0	fadd	d5, d3, d4
00000000002f86b4	fadd	d0, d1, d0
00000000002f86b8	fmul	d1, d21, d23
00000000002f86bc	fmul	d3, d31, d21
00000000002f86c0	fmul	d3, d3, d22
00000000002f86c4	fmadd	d1, d1, d8, d3
00000000002f86c8	fnmsub	d1, d15, d17, d1
00000000002f86cc	fmul	d3, d8, d22
00000000002f86d0	fmul	d4, d21, d22
00000000002f86d4	fmul	d4, d15, d4
00000000002f86d8	fmadd	d3, d3, d23, d4
00000000002f86dc	fnmsub	d2, d31, d2, d3
00000000002f86e0	fmul	d3, d22, d23
00000000002f86e4	fmul	d4, d15, d23
00000000002f86e8	fmul	d4, d21, d4
00000000002f86ec	fmadd	d3, d3, d31, d4
00000000002f86f0	ldr	d4, [sp, #0x100]
00000000002f86f4	fmul	d4, d4, d23
00000000002f86f8	fmadd	d4, d8, d0, d4
00000000002f86fc	fnmsub	d0, d8, d0, d3
00000000002f8700	fsub	d3, d5, d16
00000000002f8704	fsub	d3, d3, d19
00000000002f8708	stp	d3, d5, [sp, #0x98]
00000000002f870c	fnmadd	d3, d6, d5, d4
00000000002f8710	fneg	d4, d6
00000000002f8714	fdiv	d3, d3, d24
00000000002f8718	stp	d3, d4, [sp, #0x88]
00000000002f871c	fdiv	d3, d1, d24
00000000002f8720	fdiv	d1, d2, d24
00000000002f8724	stp	d1, d3, [sp, #0x78]
00000000002f8728	stur	d24, [x29, #-0xa0]
00000000002f872c	fdiv	d0, d0, d24
00000000002f8730	str	d0, [sp, #0x70]
00000000002f8734	fmov	d11, d30
00000000002f8738	fmov	d9, d29
00000000002f873c	ldr	x0, [x27]
00000000002f8740	ldp	d10, d14, [x0, #0x10]
00000000002f8744	ldr	d13, [x0, #0x20]
00000000002f8748	mov	x1, x22
00000000002f874c	mov	x2, x23
00000000002f8750	mov	x3, #0x0
00000000002f8754	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002f8758	ldur	d0, [x29, #-0x100]
00000000002f875c	stp	d10, d14, [sp, #0x1a8]
00000000002f8760	fsub	d5, d10, d0
00000000002f8764	ldr	d0, [sp, #0x1c8]
00000000002f8768	fsub	d4, d14, d0
00000000002f876c	ldr	d0, [sp, #0x1c0]
00000000002f8770	str	d13, [sp, #0x1b8]
00000000002f8774	fsub	d2, d13, d0
; ... (truncated 374 instructions)
```

### `csMinimize::MinimizeUFF::BuildDihedralTerms()`

- **符号原名**：`__ZN10csMinimize11MinimizeUFF18BuildDihedralTermsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：391 行

```asm
0000000000110e74	sub	sp, sp, #0x180
0000000000110e78	stp	d13, d12, [sp, #0xf0]
0000000000110e7c	stp	d11, d10, [sp, #0x100]
0000000000110e80	stp	d9, d8, [sp, #0x110]
0000000000110e84	stp	x28, x27, [sp, #0x120]
0000000000110e88	stp	x26, x25, [sp, #0x130]
0000000000110e8c	stp	x24, x23, [sp, #0x140]
0000000000110e90	stp	x22, x21, [sp, #0x150]
0000000000110e94	stp	x20, x19, [sp, #0x160]
0000000000110e98	stp	x29, x30, [sp, #0x170]
0000000000110e9c	add	x29, sp, #0x170
0000000000110ea0	str	x0, [sp, #0x20]
0000000000110ea4	bl	__ZN10csMinimize9Minimizer20GetMinimizedMoleculeEv
0000000000110ea8	mov	x21, x0
0000000000110eac	mov	w1, #0x20
0000000000110eb0	mov	w2, #0x10
0000000000110eb4	mov	w3, #0x0
0000000000110eb8	mov	x4, #0x0
0000000000110ebc	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000110ec0	mov	x24, x0
0000000000110ec4	ldr	x8, [x21]
0000000000110ec8	ldr	x8, [x8, #0x138]
0000000000110ecc	mov	x0, x21
0000000000110ed0	blr	x8
0000000000110ed4	mov	x19, x0
0000000000110ed8	cmp	w0, #0x1
0000000000110edc	b.lt	0x111334
0000000000110ee0	mov	w22, #0x0
0000000000110ee4	ldr	x8, [sp, #0x20]
0000000000110ee8	add	x23, x8, #0x68
0000000000110eec	add	x9, x8, #0xc8
0000000000110ef0	add	x25, x8, #0xf8
0000000000110ef4	add	x8, x8, #0x8
0000000000110ef8	stp	x9, x8, [sp, #0x10]
0000000000110efc	fmov	d12, #1.00000000
0000000000110f00	adrp	x27, 2196 ; 0x9a4000
0000000000110f04	ldr	x27, [x27, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000110f08	mov	w26, #0x1
0000000000110f0c	str	x24, [sp, #0x8]
0000000000110f10	ldr	x0, [x24, #0x18]
0000000000110f14	ldr	x8, [x0]
0000000000110f18	ldr	x8, [x8, #0x1a8]
0000000000110f1c	mov	x1, x22
0000000000110f20	blr	x8
0000000000110f24	ldp	w1, w2, [x0, #0x14]
0000000000110f28	stp	w2, w1, [x29, #-0x98]
0000000000110f2c	stp	xzr, xzr, [x29, #-0xb0]
0000000000110f30	stur	xzr, [x29, #-0xa0]
0000000000110f34	stp	xzr, xzr, [sp, #0xa8]
0000000000110f38	str	xzr, [sp, #0xb8]
0000000000110f3c	stp	xzr, xzr, [sp, #0x90]
0000000000110f40	str	xzr, [sp, #0xa0]
0000000000110f44	stp	xzr, xzr, [sp, #0x78]
0000000000110f48	str	xzr, [sp, #0x88]
0000000000110f4c	add	x3, sp, #0x90
0000000000110f50	add	x4, sp, #0x78
0000000000110f54	ldr	x0, [sp, #0x20]
0000000000110f58	bl	__ZN10csMinimize11MinimizeUFF15GatherNeighborsEiiRNSt3__16vectorIiNS1_9allocatorIiEEEES6_
0000000000110f5c	ldp	x28, x20, [sp, #0x90]
0000000000110f60	cmp	x28, x20
0000000000110f64	b.eq	0x110fcc
0000000000110f68	str	x28, [sp, #0x28]
0000000000110f6c	add	x3, sp, #0x28
0000000000110f70	add	x4, sp, #0x68
0000000000110f74	mov	x0, x23
0000000000110f78	mov	x1, x28
0000000000110f7c	mov	x2, x27
0000000000110f80	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000110f84	ldp	x8, x9, [x29, #-0xa8]
0000000000110f88	cmp	x8, x9
0000000000110f8c	b.hs	0x110fb8
0000000000110f90	ldr	x9, [x0, #0x28]
0000000000110f94	str	x9, [x8]
0000000000110f98	ldr	x9, [x0, #0x30]
0000000000110f9c	str	x9, [x8, #0x8]
0000000000110fa0	cbz	x9, 0x110fac
0000000000110fa4	add	x9, x9, #0x8
0000000000110fa8	ldadd	x26, x9, [x9]
0000000000110fac	add	x8, x8, #0x10
0000000000110fb0	stur	x8, [x29, #-0xa8]
0000000000110fb4	b	0x110fc4
0000000000110fb8	add	x1, x0, #0x28
0000000000110fbc	sub	x0, x29, #0xb0
0000000000110fc0	bl	__ZNSt3__16vectorINS_10shared_ptrIN10csMinimize5PointEEENS_9allocatorIS4_EEE24__emplace_back_slow_pathIJRS4_EEEvDpOT_
0000000000110fc4	add	x28, x28, #0x4
0000000000110fc8	b	0x110f60
0000000000110fcc	ldp	x28, x20, [sp, #0x78]
0000000000110fd0	cmp	x28, x20
0000000000110fd4	b.eq	0x11103c
0000000000110fd8	str	x28, [sp, #0x28]
0000000000110fdc	add	x3, sp, #0x28
0000000000110fe0	add	x4, sp, #0x68
0000000000110fe4	mov	x0, x23
0000000000110fe8	mov	x1, x28
0000000000110fec	mov	x2, x27
0000000000110ff0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000110ff4	ldp	x8, x9, [sp, #0xb0]
0000000000110ff8	cmp	x8, x9
0000000000110ffc	b.hs	0x111028
0000000000111000	ldr	x9, [x0, #0x28]
0000000000111004	str	x9, [x8]
0000000000111008	ldr	x9, [x0, #0x30]
000000000011100c	str	x9, [x8, #0x8]
0000000000111010	cbz	x9, 0x11101c
0000000000111014	add	x9, x9, #0x8
0000000000111018	ldadd	x26, x9, [x9]
000000000011101c	add	x8, x8, #0x10
0000000000111020	str	x8, [sp, #0xb0]
0000000000111024	b	0x111034
0000000000111028	add	x1, x0, #0x28
000000000011102c	add	x0, sp, #0xa8
0000000000111030	bl	__ZNSt3__16vectorINS_10shared_ptrIN10csMinimize5PointEEENS_9allocatorIS4_EEE24__emplace_back_slow_pathIJRS4_EEEvDpOT_
0000000000111034	add	x28, x28, #0x4
0000000000111038	b	0x110fd0
000000000011103c	ldp	x9, x8, [x29, #-0xb0]
0000000000111040	subs	x20, x8, x9
0000000000111044	b.eq	0x1112e8
0000000000111048	ldp	x9, x8, [sp, #0xa8]
000000000011104c	subs	x21, x8, x9
0000000000111050	b.eq	0x1112e8
0000000000111054	ldp	w2, w1, [x29, #-0x98]
0000000000111058	ldr	x0, [sp, #0x10]
000000000011105c	bl	__ZNK13csForceFields19UniversalForceField21GetDihedralParametersEii
0000000000111060	fmov	d11, d0
0000000000111064	fcmp	d0, #0.0
0000000000111068	b.eq	0x1112e8
000000000011106c	fmov	d8, d1
0000000000111070	fmov	d9, d2
0000000000111074	fmov	d10, d3
0000000000111078	mov	w0, #0x80
000000000011107c	bl	0x889298 ; symbol stub for: __Znwm
0000000000111080	mov	x28, x0
0000000000111084	sub	x8, x29, #0x94
0000000000111088	str	x8, [sp, #0x28]
000000000011108c	sub	x1, x29, #0x94
0000000000111090	add	x3, sp, #0x28
0000000000111094	sub	x4, x29, #0x90
0000000000111098	mov	x0, x23
000000000011109c	mov	x2, x27
00000000001110a0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000001110a4	mov	x24, x0
00000000001110a8	sub	x8, x29, #0x98
00000000001110ac	str	x8, [sp, #0x28]
00000000001110b0	sub	x1, x29, #0x98
00000000001110b4	add	x3, sp, #0x28
00000000001110b8	sub	x4, x29, #0x90
00000000001110bc	mov	x0, x23
00000000001110c0	mov	x2, x27
00000000001110c4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000001110c8	asr	x8, x20, #4
00000000001110cc	asr	x9, x21, #4
00000000001110d0	ucvtf	d0, x8
00000000001110d4	ucvtf	d1, x9
00000000001110d8	fmul	d0, d0, d1
00000000001110dc	fdiv	d0, d12, d0
00000000001110e0	add	x1, x24, #0x28
00000000001110e4	add	x2, x0, #0x28
00000000001110e8	fmul	d0, d0, d11
00000000001110ec	mov	x0, x28
00000000001110f0	fmov	d1, d8
00000000001110f4	fmov	d2, d9
00000000001110f8	fmov	d3, d10
00000000001110fc	bl	__ZN10csMinimize27DihedralCosineExpansionTermC2ERNSt3__110shared_ptrINS_5PointEEES5_dddd
0000000000111100	add	x0, sp, #0x68
0000000000111104	mov	x1, x28
0000000000111108	bl	__ZNSt3__110shared_ptrIN10csMinimize12DihedralTermEEC2B8ue170006INS1_27DihedralCosineExpansionTermEvEEPT_
000000000011110c	ldr	x8, [sp, #0x68]
0000000000111110	add	x0, x8, #0x10
0000000000111114	sub	x9, x29, #0xb0
0000000000111118	cmp	x0, x9
000000000011111c	b.eq	0x111134
0000000000111120	ldp	x1, x2, [x29, #-0xb0]
0000000000111124	sub	x8, x2, x1
0000000000111128	asr	x3, x8, #4
000000000011112c	bl	__ZNSt3__16vectorINS_10shared_ptrIN10csMinimize5PointEEENS_9allocatorIS4_EEE18__assign_with_sizeB8ue170006IPS4_S9_EEvT_T0_l
0000000000111130	ldr	x8, [sp, #0x68]
0000000000111134	add	x0, x8, #0x48
0000000000111138	add	x8, sp, #0xa8
000000000011113c	cmp	x0, x8
0000000000111140	b.eq	0x111154
0000000000111144	ldp	x1, x2, [sp, #0xa8]
0000000000111148	sub	x8, x2, x1
000000000011114c	asr	x3, x8, #4
0000000000111150	bl	__ZNSt3__16vectorINS_10shared_ptrIN10csMinimize5PointEEENS_9allocatorIS4_EEE18__assign_with_sizeB8ue170006IPS4_S9_EEvT_T0_l
0000000000111154	ldp	x20, x21, [sp, #0x90]
0000000000111158	cmp	x20, x21
000000000011115c	b.eq	0x1111ac
0000000000111160	ldp	x24, x28, [sp, #0x78]
0000000000111164	cmp	x24, x28
0000000000111168	b.eq	0x1111a4
000000000011116c	ldr	w8, [x20]
0000000000111170	ldr	w9, [x24]
0000000000111174	mov	x10, x9
0000000000111178	bfi	x10, x8, #32, #32
000000000011117c	cmp	w8, w9
0000000000111180	bfi	x8, x9, #32, #32
0000000000111184	csel	x8, x8, x10, lt
0000000000111188	str	x8, [sp, #0x40]
000000000011118c	add	x1, sp, #0x40
0000000000111190	add	x2, sp, #0x40
0000000000111194	mov	x0, x25
0000000000111198	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS1_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000011119c	add	x24, x24, #0x4
00000000001111a0	b	0x111164
00000000001111a4	add	x20, x20, #0x4
00000000001111a8	b	0x111158
00000000001111ac	ldr	x0, [sp, #0x68]
00000000001111b0	ldr	x8, [x0]
00000000001111b4	ldr	x9, [x8, #0x18]
00000000001111b8	add	x8, sp, #0x28
00000000001111bc	blr	x9
00000000001111c0	ldur	q0, [sp, #0x28]
00000000001111c4	str	q0, [sp, #0x40]
00000000001111c8	ldr	x9, [sp, #0x38]
00000000001111cc	stp	xzr, xzr, [sp, #0x30]
00000000001111d0	str	xzr, [sp, #0x28]
00000000001111d4	ldp	x10, x8, [sp, #0x68]
00000000001111d8	stp	x9, x10, [sp, #0x50]
00000000001111dc	str	x8, [sp, #0x60]
00000000001111e0	cbz	x8, 0x1111ec
00000000001111e4	add	x8, x8, #0x8
00000000001111e8	ldadd	x26, x8, [x8]
00000000001111ec	add	x1, sp, #0x40
00000000001111f0	ldr	x0, [sp, #0x18]
00000000001111f4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE15__emplace_multiIJNS_4pairIKS7_SB_EEEEENS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEDpOT_
00000000001111f8	ldr	x24, [sp, #0x60]
00000000001111fc	cbz	x24, 0x111228
0000000000111200	add	x8, x24, #0x8
0000000000111204	mov	x9, #-0x1
0000000000111208	ldaddal	x9, x8, [x8]
000000000011120c	cbnz	x8, 0x111228
0000000000111210	ldr	x8, [x24]
0000000000111214	ldr	x8, [x8, #0x10]
0000000000111218	mov	x0, x24
000000000011121c	blr	x8
0000000000111220	mov	x0, x24
0000000000111224	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000111228	ldrsb	w8, [sp, #0x57]
000000000011122c	tbz	w8, #0x1f, 0x111238
0000000000111230	ldr	x0, [sp, #0x40]
0000000000111234	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000111238	ldrsb	w8, [sp, #0x3f]
000000000011123c	tbz	w8, #0x1f, 0x111248
0000000000111240	ldr	x0, [sp, #0x28]
0000000000111244	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000111248	ldr	x0, [sp, #0x68]
000000000011124c	ldr	x8, [x0]
0000000000111250	ldr	x9, [x8, #0x18]
0000000000111254	add	x8, sp, #0x40
0000000000111258	blr	x9
; ... (truncated 141 instructions)
```

### `csMinimize::AngleThreeFourierTerm::Report()`

- **符号原名**：`__ZN10csMinimize21AngleThreeFourierTerm6ReportEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：371 行

```asm
000000000030cacc	stp	x28, x27, [sp, #-0x40]!
000000000030cad0	stp	x22, x21, [sp, #0x10]
000000000030cad4	stp	x20, x19, [sp, #0x20]
000000000030cad8	stp	x29, x30, [sp, #0x30]
000000000030cadc	add	x29, sp, #0x30
000000000030cae0	sub	sp, sp, #0x210
000000000030cae4	mov	x20, x0
000000000030cae8	mov	x19, x8
000000000030caec	ldr	x8, [x0]
000000000030caf0	ldr	x9, [x8, #0x18]
000000000030caf4	add	x8, sp, #0x98
000000000030caf8	blr	x9
000000000030cafc	adrp	x1, 1546 ; 0x916000
000000000030cb00	add	x1, x1, #0x19d ; literal pool for: ": "
000000000030cb04	add	x0, sp, #0x98
000000000030cb08	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000030cb0c	add	x21, sp, #0xb0
000000000030cb10	ldr	q0, [x0]
000000000030cb14	ldr	x8, [x0, #0x10]
000000000030cb18	str	x8, [sp, #0xc0]
000000000030cb1c	str	q0, [x21]
000000000030cb20	stp	xzr, xzr, [x0, #0x8]
000000000030cb24	str	xzr, [x0]
000000000030cb28	add	x22, sp, #0x80
000000000030cb2c	add	x8, sp, #0x80
000000000030cb30	mov	x0, x20
000000000030cb34	bl	__ZN10csMinimize9AngleTerm6ReportEv
000000000030cb38	ldrb	w8, [sp, #0x97]
000000000030cb3c	sxtb	w9, w8
000000000030cb40	ldp	x10, x11, [sp, #0x80]
000000000030cb44	cmp	w9, #0x0
000000000030cb48	csel	x1, x10, x22, lt
000000000030cb4c	csel	x2, x11, x8, lt
000000000030cb50	add	x0, sp, #0xb0
000000000030cb54	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000030cb58	ldr	q0, [x0]
000000000030cb5c	ldr	x8, [x0, #0x10]
000000000030cb60	str	x8, [sp, #0xe0]
000000000030cb64	str	q0, [x21, #0x20]
000000000030cb68	stp	xzr, xzr, [x0, #0x8]
000000000030cb6c	str	xzr, [x0]
000000000030cb70	adrp	x1, 1559 ; 0x923000
000000000030cb74	add	x1, x1, #0x80e ; literal pool for: ": f="
000000000030cb78	add	x0, sp, #0xd0
000000000030cb7c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000030cb80	ldr	q0, [x0]
000000000030cb84	ldr	x8, [x0, #0x10]
000000000030cb88	str	x8, [sp, #0x100]
000000000030cb8c	str	q0, [x21, #0x40]
000000000030cb90	stp	xzr, xzr, [x0, #0x8]
000000000030cb94	str	xzr, [x0]
000000000030cb98	ldr	d0, [x20, #0x40]
000000000030cb9c	add	x22, sp, #0x68
000000000030cba0	add	x8, sp, #0x68
000000000030cba4	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
000000000030cba8	ldrb	w8, [sp, #0x7f]
000000000030cbac	sxtb	w9, w8
000000000030cbb0	ldp	x10, x11, [sp, #0x68]
000000000030cbb4	cmp	w9, #0x0
000000000030cbb8	csel	x1, x10, x22, lt
000000000030cbbc	csel	x2, x11, x8, lt
000000000030cbc0	add	x0, sp, #0xf0
000000000030cbc4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000030cbc8	ldr	q0, [x0]
000000000030cbcc	ldr	x8, [x0, #0x10]
000000000030cbd0	str	x8, [sp, #0x120]
000000000030cbd4	str	q0, [x21, #0x60]
000000000030cbd8	stp	xzr, xzr, [x0, #0x8]
000000000030cbdc	str	xzr, [x0]
000000000030cbe0	adrp	x1, 1559 ; 0x923000
000000000030cbe4	add	x1, x1, #0xa6b ; literal pool for: ", c0="
000000000030cbe8	add	x0, sp, #0x110
000000000030cbec	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000030cbf0	ldr	q0, [x0]
000000000030cbf4	ldr	x8, [x0, #0x10]
000000000030cbf8	str	x8, [sp, #0x140]
000000000030cbfc	str	q0, [x21, #0x80]
000000000030cc00	stp	xzr, xzr, [x0, #0x8]
000000000030cc04	str	xzr, [x0]
000000000030cc08	ldr	d0, [x20, #0x48]
000000000030cc0c	add	x22, sp, #0x50
000000000030cc10	add	x8, sp, #0x50
000000000030cc14	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
000000000030cc18	ldrb	w8, [sp, #0x67]
000000000030cc1c	sxtb	w9, w8
000000000030cc20	ldp	x10, x11, [sp, #0x50]
000000000030cc24	cmp	w9, #0x0
000000000030cc28	csel	x1, x10, x22, lt
000000000030cc2c	csel	x2, x11, x8, lt
000000000030cc30	add	x0, sp, #0x130
000000000030cc34	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000030cc38	ldr	q0, [x0]
000000000030cc3c	ldr	x8, [x0, #0x10]
000000000030cc40	stur	x8, [x29, #-0xe0]
000000000030cc44	str	q0, [x21, #0xa0]
000000000030cc48	stp	xzr, xzr, [x0, #0x8]
000000000030cc4c	str	xzr, [x0]
000000000030cc50	adrp	x1, 1559 ; 0x923000
000000000030cc54	add	x1, x1, #0xa71 ; literal pool for: " c1="
000000000030cc58	sub	x0, x29, #0xf0
000000000030cc5c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000030cc60	ldr	q0, [x0]
000000000030cc64	ldr	x8, [x0, #0x10]
000000000030cc68	stur	x8, [x29, #-0xc0]
000000000030cc6c	str	q0, [x21, #0xc0]
000000000030cc70	stp	xzr, xzr, [x0, #0x8]
000000000030cc74	str	xzr, [x0]
000000000030cc78	ldr	d0, [x20, #0x50]
000000000030cc7c	add	x22, sp, #0x38
000000000030cc80	add	x8, sp, #0x38
000000000030cc84	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
000000000030cc88	ldrb	w8, [sp, #0x4f]
000000000030cc8c	sxtb	w9, w8
000000000030cc90	ldp	x10, x11, [sp, #0x38]
000000000030cc94	cmp	w9, #0x0
000000000030cc98	csel	x1, x10, x22, lt
000000000030cc9c	csel	x2, x11, x8, lt
000000000030cca0	sub	x0, x29, #0xd0
000000000030cca4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000030cca8	ldr	q0, [x0]
000000000030ccac	ldr	x8, [x0, #0x10]
000000000030ccb0	stur	x8, [x29, #-0xa0]
000000000030ccb4	str	q0, [x21, #0xe0]
000000000030ccb8	stp	xzr, xzr, [x0, #0x8]
000000000030ccbc	str	xzr, [x0]
000000000030ccc0	adrp	x1, 1559 ; 0x923000
000000000030ccc4	add	x1, x1, #0xa76 ; literal pool for: " c2="
000000000030ccc8	sub	x0, x29, #0xb0
000000000030cccc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000030ccd0	ldr	q0, [x0]
000000000030ccd4	ldr	x8, [x0, #0x10]
000000000030ccd8	stur	x8, [x29, #-0x80]
000000000030ccdc	str	q0, [x21, #0x100]
000000000030cce0	stp	xzr, xzr, [x0, #0x8]
000000000030cce4	str	xzr, [x0]
000000000030cce8	ldr	d0, [x20, #0x58]
000000000030ccec	add	x22, sp, #0x20
000000000030ccf0	add	x8, sp, #0x20
000000000030ccf4	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
000000000030ccf8	ldrb	w8, [sp, #0x37]
000000000030ccfc	sxtb	w9, w8
000000000030cd00	ldp	x10, x11, [sp, #0x20]
000000000030cd04	cmp	w9, #0x0
000000000030cd08	csel	x1, x10, x22, lt
000000000030cd0c	csel	x2, x11, x8, lt
000000000030cd10	sub	x0, x29, #0x90
000000000030cd14	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000030cd18	ldr	q0, [x0]
000000000030cd1c	ldr	x8, [x0, #0x10]
000000000030cd20	stur	x8, [x29, #-0x60]
000000000030cd24	str	q0, [x21, #0x120]
000000000030cd28	stp	xzr, xzr, [x0, #0x8]
000000000030cd2c	str	xzr, [x0]
000000000030cd30	adrp	x1, 1559 ; 0x923000
000000000030cd34	add	x1, x1, #0x818 ; literal pool for: " a="
000000000030cd38	sub	x0, x29, #0x70
000000000030cd3c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000030cd40	ldr	q0, [x0]
000000000030cd44	ldr	x8, [x0, #0x10]
000000000030cd48	stur	x8, [x29, #-0x40]
000000000030cd4c	str	q0, [x21, #0x140]
000000000030cd50	stp	xzr, xzr, [x0, #0x8]
000000000030cd54	str	xzr, [x0]
000000000030cd58	ldr	d0, [x20, #0x60]
000000000030cd5c	adrp	x8, 1613 ; 0x959000
000000000030cd60	ldr	d1, [x8, #0x478]
000000000030cd64	fmul	d0, d0, d1
000000000030cd68	add	x20, sp, #0x8
000000000030cd6c	add	x8, sp, #0x8
000000000030cd70	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
000000000030cd74	ldrb	w8, [sp, #0x1f]
000000000030cd78	sxtb	w9, w8
000000000030cd7c	ldp	x10, x11, [sp, #0x8]
000000000030cd80	cmp	w9, #0x0
000000000030cd84	csel	x1, x10, x20, lt
000000000030cd88	csel	x2, x11, x8, lt
000000000030cd8c	sub	x0, x29, #0x50
000000000030cd90	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000030cd94	ldr	q0, [x0]
000000000030cd98	str	q0, [x19]
000000000030cd9c	ldr	x8, [x0, #0x10]
000000000030cda0	str	x8, [x19, #0x10]
000000000030cda4	stp	xzr, xzr, [x0, #0x8]
000000000030cda8	str	xzr, [x0]
000000000030cdac	ldrsb	w8, [sp, #0x1f]
000000000030cdb0	tbz	w8, #0x1f, 0x30cdbc
000000000030cdb4	ldr	x0, [sp, #0x8]
000000000030cdb8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030cdbc	ldursb	w8, [x29, #-0x39]
000000000030cdc0	tbz	w8, #0x1f, 0x30cdcc
000000000030cdc4	ldur	x0, [x29, #-0x50]
000000000030cdc8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030cdcc	ldursb	w8, [x29, #-0x59]
000000000030cdd0	tbz	w8, #0x1f, 0x30cddc
000000000030cdd4	ldur	x0, [x29, #-0x70]
000000000030cdd8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030cddc	ldrsb	w8, [sp, #0x37]
000000000030cde0	tbz	w8, #0x1f, 0x30cdec
000000000030cde4	ldr	x0, [sp, #0x20]
000000000030cde8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030cdec	ldursb	w8, [x29, #-0x79]
000000000030cdf0	tbz	w8, #0x1f, 0x30cdfc
000000000030cdf4	ldur	x0, [x29, #-0x90]
000000000030cdf8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030cdfc	ldursb	w8, [x29, #-0x99]
000000000030ce00	tbz	w8, #0x1f, 0x30ce0c
000000000030ce04	ldur	x0, [x29, #-0xb0]
000000000030ce08	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ce0c	ldrsb	w8, [sp, #0x4f]
000000000030ce10	tbz	w8, #0x1f, 0x30ce1c
000000000030ce14	ldr	x0, [sp, #0x38]
000000000030ce18	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ce1c	ldursb	w8, [x29, #-0xb9]
000000000030ce20	tbz	w8, #0x1f, 0x30ce2c
000000000030ce24	ldur	x0, [x29, #-0xd0]
000000000030ce28	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ce2c	ldursb	w8, [x29, #-0xd9]
000000000030ce30	tbz	w8, #0x1f, 0x30ce3c
000000000030ce34	ldur	x0, [x29, #-0xf0]
000000000030ce38	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ce3c	ldrsb	w8, [sp, #0x67]
000000000030ce40	tbz	w8, #0x1f, 0x30ce4c
000000000030ce44	ldr	x0, [sp, #0x50]
000000000030ce48	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ce4c	ldrsb	w8, [sp, #0x147]
000000000030ce50	tbz	w8, #0x1f, 0x30ce5c
000000000030ce54	ldr	x0, [sp, #0x130]
000000000030ce58	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ce5c	ldrsb	w8, [sp, #0x127]
000000000030ce60	tbz	w8, #0x1f, 0x30ce6c
000000000030ce64	ldr	x0, [sp, #0x110]
000000000030ce68	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ce6c	ldrsb	w8, [sp, #0x7f]
000000000030ce70	tbz	w8, #0x1f, 0x30ce7c
000000000030ce74	ldr	x0, [sp, #0x68]
000000000030ce78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ce7c	ldrsb	w8, [sp, #0x107]
000000000030ce80	tbz	w8, #0x1f, 0x30ce8c
000000000030ce84	ldr	x0, [sp, #0xf0]
000000000030ce88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ce8c	ldrsb	w8, [sp, #0xe7]
000000000030ce90	tbz	w8, #0x1f, 0x30ce9c
000000000030ce94	ldr	x0, [sp, #0xd0]
000000000030ce98	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ce9c	ldrsb	w8, [sp, #0x97]
000000000030cea0	tbz	w8, #0x1f, 0x30ceac
000000000030cea4	ldr	x0, [sp, #0x80]
000000000030cea8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030ceac	ldrsb	w8, [sp, #0xc7]
000000000030ceb0	tbz	w8, #0x1f, 0x30cebc
; ... (truncated 121 instructions)
```

### `csMinimize::MinimizeUFF::BuildCumulatedDieneDihedralTerms()`

- **符号原名**：`__ZN10csMinimize11MinimizeUFF32BuildCumulatedDieneDihedralTermsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：363 行

```asm
0000000000111490	sub	sp, sp, #0x150
0000000000111494	stp	x28, x27, [sp, #0xf0]
0000000000111498	stp	x26, x25, [sp, #0x100]
000000000011149c	stp	x24, x23, [sp, #0x110]
00000000001114a0	stp	x22, x21, [sp, #0x120]
00000000001114a4	stp	x20, x19, [sp, #0x130]
00000000001114a8	stp	x29, x30, [sp, #0x140]
00000000001114ac	add	x29, sp, #0x140
00000000001114b0	mov	x19, x0
00000000001114b4	add	x20, x0, #0xc8
00000000001114b8	mov	x0, x20
00000000001114bc	bl	__ZNK13csForceFields19UniversalForceField12HasCumulenesEv
00000000001114c0	cbz	w0, 0x1118e0
00000000001114c4	sub	x8, x29, #0x78
00000000001114c8	mov	x0, x20
00000000001114cc	bl	__ZNK13csForceFields19UniversalForceField21GetCumuleneParametersEv
00000000001114d0	ldp	x20, x28, [x29, #-0x78]
00000000001114d4	cmp	x20, x28
00000000001114d8	b.eq	0x1118d0
00000000001114dc	add	x21, x19, #0x68
00000000001114e0	add	x22, x19, #0xf8
00000000001114e4	add	x8, x19, #0x8
00000000001114e8	str	x8, [sp, #0x10]
00000000001114ec	adrp	x24, 2195 ; 0x9a4000
00000000001114f0	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001114f4	mov	w23, #0x1
00000000001114f8	str	x19, [sp, #0x8]
00000000001114fc	stp	xzr, xzr, [x29, #-0x90]
0000000000111500	stur	xzr, [x29, #-0x80]
0000000000111504	stp	xzr, xzr, [sp, #0x98]
0000000000111508	str	xzr, [sp, #0xa8]
000000000011150c	stp	xzr, xzr, [sp, #0x80]
0000000000111510	str	xzr, [sp, #0x90]
0000000000111514	stp	xzr, xzr, [sp, #0x70]
0000000000111518	str	xzr, [sp, #0x68]
000000000011151c	ldr	w1, [x20]
0000000000111520	mov	x25, x20
0000000000111524	ldr	w2, [x25, #0x4]!
0000000000111528	add	x3, sp, #0x80
000000000011152c	add	x4, sp, #0x68
0000000000111530	mov	x0, x19
0000000000111534	bl	__ZN10csMinimize11MinimizeUFF15GatherNeighborsEiiRNSt3__16vectorIiNS1_9allocatorIiEEEES6_
0000000000111538	ldp	x26, x27, [sp, #0x80]
000000000011153c	cmp	x26, x27
0000000000111540	b.eq	0x1115a8
0000000000111544	str	x26, [sp, #0x18]
0000000000111548	add	x3, sp, #0x18
000000000011154c	add	x4, sp, #0x58
0000000000111550	mov	x0, x21
0000000000111554	mov	x1, x26
0000000000111558	mov	x2, x24
000000000011155c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000111560	ldp	x8, x9, [x29, #-0x88]
0000000000111564	cmp	x8, x9
0000000000111568	b.hs	0x111594
000000000011156c	ldr	x9, [x0, #0x28]
0000000000111570	str	x9, [x8]
0000000000111574	ldr	x9, [x0, #0x30]
0000000000111578	str	x9, [x8, #0x8]
000000000011157c	cbz	x9, 0x111588
0000000000111580	add	x9, x9, #0x8
0000000000111584	ldadd	x23, x9, [x9]
0000000000111588	add	x8, x8, #0x10
000000000011158c	stur	x8, [x29, #-0x88]
0000000000111590	b	0x1115a0
0000000000111594	add	x1, x0, #0x28
0000000000111598	sub	x0, x29, #0x90
000000000011159c	bl	__ZNSt3__16vectorINS_10shared_ptrIN10csMinimize5PointEEENS_9allocatorIS4_EEE24__emplace_back_slow_pathIJRS4_EEEvDpOT_
00000000001115a0	add	x26, x26, #0x4
00000000001115a4	b	0x11153c
00000000001115a8	ldp	x26, x27, [sp, #0x68]
00000000001115ac	cmp	x26, x27
00000000001115b0	b.eq	0x111618
00000000001115b4	str	x26, [sp, #0x18]
00000000001115b8	add	x3, sp, #0x18
00000000001115bc	add	x4, sp, #0x58
00000000001115c0	mov	x0, x21
00000000001115c4	mov	x1, x26
00000000001115c8	mov	x2, x24
00000000001115cc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000001115d0	ldp	x8, x9, [sp, #0xa0]
00000000001115d4	cmp	x8, x9
00000000001115d8	b.hs	0x111604
00000000001115dc	ldr	x9, [x0, #0x28]
00000000001115e0	str	x9, [x8]
00000000001115e4	ldr	x9, [x0, #0x30]
00000000001115e8	str	x9, [x8, #0x8]
00000000001115ec	cbz	x9, 0x1115f8
00000000001115f0	add	x9, x9, #0x8
00000000001115f4	ldadd	x23, x9, [x9]
00000000001115f8	add	x8, x8, #0x10
00000000001115fc	str	x8, [sp, #0xa0]
0000000000111600	b	0x111610
0000000000111604	add	x1, x0, #0x28
0000000000111608	add	x0, sp, #0x98
000000000011160c	bl	__ZNSt3__16vectorINS_10shared_ptrIN10csMinimize5PointEEENS_9allocatorIS4_EEE24__emplace_back_slow_pathIJRS4_EEEvDpOT_
0000000000111610	add	x26, x26, #0x4
0000000000111614	b	0x1115ac
0000000000111618	ldp	x9, x8, [x29, #-0x90]
000000000011161c	cmp	x8, x9
0000000000111620	b.eq	0x111880
0000000000111624	ldp	x9, x8, [sp, #0x98]
0000000000111628	cmp	x8, x9
000000000011162c	b.eq	0x111880
0000000000111630	mov	w0, #0x80
0000000000111634	bl	0x889298 ; symbol stub for: __Znwm
0000000000111638	mov	x26, x0
000000000011163c	str	x20, [sp, #0x18]
0000000000111640	add	x3, sp, #0x18
0000000000111644	sub	x4, x29, #0x60
0000000000111648	mov	x0, x21
000000000011164c	mov	x1, x20
0000000000111650	mov	x2, x24
0000000000111654	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000111658	mov	x27, x0
000000000011165c	str	x25, [sp, #0x18]
0000000000111660	add	x3, sp, #0x18
0000000000111664	sub	x4, x29, #0x60
0000000000111668	mov	x0, x21
000000000011166c	mov	x1, x25
0000000000111670	mov	x2, x24
0000000000111674	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000111678	add	x1, x27, #0x28
000000000011167c	add	x2, x0, #0x28
0000000000111680	ldp	d2, d1, [x20, #0x18]
0000000000111684	ldp	d3, d0, [x20, #0x28]
0000000000111688	mov	x0, x26
000000000011168c	bl	__ZN10csMinimize27DihedralCosineExpansionTermC2ERNSt3__110shared_ptrINS_5PointEEES5_dddd
0000000000111690	add	x0, sp, #0x58
0000000000111694	mov	x1, x26
0000000000111698	bl	__ZNSt3__110shared_ptrIN10csMinimize12DihedralTermEEC2B8ue170006INS1_27DihedralCosineExpansionTermEvEEPT_
000000000011169c	ldr	x8, [sp, #0x58]
00000000001116a0	add	x0, x8, #0x10
00000000001116a4	sub	x9, x29, #0x90
00000000001116a8	cmp	x0, x9
00000000001116ac	b.eq	0x1116c4
00000000001116b0	ldp	x1, x2, [x29, #-0x90]
00000000001116b4	sub	x8, x2, x1
00000000001116b8	asr	x3, x8, #4
00000000001116bc	bl	__ZNSt3__16vectorINS_10shared_ptrIN10csMinimize5PointEEENS_9allocatorIS4_EEE18__assign_with_sizeB8ue170006IPS4_S9_EEvT_T0_l
00000000001116c0	ldr	x8, [sp, #0x58]
00000000001116c4	add	x0, x8, #0x48
00000000001116c8	add	x8, sp, #0x98
00000000001116cc	cmp	x0, x8
00000000001116d0	b.eq	0x1116e4
00000000001116d4	ldp	x1, x2, [sp, #0x98]
00000000001116d8	sub	x8, x2, x1
00000000001116dc	asr	x3, x8, #4
00000000001116e0	bl	__ZNSt3__16vectorINS_10shared_ptrIN10csMinimize5PointEEENS_9allocatorIS4_EEE18__assign_with_sizeB8ue170006IPS4_S9_EEvT_T0_l
00000000001116e4	mov	x19, x28
00000000001116e8	ldp	x25, x26, [sp, #0x80]
00000000001116ec	cmp	x25, x26
00000000001116f0	b.eq	0x111740
00000000001116f4	ldp	x27, x28, [sp, #0x68]
00000000001116f8	cmp	x27, x28
00000000001116fc	b.eq	0x111738
0000000000111700	ldr	w8, [x25]
0000000000111704	ldr	w9, [x27]
0000000000111708	mov	x10, x9
000000000011170c	bfi	x10, x8, #32, #32
0000000000111710	cmp	w8, w9
0000000000111714	bfi	x8, x9, #32, #32
0000000000111718	csel	x8, x8, x10, lt
000000000011171c	str	x8, [sp, #0x30]
0000000000111720	add	x1, sp, #0x30
0000000000111724	add	x2, sp, #0x30
0000000000111728	mov	x0, x22
000000000011172c	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS1_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000111730	add	x27, x27, #0x4
0000000000111734	b	0x1116f8
0000000000111738	add	x25, x25, #0x4
000000000011173c	b	0x1116ec
0000000000111740	ldr	x0, [sp, #0x58]
0000000000111744	ldr	x8, [x0]
0000000000111748	ldr	x9, [x8, #0x18]
000000000011174c	add	x8, sp, #0x18
0000000000111750	blr	x9
0000000000111754	ldur	q0, [sp, #0x18]
0000000000111758	str	q0, [sp, #0x30]
000000000011175c	ldr	x9, [sp, #0x28]
0000000000111760	stp	xzr, xzr, [sp, #0x20]
0000000000111764	str	xzr, [sp, #0x18]
0000000000111768	ldp	x10, x8, [sp, #0x58]
000000000011176c	stp	x9, x10, [sp, #0x40]
0000000000111770	str	x8, [sp, #0x50]
0000000000111774	cbz	x8, 0x111780
0000000000111778	add	x8, x8, #0x8
000000000011177c	ldadd	x23, x8, [x8]
0000000000111780	add	x1, sp, #0x30
0000000000111784	ldr	x0, [sp, #0x10]
0000000000111788	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE15__emplace_multiIJNS_4pairIKS7_SB_EEEEENS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEDpOT_
000000000011178c	ldr	x25, [sp, #0x50]
0000000000111790	mov	x28, x19
0000000000111794	cbz	x25, 0x1117c0
0000000000111798	add	x8, x25, #0x8
000000000011179c	mov	x9, #-0x1
00000000001117a0	ldaddal	x9, x8, [x8]
00000000001117a4	cbnz	x8, 0x1117c0
00000000001117a8	ldr	x8, [x25]
00000000001117ac	ldr	x8, [x8, #0x10]
00000000001117b0	mov	x0, x25
00000000001117b4	blr	x8
00000000001117b8	mov	x0, x25
00000000001117bc	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001117c0	ldrsb	w8, [sp, #0x47]
00000000001117c4	ldr	x19, [sp, #0x8]
00000000001117c8	tbz	w8, #0x1f, 0x1117d4
00000000001117cc	ldr	x0, [sp, #0x30]
00000000001117d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001117d4	ldrsb	w8, [sp, #0x2f]
00000000001117d8	tbz	w8, #0x1f, 0x1117e4
00000000001117dc	ldr	x0, [sp, #0x18]
00000000001117e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001117e4	ldr	x0, [sp, #0x58]
00000000001117e8	ldr	x8, [x0]
00000000001117ec	ldr	x9, [x8, #0x18]
00000000001117f0	add	x8, sp, #0x30
00000000001117f4	blr	x9
00000000001117f8	add	x1, sp, #0x30
00000000001117fc	ldr	x0, [sp, #0x10]
0000000000111800	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE13__count_multiIS7_EEmRKT_
0000000000111804	mov	x25, x0
0000000000111808	ldrsb	w8, [sp, #0x47]
000000000011180c	tbz	w8, #0x1f, 0x111818
0000000000111810	ldr	x0, [sp, #0x30]
0000000000111814	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000111818	cmp	x25, #0x1
000000000011181c	b.ne	0x111850
0000000000111820	ldr	x0, [sp, #0x58]
0000000000111824	ldr	x8, [x0]
0000000000111828	ldr	x9, [x8, #0x18]
000000000011182c	add	x8, sp, #0x30
0000000000111830	blr	x9
0000000000111834	add	x1, sp, #0x30
0000000000111838	mov	x0, x19
000000000011183c	bl	__ZN10csMinimize9Minimizer21CreateTermTotalEnergyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000111840	ldrsb	w8, [sp, #0x47]
0000000000111844	tbz	w8, #0x1f, 0x111850
0000000000111848	ldr	x0, [sp, #0x30]
000000000011184c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000111850	ldr	x25, [sp, #0x60]
0000000000111854	cbz	x25, 0x111880
0000000000111858	add	x8, x25, #0x8
000000000011185c	mov	x9, #-0x1
0000000000111860	ldaddal	x9, x8, [x8]
0000000000111864	cbnz	x8, 0x111880
0000000000111868	ldr	x8, [x25]
000000000011186c	ldr	x8, [x8, #0x10]
0000000000111870	mov	x0, x25
0000000000111874	blr	x8
; ... (truncated 113 instructions)
```

### `csMinimize::MinimizeUFF::BuildPoints()`

- **符号原名**：`__ZN10csMinimize11MinimizeUFF11BuildPointsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：350 行

```asm
0000000000110654	sub	sp, sp, #0xc0
0000000000110658	stp	x28, x27, [sp, #0x60]
000000000011065c	stp	x26, x25, [sp, #0x70]
0000000000110660	stp	x24, x23, [sp, #0x80]
0000000000110664	stp	x22, x21, [sp, #0x90]
0000000000110668	stp	x20, x19, [sp, #0xa0]
000000000011066c	stp	x29, x30, [sp, #0xb0]
0000000000110670	add	x29, sp, #0xb0
0000000000110674	mov	x20, x0
0000000000110678	bl	__ZN10csMinimize9Minimizer20GetMinimizedMoleculeEv
000000000011067c	mov	x27, x0
0000000000110680	ldr	x8, [x0]
0000000000110684	ldr	x8, [x8, #0x130]
0000000000110688	blr	x8
000000000011068c	str	w0, [sp, #0xc]
0000000000110690	add	x0, x20, #0xc8
0000000000110694	add	x19, sp, #0x38
0000000000110698	add	x8, sp, #0x38
000000000011069c	bl	__ZNK13csForceFields19UniversalForceField26GetMulticenterAssociationsEv
00000000001106a0	ldr	x26, [sp, #0x38]
00000000001106a4	add	x8, x19, #0x8
00000000001106a8	str	x8, [sp, #0x18]
00000000001106ac	cmp	x26, x8
00000000001106b0	b.eq	0x1107c4
00000000001106b4	add	x22, x20, #0x50
00000000001106b8	adrp	x8, 2222 ; 0x9be000
00000000001106bc	add	x8, x8, #0xc18
00000000001106c0	add	x23, x20, #0x68
00000000001106c4	add	x28, x8, #0x10
00000000001106c8	add	x21, sp, #0x50
00000000001106cc	adrp	x24, 2196 ; 0x9a4000
00000000001106d0	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001106d4	ldr	w1, [x26, #0x20]
00000000001106d8	str	w1, [sp, #0x50]
00000000001106dc	ldr	x8, [x27]
00000000001106e0	ldr	x8, [x8, #0x198]
00000000001106e4	mov	x0, x27
00000000001106e8	blr	x8
00000000001106ec	mov	x25, x0
00000000001106f0	mov	w0, #0x70
00000000001106f4	bl	0x889298 ; symbol stub for: __Znwm
00000000001106f8	mov	x1, x0
00000000001106fc	ldr	w8, [sp, #0x50]
0000000000110700	ldr	d0, [x25, #0x28]
0000000000110704	str	w8, [x1, #0x8]
0000000000110708	ldur	q1, [x25, #0x18]
000000000011070c	str	q1, [x1, #0x10]
0000000000110710	str	d0, [x1, #0x20]
0000000000110714	stp	xzr, xzr, [x1, #0x30]
0000000000110718	str	xzr, [x1, #0x28]
000000000011071c	str	x28, [x1]
0000000000110720	movi.2d	v0, #0000000000000000
0000000000110724	stp	q0, q0, [x1, #0x50]
0000000000110728	str	q0, [x1, #0x40]
000000000011072c	str	x1, [sp, #0x20]
0000000000110730	ldp	x25, x8, [x20, #0x58]
0000000000110734	cmp	x25, x8
0000000000110738	b.hs	0x110750
000000000011073c	mov	x0, x25
0000000000110740	bl	__ZNSt3__110shared_ptrIN10csMinimize12VirtualPointEEC2B8ue170006INS1_20VirtualPointCentroidEvEEPT_
0000000000110744	add	x19, x25, #0x10
0000000000110748	str	x19, [x20, #0x58]
000000000011074c	b	0x110760
0000000000110750	add	x1, sp, #0x20
0000000000110754	mov	x0, x22
0000000000110758	bl	__ZNSt3__16vectorINS_10shared_ptrIN10csMinimize12VirtualPointEEENS_9allocatorIS4_EEE24__emplace_back_slow_pathIJPNS2_20VirtualPointCentroidEEEEvDpOT_
000000000011075c	ldr	x19, [x20, #0x58]
0000000000110760	str	x21, [sp, #0x20]
0000000000110764	add	x1, sp, #0x50
0000000000110768	add	x3, sp, #0x20
000000000011076c	add	x4, sp, #0x30
0000000000110770	mov	x0, x23
0000000000110774	mov	x2, x24
0000000000110778	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000011077c	sub	x1, x19, #0x10
0000000000110780	add	x0, x0, #0x28
0000000000110784	bl	__ZNSt3__110shared_ptrIN10csMinimize5PointEEaSB8ue170006INS1_12VirtualPointEvEERS3_RKNS0_IT_EE
0000000000110788	ldr	x9, [x26, #0x8]
000000000011078c	cbz	x9, 0x1107a0
0000000000110790	mov	x8, x9
0000000000110794	ldr	x9, [x9]
0000000000110798	cbnz	x9, 0x110790
000000000011079c	b	0x1107b4
00000000001107a0	ldr	x8, [x26, #0x10]
00000000001107a4	ldr	x9, [x8]
00000000001107a8	cmp	x9, x26
00000000001107ac	mov	x26, x8
00000000001107b0	b.ne	0x1107a0
00000000001107b4	mov	x26, x8
00000000001107b8	ldr	x9, [sp, #0x18]
00000000001107bc	cmp	x8, x9
00000000001107c0	b.ne	0x1106d4
00000000001107c4	str	wzr, [sp, #0x30]
00000000001107c8	ldr	w19, [sp, #0xc]
00000000001107cc	cmp	w19, #0x1
00000000001107d0	b.lt	0x1109bc
00000000001107d4	mov	w1, #0x0
00000000001107d8	add	x22, x20, #0x68
00000000001107dc	add	x28, x20, #0x70
00000000001107e0	add	x21, x20, #0x20
00000000001107e4	add	x8, x20, #0x38
00000000001107e8	str	x8, [sp, #0x10]
00000000001107ec	adrp	x8, 2224 ; 0x9c0000
00000000001107f0	add	x8, x8, #0x4a0
00000000001107f4	add	x23, x8, #0x10
00000000001107f8	adrp	x25, 2196 ; 0x9a4000
00000000001107fc	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000110800	adrp	x8, 2224 ; 0x9c0000
0000000000110804	add	x8, x8, #0x480
0000000000110808	add	x24, x8, #0x10
000000000011080c	ldr	x9, [x28]
0000000000110810	cbz	x9, 0x110848
0000000000110814	mov	x8, x28
0000000000110818	ldr	w10, [x9, #0x20]
000000000011081c	add	x11, x9, #0x8
0000000000110820	cmp	w10, w1
0000000000110824	csel	x10, x11, x9, lt
0000000000110828	csel	x8, x8, x9, lt
000000000011082c	ldr	x9, [x10]
0000000000110830	cbnz	x9, 0x110818
0000000000110834	cmp	x8, x28
0000000000110838	b.eq	0x110848
000000000011083c	ldr	w8, [x8, #0x20]
0000000000110840	cmp	w1, w8
0000000000110844	b.ge	0x1109ac
0000000000110848	ldr	x8, [x27]
000000000011084c	ldr	x8, [x8, #0x198]
0000000000110850	mov	x0, x27
0000000000110854	blr	x8
0000000000110858	mov	x26, x0
000000000011085c	stp	xzr, xzr, [sp, #0x20]
0000000000110860	ldr	w1, [sp, #0x30]
0000000000110864	mov	x0, x20
0000000000110868	bl	__ZNK10csMinimize9Minimizer12IsAtomFrozenEi
000000000011086c	cbz	w0, 0x1108bc
0000000000110870	mov	w0, #0x28
0000000000110874	bl	0x889298 ; symbol stub for: __Znwm
0000000000110878	mov	x1, x0
000000000011087c	ldr	w8, [sp, #0x30]
0000000000110880	ldr	d0, [x26, #0x28]
0000000000110884	str	x23, [x1]
0000000000110888	str	w8, [x1, #0x8]
000000000011088c	ldur	q1, [x26, #0x18]
0000000000110890	str	q1, [x1, #0x10]
0000000000110894	str	d0, [x1, #0x20]
0000000000110898	str	x1, [sp, #0x50]
000000000011089c	ldp	x26, x8, [x20, #0x40]
00000000001108a0	cmp	x26, x8
00000000001108a4	b.hs	0x110910
00000000001108a8	mov	x0, x26
00000000001108ac	bl	__ZNSt3__110shared_ptrIN10csMinimize5PointEEC2B8ue170006IS2_vEEPT_
00000000001108b0	add	x8, x26, #0x10
00000000001108b4	str	x8, [x20, #0x40]
00000000001108b8	b	0x110920
00000000001108bc	mov	w0, #0x40
00000000001108c0	bl	0x889298 ; symbol stub for: __Znwm
00000000001108c4	mov	x1, x0
00000000001108c8	ldr	w8, [sp, #0x30]
00000000001108cc	ldr	d0, [x26, #0x28]
00000000001108d0	str	w8, [x1, #0x8]
00000000001108d4	ldur	q1, [x26, #0x18]
00000000001108d8	str	q1, [x1, #0x10]
00000000001108dc	str	d0, [x1, #0x20]
00000000001108e0	str	x24, [x1]
00000000001108e4	stp	xzr, xzr, [x1, #0x30]
00000000001108e8	str	xzr, [x1, #0x28]
00000000001108ec	str	x1, [sp, #0x50]
00000000001108f0	ldp	x26, x8, [x20, #0x28]
00000000001108f4	cmp	x26, x8
00000000001108f8	b.hs	0x110930
00000000001108fc	mov	x0, x26
0000000000110900	bl	__ZNSt3__110shared_ptrIN10csMinimize13VariablePointEEC2B8ue170006IS2_vEEPT_
0000000000110904	add	x8, x26, #0x10
0000000000110908	str	x8, [x20, #0x28]
000000000011090c	b	0x110940
0000000000110910	add	x1, sp, #0x50
0000000000110914	ldr	x0, [sp, #0x10]
0000000000110918	bl	__ZNSt3__16vectorINS_10shared_ptrIN10csMinimize5PointEEENS_9allocatorIS4_EEE24__emplace_back_slow_pathIJPS3_EEEvDpOT_
000000000011091c	ldr	x8, [x20, #0x40]
0000000000110920	sub	x1, x8, #0x10
0000000000110924	add	x0, sp, #0x20
0000000000110928	bl	__ZNSt3__110shared_ptrIN10csMinimize5PointEEaSB8ue170006ERKS3_
000000000011092c	b	0x11094c
0000000000110930	add	x1, sp, #0x50
0000000000110934	mov	x0, x21
0000000000110938	bl	__ZNSt3__16vectorINS_10shared_ptrIN10csMinimize13VariablePointEEENS_9allocatorIS4_EEE24__emplace_back_slow_pathIJPS3_EEEvDpOT_
000000000011093c	ldr	x8, [x20, #0x28]
0000000000110940	sub	x1, x8, #0x10
0000000000110944	add	x0, sp, #0x20
0000000000110948	bl	__ZNSt3__110shared_ptrIN10csMinimize5PointEEaSB8ue170006INS1_13VariablePointEvEERS3_RKNS0_IT_EE
000000000011094c	add	x8, sp, #0x30
0000000000110950	str	x8, [sp, #0x50]
0000000000110954	add	x1, sp, #0x30
0000000000110958	add	x3, sp, #0x50
000000000011095c	add	x4, sp, #0x58
0000000000110960	mov	x0, x22
0000000000110964	mov	x2, x25
0000000000110968	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000011096c	add	x0, x0, #0x28
0000000000110970	add	x1, sp, #0x20
0000000000110974	bl	__ZNSt3__110shared_ptrIN10csMinimize5PointEEaSB8ue170006ERKS3_
0000000000110978	ldr	x26, [sp, #0x28]
000000000011097c	cbz	x26, 0x1109a8
0000000000110980	add	x8, x26, #0x8
0000000000110984	mov	x9, #-0x1
0000000000110988	ldaddal	x9, x8, [x8]
000000000011098c	cbnz	x8, 0x1109a8
0000000000110990	ldr	x8, [x26]
0000000000110994	ldr	x8, [x8, #0x10]
0000000000110998	mov	x0, x26
000000000011099c	blr	x8
00000000001109a0	mov	x0, x26
00000000001109a4	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001109a8	ldr	w1, [sp, #0x30]
00000000001109ac	add	w1, w1, #0x1
00000000001109b0	str	w1, [sp, #0x30]
00000000001109b4	cmp	w1, w19
00000000001109b8	b.lt	0x11080c
00000000001109bc	ldr	x28, [sp, #0x38]
00000000001109c0	ldr	x8, [sp, #0x18]
00000000001109c4	cmp	x28, x8
00000000001109c8	b.eq	0x110b34
00000000001109cc	add	x20, x20, #0x68
00000000001109d0	adrp	x21, 2196 ; 0x9a4000
00000000001109d4	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001109d8	add	x23, sp, #0x30
00000000001109dc	adrp	x22, 2222 ; 0x9be000
00000000001109e0	add	x22, x22, #0xc48
00000000001109e4	adrp	x24, 2222 ; 0x9be000
00000000001109e8	add	x24, x24, #0xc58
00000000001109ec	str	x27, [sp, #0x10]
00000000001109f0	ldr	w1, [x28, #0x20]
00000000001109f4	str	w1, [sp, #0x50]
00000000001109f8	ldr	x8, [x27]
00000000001109fc	ldr	x8, [x8, #0x198]
0000000000110a00	mov	x0, x27
0000000000110a04	blr	x8
0000000000110a08	add	x8, sp, #0x50
0000000000110a0c	str	x8, [sp, #0x20]
0000000000110a10	add	x1, sp, #0x50
0000000000110a14	add	x3, sp, #0x20
0000000000110a18	add	x4, sp, #0x30
0000000000110a1c	mov	x0, x20
0000000000110a20	mov	x2, x21
0000000000110a24	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000110a28	ldr	x0, [x0, #0x28]
0000000000110a2c	cbz	x0, 0x110a4c
0000000000110a30	mov	x1, x22
0000000000110a34	adrp	x2, 2222 ; 0x9be000
0000000000110a38	add	x2, x2, #0xc88
; ... (truncated 100 instructions)
```

### `csMinimize::AngleSimpleFourierTerm::Report()`

- **符号原名**：`__ZN10csMinimize22AngleSimpleFourierTerm6ReportEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：310 行

```asm
00000000004af6d8	sub	sp, sp, #0x1e0
00000000004af6dc	stp	x22, x21, [sp, #0x1b0]
00000000004af6e0	stp	x20, x19, [sp, #0x1c0]
00000000004af6e4	stp	x29, x30, [sp, #0x1d0]
00000000004af6e8	add	x29, sp, #0x1d0
00000000004af6ec	mov	x20, x0
00000000004af6f0	mov	x19, x8
00000000004af6f4	ldr	x8, [x0]
00000000004af6f8	ldr	x9, [x8, #0x18]
00000000004af6fc	add	x8, sp, #0x78
00000000004af700	blr	x9
00000000004af704	adrp	x1, 1127 ; 0x916000
00000000004af708	add	x1, x1, #0x19d ; literal pool for: ": "
00000000004af70c	add	x0, sp, #0x78
00000000004af710	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004af714	ldr	q0, [x0]
00000000004af718	ldr	x8, [x0, #0x10]
00000000004af71c	str	x8, [sp, #0xa0]
00000000004af720	str	q0, [sp, #0x90]
00000000004af724	stp	xzr, xzr, [x0, #0x8]
00000000004af728	str	xzr, [x0]
00000000004af72c	add	x21, sp, #0x60
00000000004af730	add	x8, sp, #0x60
00000000004af734	mov	x0, x20
00000000004af738	bl	__ZN10csMinimize9AngleTerm6ReportEv
00000000004af73c	ldrb	w8, [sp, #0x77]
00000000004af740	sxtb	w9, w8
00000000004af744	ldp	x10, x11, [sp, #0x60]
00000000004af748	cmp	w9, #0x0
00000000004af74c	csel	x1, x10, x21, lt
00000000004af750	csel	x2, x11, x8, lt
00000000004af754	add	x0, sp, #0x90
00000000004af758	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004af75c	ldr	q0, [x0]
00000000004af760	ldr	x8, [x0, #0x10]
00000000004af764	str	x8, [sp, #0xc0]
00000000004af768	str	q0, [sp, #0xb0]
00000000004af76c	stp	xzr, xzr, [x0, #0x8]
00000000004af770	str	xzr, [x0]
00000000004af774	adrp	x1, 1140 ; 0x923000
00000000004af778	add	x1, x1, #0x80e ; literal pool for: ": f="
00000000004af77c	add	x0, sp, #0xb0
00000000004af780	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004af784	ldr	q0, [x0]
00000000004af788	ldr	x8, [x0, #0x10]
00000000004af78c	str	x8, [sp, #0xe0]
00000000004af790	str	q0, [sp, #0xd0]
00000000004af794	stp	xzr, xzr, [x0, #0x8]
00000000004af798	str	xzr, [x0]
00000000004af79c	ldr	d0, [x20, #0x40]
00000000004af7a0	add	x21, sp, #0x48
00000000004af7a4	add	x8, sp, #0x48
00000000004af7a8	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
00000000004af7ac	ldrb	w8, [sp, #0x5f]
00000000004af7b0	sxtb	w9, w8
00000000004af7b4	ldp	x10, x11, [sp, #0x48]
00000000004af7b8	cmp	w9, #0x0
00000000004af7bc	csel	x1, x10, x21, lt
00000000004af7c0	csel	x2, x11, x8, lt
00000000004af7c4	add	x0, sp, #0xd0
00000000004af7c8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004af7cc	ldr	q0, [x0]
00000000004af7d0	ldr	x8, [x0, #0x10]
00000000004af7d4	stur	x8, [x29, #-0xd0]
00000000004af7d8	stur	q0, [x29, #-0xe0]
00000000004af7dc	stp	xzr, xzr, [x0, #0x8]
00000000004af7e0	str	xzr, [x0]
00000000004af7e4	adrp	x1, 1140 ; 0x923000
00000000004af7e8	add	x1, x1, #0x813 ; literal pool for: ", p="
00000000004af7ec	sub	x0, x29, #0xe0
00000000004af7f0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004af7f4	ldr	q0, [x0]
00000000004af7f8	ldr	x8, [x0, #0x10]
00000000004af7fc	stur	x8, [x29, #-0xb0]
00000000004af800	stur	q0, [x29, #-0xc0]
00000000004af804	stp	xzr, xzr, [x0, #0x8]
00000000004af808	str	xzr, [x0]
00000000004af80c	ldr	d0, [x20, #0x48]
00000000004af810	add	x21, sp, #0x30
00000000004af814	add	x8, sp, #0x30
00000000004af818	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
00000000004af81c	ldrb	w8, [sp, #0x47]
00000000004af820	sxtb	w9, w8
00000000004af824	ldp	x10, x11, [sp, #0x30]
00000000004af828	cmp	w9, #0x0
00000000004af82c	csel	x1, x10, x21, lt
00000000004af830	csel	x2, x11, x8, lt
00000000004af834	sub	x0, x29, #0xc0
00000000004af838	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004af83c	ldr	q0, [x0]
00000000004af840	ldr	x8, [x0, #0x10]
00000000004af844	stur	x8, [x29, #-0x90]
00000000004af848	stur	q0, [x29, #-0xa0]
00000000004af84c	stp	xzr, xzr, [x0, #0x8]
00000000004af850	str	xzr, [x0]
00000000004af854	adrp	x1, 1147 ; 0x92a000
00000000004af858	add	x1, x1, #0xba1 ; literal pool for: " c="
00000000004af85c	sub	x0, x29, #0xa0
00000000004af860	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004af864	ldr	q0, [x0]
00000000004af868	ldr	x8, [x0, #0x10]
00000000004af86c	stur	x8, [x29, #-0x70]
00000000004af870	stur	q0, [x29, #-0x80]
00000000004af874	stp	xzr, xzr, [x0, #0x8]
00000000004af878	str	xzr, [x0]
00000000004af87c	ldr	d0, [x20, #0x50]
00000000004af880	add	x21, sp, #0x18
00000000004af884	add	x8, sp, #0x18
00000000004af888	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
00000000004af88c	ldrb	w8, [sp, #0x2f]
00000000004af890	sxtb	w9, w8
00000000004af894	ldp	x10, x11, [sp, #0x18]
00000000004af898	cmp	w9, #0x0
00000000004af89c	csel	x1, x10, x21, lt
00000000004af8a0	csel	x2, x11, x8, lt
00000000004af8a4	sub	x0, x29, #0x80
00000000004af8a8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004af8ac	ldr	q0, [x0]
00000000004af8b0	ldr	x8, [x0, #0x10]
00000000004af8b4	stur	x8, [x29, #-0x50]
00000000004af8b8	stur	q0, [x29, #-0x60]
00000000004af8bc	stp	xzr, xzr, [x0, #0x8]
00000000004af8c0	str	xzr, [x0]
00000000004af8c4	adrp	x1, 1140 ; 0x923000
00000000004af8c8	add	x1, x1, #0x818 ; literal pool for: " a="
00000000004af8cc	sub	x0, x29, #0x60
00000000004af8d0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004af8d4	ldr	q0, [x0]
00000000004af8d8	ldr	x8, [x0, #0x10]
00000000004af8dc	stur	x8, [x29, #-0x30]
00000000004af8e0	stur	q0, [x29, #-0x40]
00000000004af8e4	stp	xzr, xzr, [x0, #0x8]
00000000004af8e8	str	xzr, [x0]
00000000004af8ec	ldr	d0, [x20, #0x58]
00000000004af8f0	adrp	x8, 1194 ; 0x959000
00000000004af8f4	ldr	d1, [x8, #0x478]
00000000004af8f8	fmul	d0, d0, d1
00000000004af8fc	mov	x20, sp
00000000004af900	mov	x8, sp
00000000004af904	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
00000000004af908	ldrb	w8, [sp, #0x17]
00000000004af90c	sxtb	w9, w8
00000000004af910	ldp	x10, x11, [sp]
00000000004af914	cmp	w9, #0x0
00000000004af918	csel	x1, x10, x20, lt
00000000004af91c	csel	x2, x11, x8, lt
00000000004af920	sub	x0, x29, #0x40
00000000004af924	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004af928	ldr	q0, [x0]
00000000004af92c	str	q0, [x19]
00000000004af930	ldr	x8, [x0, #0x10]
00000000004af934	str	x8, [x19, #0x10]
00000000004af938	stp	xzr, xzr, [x0, #0x8]
00000000004af93c	str	xzr, [x0]
00000000004af940	ldrsb	w8, [sp, #0x17]
00000000004af944	tbz	w8, #0x1f, 0x4af950
00000000004af948	ldr	x0, [sp]
00000000004af94c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004af950	ldursb	w8, [x29, #-0x29]
00000000004af954	tbz	w8, #0x1f, 0x4af960
00000000004af958	ldur	x0, [x29, #-0x40]
00000000004af95c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004af960	ldursb	w8, [x29, #-0x49]
00000000004af964	tbz	w8, #0x1f, 0x4af970
00000000004af968	ldur	x0, [x29, #-0x60]
00000000004af96c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004af970	ldrsb	w8, [sp, #0x2f]
00000000004af974	tbz	w8, #0x1f, 0x4af980
00000000004af978	ldr	x0, [sp, #0x18]
00000000004af97c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004af980	ldursb	w8, [x29, #-0x69]
00000000004af984	tbz	w8, #0x1f, 0x4af990
00000000004af988	ldur	x0, [x29, #-0x80]
00000000004af98c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004af990	ldursb	w8, [x29, #-0x89]
00000000004af994	tbz	w8, #0x1f, 0x4af9a0
00000000004af998	ldur	x0, [x29, #-0xa0]
00000000004af99c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004af9a0	ldrsb	w8, [sp, #0x47]
00000000004af9a4	tbz	w8, #0x1f, 0x4af9b0
00000000004af9a8	ldr	x0, [sp, #0x30]
00000000004af9ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004af9b0	ldursb	w8, [x29, #-0xa9]
00000000004af9b4	tbz	w8, #0x1f, 0x4af9c0
00000000004af9b8	ldur	x0, [x29, #-0xc0]
00000000004af9bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004af9c0	ldursb	w8, [x29, #-0xc9]
00000000004af9c4	tbz	w8, #0x1f, 0x4af9d0
00000000004af9c8	ldur	x0, [x29, #-0xe0]
00000000004af9cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004af9d0	ldrsb	w8, [sp, #0x5f]
00000000004af9d4	tbz	w8, #0x1f, 0x4af9e0
00000000004af9d8	ldr	x0, [sp, #0x48]
00000000004af9dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004af9e0	ldrsb	w8, [sp, #0xe7]
00000000004af9e4	tbz	w8, #0x1f, 0x4af9f0
00000000004af9e8	ldr	x0, [sp, #0xd0]
00000000004af9ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004af9f0	ldrsb	w8, [sp, #0xc7]
00000000004af9f4	tbz	w8, #0x1f, 0x4afa00
00000000004af9f8	ldr	x0, [sp, #0xb0]
00000000004af9fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004afa00	ldrsb	w8, [sp, #0x77]
00000000004afa04	tbz	w8, #0x1f, 0x4afa10
00000000004afa08	ldr	x0, [sp, #0x60]
00000000004afa0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004afa10	ldrsb	w8, [sp, #0xa7]
00000000004afa14	tbz	w8, #0x1f, 0x4afa20
00000000004afa18	ldr	x0, [sp, #0x90]
00000000004afa1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004afa20	ldrsb	w8, [sp, #0x8f]
00000000004afa24	tbz	w8, #0x1f, 0x4afa30
00000000004afa28	ldr	x0, [sp, #0x78]
00000000004afa2c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004afa30	ldp	x29, x30, [sp, #0x1d0]
00000000004afa34	ldp	x20, x19, [sp, #0x1c0]
00000000004afa38	ldp	x22, x21, [sp, #0x1b0]
00000000004afa3c	add	sp, sp, #0x1e0
00000000004afa40	ret
00000000004afa44	mov	x19, x0
00000000004afa48	ldrsb	w8, [sp, #0x17]
00000000004afa4c	tbz	w8, #0x1f, 0x4afa60
00000000004afa50	ldr	x0, [sp]
00000000004afa54	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004afa58	b	0x4afa60
00000000004afa5c	mov	x19, x0
00000000004afa60	ldursb	w8, [x29, #-0x29]
00000000004afa64	tbz	w8, #0x1f, 0x4afa78
00000000004afa68	ldur	x0, [x29, #-0x40]
00000000004afa6c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004afa70	b	0x4afa78
00000000004afa74	mov	x19, x0
00000000004afa78	ldursb	w8, [x29, #-0x49]
00000000004afa7c	tbz	w8, #0x1f, 0x4afa90
00000000004afa80	ldur	x0, [x29, #-0x60]
00000000004afa84	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004afa88	b	0x4afa90
00000000004afa8c	mov	x19, x0
00000000004afa90	ldrsb	w8, [sp, #0x2f]
00000000004afa94	tbz	w8, #0x1f, 0x4afaa8
00000000004afa98	ldr	x0, [sp, #0x18]
00000000004afa9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004afaa0	b	0x4afaa8
00000000004afaa4	mov	x19, x0
00000000004afaa8	ldursb	w8, [x29, #-0x69]
00000000004afaac	tbz	w8, #0x1f, 0x4afac0
00000000004afab0	ldur	x0, [x29, #-0x80]
00000000004afab4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004afab8	b	0x4afac0
00000000004afabc	mov	x19, x0
; ... (truncated 60 instructions)
```

### `csMinimize::AngleSimpleCosineTerm::Report()`

- **符号原名**：`__ZN10csMinimize21AngleSimpleCosineTerm6ReportEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：310 行

```asm
000000000050bc4c	sub	sp, sp, #0x1e0
000000000050bc50	stp	x22, x21, [sp, #0x1b0]
000000000050bc54	stp	x20, x19, [sp, #0x1c0]
000000000050bc58	stp	x29, x30, [sp, #0x1d0]
000000000050bc5c	add	x29, sp, #0x1d0
000000000050bc60	mov	x20, x0
000000000050bc64	mov	x19, x8
000000000050bc68	ldr	x8, [x0]
000000000050bc6c	ldr	x9, [x8, #0x18]
000000000050bc70	add	x8, sp, #0x78
000000000050bc74	blr	x9
000000000050bc78	adrp	x1, 1035 ; 0x916000
000000000050bc7c	add	x1, x1, #0x19d ; literal pool for: ": "
000000000050bc80	add	x0, sp, #0x78
000000000050bc84	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000050bc88	ldr	q0, [x0]
000000000050bc8c	ldr	x8, [x0, #0x10]
000000000050bc90	str	x8, [sp, #0xa0]
000000000050bc94	str	q0, [sp, #0x90]
000000000050bc98	stp	xzr, xzr, [x0, #0x8]
000000000050bc9c	str	xzr, [x0]
000000000050bca0	add	x21, sp, #0x60
000000000050bca4	add	x8, sp, #0x60
000000000050bca8	mov	x0, x20
000000000050bcac	bl	__ZN10csMinimize9AngleTerm6ReportEv
000000000050bcb0	ldrb	w8, [sp, #0x77]
000000000050bcb4	sxtb	w9, w8
000000000050bcb8	ldp	x10, x11, [sp, #0x60]
000000000050bcbc	cmp	w9, #0x0
000000000050bcc0	csel	x1, x10, x21, lt
000000000050bcc4	csel	x2, x11, x8, lt
000000000050bcc8	add	x0, sp, #0x90
000000000050bccc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000050bcd0	ldr	q0, [x0]
000000000050bcd4	ldr	x8, [x0, #0x10]
000000000050bcd8	str	x8, [sp, #0xc0]
000000000050bcdc	str	q0, [sp, #0xb0]
000000000050bce0	stp	xzr, xzr, [x0, #0x8]
000000000050bce4	str	xzr, [x0]
000000000050bce8	adrp	x1, 1048 ; 0x923000
000000000050bcec	add	x1, x1, #0x80e ; literal pool for: ": f="
000000000050bcf0	add	x0, sp, #0xb0
000000000050bcf4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000050bcf8	ldr	q0, [x0]
000000000050bcfc	ldr	x8, [x0, #0x10]
000000000050bd00	str	x8, [sp, #0xe0]
000000000050bd04	str	q0, [sp, #0xd0]
000000000050bd08	stp	xzr, xzr, [x0, #0x8]
000000000050bd0c	str	xzr, [x0]
000000000050bd10	ldr	d0, [x20, #0x40]
000000000050bd14	add	x21, sp, #0x48
000000000050bd18	add	x8, sp, #0x48
000000000050bd1c	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
000000000050bd20	ldrb	w8, [sp, #0x5f]
000000000050bd24	sxtb	w9, w8
000000000050bd28	ldp	x10, x11, [sp, #0x48]
000000000050bd2c	cmp	w9, #0x0
000000000050bd30	csel	x1, x10, x21, lt
000000000050bd34	csel	x2, x11, x8, lt
000000000050bd38	add	x0, sp, #0xd0
000000000050bd3c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000050bd40	ldr	q0, [x0]
000000000050bd44	ldr	x8, [x0, #0x10]
000000000050bd48	stur	x8, [x29, #-0xd0]
000000000050bd4c	stur	q0, [x29, #-0xe0]
000000000050bd50	stp	xzr, xzr, [x0, #0x8]
000000000050bd54	str	xzr, [x0]
000000000050bd58	adrp	x1, 1048 ; 0x923000
000000000050bd5c	add	x1, x1, #0x813 ; literal pool for: ", p="
000000000050bd60	sub	x0, x29, #0xe0
000000000050bd64	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000050bd68	ldr	q0, [x0]
000000000050bd6c	ldr	x8, [x0, #0x10]
000000000050bd70	stur	x8, [x29, #-0xb0]
000000000050bd74	stur	q0, [x29, #-0xc0]
000000000050bd78	stp	xzr, xzr, [x0, #0x8]
000000000050bd7c	str	xzr, [x0]
000000000050bd80	ldr	d0, [x20, #0x50]
000000000050bd84	add	x21, sp, #0x30
000000000050bd88	add	x8, sp, #0x30
000000000050bd8c	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
000000000050bd90	ldrb	w8, [sp, #0x47]
000000000050bd94	sxtb	w9, w8
000000000050bd98	ldp	x10, x11, [sp, #0x30]
000000000050bd9c	cmp	w9, #0x0
000000000050bda0	csel	x1, x10, x21, lt
000000000050bda4	csel	x2, x11, x8, lt
000000000050bda8	sub	x0, x29, #0xc0
000000000050bdac	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000050bdb0	ldr	q0, [x0]
000000000050bdb4	ldr	x8, [x0, #0x10]
000000000050bdb8	stur	x8, [x29, #-0x90]
000000000050bdbc	stur	q0, [x29, #-0xa0]
000000000050bdc0	stp	xzr, xzr, [x0, #0x8]
000000000050bdc4	str	xzr, [x0]
000000000050bdc8	adrp	x1, 1058 ; 0x92d000
000000000050bdcc	add	x1, x1, #0xb9b ; literal pool for: " ph="
000000000050bdd0	sub	x0, x29, #0xa0
000000000050bdd4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000050bdd8	ldr	q0, [x0]
000000000050bddc	ldr	x8, [x0, #0x10]
000000000050bde0	stur	x8, [x29, #-0x70]
000000000050bde4	stur	q0, [x29, #-0x80]
000000000050bde8	stp	xzr, xzr, [x0, #0x8]
000000000050bdec	str	xzr, [x0]
000000000050bdf0	ldr	d0, [x20, #0x48]
000000000050bdf4	add	x21, sp, #0x18
000000000050bdf8	add	x8, sp, #0x18
000000000050bdfc	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
000000000050be00	ldrb	w8, [sp, #0x2f]
000000000050be04	sxtb	w9, w8
000000000050be08	ldp	x10, x11, [sp, #0x18]
000000000050be0c	cmp	w9, #0x0
000000000050be10	csel	x1, x10, x21, lt
000000000050be14	csel	x2, x11, x8, lt
000000000050be18	sub	x0, x29, #0x80
000000000050be1c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000050be20	ldr	q0, [x0]
000000000050be24	ldr	x8, [x0, #0x10]
000000000050be28	stur	x8, [x29, #-0x50]
000000000050be2c	stur	q0, [x29, #-0x60]
000000000050be30	stp	xzr, xzr, [x0, #0x8]
000000000050be34	str	xzr, [x0]
000000000050be38	adrp	x1, 1048 ; 0x923000
000000000050be3c	add	x1, x1, #0x818 ; literal pool for: " a="
000000000050be40	sub	x0, x29, #0x60
000000000050be44	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000050be48	ldr	q0, [x0]
000000000050be4c	ldr	x8, [x0, #0x10]
000000000050be50	stur	x8, [x29, #-0x30]
000000000050be54	stur	q0, [x29, #-0x40]
000000000050be58	stp	xzr, xzr, [x0, #0x8]
000000000050be5c	str	xzr, [x0]
000000000050be60	ldr	d0, [x20, #0x58]
000000000050be64	adrp	x8, 1102 ; 0x959000
000000000050be68	ldr	d1, [x8, #0x478]
000000000050be6c	fmul	d0, d0, d1
000000000050be70	mov	x20, sp
000000000050be74	mov	x8, sp
000000000050be78	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
000000000050be7c	ldrb	w8, [sp, #0x17]
000000000050be80	sxtb	w9, w8
000000000050be84	ldp	x10, x11, [sp]
000000000050be88	cmp	w9, #0x0
000000000050be8c	csel	x1, x10, x20, lt
000000000050be90	csel	x2, x11, x8, lt
000000000050be94	sub	x0, x29, #0x40
000000000050be98	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000050be9c	ldr	q0, [x0]
000000000050bea0	str	q0, [x19]
000000000050bea4	ldr	x8, [x0, #0x10]
000000000050bea8	str	x8, [x19, #0x10]
000000000050beac	stp	xzr, xzr, [x0, #0x8]
000000000050beb0	str	xzr, [x0]
000000000050beb4	ldrsb	w8, [sp, #0x17]
000000000050beb8	tbz	w8, #0x1f, 0x50bec4
000000000050bebc	ldr	x0, [sp]
000000000050bec0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bec4	ldursb	w8, [x29, #-0x29]
000000000050bec8	tbz	w8, #0x1f, 0x50bed4
000000000050becc	ldur	x0, [x29, #-0x40]
000000000050bed0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bed4	ldursb	w8, [x29, #-0x49]
000000000050bed8	tbz	w8, #0x1f, 0x50bee4
000000000050bedc	ldur	x0, [x29, #-0x60]
000000000050bee0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bee4	ldrsb	w8, [sp, #0x2f]
000000000050bee8	tbz	w8, #0x1f, 0x50bef4
000000000050beec	ldr	x0, [sp, #0x18]
000000000050bef0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bef4	ldursb	w8, [x29, #-0x69]
000000000050bef8	tbz	w8, #0x1f, 0x50bf04
000000000050befc	ldur	x0, [x29, #-0x80]
000000000050bf00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bf04	ldursb	w8, [x29, #-0x89]
000000000050bf08	tbz	w8, #0x1f, 0x50bf14
000000000050bf0c	ldur	x0, [x29, #-0xa0]
000000000050bf10	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bf14	ldrsb	w8, [sp, #0x47]
000000000050bf18	tbz	w8, #0x1f, 0x50bf24
000000000050bf1c	ldr	x0, [sp, #0x30]
000000000050bf20	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bf24	ldursb	w8, [x29, #-0xa9]
000000000050bf28	tbz	w8, #0x1f, 0x50bf34
000000000050bf2c	ldur	x0, [x29, #-0xc0]
000000000050bf30	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bf34	ldursb	w8, [x29, #-0xc9]
000000000050bf38	tbz	w8, #0x1f, 0x50bf44
000000000050bf3c	ldur	x0, [x29, #-0xe0]
000000000050bf40	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bf44	ldrsb	w8, [sp, #0x5f]
000000000050bf48	tbz	w8, #0x1f, 0x50bf54
000000000050bf4c	ldr	x0, [sp, #0x48]
000000000050bf50	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bf54	ldrsb	w8, [sp, #0xe7]
000000000050bf58	tbz	w8, #0x1f, 0x50bf64
000000000050bf5c	ldr	x0, [sp, #0xd0]
000000000050bf60	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bf64	ldrsb	w8, [sp, #0xc7]
000000000050bf68	tbz	w8, #0x1f, 0x50bf74
000000000050bf6c	ldr	x0, [sp, #0xb0]
000000000050bf70	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bf74	ldrsb	w8, [sp, #0x77]
000000000050bf78	tbz	w8, #0x1f, 0x50bf84
000000000050bf7c	ldr	x0, [sp, #0x60]
000000000050bf80	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bf84	ldrsb	w8, [sp, #0xa7]
000000000050bf88	tbz	w8, #0x1f, 0x50bf94
000000000050bf8c	ldr	x0, [sp, #0x90]
000000000050bf90	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bf94	ldrsb	w8, [sp, #0x8f]
000000000050bf98	tbz	w8, #0x1f, 0x50bfa4
000000000050bf9c	ldr	x0, [sp, #0x78]
000000000050bfa0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bfa4	ldp	x29, x30, [sp, #0x1d0]
000000000050bfa8	ldp	x20, x19, [sp, #0x1c0]
000000000050bfac	ldp	x22, x21, [sp, #0x1b0]
000000000050bfb0	add	sp, sp, #0x1e0
000000000050bfb4	ret
000000000050bfb8	mov	x19, x0
000000000050bfbc	ldrsb	w8, [sp, #0x17]
000000000050bfc0	tbz	w8, #0x1f, 0x50bfd4
000000000050bfc4	ldr	x0, [sp]
000000000050bfc8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bfcc	b	0x50bfd4
000000000050bfd0	mov	x19, x0
000000000050bfd4	ldursb	w8, [x29, #-0x29]
000000000050bfd8	tbz	w8, #0x1f, 0x50bfec
000000000050bfdc	ldur	x0, [x29, #-0x40]
000000000050bfe0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bfe4	b	0x50bfec
000000000050bfe8	mov	x19, x0
000000000050bfec	ldursb	w8, [x29, #-0x49]
000000000050bff0	tbz	w8, #0x1f, 0x50c004
000000000050bff4	ldur	x0, [x29, #-0x60]
000000000050bff8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050bffc	b	0x50c004
000000000050c000	mov	x19, x0
000000000050c004	ldrsb	w8, [sp, #0x2f]
000000000050c008	tbz	w8, #0x1f, 0x50c01c
000000000050c00c	ldr	x0, [sp, #0x18]
000000000050c010	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050c014	b	0x50c01c
000000000050c018	mov	x19, x0
000000000050c01c	ldursb	w8, [x29, #-0x69]
000000000050c020	tbz	w8, #0x1f, 0x50c034
000000000050c024	ldur	x0, [x29, #-0x80]
000000000050c028	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050c02c	b	0x50c034
000000000050c030	mov	x19, x0
; ... (truncated 60 instructions)
```

### `csMinimize::DihedralCosineExpansionTerm::Report()`

- **符号原名**：`__ZN10csMinimize27DihedralCosineExpansionTerm6ReportEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：307 行

```asm
00000000002f8e54	sub	sp, sp, #0x1e0
00000000002f8e58	stp	x22, x21, [sp, #0x1b0]
00000000002f8e5c	stp	x20, x19, [sp, #0x1c0]
00000000002f8e60	stp	x29, x30, [sp, #0x1d0]
00000000002f8e64	add	x29, sp, #0x1d0
00000000002f8e68	mov	x20, x0
00000000002f8e6c	mov	x19, x8
00000000002f8e70	ldr	x8, [x0]
00000000002f8e74	ldr	x9, [x8, #0x18]
00000000002f8e78	add	x8, sp, #0x78
00000000002f8e7c	blr	x9
00000000002f8e80	adrp	x1, 1566 ; 0x916000
00000000002f8e84	add	x1, x1, #0x19d ; literal pool for: ": "
00000000002f8e88	add	x0, sp, #0x78
00000000002f8e8c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002f8e90	ldr	q0, [x0]
00000000002f8e94	ldr	x8, [x0, #0x10]
00000000002f8e98	str	x8, [sp, #0xa0]
00000000002f8e9c	str	q0, [sp, #0x90]
00000000002f8ea0	stp	xzr, xzr, [x0, #0x8]
00000000002f8ea4	str	xzr, [x0]
00000000002f8ea8	add	x21, sp, #0x60
00000000002f8eac	add	x8, sp, #0x60
00000000002f8eb0	mov	x0, x20
00000000002f8eb4	bl	__ZN10csMinimize12DihedralTerm6ReportEv
00000000002f8eb8	ldrb	w8, [sp, #0x77]
00000000002f8ebc	sxtb	w9, w8
00000000002f8ec0	ldp	x10, x11, [sp, #0x60]
00000000002f8ec4	cmp	w9, #0x0
00000000002f8ec8	csel	x1, x10, x21, lt
00000000002f8ecc	csel	x2, x11, x8, lt
00000000002f8ed0	add	x0, sp, #0x90
00000000002f8ed4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002f8ed8	ldr	q0, [x0]
00000000002f8edc	ldr	x8, [x0, #0x10]
00000000002f8ee0	str	x8, [sp, #0xc0]
00000000002f8ee4	str	q0, [sp, #0xb0]
00000000002f8ee8	stp	xzr, xzr, [x0, #0x8]
00000000002f8eec	str	xzr, [x0]
00000000002f8ef0	adrp	x1, 1579 ; 0x923000
00000000002f8ef4	add	x1, x1, #0x80e ; literal pool for: ": f="
00000000002f8ef8	add	x0, sp, #0xb0
00000000002f8efc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002f8f00	ldr	q0, [x0]
00000000002f8f04	ldr	x8, [x0, #0x10]
00000000002f8f08	str	x8, [sp, #0xe0]
00000000002f8f0c	str	q0, [sp, #0xd0]
00000000002f8f10	stp	xzr, xzr, [x0, #0x8]
00000000002f8f14	str	xzr, [x0]
00000000002f8f18	ldr	d0, [x20, #0x60]
00000000002f8f1c	add	x21, sp, #0x48
00000000002f8f20	add	x8, sp, #0x48
00000000002f8f24	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
00000000002f8f28	ldrb	w8, [sp, #0x5f]
00000000002f8f2c	sxtb	w9, w8
00000000002f8f30	ldp	x10, x11, [sp, #0x48]
00000000002f8f34	cmp	w9, #0x0
00000000002f8f38	csel	x1, x10, x21, lt
00000000002f8f3c	csel	x2, x11, x8, lt
00000000002f8f40	add	x0, sp, #0xd0
00000000002f8f44	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002f8f48	ldr	q0, [x0]
00000000002f8f4c	ldr	x8, [x0, #0x10]
00000000002f8f50	stur	x8, [x29, #-0xd0]
00000000002f8f54	stur	q0, [x29, #-0xe0]
00000000002f8f58	stp	xzr, xzr, [x0, #0x8]
00000000002f8f5c	str	xzr, [x0]
00000000002f8f60	adrp	x1, 1579 ; 0x923000
00000000002f8f64	add	x1, x1, #0x813 ; literal pool for: ", p="
00000000002f8f68	sub	x0, x29, #0xe0
00000000002f8f6c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002f8f70	ldr	q0, [x0]
00000000002f8f74	ldr	x8, [x0, #0x10]
00000000002f8f78	stur	x8, [x29, #-0xb0]
00000000002f8f7c	stur	q0, [x29, #-0xc0]
00000000002f8f80	stp	xzr, xzr, [x0, #0x8]
00000000002f8f84	str	xzr, [x0]
00000000002f8f88	ldr	d0, [x20, #0x78]
00000000002f8f8c	add	x21, sp, #0x30
00000000002f8f90	add	x8, sp, #0x30
00000000002f8f94	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
00000000002f8f98	ldrb	w8, [sp, #0x47]
00000000002f8f9c	sxtb	w9, w8
00000000002f8fa0	ldp	x10, x11, [sp, #0x30]
00000000002f8fa4	cmp	w9, #0x0
00000000002f8fa8	csel	x1, x10, x21, lt
00000000002f8fac	csel	x2, x11, x8, lt
00000000002f8fb0	sub	x0, x29, #0xc0
00000000002f8fb4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002f8fb8	ldr	q0, [x0]
00000000002f8fbc	ldr	x8, [x0, #0x10]
00000000002f8fc0	stur	x8, [x29, #-0x90]
00000000002f8fc4	stur	q0, [x29, #-0xa0]
00000000002f8fc8	stp	xzr, xzr, [x0, #0x8]
00000000002f8fcc	str	xzr, [x0]
00000000002f8fd0	adrp	x1, 1579 ; 0x923000
00000000002f8fd4	add	x1, x1, #0x818 ; literal pool for: " a="
00000000002f8fd8	sub	x0, x29, #0xa0
00000000002f8fdc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002f8fe0	ldr	q0, [x0]
00000000002f8fe4	ldr	x8, [x0, #0x10]
00000000002f8fe8	stur	x8, [x29, #-0x70]
00000000002f8fec	stur	q0, [x29, #-0x80]
00000000002f8ff0	stp	xzr, xzr, [x0, #0x8]
00000000002f8ff4	str	xzr, [x0]
00000000002f8ff8	ldr	d0, [x20, #0x70]
00000000002f8ffc	add	x21, sp, #0x18
00000000002f9000	add	x8, sp, #0x18
00000000002f9004	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
00000000002f9008	ldrb	w8, [sp, #0x2f]
00000000002f900c	sxtb	w9, w8
00000000002f9010	ldp	x10, x11, [sp, #0x18]
00000000002f9014	cmp	w9, #0x0
00000000002f9018	csel	x1, x10, x21, lt
00000000002f901c	csel	x2, x11, x8, lt
00000000002f9020	sub	x0, x29, #0x80
00000000002f9024	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002f9028	ldr	q0, [x0]
00000000002f902c	ldr	x8, [x0, #0x10]
00000000002f9030	stur	x8, [x29, #-0x50]
00000000002f9034	stur	q0, [x29, #-0x60]
00000000002f9038	stp	xzr, xzr, [x0, #0x8]
00000000002f903c	str	xzr, [x0]
00000000002f9040	adrp	x1, 1578 ; 0x923000
00000000002f9044	add	x1, x1, #0x81c ; literal pool for: " cf="
00000000002f9048	sub	x0, x29, #0x60
00000000002f904c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002f9050	ldr	q0, [x0]
00000000002f9054	ldr	x8, [x0, #0x10]
00000000002f9058	stur	x8, [x29, #-0x30]
00000000002f905c	stur	q0, [x29, #-0x40]
00000000002f9060	stp	xzr, xzr, [x0, #0x8]
00000000002f9064	str	xzr, [x0]
00000000002f9068	ldr	d0, [x20, #0x68]
00000000002f906c	mov	x20, sp
00000000002f9070	mov	x8, sp
00000000002f9074	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
00000000002f9078	ldrb	w8, [sp, #0x17]
00000000002f907c	sxtb	w9, w8
00000000002f9080	ldp	x10, x11, [sp]
00000000002f9084	cmp	w9, #0x0
00000000002f9088	csel	x1, x10, x20, lt
00000000002f908c	csel	x2, x11, x8, lt
00000000002f9090	sub	x0, x29, #0x40
00000000002f9094	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002f9098	ldr	q0, [x0]
00000000002f909c	str	q0, [x19]
00000000002f90a0	ldr	x8, [x0, #0x10]
00000000002f90a4	str	x8, [x19, #0x10]
00000000002f90a8	stp	xzr, xzr, [x0, #0x8]
00000000002f90ac	str	xzr, [x0]
00000000002f90b0	ldrsb	w8, [sp, #0x17]
00000000002f90b4	tbz	w8, #0x1f, 0x2f90c0
00000000002f90b8	ldr	x0, [sp]
00000000002f90bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f90c0	ldursb	w8, [x29, #-0x29]
00000000002f90c4	tbz	w8, #0x1f, 0x2f90d0
00000000002f90c8	ldur	x0, [x29, #-0x40]
00000000002f90cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f90d0	ldursb	w8, [x29, #-0x49]
00000000002f90d4	tbz	w8, #0x1f, 0x2f90e0
00000000002f90d8	ldur	x0, [x29, #-0x60]
00000000002f90dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f90e0	ldrsb	w8, [sp, #0x2f]
00000000002f90e4	tbz	w8, #0x1f, 0x2f90f0
00000000002f90e8	ldr	x0, [sp, #0x18]
00000000002f90ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f90f0	ldursb	w8, [x29, #-0x69]
00000000002f90f4	tbz	w8, #0x1f, 0x2f9100
00000000002f90f8	ldur	x0, [x29, #-0x80]
00000000002f90fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f9100	ldursb	w8, [x29, #-0x89]
00000000002f9104	tbz	w8, #0x1f, 0x2f9110
00000000002f9108	ldur	x0, [x29, #-0xa0]
00000000002f910c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f9110	ldrsb	w8, [sp, #0x47]
00000000002f9114	tbz	w8, #0x1f, 0x2f9120
00000000002f9118	ldr	x0, [sp, #0x30]
00000000002f911c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f9120	ldursb	w8, [x29, #-0xa9]
00000000002f9124	tbz	w8, #0x1f, 0x2f9130
00000000002f9128	ldur	x0, [x29, #-0xc0]
00000000002f912c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f9130	ldursb	w8, [x29, #-0xc9]
00000000002f9134	tbz	w8, #0x1f, 0x2f9140
00000000002f9138	ldur	x0, [x29, #-0xe0]
00000000002f913c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f9140	ldrsb	w8, [sp, #0x5f]
00000000002f9144	tbz	w8, #0x1f, 0x2f9150
00000000002f9148	ldr	x0, [sp, #0x48]
00000000002f914c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f9150	ldrsb	w8, [sp, #0xe7]
00000000002f9154	tbz	w8, #0x1f, 0x2f9160
00000000002f9158	ldr	x0, [sp, #0xd0]
00000000002f915c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f9160	ldrsb	w8, [sp, #0xc7]
00000000002f9164	tbz	w8, #0x1f, 0x2f9170
00000000002f9168	ldr	x0, [sp, #0xb0]
00000000002f916c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f9170	ldrsb	w8, [sp, #0x77]
00000000002f9174	tbz	w8, #0x1f, 0x2f9180
00000000002f9178	ldr	x0, [sp, #0x60]
00000000002f917c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f9180	ldrsb	w8, [sp, #0xa7]
00000000002f9184	tbz	w8, #0x1f, 0x2f9190
00000000002f9188	ldr	x0, [sp, #0x90]
00000000002f918c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f9190	ldrsb	w8, [sp, #0x8f]
00000000002f9194	tbz	w8, #0x1f, 0x2f91a0
00000000002f9198	ldr	x0, [sp, #0x78]
00000000002f919c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f91a0	ldp	x29, x30, [sp, #0x1d0]
00000000002f91a4	ldp	x20, x19, [sp, #0x1c0]
00000000002f91a8	ldp	x22, x21, [sp, #0x1b0]
00000000002f91ac	add	sp, sp, #0x1e0
00000000002f91b0	ret
00000000002f91b4	mov	x19, x0
00000000002f91b8	ldrsb	w8, [sp, #0x17]
00000000002f91bc	tbz	w8, #0x1f, 0x2f91d0
00000000002f91c0	ldr	x0, [sp]
00000000002f91c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f91c8	b	0x2f91d0
00000000002f91cc	mov	x19, x0
00000000002f91d0	ldursb	w8, [x29, #-0x29]
00000000002f91d4	tbz	w8, #0x1f, 0x2f91e8
00000000002f91d8	ldur	x0, [x29, #-0x40]
00000000002f91dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f91e0	b	0x2f91e8
00000000002f91e4	mov	x19, x0
00000000002f91e8	ldursb	w8, [x29, #-0x49]
00000000002f91ec	tbz	w8, #0x1f, 0x2f9200
00000000002f91f0	ldur	x0, [x29, #-0x60]
00000000002f91f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f91f8	b	0x2f9200
00000000002f91fc	mov	x19, x0
00000000002f9200	ldrsb	w8, [sp, #0x2f]
00000000002f9204	tbz	w8, #0x1f, 0x2f9218
00000000002f9208	ldr	x0, [sp, #0x18]
00000000002f920c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f9210	b	0x2f9218
00000000002f9214	mov	x19, x0
00000000002f9218	ldursb	w8, [x29, #-0x69]
00000000002f921c	tbz	w8, #0x1f, 0x2f9230
00000000002f9220	ldur	x0, [x29, #-0x80]
00000000002f9224	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f9228	b	0x2f9230
00000000002f922c	mov	x19, x0
00000000002f9230	ldursb	w8, [x29, #-0x89]
00000000002f9234	tbz	w8, #0x1f, 0x2f9248
00000000002f9238	ldur	x0, [x29, #-0xa0]
; ... (truncated 57 instructions)
```

### `csMinimize::InversionThreeFourierTerm::Report()`

- **符号原名**：`__ZN10csMinimize25InversionThreeFourierTerm6ReportEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：307 行

```asm
000000000063fa80	sub	sp, sp, #0x1e0
000000000063fa84	stp	x22, x21, [sp, #0x1b0]
000000000063fa88	stp	x20, x19, [sp, #0x1c0]
000000000063fa8c	stp	x29, x30, [sp, #0x1d0]
000000000063fa90	add	x29, sp, #0x1d0
000000000063fa94	mov	x20, x0
000000000063fa98	mov	x19, x8
000000000063fa9c	ldr	x8, [x0]
000000000063faa0	ldr	x9, [x8, #0x18]
000000000063faa4	add	x8, sp, #0x78
000000000063faa8	blr	x9
000000000063faac	adrp	x1, 727 ; 0x916000
000000000063fab0	add	x1, x1, #0x19d ; literal pool for: ": "
000000000063fab4	add	x0, sp, #0x78
000000000063fab8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000063fabc	ldr	q0, [x0]
000000000063fac0	ldr	x8, [x0, #0x10]
000000000063fac4	str	x8, [sp, #0xa0]
000000000063fac8	str	q0, [sp, #0x90]
000000000063facc	stp	xzr, xzr, [x0, #0x8]
000000000063fad0	str	xzr, [x0]
000000000063fad4	add	x21, sp, #0x60
000000000063fad8	add	x8, sp, #0x60
000000000063fadc	mov	x0, x20
000000000063fae0	bl	__ZN10csMinimize13InversionTerm6ReportEv
000000000063fae4	ldrb	w8, [sp, #0x77]
000000000063fae8	sxtb	w9, w8
000000000063faec	ldp	x10, x11, [sp, #0x60]
000000000063faf0	cmp	w9, #0x0
000000000063faf4	csel	x1, x10, x21, lt
000000000063faf8	csel	x2, x11, x8, lt
000000000063fafc	add	x0, sp, #0x90
000000000063fb00	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000063fb04	ldr	q0, [x0]
000000000063fb08	ldr	x8, [x0, #0x10]
000000000063fb0c	str	x8, [sp, #0xc0]
000000000063fb10	str	q0, [sp, #0xb0]
000000000063fb14	stp	xzr, xzr, [x0, #0x8]
000000000063fb18	str	xzr, [x0]
000000000063fb1c	adrp	x1, 740 ; 0x923000
000000000063fb20	add	x1, x1, #0x80e ; literal pool for: ": f="
000000000063fb24	add	x0, sp, #0xb0
000000000063fb28	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000063fb2c	ldr	q0, [x0]
000000000063fb30	ldr	x8, [x0, #0x10]
000000000063fb34	str	x8, [sp, #0xe0]
000000000063fb38	str	q0, [sp, #0xd0]
000000000063fb3c	stp	xzr, xzr, [x0, #0x8]
000000000063fb40	str	xzr, [x0]
000000000063fb44	ldr	d0, [x20, #0x50]
000000000063fb48	add	x21, sp, #0x48
000000000063fb4c	add	x8, sp, #0x48
000000000063fb50	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
000000000063fb54	ldrb	w8, [sp, #0x5f]
000000000063fb58	sxtb	w9, w8
000000000063fb5c	ldp	x10, x11, [sp, #0x48]
000000000063fb60	cmp	w9, #0x0
000000000063fb64	csel	x1, x10, x21, lt
000000000063fb68	csel	x2, x11, x8, lt
000000000063fb6c	add	x0, sp, #0xd0
000000000063fb70	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000063fb74	ldr	q0, [x0]
000000000063fb78	ldr	x8, [x0, #0x10]
000000000063fb7c	stur	x8, [x29, #-0xd0]
000000000063fb80	stur	q0, [x29, #-0xe0]
000000000063fb84	stp	xzr, xzr, [x0, #0x8]
000000000063fb88	str	xzr, [x0]
000000000063fb8c	adrp	x1, 740 ; 0x923000
000000000063fb90	add	x1, x1, #0xa6b ; literal pool for: ", c0="
000000000063fb94	sub	x0, x29, #0xe0
000000000063fb98	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000063fb9c	ldr	q0, [x0]
000000000063fba0	ldr	x8, [x0, #0x10]
000000000063fba4	stur	x8, [x29, #-0xb0]
000000000063fba8	stur	q0, [x29, #-0xc0]
000000000063fbac	stp	xzr, xzr, [x0, #0x8]
000000000063fbb0	str	xzr, [x0]
000000000063fbb4	ldr	d0, [x20, #0x58]
000000000063fbb8	add	x21, sp, #0x30
000000000063fbbc	add	x8, sp, #0x30
000000000063fbc0	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
000000000063fbc4	ldrb	w8, [sp, #0x47]
000000000063fbc8	sxtb	w9, w8
000000000063fbcc	ldp	x10, x11, [sp, #0x30]
000000000063fbd0	cmp	w9, #0x0
000000000063fbd4	csel	x1, x10, x21, lt
000000000063fbd8	csel	x2, x11, x8, lt
000000000063fbdc	sub	x0, x29, #0xc0
000000000063fbe0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000063fbe4	ldr	q0, [x0]
000000000063fbe8	ldr	x8, [x0, #0x10]
000000000063fbec	stur	x8, [x29, #-0x90]
000000000063fbf0	stur	q0, [x29, #-0xa0]
000000000063fbf4	stp	xzr, xzr, [x0, #0x8]
000000000063fbf8	str	xzr, [x0]
000000000063fbfc	adrp	x1, 740 ; 0x923000
000000000063fc00	add	x1, x1, #0xa71 ; literal pool for: " c1="
000000000063fc04	sub	x0, x29, #0xa0
000000000063fc08	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000063fc0c	ldr	q0, [x0]
000000000063fc10	ldr	x8, [x0, #0x10]
000000000063fc14	stur	x8, [x29, #-0x70]
000000000063fc18	stur	q0, [x29, #-0x80]
000000000063fc1c	stp	xzr, xzr, [x0, #0x8]
000000000063fc20	str	xzr, [x0]
000000000063fc24	ldr	d0, [x20, #0x60]
000000000063fc28	add	x21, sp, #0x18
000000000063fc2c	add	x8, sp, #0x18
000000000063fc30	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
000000000063fc34	ldrb	w8, [sp, #0x2f]
000000000063fc38	sxtb	w9, w8
000000000063fc3c	ldp	x10, x11, [sp, #0x18]
000000000063fc40	cmp	w9, #0x0
000000000063fc44	csel	x1, x10, x21, lt
000000000063fc48	csel	x2, x11, x8, lt
000000000063fc4c	sub	x0, x29, #0x80
000000000063fc50	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000063fc54	ldr	q0, [x0]
000000000063fc58	ldr	x8, [x0, #0x10]
000000000063fc5c	stur	x8, [x29, #-0x50]
000000000063fc60	stur	q0, [x29, #-0x60]
000000000063fc64	stp	xzr, xzr, [x0, #0x8]
000000000063fc68	str	xzr, [x0]
000000000063fc6c	adrp	x1, 740 ; 0x923000
000000000063fc70	add	x1, x1, #0xa76 ; literal pool for: " c2="
000000000063fc74	sub	x0, x29, #0x60
000000000063fc78	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000063fc7c	ldr	q0, [x0]
000000000063fc80	ldr	x8, [x0, #0x10]
000000000063fc84	stur	x8, [x29, #-0x30]
000000000063fc88	stur	q0, [x29, #-0x40]
000000000063fc8c	stp	xzr, xzr, [x0, #0x8]
000000000063fc90	str	xzr, [x0]
000000000063fc94	ldr	d0, [x20, #0x68]
000000000063fc98	mov	x20, sp
000000000063fc9c	mov	x8, sp
000000000063fca0	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
000000000063fca4	ldrb	w8, [sp, #0x17]
000000000063fca8	sxtb	w9, w8
000000000063fcac	ldp	x10, x11, [sp]
000000000063fcb0	cmp	w9, #0x0
000000000063fcb4	csel	x1, x10, x20, lt
000000000063fcb8	csel	x2, x11, x8, lt
000000000063fcbc	sub	x0, x29, #0x40
000000000063fcc0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000063fcc4	ldr	q0, [x0]
000000000063fcc8	str	q0, [x19]
000000000063fccc	ldr	x8, [x0, #0x10]
000000000063fcd0	str	x8, [x19, #0x10]
000000000063fcd4	stp	xzr, xzr, [x0, #0x8]
000000000063fcd8	str	xzr, [x0]
000000000063fcdc	ldrsb	w8, [sp, #0x17]
000000000063fce0	tbz	w8, #0x1f, 0x63fcec
000000000063fce4	ldr	x0, [sp]
000000000063fce8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fcec	ldursb	w8, [x29, #-0x29]
000000000063fcf0	tbz	w8, #0x1f, 0x63fcfc
000000000063fcf4	ldur	x0, [x29, #-0x40]
000000000063fcf8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fcfc	ldursb	w8, [x29, #-0x49]
000000000063fd00	tbz	w8, #0x1f, 0x63fd0c
000000000063fd04	ldur	x0, [x29, #-0x60]
000000000063fd08	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fd0c	ldrsb	w8, [sp, #0x2f]
000000000063fd10	tbz	w8, #0x1f, 0x63fd1c
000000000063fd14	ldr	x0, [sp, #0x18]
000000000063fd18	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fd1c	ldursb	w8, [x29, #-0x69]
000000000063fd20	tbz	w8, #0x1f, 0x63fd2c
000000000063fd24	ldur	x0, [x29, #-0x80]
000000000063fd28	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fd2c	ldursb	w8, [x29, #-0x89]
000000000063fd30	tbz	w8, #0x1f, 0x63fd3c
000000000063fd34	ldur	x0, [x29, #-0xa0]
000000000063fd38	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fd3c	ldrsb	w8, [sp, #0x47]
000000000063fd40	tbz	w8, #0x1f, 0x63fd4c
000000000063fd44	ldr	x0, [sp, #0x30]
000000000063fd48	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fd4c	ldursb	w8, [x29, #-0xa9]
000000000063fd50	tbz	w8, #0x1f, 0x63fd5c
000000000063fd54	ldur	x0, [x29, #-0xc0]
000000000063fd58	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fd5c	ldursb	w8, [x29, #-0xc9]
000000000063fd60	tbz	w8, #0x1f, 0x63fd6c
000000000063fd64	ldur	x0, [x29, #-0xe0]
000000000063fd68	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fd6c	ldrsb	w8, [sp, #0x5f]
000000000063fd70	tbz	w8, #0x1f, 0x63fd7c
000000000063fd74	ldr	x0, [sp, #0x48]
000000000063fd78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fd7c	ldrsb	w8, [sp, #0xe7]
000000000063fd80	tbz	w8, #0x1f, 0x63fd8c
000000000063fd84	ldr	x0, [sp, #0xd0]
000000000063fd88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fd8c	ldrsb	w8, [sp, #0xc7]
000000000063fd90	tbz	w8, #0x1f, 0x63fd9c
000000000063fd94	ldr	x0, [sp, #0xb0]
000000000063fd98	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fd9c	ldrsb	w8, [sp, #0x77]
000000000063fda0	tbz	w8, #0x1f, 0x63fdac
000000000063fda4	ldr	x0, [sp, #0x60]
000000000063fda8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fdac	ldrsb	w8, [sp, #0xa7]
000000000063fdb0	tbz	w8, #0x1f, 0x63fdbc
000000000063fdb4	ldr	x0, [sp, #0x90]
000000000063fdb8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fdbc	ldrsb	w8, [sp, #0x8f]
000000000063fdc0	tbz	w8, #0x1f, 0x63fdcc
000000000063fdc4	ldr	x0, [sp, #0x78]
000000000063fdc8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fdcc	ldp	x29, x30, [sp, #0x1d0]
000000000063fdd0	ldp	x20, x19, [sp, #0x1c0]
000000000063fdd4	ldp	x22, x21, [sp, #0x1b0]
000000000063fdd8	add	sp, sp, #0x1e0
000000000063fddc	ret
000000000063fde0	mov	x19, x0
000000000063fde4	ldrsb	w8, [sp, #0x17]
000000000063fde8	tbz	w8, #0x1f, 0x63fdfc
000000000063fdec	ldr	x0, [sp]
000000000063fdf0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fdf4	b	0x63fdfc
000000000063fdf8	mov	x19, x0
000000000063fdfc	ldursb	w8, [x29, #-0x29]
000000000063fe00	tbz	w8, #0x1f, 0x63fe14
000000000063fe04	ldur	x0, [x29, #-0x40]
000000000063fe08	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fe0c	b	0x63fe14
000000000063fe10	mov	x19, x0
000000000063fe14	ldursb	w8, [x29, #-0x49]
000000000063fe18	tbz	w8, #0x1f, 0x63fe2c
000000000063fe1c	ldur	x0, [x29, #-0x60]
000000000063fe20	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fe24	b	0x63fe2c
000000000063fe28	mov	x19, x0
000000000063fe2c	ldrsb	w8, [sp, #0x2f]
000000000063fe30	tbz	w8, #0x1f, 0x63fe44
000000000063fe34	ldr	x0, [sp, #0x18]
000000000063fe38	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fe3c	b	0x63fe44
000000000063fe40	mov	x19, x0
000000000063fe44	ldursb	w8, [x29, #-0x69]
000000000063fe48	tbz	w8, #0x1f, 0x63fe5c
000000000063fe4c	ldur	x0, [x29, #-0x80]
000000000063fe50	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063fe54	b	0x63fe5c
000000000063fe58	mov	x19, x0
000000000063fe5c	ldursb	w8, [x29, #-0x89]
000000000063fe60	tbz	w8, #0x1f, 0x63fe74
000000000063fe64	ldur	x0, [x29, #-0xa0]
; ... (truncated 57 instructions)
```

### `csMinimize::MinimizeUFF::AddAngleTerm(int, int, int)`

- **符号原名**：`__ZN10csMinimize11MinimizeUFF12AddAngleTermEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：302 行

```asm
00000000001129a4	sub	sp, sp, #0x100
00000000001129a8	stp	x24, x23, [sp, #0xc0]
00000000001129ac	stp	x22, x21, [sp, #0xd0]
00000000001129b0	stp	x20, x19, [sp, #0xe0]
00000000001129b4	stp	x29, x30, [sp, #0xf0]
00000000001129b8	add	x29, sp, #0xf0
00000000001129bc	mov	x20, x3
00000000001129c0	mov	x21, x2
00000000001129c4	mov	x19, x0
00000000001129c8	stp	w2, w1, [x29, #-0x38]
00000000001129cc	stur	w3, [x29, #-0x3c]
00000000001129d0	mov	x1, x2
00000000001129d4	mov	x2, x3
00000000001129d8	bl	__ZNK10csMinimize9Minimizer16IsAtomPairFrozenEii
00000000001129dc	tbnz	w0, #0x0, 0x112d94
00000000001129e0	add	x0, x19, #0xf8
00000000001129e4	mov	w8, w20
00000000001129e8	mov	w9, w21
00000000001129ec	mov	x10, x9
00000000001129f0	bfi	x10, x8, #32, #32
00000000001129f4	bfi	x8, x9, #32, #32
00000000001129f8	cmp	w21, w20
00000000001129fc	csel	x8, x10, x8, lt
0000000000112a00	str	x8, [sp, #0x60]
0000000000112a04	add	x1, sp, #0x60
0000000000112a08	add	x2, sp, #0x60
0000000000112a0c	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS1_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000112a10	add	x0, x19, #0xc8
0000000000112a14	ldp	w2, w1, [x29, #-0x38]
0000000000112a18	ldur	w3, [x29, #-0x3c]
0000000000112a1c	add	x8, sp, #0x60
0000000000112a20	bl	__ZNK13csForceFields19UniversalForceField18GetAngleParametersEiii
0000000000112a24	stp	xzr, xzr, [sp, #0x50]
0000000000112a28	ldr	w8, [sp, #0x60]
0000000000112a2c	cmp	w8, #0x2
0000000000112a30	b.eq	0x112ba4
0000000000112a34	cmp	w8, #0x1
0000000000112a38	b.eq	0x112af0
0000000000112a3c	cbnz	w8, 0x112dac
0000000000112a40	mov	w0, #0x60
0000000000112a44	bl	0x889298 ; symbol stub for: __Znwm
0000000000112a48	mov	x20, x0
0000000000112a4c	add	x21, x19, #0x68
0000000000112a50	sub	x8, x29, #0x38
0000000000112a54	str	x8, [sp, #0x20]
0000000000112a58	adrp	x2, 2194 ; 0x9a4000
0000000000112a5c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000112a60	sub	x1, x29, #0x38
0000000000112a64	add	x3, sp, #0x20
0000000000112a68	add	x4, sp, #0x8
0000000000112a6c	mov	x0, x21
0000000000112a70	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000112a74	mov	x22, x0
0000000000112a78	sub	x8, x29, #0x34
0000000000112a7c	str	x8, [sp, #0x20]
0000000000112a80	adrp	x2, 2194 ; 0x9a4000
0000000000112a84	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000112a88	sub	x1, x29, #0x34
0000000000112a8c	add	x3, sp, #0x20
0000000000112a90	add	x4, sp, #0x8
0000000000112a94	mov	x0, x21
0000000000112a98	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000112a9c	mov	x23, x0
0000000000112aa0	sub	x8, x29, #0x3c
0000000000112aa4	str	x8, [sp, #0x20]
0000000000112aa8	adrp	x2, 2194 ; 0x9a4000
0000000000112aac	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000112ab0	sub	x1, x29, #0x3c
0000000000112ab4	add	x3, sp, #0x20
0000000000112ab8	add	x4, sp, #0x8
0000000000112abc	mov	x0, x21
0000000000112ac0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000112ac4	add	x1, x22, #0x28
0000000000112ac8	add	x2, x23, #0x28
0000000000112acc	add	x3, x0, #0x28
0000000000112ad0	ldp	d1, d2, [sp, #0x80]
0000000000112ad4	ldp	d0, d3, [sp, #0x68]
0000000000112ad8	mov	x0, x20
0000000000112adc	bl	__ZN10csMinimize21AngleSimpleCosineTermC1ERNSt3__110shared_ptrINS_5PointEEES5_S5_dddd
0000000000112ae0	add	x0, sp, #0x50
0000000000112ae4	mov	x1, x20
0000000000112ae8	bl	__ZNSt3__110shared_ptrIN10csMinimize9AngleTermEE5resetB8ue170006INS1_21AngleSimpleCosineTermEvEEvPT_
0000000000112aec	b	0x112c54
0000000000112af0	mov	w0, #0x60
0000000000112af4	bl	0x889298 ; symbol stub for: __Znwm
0000000000112af8	mov	x20, x0
0000000000112afc	add	x21, x19, #0x68
0000000000112b00	sub	x8, x29, #0x38
0000000000112b04	str	x8, [sp, #0x20]
0000000000112b08	adrp	x2, 2194 ; 0x9a4000
0000000000112b0c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000112b10	sub	x1, x29, #0x38
0000000000112b14	add	x3, sp, #0x20
0000000000112b18	add	x4, sp, #0x8
0000000000112b1c	mov	x0, x21
0000000000112b20	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000112b24	mov	x22, x0
0000000000112b28	sub	x8, x29, #0x34
0000000000112b2c	str	x8, [sp, #0x20]
0000000000112b30	adrp	x2, 2194 ; 0x9a4000
0000000000112b34	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000112b38	sub	x1, x29, #0x34
0000000000112b3c	add	x3, sp, #0x20
0000000000112b40	add	x4, sp, #0x8
0000000000112b44	mov	x0, x21
0000000000112b48	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000112b4c	mov	x23, x0
0000000000112b50	sub	x8, x29, #0x3c
0000000000112b54	str	x8, [sp, #0x20]
0000000000112b58	adrp	x2, 2194 ; 0x9a4000
0000000000112b5c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000112b60	sub	x1, x29, #0x3c
0000000000112b64	add	x3, sp, #0x20
0000000000112b68	add	x4, sp, #0x8
0000000000112b6c	mov	x0, x21
0000000000112b70	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000112b74	add	x1, x22, #0x28
0000000000112b78	add	x2, x23, #0x28
0000000000112b7c	add	x3, x0, #0x28
0000000000112b80	ldr	d1, [sp, #0x88]
0000000000112b84	ldr	d2, [sp, #0xa8]
0000000000112b88	ldp	d0, d3, [sp, #0x68]
0000000000112b8c	mov	x0, x20
0000000000112b90	bl	__ZN10csMinimize22AngleSimpleFourierTermC1ERNSt3__110shared_ptrINS_5PointEEES5_S5_dddd
0000000000112b94	add	x0, sp, #0x50
0000000000112b98	mov	x1, x20
0000000000112b9c	bl	__ZNSt3__110shared_ptrIN10csMinimize9AngleTermEE5resetB8ue170006INS1_22AngleSimpleFourierTermEvEEvPT_
0000000000112ba0	b	0x112c54
0000000000112ba4	mov	w0, #0x68
0000000000112ba8	bl	0x889298 ; symbol stub for: __Znwm
0000000000112bac	mov	x20, x0
0000000000112bb0	add	x21, x19, #0x68
0000000000112bb4	sub	x8, x29, #0x38
0000000000112bb8	str	x8, [sp, #0x20]
0000000000112bbc	adrp	x2, 2194 ; 0x9a4000
0000000000112bc0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000112bc4	sub	x1, x29, #0x38
0000000000112bc8	add	x3, sp, #0x20
0000000000112bcc	add	x4, sp, #0x8
0000000000112bd0	mov	x0, x21
0000000000112bd4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000112bd8	mov	x22, x0
0000000000112bdc	sub	x8, x29, #0x34
0000000000112be0	str	x8, [sp, #0x20]
0000000000112be4	adrp	x2, 2194 ; 0x9a4000
0000000000112be8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000112bec	sub	x1, x29, #0x34
0000000000112bf0	add	x3, sp, #0x20
0000000000112bf4	add	x4, sp, #0x8
0000000000112bf8	mov	x0, x21
0000000000112bfc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000112c00	mov	x23, x0
0000000000112c04	sub	x8, x29, #0x3c
0000000000112c08	str	x8, [sp, #0x20]
0000000000112c0c	adrp	x2, 2194 ; 0x9a4000
0000000000112c10	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000112c14	sub	x1, x29, #0x3c
0000000000112c18	add	x3, sp, #0x20
0000000000112c1c	add	x4, sp, #0x8
0000000000112c20	mov	x0, x21
0000000000112c24	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000112c28	add	x1, x22, #0x28
0000000000112c2c	add	x2, x23, #0x28
0000000000112c30	add	x3, x0, #0x28
0000000000112c34	ldp	d1, d2, [sp, #0x90]
0000000000112c38	ldr	d3, [sp, #0xa0]
0000000000112c3c	ldp	d0, d4, [sp, #0x68]
0000000000112c40	mov	x0, x20
0000000000112c44	bl	__ZN10csMinimize21AngleThreeFourierTermC1ERNSt3__110shared_ptrINS_5PointEEES5_S5_ddddd
0000000000112c48	add	x0, sp, #0x50
0000000000112c4c	mov	x1, x20
0000000000112c50	bl	__ZNSt3__110shared_ptrIN10csMinimize9AngleTermEE5resetB8ue170006INS1_21AngleThreeFourierTermEvEEvPT_
0000000000112c54	ldr	x0, [sp, #0x50]
0000000000112c58	ldr	x8, [x0]
0000000000112c5c	ldr	x9, [x8, #0x18]
0000000000112c60	add	x8, sp, #0x8
0000000000112c64	blr	x9
0000000000112c68	add	x20, x19, #0x8
0000000000112c6c	ldur	q0, [sp, #0x8]
0000000000112c70	str	q0, [sp, #0x20]
0000000000112c74	ldr	x9, [sp, #0x18]
0000000000112c78	stp	xzr, xzr, [sp, #0x10]
0000000000112c7c	str	xzr, [sp, #0x8]
0000000000112c80	ldp	x10, x8, [sp, #0x50]
0000000000112c84	stp	x9, x10, [sp, #0x30]
0000000000112c88	str	x8, [sp, #0x40]
0000000000112c8c	cbz	x8, 0x112c9c
0000000000112c90	add	x8, x8, #0x8
0000000000112c94	mov	w9, #0x1
0000000000112c98	ldadd	x9, x8, [x8]
0000000000112c9c	add	x1, sp, #0x20
0000000000112ca0	mov	x0, x20
0000000000112ca4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE15__emplace_multiIJNS_4pairIKS7_SB_EEEEENS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEDpOT_
0000000000112ca8	ldr	x21, [sp, #0x40]
0000000000112cac	cbz	x21, 0x112cd8
0000000000112cb0	add	x8, x21, #0x8
0000000000112cb4	mov	x9, #-0x1
0000000000112cb8	ldaddal	x9, x8, [x8]
0000000000112cbc	cbnz	x8, 0x112cd8
0000000000112cc0	ldr	x8, [x21]
0000000000112cc4	ldr	x8, [x8, #0x10]
0000000000112cc8	mov	x0, x21
0000000000112ccc	blr	x8
0000000000112cd0	mov	x0, x21
0000000000112cd4	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000112cd8	ldrsb	w8, [sp, #0x37]
0000000000112cdc	tbz	w8, #0x1f, 0x112ce8
0000000000112ce0	ldr	x0, [sp, #0x20]
0000000000112ce4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000112ce8	ldrsb	w8, [sp, #0x1f]
0000000000112cec	tbz	w8, #0x1f, 0x112cf8
0000000000112cf0	ldr	x0, [sp, #0x8]
0000000000112cf4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000112cf8	ldr	x0, [sp, #0x50]
0000000000112cfc	ldr	x8, [x0]
0000000000112d00	ldr	x9, [x8, #0x18]
0000000000112d04	add	x8, sp, #0x20
0000000000112d08	blr	x9
0000000000112d0c	add	x1, sp, #0x20
0000000000112d10	mov	x0, x20
0000000000112d14	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE13__count_multiIS7_EEmRKT_
0000000000112d18	mov	x20, x0
0000000000112d1c	ldrsb	w8, [sp, #0x37]
0000000000112d20	tbz	w8, #0x1f, 0x112d2c
0000000000112d24	ldr	x0, [sp, #0x20]
0000000000112d28	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000112d2c	cmp	x20, #0x1
0000000000112d30	b.ne	0x112d64
0000000000112d34	ldr	x0, [sp, #0x50]
0000000000112d38	ldr	x8, [x0]
0000000000112d3c	ldr	x9, [x8, #0x18]
0000000000112d40	add	x8, sp, #0x20
0000000000112d44	blr	x9
0000000000112d48	add	x1, sp, #0x20
0000000000112d4c	mov	x0, x19
0000000000112d50	bl	__ZN10csMinimize9Minimizer21CreateTermTotalEnergyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000112d54	ldrsb	w8, [sp, #0x37]
0000000000112d58	tbz	w8, #0x1f, 0x112d64
0000000000112d5c	ldr	x0, [sp, #0x20]
0000000000112d60	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000112d64	ldr	x19, [sp, #0x58]
0000000000112d68	cbz	x19, 0x112d94
0000000000112d6c	add	x8, x19, #0x8
0000000000112d70	mov	x9, #-0x1
0000000000112d74	ldaddal	x9, x8, [x8]
0000000000112d78	cbnz	x8, 0x112d94
0000000000112d7c	ldr	x8, [x19]
0000000000112d80	ldr	x8, [x8, #0x10]
0000000000112d84	mov	x0, x19
0000000000112d88	blr	x8
; ... (truncated 52 instructions)
```

### `csMinimize::MinimizeUFF::BuildInversionTerms()`

- **符号原名**：`__ZN10csMinimize11MinimizeUFF19BuildInversionTermsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：291 行

```asm
0000000000111a3c	sub	sp, sp, #0x110
0000000000111a40	stp	d13, d12, [sp, #0x80]
0000000000111a44	stp	d11, d10, [sp, #0x90]
0000000000111a48	stp	d9, d8, [sp, #0xa0]
0000000000111a4c	stp	x28, x27, [sp, #0xb0]
0000000000111a50	stp	x26, x25, [sp, #0xc0]
0000000000111a54	stp	x24, x23, [sp, #0xd0]
0000000000111a58	stp	x22, x21, [sp, #0xe0]
0000000000111a5c	stp	x20, x19, [sp, #0xf0]
0000000000111a60	stp	x29, x30, [sp, #0x100]
0000000000111a64	add	x29, sp, #0x100
0000000000111a68	mov	x19, x0
0000000000111a6c	bl	__ZN10csMinimize9Minimizer20GetMinimizedMoleculeEv
0000000000111a70	mov	w1, #0x20
0000000000111a74	mov	w2, #0x10
0000000000111a78	mov	w3, #0x0
0000000000111a7c	mov	x4, #0x0
0000000000111a80	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000111a84	mov	x20, x0
0000000000111a88	ldr	x0, [x19, #0x80]
0000000000111a8c	ldr	x8, [x0]
0000000000111a90	ldr	x8, [x8, #0x130]
0000000000111a94	blr	x8
0000000000111a98	mov	x21, x0
0000000000111a9c	str	wzr, [sp, #0x74]
0000000000111aa0	cmp	w0, #0x1
0000000000111aa4	b.lt	0x111dc4
0000000000111aa8	mov	w1, #0x0
0000000000111aac	add	x22, x19, #0xc8
0000000000111ab0	add	x27, x19, #0x68
0000000000111ab4	add	x23, x19, #0x8
0000000000111ab8	mov	w24, #0x38
0000000000111abc	adrp	x28, 2195 ; 0x9a4000
0000000000111ac0	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000111ac4	adrp	x8, 2121 ; 0x95a000
0000000000111ac8	ldr	d12, [x8, #0xd20]
0000000000111acc	adrp	x8, 2237 ; 0x9ce000
0000000000111ad0	add	x8, x8, #0xb50
0000000000111ad4	add	x8, x8, #0x10
0000000000111ad8	stp	x20, x8, [sp, #0x8]
0000000000111adc	mov	x0, x19
0000000000111ae0	bl	__ZNK10csMinimize9Minimizer12IsAtomFrozenEi
0000000000111ae4	tbnz	w0, #0x0, 0x111db0
0000000000111ae8	ldrsw	x1, [sp, #0x74]
0000000000111aec	ldr	x8, [x20, #0x38]
0000000000111af0	smull	x9, w1, w24
0000000000111af4	ldr	w8, [x8, x9]
0000000000111af8	cmp	w8, #0x3
0000000000111afc	b.ne	0x111db0
0000000000111b00	mov	x0, x22
0000000000111b04	bl	__ZNK13csForceFields19UniversalForceField11GetAtomTypeEi
0000000000111b08	bl	__ZN13csForceFields13UFFAtomicData24GetAtomicDataForAtomTypeENS_11UFFAtomTypeE
0000000000111b0c	ldrsb	w8, [x0, #0x37]
0000000000111b10	tbnz	w8, #0x1f, 0x111b28
0000000000111b14	and	w8, w8, #0xff
0000000000111b18	cmp	w8, #0x3
0000000000111b1c	b.lo	0x111db0
0000000000111b20	ldrb	w8, [x0, #0x22]
0000000000111b24	b	0x111b3c
0000000000111b28	ldr	x8, [x0, #0x28]
0000000000111b2c	cmp	x8, #0x2
0000000000111b30	b.ls	0x111db0
0000000000111b34	ldr	x8, [x0, #0x20]
0000000000111b38	ldrb	w8, [x8, #0x2]
0000000000111b3c	cmp	w8, #0x32
0000000000111b40	b.eq	0x111b54
0000000000111b44	sxtb	w0, w8
0000000000111b48	bl	0x8893d0 ; symbol stub for: ___toupper
0000000000111b4c	cmp	w0, #0x52
0000000000111b50	b.ne	0x111db0
0000000000111b54	ldrsw	x1, [sp, #0x74]
0000000000111b58	ldr	x8, [x20, #0x38]
0000000000111b5c	smaddl	x8, w1, w24, x8
0000000000111b60	ldr	x8, [x8, #0x28]
0000000000111b64	ldp	w2, w3, [x8]
0000000000111b68	stp	w3, w2, [sp, #0x6c]
0000000000111b6c	ldr	w4, [x8, #0x8]
0000000000111b70	str	w4, [sp, #0x68]
0000000000111b74	mov	x0, x22
0000000000111b78	bl	__ZNK13csForceFields19UniversalForceField22GetInversionParametersEiiii
0000000000111b7c	fmov	d11, d0
0000000000111b80	fcmp	d0, #0.0
0000000000111b84	b.eq	0x111db0
0000000000111b88	fmov	d8, d1
0000000000111b8c	fmov	d9, d2
0000000000111b90	fmov	d10, d3
0000000000111b94	mov	w0, #0x70
0000000000111b98	bl	0x889298 ; symbol stub for: __Znwm
0000000000111b9c	mov	x26, x0
0000000000111ba0	mov	x20, x22
0000000000111ba4	add	x8, sp, #0x74
0000000000111ba8	str	x8, [sp, #0x30]
0000000000111bac	add	x1, sp, #0x74
0000000000111bb0	add	x3, sp, #0x30
0000000000111bb4	add	x4, sp, #0x18
0000000000111bb8	mov	x0, x27
0000000000111bbc	mov	x2, x28
0000000000111bc0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000111bc4	mov	x24, x0
0000000000111bc8	add	x8, sp, #0x70
0000000000111bcc	str	x8, [sp, #0x30]
0000000000111bd0	add	x1, sp, #0x70
0000000000111bd4	add	x3, sp, #0x30
0000000000111bd8	add	x4, sp, #0x18
0000000000111bdc	mov	x0, x27
0000000000111be0	mov	x2, x28
0000000000111be4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000111be8	mov	x22, x0
0000000000111bec	add	x8, sp, #0x6c
0000000000111bf0	str	x8, [sp, #0x30]
0000000000111bf4	add	x1, sp, #0x6c
0000000000111bf8	add	x3, sp, #0x30
0000000000111bfc	add	x4, sp, #0x18
0000000000111c00	mov	x0, x27
0000000000111c04	mov	x2, x28
0000000000111c08	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000111c0c	mov	x25, x0
0000000000111c10	add	x8, sp, #0x68
0000000000111c14	str	x8, [sp, #0x30]
0000000000111c18	add	x1, sp, #0x68
0000000000111c1c	add	x3, sp, #0x30
0000000000111c20	add	x4, sp, #0x18
0000000000111c24	mov	x0, x27
0000000000111c28	mov	x2, x28
0000000000111c2c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000111c30	add	x1, x24, #0x28
0000000000111c34	add	x2, x22, #0x28
0000000000111c38	add	x3, x25, #0x28
0000000000111c3c	add	x4, x0, #0x28
0000000000111c40	fmul	d11, d11, d12
0000000000111c44	mov	x0, x26
0000000000111c48	bl	__ZN10csMinimize13InversionTermC2ERNSt3__110shared_ptrINS_5PointEEES5_S5_S5_
0000000000111c4c	ldr	x8, [sp, #0x10]
0000000000111c50	str	x8, [x26]
0000000000111c54	stp	d11, d8, [x26, #0x50]
0000000000111c58	stp	d9, d10, [x26, #0x60]
0000000000111c5c	add	x0, sp, #0x58
0000000000111c60	mov	x1, x26
0000000000111c64	bl	__ZNSt3__110shared_ptrIN10csMinimize13InversionTermEEC2B8ue170006INS1_25InversionThreeFourierTermEvEEPT_
0000000000111c68	mov	w24, #0x38
0000000000111c6c	mov	x22, x20
0000000000111c70	ldr	x0, [sp, #0x58]
0000000000111c74	ldr	x8, [x0]
0000000000111c78	ldr	x9, [x8, #0x18]
0000000000111c7c	add	x8, sp, #0x18
0000000000111c80	blr	x9
0000000000111c84	ldr	x20, [sp, #0x8]
0000000000111c88	ldur	q0, [sp, #0x18]
0000000000111c8c	str	q0, [sp, #0x30]
0000000000111c90	ldr	x9, [sp, #0x28]
0000000000111c94	stp	xzr, xzr, [sp, #0x20]
0000000000111c98	str	xzr, [sp, #0x18]
0000000000111c9c	ldp	x10, x8, [sp, #0x58]
0000000000111ca0	stp	x9, x10, [sp, #0x40]
0000000000111ca4	str	x8, [sp, #0x50]
0000000000111ca8	cbz	x8, 0x111cb8
0000000000111cac	add	x8, x8, #0x8
0000000000111cb0	mov	w9, #0x1
0000000000111cb4	ldadd	x9, x8, [x8]
0000000000111cb8	add	x1, sp, #0x30
0000000000111cbc	mov	x0, x23
0000000000111cc0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE15__emplace_multiIJNS_4pairIKS7_SB_EEEEENS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEDpOT_
0000000000111cc4	ldr	x25, [sp, #0x50]
0000000000111cc8	cbz	x25, 0x111cf4
0000000000111ccc	add	x8, x25, #0x8
0000000000111cd0	mov	x9, #-0x1
0000000000111cd4	ldaddal	x9, x8, [x8]
0000000000111cd8	cbnz	x8, 0x111cf4
0000000000111cdc	ldr	x8, [x25]
0000000000111ce0	ldr	x8, [x8, #0x10]
0000000000111ce4	mov	x0, x25
0000000000111ce8	blr	x8
0000000000111cec	mov	x0, x25
0000000000111cf0	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000111cf4	ldrsb	w8, [sp, #0x47]
0000000000111cf8	tbz	w8, #0x1f, 0x111d04
0000000000111cfc	ldr	x0, [sp, #0x30]
0000000000111d00	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000111d04	ldrsb	w8, [sp, #0x2f]
0000000000111d08	tbz	w8, #0x1f, 0x111d14
0000000000111d0c	ldr	x0, [sp, #0x18]
0000000000111d10	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000111d14	ldr	x0, [sp, #0x58]
0000000000111d18	ldr	x8, [x0]
0000000000111d1c	ldr	x9, [x8, #0x18]
0000000000111d20	add	x8, sp, #0x30
0000000000111d24	blr	x9
0000000000111d28	add	x1, sp, #0x30
0000000000111d2c	mov	x0, x23
0000000000111d30	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE13__count_multiIS7_EEmRKT_
0000000000111d34	mov	x25, x0
0000000000111d38	ldrsb	w8, [sp, #0x47]
0000000000111d3c	tbz	w8, #0x1f, 0x111d48
0000000000111d40	ldr	x0, [sp, #0x30]
0000000000111d44	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000111d48	cmp	x25, #0x1
0000000000111d4c	b.ne	0x111d80
0000000000111d50	ldr	x0, [sp, #0x58]
0000000000111d54	ldr	x8, [x0]
0000000000111d58	ldr	x9, [x8, #0x18]
0000000000111d5c	add	x8, sp, #0x30
0000000000111d60	blr	x9
0000000000111d64	add	x1, sp, #0x30
0000000000111d68	mov	x0, x19
0000000000111d6c	bl	__ZN10csMinimize9Minimizer21CreateTermTotalEnergyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000111d70	ldrsb	w8, [sp, #0x47]
0000000000111d74	tbz	w8, #0x1f, 0x111d80
0000000000111d78	ldr	x0, [sp, #0x30]
0000000000111d7c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000111d80	ldr	x25, [sp, #0x60]
0000000000111d84	cbz	x25, 0x111db0
0000000000111d88	add	x8, x25, #0x8
0000000000111d8c	mov	x9, #-0x1
0000000000111d90	ldaddal	x9, x8, [x8]
0000000000111d94	cbnz	x8, 0x111db0
0000000000111d98	ldr	x8, [x25]
0000000000111d9c	ldr	x8, [x8, #0x10]
0000000000111da0	mov	x0, x25
0000000000111da4	blr	x8
0000000000111da8	mov	x0, x25
0000000000111dac	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000111db0	ldr	w8, [sp, #0x74]
0000000000111db4	add	w1, w8, #0x1
0000000000111db8	str	w1, [sp, #0x74]
0000000000111dbc	cmp	w1, w21
0000000000111dc0	b.lt	0x111adc
0000000000111dc4	ldp	x29, x30, [sp, #0x100]
0000000000111dc8	ldp	x20, x19, [sp, #0xf0]
0000000000111dcc	ldp	x22, x21, [sp, #0xe0]
0000000000111dd0	ldp	x24, x23, [sp, #0xd0]
0000000000111dd4	ldp	x26, x25, [sp, #0xc0]
0000000000111dd8	ldp	x28, x27, [sp, #0xb0]
0000000000111ddc	ldp	d9, d8, [sp, #0xa0]
0000000000111de0	ldp	d11, d10, [sp, #0x90]
0000000000111de4	ldp	d13, d12, [sp, #0x80]
0000000000111de8	add	sp, sp, #0x110
0000000000111dec	ret
0000000000111df0	b	0x111dfc
0000000000111df4	b	0x111e3c
0000000000111df8	b	0x111e70
0000000000111dfc	mov	x20, x1
0000000000111e00	mov	x19, x0
0000000000111e04	ldrsb	w8, [sp, #0x47]
0000000000111e08	tbz	w8, #0x1f, 0x111e44
0000000000111e0c	ldr	x0, [sp, #0x30]
0000000000111e10	b	0x111e34
0000000000111e14	b	0x111e3c
0000000000111e18	mov	x20, x1
0000000000111e1c	mov	x19, x0
0000000000111e20	add	x0, sp, #0x30
; ... (truncated 41 instructions)
```

### `csMinimize::BondMorseTerm::Report()`

- **符号原名**：`__ZN10csMinimize13BondMorseTerm6ReportEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：252 行

```asm
000000000037129c	sub	sp, sp, #0x1a0
00000000003712a0	stp	x28, x27, [sp, #0x160]
00000000003712a4	stp	x22, x21, [sp, #0x170]
00000000003712a8	stp	x20, x19, [sp, #0x180]
00000000003712ac	stp	x29, x30, [sp, #0x190]
00000000003712b0	add	x29, sp, #0x190
00000000003712b4	mov	x20, x0
00000000003712b8	mov	x19, x8
00000000003712bc	ldr	x8, [x0]
00000000003712c0	ldr	x9, [x8, #0x18]
00000000003712c4	add	x8, sp, #0x68
00000000003712c8	blr	x9
00000000003712cc	adrp	x1, 1445 ; 0x916000
00000000003712d0	add	x1, x1, #0x19d ; literal pool for: ": "
00000000003712d4	add	x0, sp, #0x68
00000000003712d8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003712dc	ldr	q0, [x0]
00000000003712e0	ldr	x8, [x0, #0x10]
00000000003712e4	str	x8, [sp, #0x90]
00000000003712e8	str	q0, [sp, #0x80]
00000000003712ec	stp	xzr, xzr, [x0, #0x8]
00000000003712f0	str	xzr, [x0]
00000000003712f4	add	x21, sp, #0x50
00000000003712f8	add	x8, sp, #0x50
00000000003712fc	mov	x0, x20
0000000000371300	bl	__ZN10csMinimize8BondTerm6ReportEv
0000000000371304	ldrb	w8, [sp, #0x67]
0000000000371308	sxtb	w9, w8
000000000037130c	ldp	x10, x11, [sp, #0x50]
0000000000371310	cmp	w9, #0x0
0000000000371314	csel	x1, x10, x21, lt
0000000000371318	csel	x2, x11, x8, lt
000000000037131c	add	x0, sp, #0x80
0000000000371320	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000371324	add	x21, sp, #0xa0
0000000000371328	ldr	q0, [x0]
000000000037132c	ldr	x8, [x0, #0x10]
0000000000371330	str	x8, [sp, #0xb0]
0000000000371334	str	q0, [x21]
0000000000371338	stp	xzr, xzr, [x0, #0x8]
000000000037133c	str	xzr, [x0]
0000000000371340	adrp	x1, 1458 ; 0x923000
0000000000371344	add	x1, x1, #0x80e ; literal pool for: ": f="
0000000000371348	add	x0, sp, #0xa0
000000000037134c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000371350	ldr	q0, [x0]
0000000000371354	ldr	x8, [x0, #0x10]
0000000000371358	str	x8, [sp, #0xd0]
000000000037135c	str	q0, [x21, #0x20]
0000000000371360	stp	xzr, xzr, [x0, #0x8]
0000000000371364	str	xzr, [x0]
0000000000371368	ldr	d0, [x20, #0x30]
000000000037136c	add	x22, sp, #0x38
0000000000371370	add	x8, sp, #0x38
0000000000371374	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
0000000000371378	ldrb	w8, [sp, #0x4f]
000000000037137c	sxtb	w9, w8
0000000000371380	ldp	x10, x11, [sp, #0x38]
0000000000371384	cmp	w9, #0x0
0000000000371388	csel	x1, x10, x22, lt
000000000037138c	csel	x2, x11, x8, lt
0000000000371390	add	x0, sp, #0xc0
0000000000371394	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000371398	ldr	q0, [x0]
000000000037139c	ldr	x8, [x0, #0x10]
00000000003713a0	stur	x8, [x29, #-0xa0]
00000000003713a4	str	q0, [x21, #0x40]
00000000003713a8	stp	xzr, xzr, [x0, #0x8]
00000000003713ac	str	xzr, [x0]
00000000003713b0	adrp	x1, 1462 ; 0x927000
00000000003713b4	add	x1, x1, #0x728 ; literal pool for: ", d="
00000000003713b8	sub	x0, x29, #0xb0
00000000003713bc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003713c0	ldr	q0, [x0]
00000000003713c4	ldr	x8, [x0, #0x10]
00000000003713c8	stur	x8, [x29, #-0x80]
00000000003713cc	str	q0, [x21, #0x60]
00000000003713d0	stp	xzr, xzr, [x0, #0x8]
00000000003713d4	str	xzr, [x0]
00000000003713d8	ldr	d0, [x20, #0x38]
00000000003713dc	add	x22, sp, #0x20
00000000003713e0	add	x8, sp, #0x20
00000000003713e4	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
00000000003713e8	ldrb	w8, [sp, #0x37]
00000000003713ec	sxtb	w9, w8
00000000003713f0	ldp	x10, x11, [sp, #0x20]
00000000003713f4	cmp	w9, #0x0
00000000003713f8	csel	x1, x10, x22, lt
00000000003713fc	csel	x2, x11, x8, lt
0000000000371400	sub	x0, x29, #0x90
0000000000371404	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000371408	ldr	q0, [x0]
000000000037140c	ldr	x8, [x0, #0x10]
0000000000371410	stur	x8, [x29, #-0x60]
0000000000371414	str	q0, [x21, #0x80]
0000000000371418	stp	xzr, xzr, [x0, #0x8]
000000000037141c	str	xzr, [x0]
0000000000371420	adrp	x1, 1458 ; 0x923000
0000000000371424	add	x1, x1, #0x818 ; literal pool for: " a="
0000000000371428	sub	x0, x29, #0x70
000000000037142c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000371430	ldr	q0, [x0]
0000000000371434	ldr	x8, [x0, #0x10]
0000000000371438	stur	x8, [x29, #-0x40]
000000000037143c	str	q0, [x21, #0xa0]
0000000000371440	stp	xzr, xzr, [x0, #0x8]
0000000000371444	str	xzr, [x0]
0000000000371448	ldr	d0, [x20, #0x40]
000000000037144c	add	x20, sp, #0x8
0000000000371450	add	x8, sp, #0x8
0000000000371454	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
0000000000371458	ldrb	w8, [sp, #0x1f]
000000000037145c	sxtb	w9, w8
0000000000371460	ldp	x10, x11, [sp, #0x8]
0000000000371464	cmp	w9, #0x0
0000000000371468	csel	x1, x10, x20, lt
000000000037146c	csel	x2, x11, x8, lt
0000000000371470	sub	x0, x29, #0x50
0000000000371474	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000371478	ldr	q0, [x0]
000000000037147c	str	q0, [x19]
0000000000371480	ldr	x8, [x0, #0x10]
0000000000371484	str	x8, [x19, #0x10]
0000000000371488	stp	xzr, xzr, [x0, #0x8]
000000000037148c	str	xzr, [x0]
0000000000371490	ldrsb	w8, [sp, #0x1f]
0000000000371494	tbz	w8, #0x1f, 0x3714a0
0000000000371498	ldr	x0, [sp, #0x8]
000000000037149c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003714a0	ldursb	w8, [x29, #-0x39]
00000000003714a4	tbz	w8, #0x1f, 0x3714b0
00000000003714a8	ldur	x0, [x29, #-0x50]
00000000003714ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003714b0	ldursb	w8, [x29, #-0x59]
00000000003714b4	tbz	w8, #0x1f, 0x3714c0
00000000003714b8	ldur	x0, [x29, #-0x70]
00000000003714bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003714c0	ldrsb	w8, [sp, #0x37]
00000000003714c4	tbz	w8, #0x1f, 0x3714d0
00000000003714c8	ldr	x0, [sp, #0x20]
00000000003714cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003714d0	ldursb	w8, [x29, #-0x79]
00000000003714d4	tbz	w8, #0x1f, 0x3714e0
00000000003714d8	ldur	x0, [x29, #-0x90]
00000000003714dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003714e0	ldursb	w8, [x29, #-0x99]
00000000003714e4	tbz	w8, #0x1f, 0x3714f0
00000000003714e8	ldur	x0, [x29, #-0xb0]
00000000003714ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003714f0	ldrsb	w8, [sp, #0x4f]
00000000003714f4	tbz	w8, #0x1f, 0x371500
00000000003714f8	ldr	x0, [sp, #0x38]
00000000003714fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000371500	ldrsb	w8, [sp, #0xd7]
0000000000371504	tbz	w8, #0x1f, 0x371510
0000000000371508	ldr	x0, [sp, #0xc0]
000000000037150c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000371510	ldrsb	w8, [sp, #0xb7]
0000000000371514	tbz	w8, #0x1f, 0x371520
0000000000371518	ldr	x0, [sp, #0xa0]
000000000037151c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000371520	ldrsb	w8, [sp, #0x67]
0000000000371524	tbz	w8, #0x1f, 0x371530
0000000000371528	ldr	x0, [sp, #0x50]
000000000037152c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000371530	ldrsb	w8, [sp, #0x97]
0000000000371534	tbz	w8, #0x1f, 0x371540
0000000000371538	ldr	x0, [sp, #0x80]
000000000037153c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000371540	ldrsb	w8, [sp, #0x7f]
0000000000371544	tbz	w8, #0x1f, 0x371550
0000000000371548	ldr	x0, [sp, #0x68]
000000000037154c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000371550	ldp	x29, x30, [sp, #0x190]
0000000000371554	ldp	x20, x19, [sp, #0x180]
0000000000371558	ldp	x22, x21, [sp, #0x170]
000000000037155c	ldp	x28, x27, [sp, #0x160]
0000000000371560	add	sp, sp, #0x1a0
0000000000371564	ret
0000000000371568	mov	x19, x0
000000000037156c	ldrsb	w8, [sp, #0x1f]
0000000000371570	tbz	w8, #0x1f, 0x371584
0000000000371574	ldr	x0, [sp, #0x8]
0000000000371578	bl	0x889280 ; symbol stub for: __ZdlPv
000000000037157c	b	0x371584
0000000000371580	mov	x19, x0
0000000000371584	ldursb	w8, [x29, #-0x39]
0000000000371588	tbz	w8, #0x1f, 0x37159c
000000000037158c	ldur	x0, [x29, #-0x50]
0000000000371590	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000371594	b	0x37159c
0000000000371598	mov	x19, x0
000000000037159c	ldursb	w8, [x29, #-0x59]
00000000003715a0	tbz	w8, #0x1f, 0x3715b4
00000000003715a4	ldur	x0, [x29, #-0x70]
00000000003715a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003715ac	b	0x3715b4
00000000003715b0	mov	x19, x0
00000000003715b4	ldrsb	w8, [sp, #0x37]
00000000003715b8	tbz	w8, #0x1f, 0x3715cc
00000000003715bc	ldr	x0, [sp, #0x20]
00000000003715c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003715c4	b	0x3715cc
00000000003715c8	mov	x19, x0
00000000003715cc	ldursb	w8, [x29, #-0x79]
00000000003715d0	tbz	w8, #0x1f, 0x3715e4
00000000003715d4	ldur	x0, [x29, #-0x90]
00000000003715d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003715dc	b	0x3715e4
00000000003715e0	mov	x19, x0
00000000003715e4	ldursb	w8, [x29, #-0x99]
00000000003715e8	tbz	w8, #0x1f, 0x3715fc
00000000003715ec	ldur	x0, [x29, #-0xb0]
00000000003715f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003715f4	b	0x3715fc
00000000003715f8	mov	x19, x0
00000000003715fc	ldrsb	w8, [sp, #0x4f]
0000000000371600	tbz	w8, #0x1f, 0x371614
0000000000371604	ldr	x0, [sp, #0x38]
0000000000371608	bl	0x889280 ; symbol stub for: __ZdlPv
000000000037160c	b	0x371614
0000000000371610	mov	x19, x0
0000000000371614	ldrsb	w8, [sp, #0xd7]
0000000000371618	tbz	w8, #0x1f, 0x37162c
000000000037161c	ldr	x0, [sp, #0xc0]
0000000000371620	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000371624	b	0x37162c
0000000000371628	mov	x19, x0
000000000037162c	ldrsb	w8, [sp, #0xb7]
0000000000371630	tbz	w8, #0x1f, 0x37163c
0000000000371634	ldr	x0, [sp, #0xa0]
0000000000371638	bl	0x889280 ; symbol stub for: __ZdlPv
000000000037163c	ldrsb	w8, [sp, #0x67]
0000000000371640	tbz	w8, #0x1f, 0x37164c
0000000000371644	ldr	x0, [sp, #0x50]
0000000000371648	bl	0x889280 ; symbol stub for: __ZdlPv
000000000037164c	ldrsb	w8, [sp, #0x97]
0000000000371650	tbz	w8, #0x1f, 0x37165c
0000000000371654	ldr	x0, [sp, #0x80]
0000000000371658	bl	0x889280 ; symbol stub for: __ZdlPv
000000000037165c	ldrsb	w8, [sp, #0x7f]
0000000000371660	tbz	w8, #0x1f, 0x37166c
0000000000371664	ldr	x0, [sp, #0x68]
0000000000371668	bl	0x889280 ; symbol stub for: __ZdlPv
000000000037166c	mov	x0, x19
0000000000371670	bl	0x888b00 ; symbol stub for: __Unwind_Resume
0000000000371674	mov	x19, x0
0000000000371678	b	0x37163c
000000000037167c	mov	x19, x0
0000000000371680	b	0x37164c
; ... (truncated 2 instructions)
```

### `csMinimize::MinimizeUFF::AddBondTerm(ccBond const&, csMinimize::MinimizeUFF::BondTermFunctionalForm)`

- **符号原名**：`__ZN10csMinimize11MinimizeUFF11AddBondTermERK6ccBondNS0_22BondTermFunctionalFormE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：227 行

```asm
0000000000112510	sub	sp, sp, #0xd0
0000000000112514	stp	d11, d10, [sp, #0x70]
0000000000112518	stp	d9, d8, [sp, #0x80]
000000000011251c	stp	x24, x23, [sp, #0x90]
0000000000112520	stp	x22, x21, [sp, #0xa0]
0000000000112524	stp	x20, x19, [sp, #0xb0]
0000000000112528	stp	x29, x30, [sp, #0xc0]
000000000011252c	add	x29, sp, #0xc0
0000000000112530	mov	x21, x2
0000000000112534	mov	x20, x1
0000000000112538	mov	x19, x0
000000000011253c	ldr	w1, [x1, #0x14]
0000000000112540	ldr	w2, [x20, #0x18]
0000000000112544	bl	__ZNK10csMinimize9Minimizer16IsAtomPairFrozenEii
0000000000112548	tbnz	w0, #0x0, 0x112804
000000000011254c	add	x0, x19, #0xf8
0000000000112550	ldp	w8, w9, [x20, #0x14]
0000000000112554	mov	x10, x9
0000000000112558	bfi	x10, x8, #32, #32
000000000011255c	cmp	w8, w9
0000000000112560	bfi	x8, x9, #32, #32
0000000000112564	csel	x8, x8, x10, lt
0000000000112568	str	x8, [sp, #0x20]
000000000011256c	add	x1, sp, #0x20
0000000000112570	add	x2, sp, #0x20
0000000000112574	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS1_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000112578	add	x0, x19, #0xc8
000000000011257c	mov	x1, x20
0000000000112580	bl	__ZNK13csForceFields19UniversalForceField22GetMorseBondParametersERK6ccBond
0000000000112584	fmov	d8, d0
0000000000112588	fmov	d9, d1
000000000011258c	stp	xzr, xzr, [sp, #0x58]
0000000000112590	cmp	w21, #0x1
0000000000112594	b.ne	0x11262c
0000000000112598	mov	w0, #0x40
000000000011259c	bl	0x889298 ; symbol stub for: __Znwm
00000000001125a0	mov	x21, x0
00000000001125a4	add	x22, x19, #0x68
00000000001125a8	ldr	w8, [x20, #0x14]
00000000001125ac	str	w8, [sp, #0x8]
00000000001125b0	add	x8, sp, #0x8
00000000001125b4	str	x8, [sp, #0x20]
00000000001125b8	adrp	x2, 2194 ; 0x9a4000
00000000001125bc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001125c0	add	x24, sp, #0x50
00000000001125c4	add	x1, sp, #0x8
00000000001125c8	add	x3, sp, #0x20
00000000001125cc	add	x4, sp, #0x50
00000000001125d0	mov	x0, x22
00000000001125d4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000001125d8	mov	x23, x0
00000000001125dc	ldr	w8, [x20, #0x18]
00000000001125e0	str	w8, [sp, #0x50]
00000000001125e4	str	x24, [sp, #0x20]
00000000001125e8	adrp	x2, 2194 ; 0x9a4000
00000000001125ec	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001125f0	add	x1, sp, #0x50
00000000001125f4	add	x3, sp, #0x20
00000000001125f8	sub	x4, x29, #0x58
00000000001125fc	mov	x0, x22
0000000000112600	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000112604	add	x1, x23, #0x28
0000000000112608	add	x2, x0, #0x28
000000000011260c	mov	x0, x21
0000000000112610	fmov	d0, d9
0000000000112614	fmov	d1, d8
0000000000112618	bl	__ZN10csMinimize16BondHarmonicTermC1ERNSt3__110shared_ptrINS_5PointEEES5_dd
000000000011261c	add	x0, sp, #0x58
0000000000112620	mov	x1, x21
0000000000112624	bl	__ZNSt3__110shared_ptrIN10csMinimize8BondTermEE5resetB8ue170006INS1_16BondHarmonicTermEvEEvPT_
0000000000112628	b	0x1126c4
000000000011262c	fmov	d10, d3
0000000000112630	mov	w0, #0x48
0000000000112634	bl	0x889298 ; symbol stub for: __Znwm
0000000000112638	mov	x21, x0
000000000011263c	add	x22, x19, #0x68
0000000000112640	ldr	w8, [x20, #0x14]
0000000000112644	str	w8, [sp, #0x8]
0000000000112648	add	x8, sp, #0x8
000000000011264c	str	x8, [sp, #0x20]
0000000000112650	adrp	x2, 2194 ; 0x9a4000
0000000000112654	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000112658	add	x24, sp, #0x50
000000000011265c	add	x1, sp, #0x8
0000000000112660	add	x3, sp, #0x20
0000000000112664	add	x4, sp, #0x50
0000000000112668	mov	x0, x22
000000000011266c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000112670	mov	x23, x0
0000000000112674	ldr	w8, [x20, #0x18]
0000000000112678	str	w8, [sp, #0x50]
000000000011267c	str	x24, [sp, #0x20]
0000000000112680	adrp	x2, 2194 ; 0x9a4000
0000000000112684	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000112688	add	x1, sp, #0x50
000000000011268c	add	x3, sp, #0x20
0000000000112690	sub	x4, x29, #0x58
0000000000112694	mov	x0, x22
0000000000112698	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000011269c	add	x1, x23, #0x28
00000000001126a0	add	x2, x0, #0x28
00000000001126a4	mov	x0, x21
00000000001126a8	fmov	d0, d9
00000000001126ac	fmov	d1, d8
00000000001126b0	fmov	d2, d10
00000000001126b4	bl	__ZN10csMinimize13BondMorseTermC1ERNSt3__110shared_ptrINS_5PointEEES5_ddd
00000000001126b8	add	x0, sp, #0x58
00000000001126bc	mov	x1, x21
00000000001126c0	bl	__ZNSt3__110shared_ptrIN10csMinimize8BondTermEE5resetB8ue170006INS1_13BondMorseTermEvEEvPT_
00000000001126c4	ldr	x0, [sp, #0x58]
00000000001126c8	ldr	x8, [x0]
00000000001126cc	ldr	x9, [x8, #0x18]
00000000001126d0	add	x8, sp, #0x8
00000000001126d4	blr	x9
00000000001126d8	add	x20, x19, #0x8
00000000001126dc	ldur	q0, [sp, #0x8]
00000000001126e0	str	q0, [sp, #0x20]
00000000001126e4	ldr	x9, [sp, #0x18]
00000000001126e8	stp	xzr, xzr, [sp, #0x10]
00000000001126ec	str	xzr, [sp, #0x8]
00000000001126f0	ldp	x10, x8, [sp, #0x58]
00000000001126f4	stp	x9, x10, [sp, #0x30]
00000000001126f8	str	x8, [sp, #0x40]
00000000001126fc	cbz	x8, 0x11270c
0000000000112700	add	x8, x8, #0x8
0000000000112704	mov	w9, #0x1
0000000000112708	ldadd	x9, x8, [x8]
000000000011270c	add	x1, sp, #0x20
0000000000112710	mov	x0, x20
0000000000112714	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE15__emplace_multiIJNS_4pairIKS7_SB_EEEEENS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEDpOT_
0000000000112718	ldr	x21, [sp, #0x40]
000000000011271c	cbz	x21, 0x112748
0000000000112720	add	x8, x21, #0x8
0000000000112724	mov	x9, #-0x1
0000000000112728	ldaddal	x9, x8, [x8]
000000000011272c	cbnz	x8, 0x112748
0000000000112730	ldr	x8, [x21]
0000000000112734	ldr	x8, [x8, #0x10]
0000000000112738	mov	x0, x21
000000000011273c	blr	x8
0000000000112740	mov	x0, x21
0000000000112744	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000112748	ldrsb	w8, [sp, #0x37]
000000000011274c	tbz	w8, #0x1f, 0x112758
0000000000112750	ldr	x0, [sp, #0x20]
0000000000112754	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000112758	ldrsb	w8, [sp, #0x1f]
000000000011275c	tbz	w8, #0x1f, 0x112768
0000000000112760	ldr	x0, [sp, #0x8]
0000000000112764	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000112768	ldr	x0, [sp, #0x58]
000000000011276c	ldr	x8, [x0]
0000000000112770	ldr	x9, [x8, #0x18]
0000000000112774	add	x8, sp, #0x20
0000000000112778	blr	x9
000000000011277c	add	x1, sp, #0x20
0000000000112780	mov	x0, x20
0000000000112784	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE13__count_multiIS7_EEmRKT_
0000000000112788	mov	x20, x0
000000000011278c	ldrsb	w8, [sp, #0x37]
0000000000112790	tbz	w8, #0x1f, 0x11279c
0000000000112794	ldr	x0, [sp, #0x20]
0000000000112798	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011279c	cmp	x20, #0x1
00000000001127a0	b.ne	0x1127d4
00000000001127a4	ldr	x0, [sp, #0x58]
00000000001127a8	ldr	x8, [x0]
00000000001127ac	ldr	x9, [x8, #0x18]
00000000001127b0	add	x8, sp, #0x20
00000000001127b4	blr	x9
00000000001127b8	add	x1, sp, #0x20
00000000001127bc	mov	x0, x19
00000000001127c0	bl	__ZN10csMinimize9Minimizer21CreateTermTotalEnergyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000001127c4	ldrsb	w8, [sp, #0x37]
00000000001127c8	tbz	w8, #0x1f, 0x1127d4
00000000001127cc	ldr	x0, [sp, #0x20]
00000000001127d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001127d4	ldr	x19, [sp, #0x60]
00000000001127d8	cbz	x19, 0x112804
00000000001127dc	add	x8, x19, #0x8
00000000001127e0	mov	x9, #-0x1
00000000001127e4	ldaddal	x9, x8, [x8]
00000000001127e8	cbnz	x8, 0x112804
00000000001127ec	ldr	x8, [x19]
00000000001127f0	ldr	x8, [x8, #0x10]
00000000001127f4	mov	x0, x19
00000000001127f8	blr	x8
00000000001127fc	mov	x0, x19
0000000000112800	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000112804	ldp	x29, x30, [sp, #0xc0]
0000000000112808	ldp	x20, x19, [sp, #0xb0]
000000000011280c	ldp	x22, x21, [sp, #0xa0]
0000000000112810	ldp	x24, x23, [sp, #0x90]
0000000000112814	ldp	d9, d8, [sp, #0x80]
0000000000112818	ldp	d11, d10, [sp, #0x70]
000000000011281c	add	sp, sp, #0xd0
0000000000112820	ret
0000000000112824	b	0x11283c
0000000000112828	b	0x112878
000000000011282c	b	0x112878
0000000000112830	b	0x112880
0000000000112834	b	0x112878
0000000000112838	b	0x112880
000000000011283c	mov	x19, x0
0000000000112840	ldrsb	w8, [sp, #0x37]
0000000000112844	tbz	w8, #0x1f, 0x11288c
0000000000112848	ldr	x0, [sp, #0x20]
000000000011284c	b	0x112888
0000000000112850	b	0x112878
0000000000112854	mov	x19, x0
0000000000112858	add	x0, sp, #0x20
000000000011285c	bl	__ZNSt3__14pairIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEED1Ev
0000000000112860	ldrsb	w8, [sp, #0x1f]
0000000000112864	tbz	w8, #0x1f, 0x11288c
0000000000112868	ldr	x0, [sp, #0x8]
000000000011286c	b	0x112888
0000000000112870	b	0x112878
0000000000112874	b	0x112880
0000000000112878	mov	x19, x0
000000000011287c	b	0x11288c
0000000000112880	mov	x19, x0
0000000000112884	mov	x0, x21
0000000000112888	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011288c	add	x0, sp, #0x58
0000000000112890	bl	__ZNSt3__110shared_ptrIN10csMinimize8BondTermEED2B8ue170006Ev
0000000000112894	mov	x0, x19
0000000000112898	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::AngleSimpleFourierTerm::ComputeEnergyAndGradient()`

- **符号原名**：`__ZN10csMinimize22AngleSimpleFourierTerm24ComputeEnergyAndGradientEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：223 行

```asm
00000000004af294	sub	sp, sp, #0xf0
00000000004af298	stp	d15, d14, [sp, #0x80]
00000000004af29c	stp	d13, d12, [sp, #0x90]
00000000004af2a0	stp	d11, d10, [sp, #0xa0]
00000000004af2a4	stp	d9, d8, [sp, #0xb0]
00000000004af2a8	stp	x22, x21, [sp, #0xc0]
00000000004af2ac	stp	x20, x19, [sp, #0xd0]
00000000004af2b0	stp	x29, x30, [sp, #0xe0]
00000000004af2b4	add	x29, sp, #0xe0
00000000004af2b8	ldr	x21, [x0, #0x10]
00000000004af2bc	ldp	d3, d1, [x21, #0x10]
00000000004af2c0	ldr	d0, [x21, #0x20]
00000000004af2c4	ldr	x22, [x0, #0x20]
00000000004af2c8	ldp	d15, d14, [x22, #0x10]
00000000004af2cc	ldr	d2, [x22, #0x20]
00000000004af2d0	ldr	x20, [x0, #0x30]
00000000004af2d4	ldp	d16, d6, [x20, #0x10]
00000000004af2d8	ldr	d5, [x20, #0x20]
00000000004af2dc	stp	d16, d3, [sp]
00000000004af2e0	fsub	d7, d3, d15
00000000004af2e4	stp	d1, d0, [sp, #0x28]
00000000004af2e8	fsub	d4, d1, d14
00000000004af2ec	fsub	d3, d0, d2
00000000004af2f0	fsub	d16, d16, d15
00000000004af2f4	stp	d6, d5, [sp, #0x10]
00000000004af2f8	fsub	d6, d6, d14
00000000004af2fc	str	d2, [sp, #0x20]
00000000004af300	fsub	d5, d5, d2
00000000004af304	fmul	d0, d4, d4
00000000004af308	fmadd	d0, d7, d7, d0
00000000004af30c	fmadd	d0, d3, d3, d0
00000000004af310	fmul	d1, d6, d6
00000000004af314	fmadd	d1, d16, d16, d1
00000000004af318	fmadd	d1, d5, d5, d1
00000000004af31c	adrp	x8, 1333 ; 0x9e4000
00000000004af320	add	x8, x8, #0x390
00000000004af324	ldr	d2, [x8]
00000000004af328	fcmp	d0, d2
00000000004af32c	fccmp	d1, d2, #0x0, hi
00000000004af330	b.ls	0x4af5cc
00000000004af334	mov	x19, x0
00000000004af338	ldr	d2, [x0, #0x50]
00000000004af33c	stur	d2, [x29, #-0x68]
00000000004af340	stp	d5, d4, [sp, #0x68]
00000000004af344	stp	d7, d6, [sp, #0x58]
00000000004af348	fmul	d2, d4, d6
00000000004af34c	stp	d3, d16, [sp, #0x48]
00000000004af350	fmadd	d2, d7, d16, d2
00000000004af354	fmadd	d2, d3, d5, d2
00000000004af358	fsqrt	d11, d0
00000000004af35c	fsqrt	d12, d1
00000000004af360	fmul	d13, d11, d12
00000000004af364	fdiv	d0, d2, d13
00000000004af368	fmov	d1, #1.00000000
00000000004af36c	fmin	d0, d0, d1
00000000004af370	fmov	d2, #-1.00000000
00000000004af374	fmax	d9, d0, d2
00000000004af378	fmsub	d0, d9, d9, d1
00000000004af37c	fsqrt	d8, d0
00000000004af380	fmov	d0, d9
00000000004af384	bl	0x889400 ; symbol stub for: _acos
00000000004af388	ldp	d3, d1, [x19, #0x40]
00000000004af38c	fmul	d0, d0, d1
00000000004af390	fabs	d4, d8
00000000004af394	fmul	d10, d1, d3
00000000004af398	adrp	x8, 1197 ; 0x95c000
00000000004af39c	ldr	d2, [x8, #0x7d0]
00000000004af3a0	fcmp	d4, d2
00000000004af3a4	stp	d0, d3, [sp, #0x38]
00000000004af3a8	b.pl	0x4af3b4
00000000004af3ac	fmul	d0, d1, d10
00000000004af3b0	b	0x4af3c0
00000000004af3b4	bl	0x889934 ; symbol stub for: _sin
00000000004af3b8	fmul	d0, d0, d10
00000000004af3bc	fdiv	d0, d0, d8
00000000004af3c0	ldur	d1, [x29, #-0x68]
00000000004af3c4	fmul	d10, d1, d0
00000000004af3c8	fdiv	d8, d12, d11
00000000004af3cc	fdiv	d11, d11, d12
00000000004af3d0	adrp	x1, 1295 ; 0x9be000
00000000004af3d4	add	x1, x1, #0xc48
00000000004af3d8	adrp	x2, 1295 ; 0x9be000
00000000004af3dc	add	x2, x2, #0xc58
00000000004af3e0	mov	x0, x22
00000000004af3e4	mov	x3, #0x0
00000000004af3e8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000004af3ec	ldr	d12, [sp, #0x48]
00000000004af3f0	cbz	x0, 0x4af48c
00000000004af3f4	fmov	d0, #2.00000000
00000000004af3f8	ldp	d1, d2, [sp]
00000000004af3fc	fnmsub	d1, d15, d0, d1
00000000004af400	fsub	d1, d1, d2
00000000004af404	ldp	d3, d2, [sp, #0x50]
00000000004af408	fmul	d2, d2, d8
00000000004af40c	fmadd	d2, d3, d11, d2
00000000004af410	fmadd	d1, d9, d2, d1
00000000004af414	fmul	d1, d1, d10
00000000004af418	fdiv	d1, d1, d13
00000000004af41c	ldp	d2, d3, [x0, #0x28]
00000000004af420	fadd	d1, d1, d2
00000000004af424	ldr	d2, [sp, #0x10]
00000000004af428	fnmsub	d2, d14, d0, d2
00000000004af42c	ldr	d4, [sp, #0x28]
00000000004af430	fsub	d2, d2, d4
00000000004af434	ldr	d4, [sp, #0x70]
00000000004af438	fmul	d4, d4, d8
00000000004af43c	ldr	d5, [sp, #0x60]
00000000004af440	fmadd	d4, d5, d11, d4
00000000004af444	fmadd	d2, d9, d4, d2
00000000004af448	fmul	d2, d2, d10
00000000004af44c	fdiv	d2, d2, d13
00000000004af450	fadd	d2, d2, d3
00000000004af454	stp	d1, d2, [x0, #0x28]
00000000004af458	ldp	d2, d1, [sp, #0x18]
00000000004af45c	fnmsub	d0, d1, d0, d2
00000000004af460	ldr	d1, [sp, #0x30]
00000000004af464	fsub	d0, d0, d1
00000000004af468	fmul	d1, d12, d8
00000000004af46c	ldr	d2, [sp, #0x68]
00000000004af470	fmadd	d1, d2, d11, d1
00000000004af474	fmadd	d0, d9, d1, d0
00000000004af478	fmul	d0, d0, d10
00000000004af47c	fdiv	d0, d0, d13
00000000004af480	ldr	d1, [x0, #0x38]
00000000004af484	fadd	d0, d0, d1
00000000004af488	str	d0, [x0, #0x38]
00000000004af48c	fneg	d9, d9
00000000004af490	adrp	x1, 1295 ; 0x9be000
00000000004af494	add	x1, x1, #0xc48
00000000004af498	adrp	x2, 1295 ; 0x9be000
00000000004af49c	add	x2, x2, #0xc58
00000000004af4a0	mov	x0, x21
00000000004af4a4	mov	x3, #0x0
00000000004af4a8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000004af4ac	cbz	x0, 0x4af50c
00000000004af4b0	ldp	d1, d0, [sp, #0x50]
00000000004af4b4	fmul	d0, d0, d8
00000000004af4b8	fmadd	d0, d9, d0, d1
00000000004af4bc	fmul	d0, d0, d10
00000000004af4c0	fdiv	d0, d0, d13
00000000004af4c4	ldp	d1, d2, [x0, #0x28]
00000000004af4c8	fadd	d0, d0, d1
00000000004af4cc	ldr	d1, [sp, #0x70]
00000000004af4d0	fmul	d1, d1, d8
00000000004af4d4	ldr	d3, [sp, #0x60]
00000000004af4d8	fmadd	d1, d9, d1, d3
00000000004af4dc	fmul	d1, d1, d10
00000000004af4e0	fdiv	d1, d1, d13
00000000004af4e4	fadd	d1, d1, d2
00000000004af4e8	stp	d0, d1, [x0, #0x28]
00000000004af4ec	fmul	d0, d12, d8
00000000004af4f0	ldr	d1, [sp, #0x68]
00000000004af4f4	fmadd	d0, d9, d0, d1
00000000004af4f8	fmul	d0, d0, d10
00000000004af4fc	fdiv	d0, d0, d13
00000000004af500	ldr	d1, [x0, #0x38]
00000000004af504	fadd	d0, d0, d1
00000000004af508	str	d0, [x0, #0x38]
00000000004af50c	adrp	x1, 1295 ; 0x9be000
00000000004af510	add	x1, x1, #0xc48
00000000004af514	adrp	x2, 1295 ; 0x9be000
00000000004af518	add	x2, x2, #0xc58
00000000004af51c	mov	x0, x20
00000000004af520	mov	x3, #0x0
00000000004af524	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000004af528	cbz	x0, 0x4af588
00000000004af52c	ldp	d0, d1, [sp, #0x50]
00000000004af530	fmul	d0, d0, d11
00000000004af534	fmadd	d0, d9, d0, d1
00000000004af538	fmul	d0, d0, d10
00000000004af53c	fdiv	d0, d0, d13
00000000004af540	ldp	d1, d2, [x0, #0x28]
00000000004af544	fadd	d0, d0, d1
00000000004af548	ldr	d1, [sp, #0x60]
00000000004af54c	fmul	d1, d1, d11
00000000004af550	ldr	d3, [sp, #0x70]
00000000004af554	fmadd	d1, d9, d1, d3
00000000004af558	fmul	d1, d1, d10
00000000004af55c	fdiv	d1, d1, d13
00000000004af560	fadd	d1, d1, d2
00000000004af564	stp	d0, d1, [x0, #0x28]
00000000004af568	ldr	d0, [sp, #0x68]
00000000004af56c	fmul	d0, d0, d11
00000000004af570	fmadd	d0, d9, d0, d12
00000000004af574	fmul	d0, d0, d10
00000000004af578	fdiv	d0, d0, d13
00000000004af57c	ldr	d1, [x0, #0x38]
00000000004af580	fadd	d0, d0, d1
00000000004af584	str	d0, [x0, #0x38]
00000000004af588	ldr	d0, [sp, #0x38]
00000000004af58c	bl	0x88949c ; symbol stub for: _cos
00000000004af590	fmov	d1, #1.00000000
00000000004af594	ldur	d2, [x29, #-0x68]
00000000004af598	fmadd	d0, d2, d0, d1
00000000004af59c	ldr	d1, [sp, #0x40]
00000000004af5a0	fmul	d0, d0, d1
00000000004af5a4	str	d0, [x19, #0x8]
00000000004af5a8	ldp	x29, x30, [sp, #0xe0]
00000000004af5ac	ldp	x20, x19, [sp, #0xd0]
00000000004af5b0	ldp	x22, x21, [sp, #0xc0]
00000000004af5b4	ldp	d9, d8, [sp, #0xb0]
00000000004af5b8	ldp	d11, d10, [sp, #0xa0]
00000000004af5bc	ldp	d13, d12, [sp, #0x90]
00000000004af5c0	ldp	d15, d14, [sp, #0x80]
00000000004af5c4	add	sp, sp, #0xf0
00000000004af5c8	ret
00000000004af5cc	mov	w0, #0x10
00000000004af5d0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000004af5d4	mov	x19, x0
00000000004af5d8	adrp	x1, 1140 ; 0x923000
00000000004af5dc	add	x1, x1, #0xa36 ; literal pool for: "AngleSimpleFourierTerm::Evaluate: zero length vector"
00000000004af5e0	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000004af5e4	adrp	x1, 1269 ; 0x9a4000
00000000004af5e8	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000004af5ec	adrp	x2, 1269 ; 0x9a4000
00000000004af5f0	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000004af5f4	mov	x0, x19
00000000004af5f8	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000004af5fc	mov	x20, x0
00000000004af600	mov	x0, x19
00000000004af604	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000004af608	mov	x0, x20
00000000004af60c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::AngleSimpleCosineTerm::ComputeEnergyAndGradient()`

- **符号原名**：`__ZN10csMinimize21AngleSimpleCosineTerm24ComputeEnergyAndGradientEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：222 行

```asm
000000000050b80c	sub	sp, sp, #0x160
000000000050b810	stp	d15, d14, [sp, #0xe0]
000000000050b814	stp	d13, d12, [sp, #0xf0]
000000000050b818	stp	d11, d10, [sp, #0x100]
000000000050b81c	stp	d9, d8, [sp, #0x110]
000000000050b820	stp	x28, x27, [sp, #0x120]
000000000050b824	stp	x22, x21, [sp, #0x130]
000000000050b828	stp	x20, x19, [sp, #0x140]
000000000050b82c	stp	x29, x30, [sp, #0x150]
000000000050b830	add	x29, sp, #0x150
000000000050b834	ldr	x21, [x0, #0x10]
000000000050b838	ldr	d0, [x21, #0x20]
000000000050b83c	ldr	x22, [x0, #0x20]
000000000050b840	ldr	d8, [x22, #0x20]
000000000050b844	ldr	x20, [x0, #0x30]
000000000050b848	ldr	d1, [x20, #0x20]
000000000050b84c	stp	d1, d0, [sp, #0x50]
000000000050b850	fsub	d10, d0, d8
000000000050b854	ldr	q2, [x21, #0x10]
000000000050b858	ldr	q0, [x22, #0x10]
000000000050b85c	ldr	q3, [x20, #0x10]
000000000050b860	stp	q2, q3, [sp, #0x20]
000000000050b864	fsub.2d	v2, v2, v0
000000000050b868	str	q0, [sp, #0x40]
000000000050b86c	fsub.2d	v3, v3, v0
000000000050b870	fsub	d11, d1, d8
000000000050b874	mov	d1, v3[1]
000000000050b878	mov	d13, v2[1]
000000000050b87c	fmul.d	d0, d13, v2[1]
000000000050b880	fmla.d	d0, d2, v2[0]
000000000050b884	fmadd	d5, d10, d10, d0
000000000050b888	str	d1, [sp, #0x78]
000000000050b88c	fmul.d	d0, d1, v3[1]
000000000050b890	fmla.d	d0, d3, v3[0]
000000000050b894	fmadd	d1, d11, d11, d0
000000000050b898	adrp	x8, 1241 ; 0x9e4000
000000000050b89c	add	x8, x8, #0x390
000000000050b8a0	ldr	d0, [x8]
000000000050b8a4	fcmp	d5, d0
000000000050b8a8	fccmp	d1, d0, #0x0, hi
000000000050b8ac	b.ls	0x50bb40
000000000050b8b0	mov	x19, x0
000000000050b8b4	fmul.d	d0, d13, v3[1]
000000000050b8b8	fmla.d	d0, d3, v2[0]
000000000050b8bc	fmadd	d4, d10, d11, d0
000000000050b8c0	stp	q1, q5, [sp]
000000000050b8c4	fsqrt	d0, d5
000000000050b8c8	fsqrt	d1, d1
000000000050b8cc	stp	d1, d0, [sp, #0x60]
000000000050b8d0	fmul	d0, d0, d1
000000000050b8d4	stur	q0, [x29, #-0x80]
000000000050b8d8	str	q4, [sp, #0x80]
000000000050b8dc	fdiv	d0, d4, d0
000000000050b8e0	fmov	d15, #1.00000000
000000000050b8e4	fmin	d0, d0, d15
000000000050b8e8	fmov	d1, #-1.00000000
000000000050b8ec	fmax	d9, d0, d1
000000000050b8f0	fmov	d0, d9
000000000050b8f4	stp	q3, q2, [x29, #-0xa0]
000000000050b8f8	bl	0x889400 ; symbol stub for: _acos
000000000050b8fc	ldp	d1, d12, [x19, #0x48]
000000000050b900	ldr	d14, [x19, #0x40]
000000000050b904	fmadd	d0, d12, d0, d1
000000000050b908	str	d0, [sp, #0x70]
000000000050b90c	bl	0x889934 ; symbol stub for: _sin
000000000050b910	fmul	d1, d12, d14
000000000050b914	fmul	d0, d1, d0
000000000050b918	fmsub	d1, d9, d9, d15
000000000050b91c	fsqrt	d1, d1
000000000050b920	fdiv	d0, d0, d1
000000000050b924	str	q0, [sp, #0xa0]
000000000050b928	ldur	q0, [x29, #-0x80]
000000000050b92c	fmul	d0, d0, d0
000000000050b930	str	q0, [sp, #0x90]
000000000050b934	adrp	x1, 1203 ; 0x9be000
000000000050b938	add	x1, x1, #0xc48
000000000050b93c	adrp	x2, 1203 ; 0x9be000
000000000050b940	add	x2, x2, #0xc58
000000000050b944	mov	x0, x22
000000000050b948	mov	x3, #0x0
000000000050b94c	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000050b950	ldp	q17, q16, [sp, #0x90]
000000000050b954	ldp	q7, q1, [x29, #-0xa0]
000000000050b958	ldur	q6, [x29, #-0x80]
000000000050b95c	cbz	x0, 0x50b9f0
000000000050b960	ldp	q4, q0, [sp, #0x10]
000000000050b964	fneg.2d	v0, v0
000000000050b968	ldr	q5, [sp]
000000000050b96c	fmul.2d	v1, v1, v5[0]
000000000050b970	fmov.2d	v2, #2.00000000
000000000050b974	ldr	q3, [sp, #0x40]
000000000050b978	fmla.2d	v0, v2, v3
000000000050b97c	ldr	q2, [sp, #0x30]
000000000050b980	fsub.2d	v0, v0, v2
000000000050b984	fmla.2d	v1, v7, v4[0]
000000000050b988	ldr	q3, [sp, #0x80]
000000000050b98c	fmul.2d	v1, v1, v3[0]
000000000050b990	dup.2d	v2, v6[0]
000000000050b994	fdiv.2d	v1, v1, v2
000000000050b998	fmla.2d	v1, v0, v6[0]
000000000050b99c	dup.2d	v0, v17[0]
000000000050b9a0	fmul.2d	v1, v1, v16[0]
000000000050b9a4	fdiv.2d	v0, v1, v0
000000000050b9a8	ldur	q1, [x0, #0x28]
000000000050b9ac	fadd.2d	v0, v0, v1
000000000050b9b0	stur	q0, [x0, #0x28]
000000000050b9b4	fmov	d0, #2.00000000
000000000050b9b8	ldr	d1, [sp, #0x58]
000000000050b9bc	fnmsub	d0, d8, d0, d1
000000000050b9c0	ldr	d1, [sp, #0x50]
000000000050b9c4	fsub	d0, d0, d1
000000000050b9c8	fmul	d1, d10, d5
000000000050b9cc	fmadd	d1, d4, d11, d1
000000000050b9d0	fmul	d1, d3, d1
000000000050b9d4	fdiv	d1, d1, d6
000000000050b9d8	fmadd	d0, d6, d0, d1
000000000050b9dc	fmul	d0, d0, d16
000000000050b9e0	fdiv	d0, d0, d17
000000000050b9e4	ldr	d1, [x0, #0x38]
000000000050b9e8	fadd	d0, d0, d1
000000000050b9ec	str	d0, [x0, #0x38]
000000000050b9f0	adrp	x1, 1203 ; 0x9be000
000000000050b9f4	add	x1, x1, #0xc48
000000000050b9f8	adrp	x2, 1203 ; 0x9be000
000000000050b9fc	add	x2, x2, #0xc58
000000000050ba00	mov	x0, x21
000000000050ba04	mov	x3, #0x0
000000000050ba08	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000050ba0c	ldr	q0, [sp, #0x80]
000000000050ba10	fneg	d8, d0
000000000050ba14	ldr	d9, [sp, #0x78]
000000000050ba18	ldp	d15, d12, [sp, #0x60]
000000000050ba1c	cbz	x0, 0x50ba80
000000000050ba20	fmul	d0, d15, d8
000000000050ba24	fdiv	d0, d0, d12
000000000050ba28	ldp	q2, q1, [x29, #-0xa0]
000000000050ba2c	fmul	d1, d1, d0
000000000050ba30	ldur	q4, [x29, #-0x80]
000000000050ba34	fmadd	d1, d4, d2, d1
000000000050ba38	ldp	q6, q5, [sp, #0x90]
000000000050ba3c	fmul	d1, d1, d5
000000000050ba40	fdiv	d1, d1, d6
000000000050ba44	ldp	d2, d3, [x0, #0x28]
000000000050ba48	fadd	d1, d1, d2
000000000050ba4c	fmul	d2, d13, d0
000000000050ba50	fmadd	d2, d4, d9, d2
000000000050ba54	fmul	d2, d2, d5
000000000050ba58	fdiv	d2, d2, d6
000000000050ba5c	fadd	d2, d2, d3
000000000050ba60	stp	d1, d2, [x0, #0x28]
000000000050ba64	fmul	d0, d10, d0
000000000050ba68	fmadd	d0, d4, d11, d0
000000000050ba6c	fmul	d0, d0, d5
000000000050ba70	fdiv	d0, d0, d6
000000000050ba74	ldr	d1, [x0, #0x38]
000000000050ba78	fadd	d0, d0, d1
000000000050ba7c	str	d0, [x0, #0x38]
000000000050ba80	adrp	x1, 1203 ; 0x9be000
000000000050ba84	add	x1, x1, #0xc48
000000000050ba88	adrp	x2, 1203 ; 0x9be000
000000000050ba8c	add	x2, x2, #0xc58
000000000050ba90	mov	x0, x20
000000000050ba94	mov	x3, #0x0
000000000050ba98	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000050ba9c	cbz	x0, 0x50bb00
000000000050baa0	fmul	d0, d12, d8
000000000050baa4	fdiv	d0, d0, d15
000000000050baa8	ldp	q1, q2, [x29, #-0xa0]
000000000050baac	fmul	d1, d1, d0
000000000050bab0	ldur	q4, [x29, #-0x80]
000000000050bab4	fmadd	d1, d4, d2, d1
000000000050bab8	ldp	q6, q5, [sp, #0x90]
000000000050babc	fmul	d1, d1, d5
000000000050bac0	fdiv	d1, d1, d6
000000000050bac4	ldp	d2, d3, [x0, #0x28]
000000000050bac8	fadd	d1, d1, d2
000000000050bacc	fmul	d2, d9, d0
000000000050bad0	fmadd	d2, d4, d13, d2
000000000050bad4	fmul	d2, d2, d5
000000000050bad8	fdiv	d2, d2, d6
000000000050badc	fadd	d2, d2, d3
000000000050bae0	stp	d1, d2, [x0, #0x28]
000000000050bae4	fmul	d0, d11, d0
000000000050bae8	fmadd	d0, d4, d10, d0
000000000050baec	fmul	d0, d0, d5
000000000050baf0	fdiv	d0, d0, d6
000000000050baf4	ldr	d1, [x0, #0x38]
000000000050baf8	fadd	d0, d0, d1
000000000050bafc	str	d0, [x0, #0x38]
000000000050bb00	ldr	d0, [sp, #0x70]
000000000050bb04	bl	0x88949c ; symbol stub for: _cos
000000000050bb08	fmov	d1, #1.00000000
000000000050bb0c	fadd	d0, d0, d1
000000000050bb10	fmul	d0, d14, d0
000000000050bb14	str	d0, [x19, #0x8]
000000000050bb18	ldp	x29, x30, [sp, #0x150]
000000000050bb1c	ldp	x20, x19, [sp, #0x140]
000000000050bb20	ldp	x22, x21, [sp, #0x130]
000000000050bb24	ldp	x28, x27, [sp, #0x120]
000000000050bb28	ldp	d9, d8, [sp, #0x110]
000000000050bb2c	ldp	d11, d10, [sp, #0x100]
000000000050bb30	ldp	d13, d12, [sp, #0xf0]
000000000050bb34	ldp	d15, d14, [sp, #0xe0]
000000000050bb38	add	sp, sp, #0x160
000000000050bb3c	ret
000000000050bb40	mov	w0, #0x10
000000000050bb44	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000050bb48	mov	x19, x0
000000000050bb4c	adrp	x1, 1058 ; 0x92d000
000000000050bb50	add	x1, x1, #0xb67 ; literal pool for: "AngleSimpleCosineTerm::Evaluate: zero length vector"
000000000050bb54	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000050bb58	adrp	x1, 1177 ; 0x9a4000
000000000050bb5c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000050bb60	adrp	x2, 1177 ; 0x9a4000
000000000050bb64	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000050bb68	mov	x0, x19
000000000050bb6c	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000050bb70	mov	x20, x0
000000000050bb74	mov	x0, x19
000000000050bb78	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000050bb7c	mov	x0, x20
000000000050bb80	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::MinimizeUFF::GatherNeighbors(int, int, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN10csMinimize11MinimizeUFF15GatherNeighborsEiiRNSt3__16vectorIiNS1_9allocatorIiEEEES6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：213 行

```asm
0000000000112f94	sub	sp, sp, #0xa0
0000000000112f98	stp	x28, x27, [sp, #0x40]
0000000000112f9c	stp	x26, x25, [sp, #0x50]
0000000000112fa0	stp	x24, x23, [sp, #0x60]
0000000000112fa4	stp	x22, x21, [sp, #0x70]
0000000000112fa8	stp	x20, x19, [sp, #0x80]
0000000000112fac	stp	x29, x30, [sp, #0x90]
0000000000112fb0	add	x29, sp, #0x90
0000000000112fb4	mov	x19, x4
0000000000112fb8	mov	x24, x3
0000000000112fbc	mov	x23, x2
0000000000112fc0	mov	x26, x1
0000000000112fc4	mov	x21, x0
0000000000112fc8	bl	__ZN10csMinimize9Minimizer20GetMinimizedMoleculeEv
0000000000112fcc	mov	w1, #0x20
0000000000112fd0	mov	w2, #0x10
0000000000112fd4	mov	w3, #0x0
0000000000112fd8	mov	x4, #0x0
0000000000112fdc	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000112fe0	mov	x22, x0
0000000000112fe4	add	x8, sp, #0x28
0000000000112fe8	add	x8, x8, #0x8
0000000000112fec	stp	xzr, xzr, [sp, #0x30]
0000000000112ff0	str	x8, [sp, #0x18]
0000000000112ff4	str	x8, [sp, #0x28]
0000000000112ff8	ldr	x8, [x24]
0000000000112ffc	str	x8, [x24, #0x8]
0000000000113000	ldr	x8, [x19]
0000000000113004	str	x8, [x19, #0x8]
0000000000113008	ldr	x8, [x0, #0x38]
000000000011300c	mov	w10, #0x38
0000000000113010	smull	x9, w26, w10
0000000000113014	ldr	w28, [x8, x9]
0000000000113018	cmp	w28, #0x1
000000000011301c	b.lt	0x113134
0000000000113020	mov	x27, #0x0
0000000000113024	sxtw	x25, w26
0000000000113028	add	x8, x24, #0x10
000000000011302c	stp	x26, x8, [sp, #0x8]
0000000000113030	mov	w26, #0x38
0000000000113034	ldr	x8, [x22, #0x38]
0000000000113038	smaddl	x8, w25, w26, x8
000000000011303c	ldr	x8, [x8, #0x28]
0000000000113040	ldr	w8, [x8, x27, lsl #2]
0000000000113044	str	w8, [sp, #0x24]
0000000000113048	add	x0, sp, #0x28
000000000011304c	add	x1, sp, #0x24
0000000000113050	add	x2, sp, #0x24
0000000000113054	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
0000000000113058	ldr	w1, [sp, #0x24]
000000000011305c	mov	x0, x21
0000000000113060	bl	__ZNK10csMinimize9Minimizer12IsAtomFrozenEi
0000000000113064	ldr	w10, [sp, #0x24]
0000000000113068	cmp	w10, w23
000000000011306c	cset	w8, eq
0000000000113070	orr	w8, w0, w8
0000000000113074	tbnz	w8, #0x0, 0x11311c
0000000000113078	ldp	x9, x8, [x24, #0x8]
000000000011307c	cmp	x9, x8
0000000000113080	b.hs	0x113090
0000000000113084	str	w10, [x9], #0x4
0000000000113088	str	x9, [x24, #0x8]
000000000011308c	b	0x11311c
0000000000113090	ldr	x0, [x24]
0000000000113094	sub	x11, x9, x0
0000000000113098	asr	x20, x11, #2
000000000011309c	add	x11, x20, #0x1
00000000001130a0	lsr	x12, x11, #62
00000000001130a4	cbnz	x12, 0x1132ac
00000000001130a8	sub	x8, x8, x0
00000000001130ac	asr	x12, x8, #1
00000000001130b0	cmp	x12, x11
00000000001130b4	csel	x11, x12, x11, hi
00000000001130b8	mov	x12, #0x7ffffffffffffffc
00000000001130bc	cmp	x8, x12
00000000001130c0	mov	x8, #0x3fffffffffffffff
00000000001130c4	csel	x1, x11, x8, lo
00000000001130c8	cbz	x1, 0x1130e4
00000000001130cc	ldr	x0, [sp, #0x10]
00000000001130d0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000001130d4	mov	x8, x0
00000000001130d8	ldp	x0, x9, [x24]
00000000001130dc	ldr	w10, [sp, #0x24]
00000000001130e0	b	0x1130e8
00000000001130e4	mov	x8, #0x0
00000000001130e8	add	x11, x8, x20, lsl #2
00000000001130ec	mov	x12, x11
00000000001130f0	str	w10, [x12], #0x4
00000000001130f4	cmp	x9, x0
00000000001130f8	b.eq	0x113108
00000000001130fc	ldr	w10, [x9, #-0x4]!
0000000000113100	str	w10, [x11, #-0x4]!
0000000000113104	b	0x1130f4
0000000000113108	add	x8, x8, x1, lsl #2
000000000011310c	stp	x11, x12, [x24]
0000000000113110	str	x8, [x24, #0x10]
0000000000113114	cbz	x0, 0x11311c
0000000000113118	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011311c	add	x27, x27, #0x1
0000000000113120	cmp	x27, x28
0000000000113124	b.ne	0x113034
0000000000113128	ldr	x8, [x22, #0x38]
000000000011312c	ldr	x26, [sp, #0x8]
0000000000113130	mov	w10, #0x38
0000000000113134	smull	x9, w23, w10
0000000000113138	ldr	w25, [x8, x9]
000000000011313c	cmp	w25, #0x1
0000000000113140	b.lt	0x113280
0000000000113144	mov	x27, #0x0
0000000000113148	sxtw	x28, w23
000000000011314c	add	x8, x19, #0x10
0000000000113150	str	x8, [sp, #0x10]
0000000000113154	mov	w23, #0x38
0000000000113158	ldr	x8, [x22, #0x38]
000000000011315c	smaddl	x8, w28, w23, x8
0000000000113160	ldr	x8, [x8, #0x28]
0000000000113164	ldr	w24, [x8, x27, lsl #2]
0000000000113168	mov	x0, x21
000000000011316c	mov	x1, x24
0000000000113170	bl	__ZNK10csMinimize9Minimizer12IsAtomFrozenEi
0000000000113174	cmp	w24, w26
0000000000113178	cset	w8, eq
000000000011317c	orr	w8, w0, w8
0000000000113180	tbnz	w8, #0x0, 0x113274
0000000000113184	ldr	x11, [sp, #0x30]
0000000000113188	cbz	x11, 0x1131d4
000000000011318c	ldr	x12, [sp, #0x18]
0000000000113190	mov	x8, x11
0000000000113194	mov	x9, x12
0000000000113198	ldr	w10, [x11, #0x1c]
000000000011319c	add	x11, x11, #0x8
00000000001131a0	cmp	w10, w24
00000000001131a4	csel	x11, x11, x8, lt
00000000001131a8	csel	x12, x12, x8, lt
00000000001131ac	ldr	x11, [x11]
00000000001131b0	cbnz	x11, 0x113190
00000000001131b4	ldr	x11, [sp, #0x18]
00000000001131b8	cmp	x12, x11
00000000001131bc	b.eq	0x1131d4
00000000001131c0	cmp	w10, w24
00000000001131c4	csel	x8, x9, x8, lt
00000000001131c8	ldr	w8, [x8, #0x1c]
00000000001131cc	cmp	w24, w8
00000000001131d0	b.ge	0x113274
00000000001131d4	ldp	x9, x8, [x19, #0x8]
00000000001131d8	cmp	x9, x8
00000000001131dc	b.hs	0x1131ec
00000000001131e0	str	w24, [x9], #0x4
00000000001131e4	str	x9, [x19, #0x8]
00000000001131e8	b	0x113274
00000000001131ec	ldr	x0, [x19]
00000000001131f0	sub	x10, x9, x0
00000000001131f4	asr	x20, x10, #2
00000000001131f8	add	x10, x20, #0x1
00000000001131fc	lsr	x11, x10, #62
0000000000113200	cbnz	x11, 0x1132b8
0000000000113204	sub	x8, x8, x0
0000000000113208	asr	x11, x8, #1
000000000011320c	cmp	x11, x10
0000000000113210	csel	x10, x11, x10, hi
0000000000113214	mov	x11, #0x7ffffffffffffffc
0000000000113218	cmp	x8, x11
000000000011321c	mov	x8, #0x3fffffffffffffff
0000000000113220	csel	x1, x10, x8, lo
0000000000113224	cbz	x1, 0x11323c
0000000000113228	ldr	x0, [sp, #0x10]
000000000011322c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000113230	mov	x8, x0
0000000000113234	ldp	x0, x9, [x19]
0000000000113238	b	0x113240
000000000011323c	mov	x8, #0x0
0000000000113240	add	x10, x8, x20, lsl #2
0000000000113244	mov	x11, x10
0000000000113248	str	w24, [x11], #0x4
000000000011324c	cmp	x9, x0
0000000000113250	b.eq	0x113260
0000000000113254	ldr	w12, [x9, #-0x4]!
0000000000113258	str	w12, [x10, #-0x4]!
000000000011325c	b	0x11324c
0000000000113260	add	x8, x8, x1, lsl #2
0000000000113264	stp	x10, x11, [x19]
0000000000113268	str	x8, [x19, #0x10]
000000000011326c	cbz	x0, 0x113274
0000000000113270	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000113274	add	x27, x27, #0x1
0000000000113278	cmp	x27, x25
000000000011327c	b.ne	0x113158
0000000000113280	ldr	x1, [sp, #0x30]
0000000000113284	add	x0, sp, #0x28
0000000000113288	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000011328c	ldp	x29, x30, [sp, #0x90]
0000000000113290	ldp	x20, x19, [sp, #0x80]
0000000000113294	ldp	x22, x21, [sp, #0x70]
0000000000113298	ldp	x24, x23, [sp, #0x60]
000000000011329c	ldp	x26, x25, [sp, #0x50]
00000000001132a0	ldp	x28, x27, [sp, #0x40]
00000000001132a4	add	sp, sp, #0xa0
00000000001132a8	ret
00000000001132ac	mov	x0, x24
00000000001132b0	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000001132b4	b	0x1132c0
00000000001132b8	mov	x0, x19
00000000001132bc	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000001132c0	brk	#0x1
00000000001132c4	b	0x1132d0
00000000001132c8	b	0x1132d0
00000000001132cc	b	0x1132d0
00000000001132d0	mov	x19, x0
00000000001132d4	ldr	x1, [sp, #0x30]
00000000001132d8	add	x0, sp, #0x28
00000000001132dc	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001132e0	mov	x0, x19
00000000001132e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::AngleThreeFourierTerm::ComputeEnergyAndGradient()`

- **符号原名**：`__ZN10csMinimize21AngleThreeFourierTerm24ComputeEnergyAndGradientEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：213 行

```asm
000000000030c6b0	sub	sp, sp, #0xf0
000000000030c6b4	stp	d15, d14, [sp, #0x80]
000000000030c6b8	stp	d13, d12, [sp, #0x90]
000000000030c6bc	stp	d11, d10, [sp, #0xa0]
000000000030c6c0	stp	d9, d8, [sp, #0xb0]
000000000030c6c4	stp	x22, x21, [sp, #0xc0]
000000000030c6c8	stp	x20, x19, [sp, #0xd0]
000000000030c6cc	stp	x29, x30, [sp, #0xe0]
000000000030c6d0	add	x29, sp, #0xe0
000000000030c6d4	ldr	x21, [x0, #0x10]
000000000030c6d8	ldp	d3, d1, [x21, #0x10]
000000000030c6dc	ldr	d0, [x21, #0x20]
000000000030c6e0	ldr	x22, [x0, #0x20]
000000000030c6e4	ldp	d11, d10, [x22, #0x10]
000000000030c6e8	ldr	d2, [x22, #0x20]
000000000030c6ec	ldr	x20, [x0, #0x30]
000000000030c6f0	ldp	d16, d6, [x20, #0x10]
000000000030c6f4	ldr	d5, [x20, #0x20]
000000000030c6f8	stp	d16, d3, [sp]
000000000030c6fc	fsub	d7, d3, d11
000000000030c700	stp	d1, d0, [sp, #0x28]
000000000030c704	fsub	d4, d1, d10
000000000030c708	fsub	d3, d0, d2
000000000030c70c	fsub	d15, d16, d11
000000000030c710	stp	d6, d5, [sp, #0x10]
000000000030c714	fsub	d6, d6, d10
000000000030c718	str	d2, [sp, #0x20]
000000000030c71c	fsub	d5, d5, d2
000000000030c720	fmul	d0, d4, d4
000000000030c724	fmadd	d0, d7, d7, d0
000000000030c728	fmadd	d0, d3, d3, d0
000000000030c72c	fmul	d1, d6, d6
000000000030c730	fmadd	d1, d15, d15, d1
000000000030c734	fmadd	d1, d5, d5, d1
000000000030c738	adrp	x8, 1752 ; 0x9e4000
000000000030c73c	add	x8, x8, #0x390
000000000030c740	ldr	d2, [x8]
000000000030c744	fcmp	d0, d2
000000000030c748	fccmp	d1, d2, #0x0, hi
000000000030c74c	b.ls	0x30c9c0
000000000030c750	mov	x19, x0
000000000030c754	str	d4, [sp, #0x70]
000000000030c758	stp	d7, d6, [sp, #0x58]
000000000030c75c	fmul	d2, d4, d6
000000000030c760	fmadd	d2, d7, d15, d2
000000000030c764	stur	d3, [x29, #-0x68]
000000000030c768	str	d5, [sp, #0x68]
000000000030c76c	fmadd	d2, d3, d5, d2
000000000030c770	fsqrt	d12, d0
000000000030c774	fsqrt	d13, d1
000000000030c778	fmul	d9, d12, d13
000000000030c77c	fdiv	d8, d2, d9
000000000030c780	fmov	d0, #1.00000000
000000000030c784	fmsub	d0, d8, d8, d0
000000000030c788	fsqrt	d14, d0
000000000030c78c	fmov	d0, d8
000000000030c790	bl	0x889400 ; symbol stub for: _acos
000000000030c794	fadd	d0, d0, d0
000000000030c798	fabs	d2, d14
000000000030c79c	adrp	x8, 1616 ; 0x95c000
000000000030c7a0	ldr	d1, [x8, #0x7d0]
000000000030c7a4	fcmp	d2, d1
000000000030c7a8	str	d0, [sp, #0x50]
000000000030c7ac	b.pl	0x30c7d0
000000000030c7b0	ldr	d1, [x19, #0x40]
000000000030c7b4	ldp	d3, d2, [x19, #0x50]
000000000030c7b8	fmov	d0, #4.00000000
000000000030c7bc	stp	d3, d2, [sp, #0x38]
000000000030c7c0	fmadd	d0, d2, d0, d3
000000000030c7c4	str	d1, [sp, #0x48]
000000000030c7c8	fmul	d0, d1, d0
000000000030c7cc	b	0x30c7f8
000000000030c7d0	bl	0x889934 ; symbol stub for: _sin
000000000030c7d4	ldr	d2, [x19, #0x40]
000000000030c7d8	ldp	d3, d1, [x19, #0x50]
000000000030c7dc	stp	d3, d1, [sp, #0x38]
000000000030c7e0	fadd	d1, d1, d1
000000000030c7e4	fmul	d0, d0, d1
000000000030c7e8	fmadd	d0, d3, d14, d0
000000000030c7ec	fdiv	d0, d0, d14
000000000030c7f0	str	d2, [sp, #0x48]
000000000030c7f4	fmul	d0, d2, d0
000000000030c7f8	fdiv	d14, d13, d12
000000000030c7fc	fdiv	d13, d12, d13
000000000030c800	fdiv	d12, d0, d9
000000000030c804	adrp	x1, 1714 ; 0x9be000
000000000030c808	add	x1, x1, #0xc48
000000000030c80c	adrp	x2, 1714 ; 0x9be000
000000000030c810	add	x2, x2, #0xc58
000000000030c814	mov	x0, x22
000000000030c818	mov	x3, #0x0
000000000030c81c	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000030c820	cbz	x0, 0x30c8a4
000000000030c824	fmov	d0, #2.00000000
000000000030c828	ldp	d1, d2, [sp]
000000000030c82c	fnmsub	d1, d11, d0, d1
000000000030c830	fsub	d1, d1, d2
000000000030c834	ldp	d2, d5, [sp, #0x58]
000000000030c838	fmul	d2, d2, d14
000000000030c83c	fmadd	d2, d15, d13, d2
000000000030c840	fmadd	d1, d8, d2, d1
000000000030c844	ldp	d2, d3, [x0, #0x28]
000000000030c848	fmadd	d1, d12, d1, d2
000000000030c84c	ldr	d2, [sp, #0x10]
000000000030c850	fnmsub	d2, d10, d0, d2
000000000030c854	ldr	d4, [sp, #0x28]
000000000030c858	fsub	d2, d2, d4
000000000030c85c	ldr	d4, [sp, #0x70]
000000000030c860	fmul	d4, d4, d14
000000000030c864	fmadd	d4, d5, d13, d4
000000000030c868	fmadd	d2, d8, d4, d2
000000000030c86c	fmadd	d2, d12, d2, d3
000000000030c870	stp	d1, d2, [x0, #0x28]
000000000030c874	ldp	d2, d1, [sp, #0x18]
000000000030c878	fnmsub	d0, d1, d0, d2
000000000030c87c	ldr	d1, [sp, #0x30]
000000000030c880	fsub	d0, d0, d1
000000000030c884	ldur	d1, [x29, #-0x68]
000000000030c888	fmul	d1, d1, d14
000000000030c88c	ldr	d2, [sp, #0x68]
000000000030c890	fmadd	d1, d2, d13, d1
000000000030c894	fmadd	d0, d8, d1, d0
000000000030c898	ldr	d1, [x0, #0x38]
000000000030c89c	fmadd	d0, d12, d0, d1
000000000030c8a0	str	d0, [x0, #0x38]
000000000030c8a4	fneg	d9, d8
000000000030c8a8	adrp	x1, 1714 ; 0x9be000
000000000030c8ac	add	x1, x1, #0xc48
000000000030c8b0	adrp	x2, 1714 ; 0x9be000
000000000030c8b4	add	x2, x2, #0xc58
000000000030c8b8	mov	x0, x21
000000000030c8bc	mov	x3, #0x0
000000000030c8c0	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000030c8c4	cbz	x0, 0x30c90c
000000000030c8c8	ldp	d0, d3, [sp, #0x58]
000000000030c8cc	fmul	d0, d0, d14
000000000030c8d0	fmadd	d0, d9, d0, d15
000000000030c8d4	ldp	d1, d2, [x0, #0x28]
000000000030c8d8	fmadd	d0, d12, d0, d1
000000000030c8dc	ldr	d1, [sp, #0x70]
000000000030c8e0	fmul	d1, d1, d14
000000000030c8e4	fmadd	d1, d9, d1, d3
000000000030c8e8	fmadd	d1, d12, d1, d2
000000000030c8ec	stp	d0, d1, [x0, #0x28]
000000000030c8f0	ldur	d0, [x29, #-0x68]
000000000030c8f4	fmul	d0, d0, d14
000000000030c8f8	ldr	d1, [sp, #0x68]
000000000030c8fc	fmadd	d0, d9, d0, d1
000000000030c900	ldr	d1, [x0, #0x38]
000000000030c904	fmadd	d0, d12, d0, d1
000000000030c908	str	d0, [x0, #0x38]
000000000030c90c	adrp	x1, 1714 ; 0x9be000
000000000030c910	add	x1, x1, #0xc48
000000000030c914	adrp	x2, 1714 ; 0x9be000
000000000030c918	add	x2, x2, #0xc58
000000000030c91c	mov	x0, x20
000000000030c920	mov	x3, #0x0
000000000030c924	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000030c928	cbz	x0, 0x30c974
000000000030c92c	fmul	d0, d15, d13
000000000030c930	ldr	d1, [sp, #0x58]
000000000030c934	fmadd	d0, d9, d0, d1
000000000030c938	ldp	d1, d2, [x0, #0x28]
000000000030c93c	fmadd	d0, d12, d0, d1
000000000030c940	ldr	d1, [sp, #0x60]
000000000030c944	fmul	d1, d1, d13
000000000030c948	ldr	d3, [sp, #0x70]
000000000030c94c	fmadd	d1, d9, d1, d3
000000000030c950	fmadd	d1, d12, d1, d2
000000000030c954	stp	d0, d1, [x0, #0x28]
000000000030c958	ldr	d0, [sp, #0x68]
000000000030c95c	fmul	d0, d0, d13
000000000030c960	ldur	d1, [x29, #-0x68]
000000000030c964	fmadd	d0, d9, d0, d1
000000000030c968	ldr	d1, [x0, #0x38]
000000000030c96c	fmadd	d0, d12, d0, d1
000000000030c970	str	d0, [x0, #0x38]
000000000030c974	ldr	d0, [x19, #0x48]
000000000030c978	ldr	d1, [sp, #0x38]
000000000030c97c	fmadd	d8, d1, d8, d0
000000000030c980	ldr	d0, [sp, #0x50]
000000000030c984	bl	0x88949c ; symbol stub for: _cos
000000000030c988	ldr	d1, [sp, #0x40]
000000000030c98c	fmadd	d0, d1, d0, d8
000000000030c990	ldr	d1, [sp, #0x48]
000000000030c994	fmul	d0, d1, d0
000000000030c998	str	d0, [x19, #0x8]
000000000030c99c	ldp	x29, x30, [sp, #0xe0]
000000000030c9a0	ldp	x20, x19, [sp, #0xd0]
000000000030c9a4	ldp	x22, x21, [sp, #0xc0]
000000000030c9a8	ldp	d9, d8, [sp, #0xb0]
000000000030c9ac	ldp	d11, d10, [sp, #0xa0]
000000000030c9b0	ldp	d13, d12, [sp, #0x90]
000000000030c9b4	ldp	d15, d14, [sp, #0x80]
000000000030c9b8	add	sp, sp, #0xf0
000000000030c9bc	ret
000000000030c9c0	mov	w0, #0x10
000000000030c9c4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000030c9c8	mov	x19, x0
000000000030c9cc	adrp	x1, 1559 ; 0x923000
000000000030c9d0	add	x1, x1, #0xa36 ; literal pool for: "AngleSimpleFourierTerm::Evaluate: zero length vector"
000000000030c9d4	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000030c9d8	adrp	x1, 1688 ; 0x9a4000
000000000030c9dc	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000030c9e0	adrp	x2, 1688 ; 0x9a4000
000000000030c9e4	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000030c9e8	mov	x0, x19
000000000030c9ec	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000030c9f0	mov	x20, x0
000000000030c9f4	mov	x0, x19
000000000030c9f8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000030c9fc	mov	x0, x20
000000000030ca00	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::InversionTerm::Report()`

- **符号原名**：`__ZN10csMinimize13InversionTerm6ReportEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：194 行

```asm
0000000000114b8c	sub	sp, sp, #0x130
0000000000114b90	stp	x22, x21, [sp, #0x100]
0000000000114b94	stp	x20, x19, [sp, #0x110]
0000000000114b98	stp	x29, x30, [sp, #0x120]
0000000000114b9c	add	x29, sp, #0x120
0000000000114ba0	mov	x20, x0
0000000000114ba4	mov	x19, x8
0000000000114ba8	ldr	x8, [x0, #0x10]
0000000000114bac	ldr	w0, [x8, #0x8]
0000000000114bb0	add	x8, sp, #0x48
0000000000114bb4	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
0000000000114bb8	adrp	x1, 2053 ; 0x919000
0000000000114bbc	add	x1, x1, #0xfd2 ; literal pool for: ", c:"
0000000000114bc0	add	x0, sp, #0x48
0000000000114bc4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000114bc8	ldr	q0, [x0]
0000000000114bcc	ldr	x8, [x0, #0x10]
0000000000114bd0	str	x8, [sp, #0x70]
0000000000114bd4	str	q0, [sp, #0x60]
0000000000114bd8	stp	xzr, xzr, [x0, #0x8]
0000000000114bdc	str	xzr, [x0]
0000000000114be0	ldr	x8, [x20, #0x20]
0000000000114be4	ldr	w0, [x8, #0x8]
0000000000114be8	add	x21, sp, #0x30
0000000000114bec	add	x8, sp, #0x30
0000000000114bf0	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
0000000000114bf4	ldrb	w8, [sp, #0x47]
0000000000114bf8	sxtb	w9, w8
0000000000114bfc	ldp	x10, x11, [sp, #0x30]
0000000000114c00	cmp	w9, #0x0
0000000000114c04	csel	x1, x10, x21, lt
0000000000114c08	csel	x2, x11, x8, lt
0000000000114c0c	add	x0, sp, #0x60
0000000000114c10	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000114c14	ldr	q0, [x0]
0000000000114c18	ldr	x8, [x0, #0x10]
0000000000114c1c	str	x8, [sp, #0x90]
0000000000114c20	str	q0, [sp, #0x80]
0000000000114c24	stp	xzr, xzr, [x0, #0x8]
0000000000114c28	str	xzr, [x0]
0000000000114c2c	adrp	x1, 2049 ; 0x915000
0000000000114c30	add	x1, x1, #0x8d3 ; literal pool for: ", "
0000000000114c34	add	x0, sp, #0x80
0000000000114c38	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000114c3c	ldr	q0, [x0]
0000000000114c40	ldr	x8, [x0, #0x10]
0000000000114c44	stur	x8, [x29, #-0x70]
0000000000114c48	stur	q0, [x29, #-0x80]
0000000000114c4c	stp	xzr, xzr, [x0, #0x8]
0000000000114c50	str	xzr, [x0]
0000000000114c54	ldr	x8, [x20, #0x30]
0000000000114c58	ldr	w0, [x8, #0x8]
0000000000114c5c	add	x21, sp, #0x18
0000000000114c60	add	x8, sp, #0x18
0000000000114c64	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
0000000000114c68	ldrb	w8, [sp, #0x2f]
0000000000114c6c	sxtb	w9, w8
0000000000114c70	ldp	x10, x11, [sp, #0x18]
0000000000114c74	cmp	w9, #0x0
0000000000114c78	csel	x1, x10, x21, lt
0000000000114c7c	csel	x2, x11, x8, lt
0000000000114c80	sub	x0, x29, #0x80
0000000000114c84	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000114c88	ldr	q0, [x0]
0000000000114c8c	ldr	x8, [x0, #0x10]
0000000000114c90	stur	x8, [x29, #-0x50]
0000000000114c94	stur	q0, [x29, #-0x60]
0000000000114c98	stp	xzr, xzr, [x0, #0x8]
0000000000114c9c	str	xzr, [x0]
0000000000114ca0	adrp	x1, 2049 ; 0x915000
0000000000114ca4	add	x1, x1, #0x8d3 ; literal pool for: ", "
0000000000114ca8	sub	x0, x29, #0x60
0000000000114cac	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000114cb0	ldr	q0, [x0]
0000000000114cb4	ldr	x8, [x0, #0x10]
0000000000114cb8	stur	x8, [x29, #-0x30]
0000000000114cbc	stur	q0, [x29, #-0x40]
0000000000114cc0	stp	xzr, xzr, [x0, #0x8]
0000000000114cc4	str	xzr, [x0]
0000000000114cc8	ldr	x8, [x20, #0x40]
0000000000114ccc	ldr	w0, [x8, #0x8]
0000000000114cd0	mov	x20, sp
0000000000114cd4	mov	x8, sp
0000000000114cd8	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
0000000000114cdc	ldrb	w8, [sp, #0x17]
0000000000114ce0	sxtb	w9, w8
0000000000114ce4	ldp	x10, x11, [sp]
0000000000114ce8	cmp	w9, #0x0
0000000000114cec	csel	x1, x10, x20, lt
0000000000114cf0	csel	x2, x11, x8, lt
0000000000114cf4	sub	x0, x29, #0x40
0000000000114cf8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000114cfc	ldr	q0, [x0]
0000000000114d00	str	q0, [x19]
0000000000114d04	ldr	x8, [x0, #0x10]
0000000000114d08	str	x8, [x19, #0x10]
0000000000114d0c	stp	xzr, xzr, [x0, #0x8]
0000000000114d10	str	xzr, [x0]
0000000000114d14	ldrsb	w8, [sp, #0x17]
0000000000114d18	tbz	w8, #0x1f, 0x114d24
0000000000114d1c	ldr	x0, [sp]
0000000000114d20	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114d24	ldursb	w8, [x29, #-0x29]
0000000000114d28	tbz	w8, #0x1f, 0x114d34
0000000000114d2c	ldur	x0, [x29, #-0x40]
0000000000114d30	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114d34	ldursb	w8, [x29, #-0x49]
0000000000114d38	tbz	w8, #0x1f, 0x114d44
0000000000114d3c	ldur	x0, [x29, #-0x60]
0000000000114d40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114d44	ldrsb	w8, [sp, #0x2f]
0000000000114d48	tbz	w8, #0x1f, 0x114d54
0000000000114d4c	ldr	x0, [sp, #0x18]
0000000000114d50	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114d54	ldursb	w8, [x29, #-0x69]
0000000000114d58	tbz	w8, #0x1f, 0x114d64
0000000000114d5c	ldur	x0, [x29, #-0x80]
0000000000114d60	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114d64	ldrsb	w8, [sp, #0x97]
0000000000114d68	tbz	w8, #0x1f, 0x114d74
0000000000114d6c	ldr	x0, [sp, #0x80]
0000000000114d70	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114d74	ldrsb	w8, [sp, #0x47]
0000000000114d78	tbz	w8, #0x1f, 0x114d84
0000000000114d7c	ldr	x0, [sp, #0x30]
0000000000114d80	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114d84	ldrsb	w8, [sp, #0x77]
0000000000114d88	tbz	w8, #0x1f, 0x114d94
0000000000114d8c	ldr	x0, [sp, #0x60]
0000000000114d90	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114d94	ldrsb	w8, [sp, #0x5f]
0000000000114d98	tbz	w8, #0x1f, 0x114da4
0000000000114d9c	ldr	x0, [sp, #0x48]
0000000000114da0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114da4	ldp	x29, x30, [sp, #0x120]
0000000000114da8	ldp	x20, x19, [sp, #0x110]
0000000000114dac	ldp	x22, x21, [sp, #0x100]
0000000000114db0	add	sp, sp, #0x130
0000000000114db4	ret
0000000000114db8	mov	x19, x0
0000000000114dbc	ldrsb	w8, [sp, #0x17]
0000000000114dc0	tbz	w8, #0x1f, 0x114dd4
0000000000114dc4	ldr	x0, [sp]
0000000000114dc8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114dcc	b	0x114dd4
0000000000114dd0	mov	x19, x0
0000000000114dd4	ldursb	w8, [x29, #-0x29]
0000000000114dd8	tbz	w8, #0x1f, 0x114dec
0000000000114ddc	ldur	x0, [x29, #-0x40]
0000000000114de0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114de4	b	0x114dec
0000000000114de8	mov	x19, x0
0000000000114dec	ldursb	w8, [x29, #-0x49]
0000000000114df0	tbz	w8, #0x1f, 0x114e04
0000000000114df4	ldur	x0, [x29, #-0x60]
0000000000114df8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114dfc	b	0x114e04
0000000000114e00	mov	x19, x0
0000000000114e04	ldrsb	w8, [sp, #0x2f]
0000000000114e08	tbz	w8, #0x1f, 0x114e1c
0000000000114e0c	ldr	x0, [sp, #0x18]
0000000000114e10	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114e14	b	0x114e1c
0000000000114e18	mov	x19, x0
0000000000114e1c	ldursb	w8, [x29, #-0x69]
0000000000114e20	tbz	w8, #0x1f, 0x114e34
0000000000114e24	ldur	x0, [x29, #-0x80]
0000000000114e28	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114e2c	b	0x114e34
0000000000114e30	mov	x19, x0
0000000000114e34	ldrsb	w8, [sp, #0x97]
0000000000114e38	tbz	w8, #0x1f, 0x114e4c
0000000000114e3c	ldr	x0, [sp, #0x80]
0000000000114e40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114e44	b	0x114e4c
0000000000114e48	mov	x19, x0
0000000000114e4c	ldrsb	w8, [sp, #0x47]
0000000000114e50	tbz	w8, #0x1f, 0x114e64
0000000000114e54	ldr	x0, [sp, #0x30]
0000000000114e58	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114e5c	b	0x114e64
0000000000114e60	mov	x19, x0
0000000000114e64	ldrsb	w8, [sp, #0x77]
0000000000114e68	tbz	w8, #0x1f, 0x114e7c
0000000000114e6c	ldr	x0, [sp, #0x60]
0000000000114e70	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114e74	b	0x114e7c
0000000000114e78	mov	x19, x0
0000000000114e7c	ldrsb	w8, [sp, #0x5f]
0000000000114e80	tbz	w8, #0x1f, 0x114e8c
0000000000114e84	ldr	x0, [sp, #0x48]
0000000000114e88	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114e8c	mov	x0, x19
0000000000114e90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::VDWLennardJonesTerm::Report()`

- **符号原名**：`__ZN10csMinimize19VDWLennardJonesTerm6ReportEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：191 行

```asm
00000000006d91d0	sub	sp, sp, #0x130
00000000006d91d4	stp	x22, x21, [sp, #0x100]
00000000006d91d8	stp	x20, x19, [sp, #0x110]
00000000006d91dc	stp	x29, x30, [sp, #0x120]
00000000006d91e0	add	x29, sp, #0x120
00000000006d91e4	mov	x20, x0
00000000006d91e8	mov	x19, x8
00000000006d91ec	ldr	x8, [x0]
00000000006d91f0	ldr	x9, [x8, #0x18]
00000000006d91f4	add	x8, sp, #0x48
00000000006d91f8	blr	x9
00000000006d91fc	adrp	x1, 573 ; 0x916000
00000000006d9200	add	x1, x1, #0x19d ; literal pool for: ": "
00000000006d9204	add	x0, sp, #0x48
00000000006d9208	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006d920c	ldr	q0, [x0]
00000000006d9210	ldr	x8, [x0, #0x10]
00000000006d9214	str	x8, [sp, #0x70]
00000000006d9218	str	q0, [sp, #0x60]
00000000006d921c	stp	xzr, xzr, [x0, #0x8]
00000000006d9220	str	xzr, [x0]
00000000006d9224	add	x21, sp, #0x30
00000000006d9228	add	x8, sp, #0x30
00000000006d922c	mov	x0, x20
00000000006d9230	bl	__ZN10csMinimize7VDWTerm6ReportEv
00000000006d9234	ldrb	w8, [sp, #0x47]
00000000006d9238	sxtb	w9, w8
00000000006d923c	ldp	x10, x11, [sp, #0x30]
00000000006d9240	cmp	w9, #0x0
00000000006d9244	csel	x1, x10, x21, lt
00000000006d9248	csel	x2, x11, x8, lt
00000000006d924c	add	x0, sp, #0x60
00000000006d9250	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d9254	ldr	q0, [x0]
00000000006d9258	ldr	x8, [x0, #0x10]
00000000006d925c	str	x8, [sp, #0x90]
00000000006d9260	str	q0, [sp, #0x80]
00000000006d9264	stp	xzr, xzr, [x0, #0x8]
00000000006d9268	str	xzr, [x0]
00000000006d926c	adrp	x1, 612 ; 0x93d000
00000000006d9270	add	x1, x1, #0x1ea ; literal pool for: ": w="
00000000006d9274	add	x0, sp, #0x80
00000000006d9278	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006d927c	ldr	q0, [x0]
00000000006d9280	ldr	x8, [x0, #0x10]
00000000006d9284	stur	x8, [x29, #-0x70]
00000000006d9288	stur	q0, [x29, #-0x80]
00000000006d928c	stp	xzr, xzr, [x0, #0x8]
00000000006d9290	str	xzr, [x0]
00000000006d9294	ldr	d0, [x20, #0x30]
00000000006d9298	add	x21, sp, #0x18
00000000006d929c	add	x8, sp, #0x18
00000000006d92a0	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
00000000006d92a4	ldrb	w8, [sp, #0x2f]
00000000006d92a8	sxtb	w9, w8
00000000006d92ac	ldp	x10, x11, [sp, #0x18]
00000000006d92b0	cmp	w9, #0x0
00000000006d92b4	csel	x1, x10, x21, lt
00000000006d92b8	csel	x2, x11, x8, lt
00000000006d92bc	sub	x0, x29, #0x80
00000000006d92c0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d92c4	ldr	q0, [x0]
00000000006d92c8	ldr	x8, [x0, #0x10]
00000000006d92cc	stur	x8, [x29, #-0x50]
00000000006d92d0	stur	q0, [x29, #-0x60]
00000000006d92d4	stp	xzr, xzr, [x0, #0x8]
00000000006d92d8	str	xzr, [x0]
00000000006d92dc	adrp	x1, 590 ; 0x927000
00000000006d92e0	add	x1, x1, #0x728 ; literal pool for: ", d="
00000000006d92e4	sub	x0, x29, #0x60
00000000006d92e8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006d92ec	ldr	q0, [x0]
00000000006d92f0	ldr	x8, [x0, #0x10]
00000000006d92f4	stur	x8, [x29, #-0x30]
00000000006d92f8	stur	q0, [x29, #-0x40]
00000000006d92fc	stp	xzr, xzr, [x0, #0x8]
00000000006d9300	str	xzr, [x0]
00000000006d9304	ldr	d0, [x20, #0x38]
00000000006d9308	mov	x20, sp
00000000006d930c	mov	x8, sp
00000000006d9310	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
00000000006d9314	ldrb	w8, [sp, #0x17]
00000000006d9318	sxtb	w9, w8
00000000006d931c	ldp	x10, x11, [sp]
00000000006d9320	cmp	w9, #0x0
00000000006d9324	csel	x1, x10, x20, lt
00000000006d9328	csel	x2, x11, x8, lt
00000000006d932c	sub	x0, x29, #0x40
00000000006d9330	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d9334	ldr	q0, [x0]
00000000006d9338	str	q0, [x19]
00000000006d933c	ldr	x8, [x0, #0x10]
00000000006d9340	str	x8, [x19, #0x10]
00000000006d9344	stp	xzr, xzr, [x0, #0x8]
00000000006d9348	str	xzr, [x0]
00000000006d934c	ldrsb	w8, [sp, #0x17]
00000000006d9350	tbz	w8, #0x1f, 0x6d935c
00000000006d9354	ldr	x0, [sp]
00000000006d9358	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d935c	ldursb	w8, [x29, #-0x29]
00000000006d9360	tbz	w8, #0x1f, 0x6d936c
00000000006d9364	ldur	x0, [x29, #-0x40]
00000000006d9368	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d936c	ldursb	w8, [x29, #-0x49]
00000000006d9370	tbz	w8, #0x1f, 0x6d937c
00000000006d9374	ldur	x0, [x29, #-0x60]
00000000006d9378	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d937c	ldrsb	w8, [sp, #0x2f]
00000000006d9380	tbz	w8, #0x1f, 0x6d938c
00000000006d9384	ldr	x0, [sp, #0x18]
00000000006d9388	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d938c	ldursb	w8, [x29, #-0x69]
00000000006d9390	tbz	w8, #0x1f, 0x6d939c
00000000006d9394	ldur	x0, [x29, #-0x80]
00000000006d9398	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d939c	ldrsb	w8, [sp, #0x97]
00000000006d93a0	tbz	w8, #0x1f, 0x6d93ac
00000000006d93a4	ldr	x0, [sp, #0x80]
00000000006d93a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d93ac	ldrsb	w8, [sp, #0x47]
00000000006d93b0	tbz	w8, #0x1f, 0x6d93bc
00000000006d93b4	ldr	x0, [sp, #0x30]
00000000006d93b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d93bc	ldrsb	w8, [sp, #0x77]
00000000006d93c0	tbz	w8, #0x1f, 0x6d93cc
00000000006d93c4	ldr	x0, [sp, #0x60]
00000000006d93c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d93cc	ldrsb	w8, [sp, #0x5f]
00000000006d93d0	tbz	w8, #0x1f, 0x6d93dc
00000000006d93d4	ldr	x0, [sp, #0x48]
00000000006d93d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d93dc	ldp	x29, x30, [sp, #0x120]
00000000006d93e0	ldp	x20, x19, [sp, #0x110]
00000000006d93e4	ldp	x22, x21, [sp, #0x100]
00000000006d93e8	add	sp, sp, #0x130
00000000006d93ec	ret
00000000006d93f0	mov	x19, x0
00000000006d93f4	ldrsb	w8, [sp, #0x17]
00000000006d93f8	tbz	w8, #0x1f, 0x6d940c
00000000006d93fc	ldr	x0, [sp]
00000000006d9400	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d9404	b	0x6d940c
00000000006d9408	mov	x19, x0
00000000006d940c	ldursb	w8, [x29, #-0x29]
00000000006d9410	tbz	w8, #0x1f, 0x6d9424
00000000006d9414	ldur	x0, [x29, #-0x40]
00000000006d9418	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d941c	b	0x6d9424
00000000006d9420	mov	x19, x0
00000000006d9424	ldursb	w8, [x29, #-0x49]
00000000006d9428	tbz	w8, #0x1f, 0x6d943c
00000000006d942c	ldur	x0, [x29, #-0x60]
00000000006d9430	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d9434	b	0x6d943c
00000000006d9438	mov	x19, x0
00000000006d943c	ldrsb	w8, [sp, #0x2f]
00000000006d9440	tbz	w8, #0x1f, 0x6d9454
00000000006d9444	ldr	x0, [sp, #0x18]
00000000006d9448	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d944c	b	0x6d9454
00000000006d9450	mov	x19, x0
00000000006d9454	ldursb	w8, [x29, #-0x69]
00000000006d9458	tbz	w8, #0x1f, 0x6d946c
00000000006d945c	ldur	x0, [x29, #-0x80]
00000000006d9460	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d9464	b	0x6d946c
00000000006d9468	mov	x19, x0
00000000006d946c	ldrsb	w8, [sp, #0x97]
00000000006d9470	tbz	w8, #0x1f, 0x6d9484
00000000006d9474	ldr	x0, [sp, #0x80]
00000000006d9478	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d947c	b	0x6d9484
00000000006d9480	mov	x19, x0
00000000006d9484	ldrsb	w8, [sp, #0x47]
00000000006d9488	tbz	w8, #0x1f, 0x6d949c
00000000006d948c	ldr	x0, [sp, #0x30]
00000000006d9490	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d9494	b	0x6d949c
00000000006d9498	mov	x19, x0
00000000006d949c	ldrsb	w8, [sp, #0x77]
00000000006d94a0	tbz	w8, #0x1f, 0x6d94b4
00000000006d94a4	ldr	x0, [sp, #0x60]
00000000006d94a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d94ac	b	0x6d94b4
00000000006d94b0	mov	x19, x0
00000000006d94b4	ldrsb	w8, [sp, #0x5f]
00000000006d94b8	tbz	w8, #0x1f, 0x6d94c4
00000000006d94bc	ldr	x0, [sp, #0x48]
00000000006d94c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d94c4	mov	x0, x19
00000000006d94c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::BondHarmonicTerm::Report()`

- **符号原名**：`__ZN10csMinimize16BondHarmonicTerm6ReportEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：191 行

```asm
00000000006f6f30	sub	sp, sp, #0x130
00000000006f6f34	stp	x22, x21, [sp, #0x100]
00000000006f6f38	stp	x20, x19, [sp, #0x110]
00000000006f6f3c	stp	x29, x30, [sp, #0x120]
00000000006f6f40	add	x29, sp, #0x120
00000000006f6f44	mov	x20, x0
00000000006f6f48	mov	x19, x8
00000000006f6f4c	ldr	x8, [x0]
00000000006f6f50	ldr	x9, [x8, #0x18]
00000000006f6f54	add	x8, sp, #0x48
00000000006f6f58	blr	x9
00000000006f6f5c	adrp	x1, 544 ; 0x916000
00000000006f6f60	add	x1, x1, #0x19d ; literal pool for: ": "
00000000006f6f64	add	x0, sp, #0x48
00000000006f6f68	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006f6f6c	ldr	q0, [x0]
00000000006f6f70	ldr	x8, [x0, #0x10]
00000000006f6f74	str	x8, [sp, #0x70]
00000000006f6f78	str	q0, [sp, #0x60]
00000000006f6f7c	stp	xzr, xzr, [x0, #0x8]
00000000006f6f80	str	xzr, [x0]
00000000006f6f84	add	x21, sp, #0x30
00000000006f6f88	add	x8, sp, #0x30
00000000006f6f8c	mov	x0, x20
00000000006f6f90	bl	__ZN10csMinimize8BondTerm6ReportEv
00000000006f6f94	ldrb	w8, [sp, #0x47]
00000000006f6f98	sxtb	w9, w8
00000000006f6f9c	ldp	x10, x11, [sp, #0x30]
00000000006f6fa0	cmp	w9, #0x0
00000000006f6fa4	csel	x1, x10, x21, lt
00000000006f6fa8	csel	x2, x11, x8, lt
00000000006f6fac	add	x0, sp, #0x60
00000000006f6fb0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006f6fb4	ldr	q0, [x0]
00000000006f6fb8	ldr	x8, [x0, #0x10]
00000000006f6fbc	str	x8, [sp, #0x90]
00000000006f6fc0	str	q0, [sp, #0x80]
00000000006f6fc4	stp	xzr, xzr, [x0, #0x8]
00000000006f6fc8	str	xzr, [x0]
00000000006f6fcc	adrp	x1, 557 ; 0x923000
00000000006f6fd0	add	x1, x1, #0x80e ; literal pool for: ": f="
00000000006f6fd4	add	x0, sp, #0x80
00000000006f6fd8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006f6fdc	ldr	q0, [x0]
00000000006f6fe0	ldr	x8, [x0, #0x10]
00000000006f6fe4	stur	x8, [x29, #-0x70]
00000000006f6fe8	stur	q0, [x29, #-0x80]
00000000006f6fec	stp	xzr, xzr, [x0, #0x8]
00000000006f6ff0	str	xzr, [x0]
00000000006f6ff4	ldr	d0, [x20, #0x30]
00000000006f6ff8	add	x21, sp, #0x18
00000000006f6ffc	add	x8, sp, #0x18
00000000006f7000	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
00000000006f7004	ldrb	w8, [sp, #0x2f]
00000000006f7008	sxtb	w9, w8
00000000006f700c	ldp	x10, x11, [sp, #0x18]
00000000006f7010	cmp	w9, #0x0
00000000006f7014	csel	x1, x10, x21, lt
00000000006f7018	csel	x2, x11, x8, lt
00000000006f701c	sub	x0, x29, #0x80
00000000006f7020	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006f7024	ldr	q0, [x0]
00000000006f7028	ldr	x8, [x0, #0x10]
00000000006f702c	stur	x8, [x29, #-0x50]
00000000006f7030	stur	q0, [x29, #-0x60]
00000000006f7034	stp	xzr, xzr, [x0, #0x8]
00000000006f7038	str	xzr, [x0]
00000000006f703c	adrp	x1, 560 ; 0x927000
00000000006f7040	add	x1, x1, #0x728 ; literal pool for: ", d="
00000000006f7044	sub	x0, x29, #0x60
00000000006f7048	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006f704c	ldr	q0, [x0]
00000000006f7050	ldr	x8, [x0, #0x10]
00000000006f7054	stur	x8, [x29, #-0x30]
00000000006f7058	stur	q0, [x29, #-0x40]
00000000006f705c	stp	xzr, xzr, [x0, #0x8]
00000000006f7060	str	xzr, [x0]
00000000006f7064	ldr	d0, [x20, #0x38]
00000000006f7068	mov	x20, sp
00000000006f706c	mov	x8, sp
00000000006f7070	bl	0x8891cc ; symbol stub for: __ZNSt3__19to_stringEd
00000000006f7074	ldrb	w8, [sp, #0x17]
00000000006f7078	sxtb	w9, w8
00000000006f707c	ldp	x10, x11, [sp]
00000000006f7080	cmp	w9, #0x0
00000000006f7084	csel	x1, x10, x20, lt
00000000006f7088	csel	x2, x11, x8, lt
00000000006f708c	sub	x0, x29, #0x40
00000000006f7090	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006f7094	ldr	q0, [x0]
00000000006f7098	str	q0, [x19]
00000000006f709c	ldr	x8, [x0, #0x10]
00000000006f70a0	str	x8, [x19, #0x10]
00000000006f70a4	stp	xzr, xzr, [x0, #0x8]
00000000006f70a8	str	xzr, [x0]
00000000006f70ac	ldrsb	w8, [sp, #0x17]
00000000006f70b0	tbz	w8, #0x1f, 0x6f70bc
00000000006f70b4	ldr	x0, [sp]
00000000006f70b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f70bc	ldursb	w8, [x29, #-0x29]
00000000006f70c0	tbz	w8, #0x1f, 0x6f70cc
00000000006f70c4	ldur	x0, [x29, #-0x40]
00000000006f70c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f70cc	ldursb	w8, [x29, #-0x49]
00000000006f70d0	tbz	w8, #0x1f, 0x6f70dc
00000000006f70d4	ldur	x0, [x29, #-0x60]
00000000006f70d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f70dc	ldrsb	w8, [sp, #0x2f]
00000000006f70e0	tbz	w8, #0x1f, 0x6f70ec
00000000006f70e4	ldr	x0, [sp, #0x18]
00000000006f70e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f70ec	ldursb	w8, [x29, #-0x69]
00000000006f70f0	tbz	w8, #0x1f, 0x6f70fc
00000000006f70f4	ldur	x0, [x29, #-0x80]
00000000006f70f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f70fc	ldrsb	w8, [sp, #0x97]
00000000006f7100	tbz	w8, #0x1f, 0x6f710c
00000000006f7104	ldr	x0, [sp, #0x80]
00000000006f7108	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f710c	ldrsb	w8, [sp, #0x47]
00000000006f7110	tbz	w8, #0x1f, 0x6f711c
00000000006f7114	ldr	x0, [sp, #0x30]
00000000006f7118	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f711c	ldrsb	w8, [sp, #0x77]
00000000006f7120	tbz	w8, #0x1f, 0x6f712c
00000000006f7124	ldr	x0, [sp, #0x60]
00000000006f7128	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f712c	ldrsb	w8, [sp, #0x5f]
00000000006f7130	tbz	w8, #0x1f, 0x6f713c
00000000006f7134	ldr	x0, [sp, #0x48]
00000000006f7138	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f713c	ldp	x29, x30, [sp, #0x120]
00000000006f7140	ldp	x20, x19, [sp, #0x110]
00000000006f7144	ldp	x22, x21, [sp, #0x100]
00000000006f7148	add	sp, sp, #0x130
00000000006f714c	ret
00000000006f7150	mov	x19, x0
00000000006f7154	ldrsb	w8, [sp, #0x17]
00000000006f7158	tbz	w8, #0x1f, 0x6f716c
00000000006f715c	ldr	x0, [sp]
00000000006f7160	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f7164	b	0x6f716c
00000000006f7168	mov	x19, x0
00000000006f716c	ldursb	w8, [x29, #-0x29]
00000000006f7170	tbz	w8, #0x1f, 0x6f7184
00000000006f7174	ldur	x0, [x29, #-0x40]
00000000006f7178	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f717c	b	0x6f7184
00000000006f7180	mov	x19, x0
00000000006f7184	ldursb	w8, [x29, #-0x49]
00000000006f7188	tbz	w8, #0x1f, 0x6f719c
00000000006f718c	ldur	x0, [x29, #-0x60]
00000000006f7190	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f7194	b	0x6f719c
00000000006f7198	mov	x19, x0
00000000006f719c	ldrsb	w8, [sp, #0x2f]
00000000006f71a0	tbz	w8, #0x1f, 0x6f71b4
00000000006f71a4	ldr	x0, [sp, #0x18]
00000000006f71a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f71ac	b	0x6f71b4
00000000006f71b0	mov	x19, x0
00000000006f71b4	ldursb	w8, [x29, #-0x69]
00000000006f71b8	tbz	w8, #0x1f, 0x6f71cc
00000000006f71bc	ldur	x0, [x29, #-0x80]
00000000006f71c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f71c4	b	0x6f71cc
00000000006f71c8	mov	x19, x0
00000000006f71cc	ldrsb	w8, [sp, #0x97]
00000000006f71d0	tbz	w8, #0x1f, 0x6f71e4
00000000006f71d4	ldr	x0, [sp, #0x80]
00000000006f71d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f71dc	b	0x6f71e4
00000000006f71e0	mov	x19, x0
00000000006f71e4	ldrsb	w8, [sp, #0x47]
00000000006f71e8	tbz	w8, #0x1f, 0x6f71fc
00000000006f71ec	ldr	x0, [sp, #0x30]
00000000006f71f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f71f4	b	0x6f71fc
00000000006f71f8	mov	x19, x0
00000000006f71fc	ldrsb	w8, [sp, #0x77]
00000000006f7200	tbz	w8, #0x1f, 0x6f7214
00000000006f7204	ldr	x0, [sp, #0x60]
00000000006f7208	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f720c	b	0x6f7214
00000000006f7210	mov	x19, x0
00000000006f7214	ldrsb	w8, [sp, #0x5f]
00000000006f7218	tbz	w8, #0x1f, 0x6f7224
00000000006f721c	ldr	x0, [sp, #0x48]
00000000006f7220	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f7224	mov	x0, x19
00000000006f7228	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::MinimizeUFF::BuildVDWTerms()`

- **符号原名**：`__ZN10csMinimize11MinimizeUFF13BuildVDWTermsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：175 行

```asm
0000000000111ec8	sub	sp, sp, #0xa0
0000000000111ecc	stp	x28, x27, [sp, #0x40]
0000000000111ed0	stp	x26, x25, [sp, #0x50]
0000000000111ed4	stp	x24, x23, [sp, #0x60]
0000000000111ed8	stp	x22, x21, [sp, #0x70]
0000000000111edc	stp	x20, x19, [sp, #0x80]
0000000000111ee0	stp	x29, x30, [sp, #0x90]
0000000000111ee4	add	x29, sp, #0x90
0000000000111ee8	mov	x19, x0
0000000000111eec	add	x0, x0, #0xc8
0000000000111ef0	add	x8, sp, #0x28
0000000000111ef4	bl	__ZNK13csForceFields19UniversalForceField26GetMulticenterAssociationsEv
0000000000111ef8	mov	x0, x19
0000000000111efc	bl	__ZN10csMinimize9Minimizer20GetMinimizedMoleculeEv
0000000000111f00	str	x0, [sp, #0x8]
0000000000111f04	ldr	x0, [x19, #0x80]
0000000000111f08	ldr	x8, [x0]
0000000000111f0c	ldr	x8, [x8, #0x130]
0000000000111f10	blr	x8
0000000000111f14	cmp	w0, #0x1
0000000000111f18	b.lt	0x1120d4
0000000000111f1c	mov	x22, #0x0
0000000000111f20	add	x8, sp, #0x28
0000000000111f24	add	x25, x8, #0x8
0000000000111f28	add	x9, x19, #0xf8
0000000000111f2c	add	x8, x19, #0x100
0000000000111f30	stp	x8, x9, [sp, #0x10]
0000000000111f34	mov	w21, #0x1
0000000000111f38	mov	w28, w0
0000000000111f3c	ldr	x11, [sp, #0x30]
0000000000111f40	cbz	x11, 0x111f88
0000000000111f44	mov	x12, x25
0000000000111f48	mov	x8, x11
0000000000111f4c	mov	x9, x12
0000000000111f50	ldrsw	x10, [x11, #0x20]
0000000000111f54	add	x11, x11, #0x8
0000000000111f58	cmp	x22, x10
0000000000111f5c	csel	x11, x11, x8, gt
0000000000111f60	csel	x12, x12, x8, gt
0000000000111f64	ldr	x11, [x11]
0000000000111f68	cbnz	x11, 0x111f48
0000000000111f6c	cmp	x12, x25
0000000000111f70	b.eq	0x111f88
0000000000111f74	cmp	x22, x10
0000000000111f78	csel	x8, x9, x8, gt
0000000000111f7c	ldrsw	x8, [x8, #0x20]
0000000000111f80	cmp	x22, x8
0000000000111f84	b.ge	0x1120c0
0000000000111f88	ldr	x0, [sp, #0x8]
0000000000111f8c	ldr	x8, [x0]
0000000000111f90	ldr	x8, [x8, #0x198]
0000000000111f94	mov	x1, x22
0000000000111f98	blr	x8
0000000000111f9c	add	x8, x22, #0x1
0000000000111fa0	cmp	x8, x28
0000000000111fa4	b.ge	0x1120c4
0000000000111fa8	mov	x23, x0
0000000000111fac	str	x8, [sp]
0000000000111fb0	lsl	x26, x22, #32
0000000000111fb4	mov	x27, x21
0000000000111fb8	mov	x20, x22
0000000000111fbc	mov	x24, x20
0000000000111fc0	mov	x20, x27
0000000000111fc4	mov	x0, x19
0000000000111fc8	mov	x1, x22
0000000000111fcc	mov	x2, x27
0000000000111fd0	bl	__ZNK10csMinimize9Minimizer16IsAtomPairFrozenEii
0000000000111fd4	tbnz	w0, #0x0, 0x1120ac
0000000000111fd8	ldr	x11, [sp, #0x30]
0000000000111fdc	cbz	x11, 0x112024
0000000000111fe0	mov	x12, x25
0000000000111fe4	mov	x8, x11
0000000000111fe8	mov	x9, x12
0000000000111fec	ldr	w10, [x11, #0x20]
0000000000111ff0	add	x11, x11, #0x8
0000000000111ff4	cmp	w10, w24
0000000000111ff8	csel	x11, x8, x11, gt
0000000000111ffc	csel	x12, x8, x12, gt
0000000000112000	ldr	x11, [x11]
0000000000112004	cbnz	x11, 0x111fe4
0000000000112008	cmp	x12, x25
000000000011200c	b.eq	0x112024
0000000000112010	cmp	w10, w24
0000000000112014	csel	x8, x8, x9, gt
0000000000112018	ldrsw	x8, [x8, #0x20]
000000000011201c	cmp	x27, x8
0000000000112020	b.ge	0x1120ac
0000000000112024	orr	x8, x22, x27, lsl #32
0000000000112028	orr	x9, x26, x27
000000000011202c	cmp	x22, w24, uxtw
0000000000112030	csel	x8, x9, x8, hi
0000000000112034	str	x8, [sp, #0x20]
0000000000112038	add	x1, sp, #0x20
000000000011203c	ldr	x0, [sp, #0x18]
0000000000112040	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000112044	ldr	x8, [sp, #0x10]
0000000000112048	cmp	x8, x0
000000000011204c	b.ne	0x1120ac
0000000000112050	ldr	x0, [sp, #0x8]
0000000000112054	ldr	x8, [x0]
0000000000112058	ldr	x8, [x8, #0x198]
000000000011205c	mov	x1, x20
0000000000112060	blr	x8
0000000000112064	ldp	d0, d1, [x0, #0x18]
0000000000112068	ldp	d2, d3, [x23, #0x18]
000000000011206c	fsub	d0, d0, d2
0000000000112070	fsub	d1, d1, d3
0000000000112074	ldr	d2, [x0, #0x28]
0000000000112078	ldr	d3, [x23, #0x28]
000000000011207c	fsub	d2, d2, d3
0000000000112080	fmul	d1, d1, d1
0000000000112084	fmadd	d0, d0, d0, d1
0000000000112088	fmadd	d0, d2, d2, d0
000000000011208c	mov	x8, #0x4042000000000000
0000000000112090	fmov	d1, x8
0000000000112094	fcmp	d0, d1
0000000000112098	b.hi	0x1120ac
000000000011209c	mov	x0, x19
00000000001120a0	mov	x1, x22
00000000001120a4	mov	x2, x20
00000000001120a8	bl	__ZN10csMinimize11MinimizeUFF10AddVDWTermEii
00000000001120ac	add	x27, x27, #0x1
00000000001120b0	cmp	x27, x28
00000000001120b4	b.ne	0x111fbc
00000000001120b8	ldr	x8, [sp]
00000000001120bc	b	0x1120c4
00000000001120c0	add	x8, x22, #0x1
00000000001120c4	add	x21, x21, #0x1
00000000001120c8	mov	x22, x8
00000000001120cc	cmp	x8, x28
00000000001120d0	b.ne	0x111f3c
00000000001120d4	ldr	x1, [sp, #0x30]
00000000001120d8	add	x0, sp, #0x28
00000000001120dc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000001120e0	ldp	x29, x30, [sp, #0x90]
00000000001120e4	ldp	x20, x19, [sp, #0x80]
00000000001120e8	ldp	x22, x21, [sp, #0x70]
00000000001120ec	ldp	x24, x23, [sp, #0x60]
00000000001120f0	ldp	x26, x25, [sp, #0x50]
00000000001120f4	ldp	x28, x27, [sp, #0x40]
00000000001120f8	add	sp, sp, #0xa0
00000000001120fc	ret
0000000000112100	b	0x112120
0000000000112104	b	0x112120
0000000000112108	mov	x20, x1
000000000011210c	mov	x19, x0
0000000000112110	b	0x112134
0000000000112114	b	0x112120
0000000000112118	b	0x112120
000000000011211c	b	0x112120
0000000000112120	mov	x20, x1
0000000000112124	mov	x19, x0
0000000000112128	ldr	x1, [sp, #0x30]
000000000011212c	add	x0, sp, #0x28
0000000000112130	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000112134	cmp	w20, #0x1
0000000000112138	b.ne	0x112178
000000000011213c	mov	x0, x19
0000000000112140	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000112144	mov	x19, x0
0000000000112148	mov	w0, #0x10
000000000011214c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000112150	mov	x1, x19
0000000000112154	bl	0x888c44 ; symbol stub for: __ZNSt13runtime_errorC1ERKS_
0000000000112158	adrp	x1, 2194 ; 0x9a4000
000000000011215c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000112160	adrp	x2, 2194 ; 0x9a4000
0000000000112164	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000112168	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000011216c	brk	#0x1
0000000000112170	mov	x19, x0
0000000000112174	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000112178	mov	x0, x19
000000000011217c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
0000000000112180	bl	___clang_call_terminate
```

### `csMinimize::MinimizeUFF::AddVDWTerm(int, int)`

- **符号原名**：`__ZN10csMinimize11MinimizeUFF10AddVDWTermEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：174 行

```asm
000000000011332c	sub	sp, sp, #0xa0
0000000000113330	stp	d9, d8, [sp, #0x60]
0000000000113334	stp	x22, x21, [sp, #0x70]
0000000000113338	stp	x20, x19, [sp, #0x80]
000000000011333c	stp	x29, x30, [sp, #0x90]
0000000000113340	add	x29, sp, #0x90
0000000000113344	mov	x19, x0
0000000000113348	stp	w2, w1, [x29, #-0x38]
000000000011334c	add	x0, x0, #0xc8
0000000000113350	bl	__ZNK13csForceFields19UniversalForceField28GetLennardJonesVDWParametersEii
0000000000113354	fmov	d8, d0
0000000000113358	fmov	d9, d1
000000000011335c	mov	w0, #0x40
0000000000113360	bl	0x889298 ; symbol stub for: __Znwm
0000000000113364	mov	x20, x0
0000000000113368	add	x22, x19, #0x68
000000000011336c	sub	x8, x29, #0x34
0000000000113370	str	x8, [sp, #0x20]
0000000000113374	adrp	x2, 2193 ; 0x9a4000
0000000000113378	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000011337c	sub	x1, x29, #0x34
0000000000113380	add	x3, sp, #0x20
0000000000113384	add	x4, sp, #0x8
0000000000113388	mov	x0, x22
000000000011338c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000113390	mov	x21, x0
0000000000113394	sub	x8, x29, #0x38
0000000000113398	str	x8, [sp, #0x20]
000000000011339c	adrp	x2, 2193 ; 0x9a4000
00000000001133a0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001133a4	sub	x1, x29, #0x38
00000000001133a8	add	x3, sp, #0x20
00000000001133ac	add	x4, sp, #0x8
00000000001133b0	mov	x0, x22
00000000001133b4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000001133b8	adrp	x8, 2221 ; 0x9c0000
00000000001133bc	add	x8, x8, #0x570
00000000001133c0	add	x8, x8, #0x10
00000000001133c4	stp	x8, xzr, [x20]
00000000001133c8	ldr	x8, [x21, #0x28]
00000000001133cc	str	x8, [x20, #0x10]
00000000001133d0	ldr	x8, [x21, #0x30]
00000000001133d4	str	x8, [x20, #0x18]
00000000001133d8	cbz	x8, 0x1133e8
00000000001133dc	add	x8, x8, #0x8
00000000001133e0	mov	w9, #0x1
00000000001133e4	ldadd	x9, x8, [x8]
00000000001133e8	ldr	x8, [x0, #0x28]
00000000001133ec	str	x8, [x20, #0x20]
00000000001133f0	ldr	x8, [x0, #0x30]
00000000001133f4	str	x8, [x20, #0x28]
00000000001133f8	cbz	x8, 0x113408
00000000001133fc	add	x8, x8, #0x8
0000000000113400	mov	w9, #0x1
0000000000113404	ldadd	x9, x8, [x8]
0000000000113408	adrp	x8, 2243 ; 0x9d6000
000000000011340c	add	x8, x8, #0x4a0
0000000000113410	add	x8, x8, #0x10
0000000000113414	str	x8, [x20]
0000000000113418	stp	d8, d9, [x20, #0x30]
000000000011341c	add	x0, sp, #0x48
0000000000113420	mov	x1, x20
0000000000113424	bl	__ZNSt3__110shared_ptrIN10csMinimize19VDWLennardJonesTermEEC2B8ue170006IS2_vEEPT_
0000000000113428	ldr	x0, [sp, #0x48]
000000000011342c	ldr	x8, [x0]
0000000000113430	ldr	x9, [x8, #0x18]
0000000000113434	add	x8, sp, #0x8
0000000000113438	blr	x9
000000000011343c	add	x20, x19, #0x8
0000000000113440	ldur	q0, [sp, #0x8]
0000000000113444	str	q0, [sp, #0x20]
0000000000113448	ldr	x9, [sp, #0x18]
000000000011344c	stp	xzr, xzr, [sp, #0x10]
0000000000113450	str	xzr, [sp, #0x8]
0000000000113454	ldp	x10, x8, [sp, #0x48]
0000000000113458	stp	x9, x10, [sp, #0x30]
000000000011345c	str	x8, [sp, #0x40]
0000000000113460	cbz	x8, 0x113470
0000000000113464	add	x8, x8, #0x8
0000000000113468	mov	w9, #0x1
000000000011346c	ldadd	x9, x8, [x8]
0000000000113470	add	x1, sp, #0x20
0000000000113474	mov	x0, x20
0000000000113478	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE15__emplace_multiIJNS_4pairIKS7_SB_EEEEENS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEDpOT_
000000000011347c	ldr	x21, [sp, #0x40]
0000000000113480	cbz	x21, 0x1134ac
0000000000113484	add	x8, x21, #0x8
0000000000113488	mov	x9, #-0x1
000000000011348c	ldaddal	x9, x8, [x8]
0000000000113490	cbnz	x8, 0x1134ac
0000000000113494	ldr	x8, [x21]
0000000000113498	ldr	x8, [x8, #0x10]
000000000011349c	mov	x0, x21
00000000001134a0	blr	x8
00000000001134a4	mov	x0, x21
00000000001134a8	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001134ac	ldrsb	w8, [sp, #0x37]
00000000001134b0	tbz	w8, #0x1f, 0x1134bc
00000000001134b4	ldr	x0, [sp, #0x20]
00000000001134b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001134bc	ldrsb	w8, [sp, #0x1f]
00000000001134c0	tbz	w8, #0x1f, 0x1134cc
00000000001134c4	ldr	x0, [sp, #0x8]
00000000001134c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001134cc	ldr	x0, [sp, #0x48]
00000000001134d0	ldr	x8, [x0]
00000000001134d4	ldr	x9, [x8, #0x18]
00000000001134d8	add	x8, sp, #0x20
00000000001134dc	blr	x9
00000000001134e0	add	x1, sp, #0x20
00000000001134e4	mov	x0, x20
00000000001134e8	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE13__count_multiIS7_EEmRKT_
00000000001134ec	mov	x20, x0
00000000001134f0	ldrsb	w8, [sp, #0x37]
00000000001134f4	tbz	w8, #0x1f, 0x113500
00000000001134f8	ldr	x0, [sp, #0x20]
00000000001134fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000113500	cmp	x20, #0x1
0000000000113504	b.ne	0x113538
0000000000113508	ldr	x0, [sp, #0x48]
000000000011350c	ldr	x8, [x0]
0000000000113510	ldr	x9, [x8, #0x18]
0000000000113514	add	x8, sp, #0x20
0000000000113518	blr	x9
000000000011351c	add	x1, sp, #0x20
0000000000113520	mov	x0, x19
0000000000113524	bl	__ZN10csMinimize9Minimizer21CreateTermTotalEnergyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000113528	ldrsb	w8, [sp, #0x37]
000000000011352c	tbz	w8, #0x1f, 0x113538
0000000000113530	ldr	x0, [sp, #0x20]
0000000000113534	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000113538	ldr	x19, [sp, #0x50]
000000000011353c	cbz	x19, 0x113568
0000000000113540	add	x8, x19, #0x8
0000000000113544	mov	x9, #-0x1
0000000000113548	ldaddal	x9, x8, [x8]
000000000011354c	cbnz	x8, 0x113568
0000000000113550	ldr	x8, [x19]
0000000000113554	ldr	x8, [x8, #0x10]
0000000000113558	mov	x0, x19
000000000011355c	blr	x8
0000000000113560	mov	x0, x19
0000000000113564	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000113568	ldp	x29, x30, [sp, #0x90]
000000000011356c	ldp	x20, x19, [sp, #0x80]
0000000000113570	ldp	x22, x21, [sp, #0x70]
0000000000113574	ldp	d9, d8, [sp, #0x60]
0000000000113578	add	sp, sp, #0xa0
000000000011357c	ret
0000000000113580	b	0x113588
0000000000113584	b	0x1135c0
0000000000113588	mov	x19, x0
000000000011358c	ldrsb	w8, [sp, #0x37]
0000000000113590	tbz	w8, #0x1f, 0x1135c4
0000000000113594	ldr	x0, [sp, #0x20]
0000000000113598	b	0x1135b8
000000000011359c	b	0x1135c0
00000000001135a0	mov	x19, x0
00000000001135a4	add	x0, sp, #0x20
00000000001135a8	bl	__ZNSt3__14pairIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEED1Ev
00000000001135ac	ldrsb	w8, [sp, #0x1f]
00000000001135b0	tbz	w8, #0x1f, 0x1135c4
00000000001135b4	ldr	x0, [sp, #0x8]
00000000001135b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001135bc	b	0x1135c4
00000000001135c0	mov	x19, x0
00000000001135c4	add	x0, sp, #0x48
00000000001135c8	bl	__ZNSt3__110shared_ptrIN10csMinimize19VDWLennardJonesTermEED2B8ue170006Ev
00000000001135cc	b	0x1135dc
00000000001135d0	mov	x19, x0
00000000001135d4	mov	x0, x20
00000000001135d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001135dc	mov	x0, x19
00000000001135e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::Minimizer::ValidateGradient()`

- **符号原名**：`__ZN10csMinimize9Minimizer16ValidateGradientEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：152 行

```asm
00000000002ee798	sub	sp, sp, #0xc0
00000000002ee79c	stp	d15, d14, [sp, #0x40]
00000000002ee7a0	stp	d13, d12, [sp, #0x50]
00000000002ee7a4	stp	d11, d10, [sp, #0x60]
00000000002ee7a8	stp	d9, d8, [sp, #0x70]
00000000002ee7ac	stp	x24, x23, [sp, #0x80]
00000000002ee7b0	stp	x22, x21, [sp, #0x90]
00000000002ee7b4	stp	x20, x19, [sp, #0xa0]
00000000002ee7b8	stp	x29, x30, [sp, #0xb0]
00000000002ee7bc	add	x29, sp, #0xb0
00000000002ee7c0	mov	x19, x0
00000000002ee7c4	stp	xzr, xzr, [sp, #0x30]
00000000002ee7c8	stp	xzr, xzr, [sp, #0x20]
00000000002ee7cc	bl	__ZN10csMinimize9Minimizer36CopyMolCoordinatesToPointCoordinatesEv
00000000002ee7d0	add	x1, sp, #0x30
00000000002ee7d4	mov	x0, x19
00000000002ee7d8	bl	__ZN10csMinimize9Minimizer37CopyPointCoordinatesToBFGSCoordinatesERN5Eigen6MatrixIdLin1ELi1ELi0ELin1ELi1EEE
00000000002ee7dc	ldr	x8, [sp, #0x38]
00000000002ee7e0	cmp	w8, #0x1
00000000002ee7e4	b.lt	0x2ee984
00000000002ee7e8	mov	x21, #0x0
00000000002ee7ec	and	x22, x8, #0xffffffff
00000000002ee7f0	sxtw	x23, w22
00000000002ee7f4	mov	w20, #0x1
00000000002ee7f8	adrp	x8, 1651 ; 0x961000
00000000002ee7fc	ldr	d0, [x8, #0xd00]
00000000002ee800	str	d0, [sp, #0x18]
00000000002ee804	adrp	x8, 1651 ; 0x961000
00000000002ee808	ldr	d0, [x8, #0xd08]
00000000002ee80c	str	d0, [sp, #0x10]
00000000002ee810	adrp	x8, 1651 ; 0x961000
00000000002ee814	ldr	d14, [x8, #0xd10]
00000000002ee818	adrp	x8, 1642 ; 0x958000
00000000002ee81c	ldr	d15, [x8, #0x5e0]
00000000002ee820	adrp	x8, 1651 ; 0x961000
00000000002ee824	ldr	d0, [x8, #0xd18]
00000000002ee828	str	d0, [sp, #0x8]
00000000002ee82c	ldr	x8, [sp, #0x30]
00000000002ee830	ldr	d13, [x8, x21, lsl #3]
00000000002ee834	ldr	x8, [x19]
00000000002ee838	ldr	x8, [x8, #0x18]
00000000002ee83c	add	x1, sp, #0x30
00000000002ee840	add	x2, sp, #0x20
00000000002ee844	mov	x0, x19
00000000002ee848	blr	x8
00000000002ee84c	fmov	d8, d0
00000000002ee850	ldr	x8, [sp, #0x20]
00000000002ee854	ldr	d12, [x8, x21, lsl #3]
00000000002ee858	ldr	x8, [sp, #0x30]
00000000002ee85c	ldr	d0, [sp, #0x18]
00000000002ee860	fadd	d0, d13, d0
00000000002ee864	str	d0, [x8, x21, lsl #3]
00000000002ee868	ldr	x8, [x19]
00000000002ee86c	ldr	x8, [x8, #0x18]
00000000002ee870	add	x1, sp, #0x30
00000000002ee874	add	x2, sp, #0x20
00000000002ee878	mov	x0, x19
00000000002ee87c	blr	x8
00000000002ee880	fmov	d9, d0
00000000002ee884	ldr	x8, [sp, #0x30]
00000000002ee888	ldr	d0, [sp, #0x10]
00000000002ee88c	fadd	d0, d13, d0
00000000002ee890	str	d0, [x8, x21, lsl #3]
00000000002ee894	ldr	x8, [x19]
00000000002ee898	ldr	x8, [x8, #0x18]
00000000002ee89c	add	x1, sp, #0x30
00000000002ee8a0	add	x2, sp, #0x20
00000000002ee8a4	mov	x0, x19
00000000002ee8a8	blr	x8
00000000002ee8ac	fmov	d10, d0
00000000002ee8b0	ldr	x8, [sp, #0x30]
00000000002ee8b4	fadd	d0, d13, d14
00000000002ee8b8	str	d0, [x8, x21, lsl #3]
00000000002ee8bc	ldr	x8, [x19]
00000000002ee8c0	ldr	x8, [x8, #0x18]
00000000002ee8c4	add	x1, sp, #0x30
00000000002ee8c8	add	x2, sp, #0x20
00000000002ee8cc	mov	x0, x19
00000000002ee8d0	blr	x8
00000000002ee8d4	fmov	d11, d0
00000000002ee8d8	ldr	x8, [sp, #0x30]
00000000002ee8dc	fadd	d0, d13, d15
00000000002ee8e0	str	d0, [x8, x21, lsl #3]
00000000002ee8e4	ldr	x8, [x19]
00000000002ee8e8	ldr	x8, [x8, #0x18]
00000000002ee8ec	add	x1, sp, #0x30
00000000002ee8f0	add	x2, sp, #0x20
00000000002ee8f4	mov	x0, x19
00000000002ee8f8	blr	x8
00000000002ee8fc	fabs	d1, d8
00000000002ee900	fabs	d2, d9
00000000002ee904	fadd	d1, d1, d2
00000000002ee908	fabs	d2, d10
00000000002ee90c	fadd	d1, d1, d2
00000000002ee910	fabs	d2, d11
00000000002ee914	fadd	d1, d1, d2
00000000002ee918	fabs	d2, d0
00000000002ee91c	fadd	d1, d1, d2
00000000002ee920	fmov	d2, #5.00000000
00000000002ee924	fdiv	d1, d1, d2
00000000002ee928	fmul	d1, d1, d15
00000000002ee92c	fabs	d1, d1
00000000002ee930	fmov	d2, #8.00000000
00000000002ee934	fnmsub	d0, d11, d2, d0
00000000002ee938	fmov	d2, #-8.00000000
00000000002ee93c	fmadd	d0, d10, d2, d0
00000000002ee940	fadd	d0, d9, d0
00000000002ee944	ldr	d2, [sp, #0x8]
00000000002ee948	fdiv	d0, d0, d2
00000000002ee94c	fmaxnm	d1, d1, d14
00000000002ee950	fadd	d0, d12, d0
00000000002ee954	fabs	d0, d0
00000000002ee958	fcmp	d0, d1
00000000002ee95c	b.gt	0x2ee97c
00000000002ee960	ldr	x8, [sp, #0x30]
00000000002ee964	str	d13, [x8, x21, lsl #3]
00000000002ee968	add	x21, x21, #0x1
00000000002ee96c	cmp	x21, x23
00000000002ee970	cset	w20, lt
00000000002ee974	cmp	x22, x21
00000000002ee978	b.ne	0x2ee830
00000000002ee97c	ldr	x0, [sp, #0x20]
00000000002ee980	b	0x2ee98c
00000000002ee984	mov	x0, #0x0
00000000002ee988	mov	w20, #0x0
00000000002ee98c	bl	0x889574 ; symbol stub for: _free
00000000002ee990	ldr	x0, [sp, #0x30]
00000000002ee994	bl	0x889574 ; symbol stub for: _free
00000000002ee998	mov	w8, #0x1
00000000002ee99c	bic	w0, w8, w20
00000000002ee9a0	ldp	x29, x30, [sp, #0xb0]
00000000002ee9a4	ldp	x20, x19, [sp, #0xa0]
00000000002ee9a8	ldp	x22, x21, [sp, #0x90]
00000000002ee9ac	ldp	x24, x23, [sp, #0x80]
00000000002ee9b0	ldp	d9, d8, [sp, #0x70]
00000000002ee9b4	ldp	d11, d10, [sp, #0x60]
00000000002ee9b8	ldp	d13, d12, [sp, #0x50]
00000000002ee9bc	ldp	d15, d14, [sp, #0x40]
00000000002ee9c0	add	sp, sp, #0xc0
00000000002ee9c4	ret
00000000002ee9c8	b	0x2ee9dc
00000000002ee9cc	b	0x2ee9dc
00000000002ee9d0	b	0x2ee9dc
00000000002ee9d4	b	0x2ee9dc
00000000002ee9d8	b	0x2ee9dc
00000000002ee9dc	mov	x19, x0
00000000002ee9e0	ldr	x0, [sp, #0x20]
00000000002ee9e4	bl	0x889574 ; symbol stub for: _free
00000000002ee9e8	ldr	x0, [sp, #0x30]
00000000002ee9ec	bl	0x889574 ; symbol stub for: _free
00000000002ee9f0	mov	x0, x19
00000000002ee9f4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::MinimizeUFF::Minimize(double&, double&)`

- **符号原名**：`__ZN10csMinimize11MinimizeUFF8MinimizeERdS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：137 行

```asm
0000000000113760	stp	d9, d8, [sp, #-0x50]!
0000000000113764	stp	x28, x27, [sp, #0x10]
0000000000113768	stp	x22, x21, [sp, #0x20]
000000000011376c	stp	x20, x19, [sp, #0x30]
0000000000113770	stp	x29, x30, [sp, #0x40]
0000000000113774	add	x29, sp, #0x40
0000000000113778	sub	sp, sp, #0x1d0
000000000011377c	mov	x20, x2
0000000000113780	mov	x19, x1
0000000000113784	mov	x21, x0
0000000000113788	sub	x8, x29, #0xb8
000000000011378c	mov	w9, #0x6
0000000000113790	stur	w9, [x29, #-0xb8]
0000000000113794	mov	x9, #0x68f1
0000000000113798	movk	x9, #0x88e3, lsl #16
000000000011379c	movk	x9, #0xf8b5, lsl #32
00000000001137a0	movk	x9, #0x3ee4, lsl #48
00000000001137a4	stur	x9, [x29, #-0xa8]
00000000001137a8	stur	wzr, [x29, #-0xa0]
00000000001137ac	stur	xzr, [x29, #-0x98]
00000000001137b0	adrp	x9, 2119 ; 0x95a000
00000000001137b4	ldr	d0, [x9, #0xd28]
00000000001137b8	stur	d0, [x8, #0x2c]
00000000001137bc	adrp	x9, 2119 ; 0x95a000
00000000001137c0	ldr	q0, [x9, #0xd40]
00000000001137c4	stur	q0, [x8, #0x38]
00000000001137c8	adrp	x9, 2119 ; 0x95a000
00000000001137cc	ldr	q0, [x9, #0xd50]
00000000001137d0	stur	q0, [x8, #0x48]
00000000001137d4	bl	__ZNK10csMinimize9Minimizer21GetConvergenceEpsilonEv
00000000001137d8	stur	d0, [x29, #-0xb0]
00000000001137dc	mov	x0, x21
00000000001137e0	bl	__ZNK10csMinimize9Minimizer16GetMaxIterationsEv
00000000001137e4	stur	w0, [x29, #-0x90]
00000000001137e8	stp	xzr, xzr, [x29, #-0xc8]
00000000001137ec	stp	xzr, xzr, [x29, #-0xd8]
00000000001137f0	mov	x0, sp
00000000001137f4	sub	x1, x29, #0xb8
00000000001137f8	bl	__ZN7LBFGSpp11LBFGSSolverIdNS_22LineSearchBacktrackingEEC2ERKNS_10LBFGSParamIdEE
00000000001137fc	mov	x0, x21
0000000000113800	bl	__ZN10csMinimize9Minimizer36CopyMolCoordinatesToPointCoordinatesEv
0000000000113804	sub	x1, x29, #0xc8
0000000000113808	mov	x0, x21
000000000011380c	bl	__ZN10csMinimize9Minimizer37CopyPointCoordinatesToBFGSCoordinatesERN5Eigen6MatrixIdLin1ELi1ELi0ELin1ELi1EEE
0000000000113810	mov	x0, sp
0000000000113814	sub	x2, x29, #0xc8
0000000000113818	mov	x1, x21
000000000011381c	mov	x3, x19
0000000000113820	bl	__ZN7LBFGSpp11LBFGSSolverIdNS_22LineSearchBacktrackingEE8minimizeIN10csMinimize11MinimizeUFFEEEiRT_RN5Eigen6MatrixIdLin1ELi1ELi0ELin1ELi1EEERd
0000000000113824	mov	x19, x0
0000000000113828	sub	x1, x29, #0xc8
000000000011382c	mov	x0, x21
0000000000113830	bl	__ZN10csMinimize9Minimizer37CopyBFGSCoordinatesToPointCoordinatesERKN5Eigen6MatrixIdLin1ELi1ELi0ELin1ELi1EEE
0000000000113834	mov	x0, x21
0000000000113838	bl	__ZN10csMinimize9Minimizer36CopyPointCoordinatesToMolCoordinatesEv
000000000011383c	ldr	x8, [x21]
0000000000113840	ldr	x8, [x8, #0x18]
0000000000113844	sub	x22, x29, #0xd8
0000000000113848	sub	x1, x29, #0xc8
000000000011384c	sub	x2, x29, #0xd8
0000000000113850	mov	x0, x21
0000000000113854	blr	x8
0000000000113858	stur	x22, [x29, #-0x60]
000000000011385c	ldur	x8, [x29, #-0xd0]
0000000000113860	movi	d8, #0000000000000000
0000000000113864	movi	d0, #0000000000000000
0000000000113868	cbz	x8, 0x113884
000000000011386c	ldur	x8, [x29, #-0xd8]
0000000000113870	stur	x8, [x29, #-0x48]
0000000000113874	sub	x0, x29, #0x48
0000000000113878	sub	x1, x29, #0x50
000000000011387c	sub	x2, x29, #0x60
0000000000113880	bl	__ZN5Eigen8internal10redux_implINS0_13scalar_sum_opIddEENS0_15redux_evaluatorINS_12CwiseUnaryOpINS0_14scalar_abs2_opIdEEKNS_6MatrixIdLin1ELi1ELi0ELin1ELi1EEEEEEELi3ELi0EE3runISB_EEdRKSC_RKS3_RKT_
0000000000113884	adrp	x8, 2257 ; 0x9e4000
0000000000113888	ldr	d1, [x8, #0x390]
000000000011388c	fsqrt	d2, d0
0000000000113890	fcmp	d0, d1
0000000000113894	fcsel	d0, d8, d2, mi
0000000000113898	str	d0, [x20]
000000000011389c	ldr	x0, [sp, #0x128]
00000000001138a0	bl	0x889574 ; symbol stub for: _free
00000000001138a4	ldr	x0, [sp, #0x118]
00000000001138a8	bl	0x889574 ; symbol stub for: _free
00000000001138ac	ldr	x0, [sp, #0x108]
00000000001138b0	bl	0x889574 ; symbol stub for: _free
00000000001138b4	ldr	x0, [sp, #0xf8]
00000000001138b8	bl	0x889574 ; symbol stub for: _free
00000000001138bc	ldr	x0, [sp, #0xe8]
00000000001138c0	bl	0x889574 ; symbol stub for: _free
00000000001138c4	ldr	x0, [sp, #0xc8]
00000000001138c8	cbz	x0, 0x1138d4
00000000001138cc	str	x0, [sp, #0xd0]
00000000001138d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001138d4	ldr	x0, [sp, #0xb8]
00000000001138d8	bl	0x889574 ; symbol stub for: _free
00000000001138dc	ldr	x0, [sp, #0xa0]
00000000001138e0	cbz	x0, 0x1138ec
00000000001138e4	str	x0, [sp, #0xa8]
00000000001138e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001138ec	ldr	x0, [sp, #0x90]
00000000001138f0	bl	0x889574 ; symbol stub for: _free
00000000001138f4	ldr	x0, [sp, #0x70]
00000000001138f8	bl	0x889574 ; symbol stub for: _free
00000000001138fc	ldr	x0, [sp, #0x58]
0000000000113900	bl	0x889574 ; symbol stub for: _free
0000000000113904	ldr	x0, [sp, #0x48]
0000000000113908	bl	0x889574 ; symbol stub for: _free
000000000011390c	ldr	x0, [sp, #0x30]
0000000000113910	bl	0x889574 ; symbol stub for: _free
0000000000113914	ldr	x0, [sp, #0x18]
0000000000113918	bl	0x889574 ; symbol stub for: _free
000000000011391c	ldur	x0, [x29, #-0xd8]
0000000000113920	bl	0x889574 ; symbol stub for: _free
0000000000113924	ldur	x0, [x29, #-0xc8]
0000000000113928	bl	0x889574 ; symbol stub for: _free
000000000011392c	mov	x0, x19
0000000000113930	add	sp, sp, #0x1d0
0000000000113934	ldp	x29, x30, [sp, #0x40]
0000000000113938	ldp	x20, x19, [sp, #0x30]
000000000011393c	ldp	x22, x21, [sp, #0x20]
0000000000113940	ldp	x28, x27, [sp, #0x10]
0000000000113944	ldp	d9, d8, [sp], #0x50
0000000000113948	ret
000000000011394c	b	0x113960
0000000000113950	mov	x19, x0
0000000000113954	mov	x0, #0x0
0000000000113958	b	0x113970
000000000011395c	b	0x113960
0000000000113960	mov	x19, x0
0000000000113964	mov	x0, sp
0000000000113968	bl	__ZN7LBFGSpp11LBFGSSolverIdNS_22LineSearchBacktrackingEED1Ev
000000000011396c	ldur	x0, [x29, #-0xd8]
0000000000113970	bl	0x889574 ; symbol stub for: _free
0000000000113974	ldur	x0, [x29, #-0xc8]
0000000000113978	bl	0x889574 ; symbol stub for: _free
000000000011397c	mov	x0, x19
0000000000113980	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::AngleTerm::Report()`

- **符号原名**：`__ZN10csMinimize9AngleTerm6ReportEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：135 行

```asm
000000000030d098	sub	sp, sp, #0xe0
000000000030d09c	stp	x22, x21, [sp, #0xb0]
000000000030d0a0	stp	x20, x19, [sp, #0xc0]
000000000030d0a4	stp	x29, x30, [sp, #0xd0]
000000000030d0a8	add	x29, sp, #0xd0
000000000030d0ac	mov	x20, x0
000000000030d0b0	mov	x19, x8
000000000030d0b4	ldr	x8, [x0, #0x10]
000000000030d0b8	ldr	w0, [x8, #0x8]
000000000030d0bc	add	x8, sp, #0x38
000000000030d0c0	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
000000000030d0c4	adrp	x1, 1548 ; 0x919000
000000000030d0c8	add	x1, x1, #0xfd2 ; literal pool for: ", c:"
000000000030d0cc	add	x0, sp, #0x38
000000000030d0d0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000030d0d4	ldr	q0, [x0]
000000000030d0d8	ldr	x8, [x0, #0x10]
000000000030d0dc	str	x8, [sp, #0x60]
000000000030d0e0	str	q0, [sp, #0x50]
000000000030d0e4	stp	xzr, xzr, [x0, #0x8]
000000000030d0e8	str	xzr, [x0]
000000000030d0ec	ldr	x8, [x20, #0x20]
000000000030d0f0	ldr	w0, [x8, #0x8]
000000000030d0f4	add	x21, sp, #0x20
000000000030d0f8	add	x8, sp, #0x20
000000000030d0fc	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
000000000030d100	ldrb	w8, [sp, #0x37]
000000000030d104	sxtb	w9, w8
000000000030d108	ldp	x10, x11, [sp, #0x20]
000000000030d10c	cmp	w9, #0x0
000000000030d110	csel	x1, x10, x21, lt
000000000030d114	csel	x2, x11, x8, lt
000000000030d118	add	x0, sp, #0x50
000000000030d11c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000030d120	ldr	q0, [x0]
000000000030d124	ldr	x8, [x0, #0x10]
000000000030d128	stur	x8, [x29, #-0x50]
000000000030d12c	stur	q0, [x29, #-0x60]
000000000030d130	stp	xzr, xzr, [x0, #0x8]
000000000030d134	str	xzr, [x0]
000000000030d138	adrp	x1, 1544 ; 0x915000
000000000030d13c	add	x1, x1, #0x8d3 ; literal pool for: ", "
000000000030d140	sub	x0, x29, #0x60
000000000030d144	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000030d148	ldr	q0, [x0]
000000000030d14c	ldr	x8, [x0, #0x10]
000000000030d150	stur	x8, [x29, #-0x30]
000000000030d154	stur	q0, [x29, #-0x40]
000000000030d158	stp	xzr, xzr, [x0, #0x8]
000000000030d15c	str	xzr, [x0]
000000000030d160	ldr	x8, [x20, #0x30]
000000000030d164	ldr	w0, [x8, #0x8]
000000000030d168	add	x20, sp, #0x8
000000000030d16c	add	x8, sp, #0x8
000000000030d170	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
000000000030d174	ldrb	w8, [sp, #0x1f]
000000000030d178	sxtb	w9, w8
000000000030d17c	ldp	x10, x11, [sp, #0x8]
000000000030d180	cmp	w9, #0x0
000000000030d184	csel	x1, x10, x20, lt
000000000030d188	csel	x2, x11, x8, lt
000000000030d18c	sub	x0, x29, #0x40
000000000030d190	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000030d194	ldr	q0, [x0]
000000000030d198	str	q0, [x19]
000000000030d19c	ldr	x8, [x0, #0x10]
000000000030d1a0	str	x8, [x19, #0x10]
000000000030d1a4	stp	xzr, xzr, [x0, #0x8]
000000000030d1a8	str	xzr, [x0]
000000000030d1ac	ldrsb	w8, [sp, #0x1f]
000000000030d1b0	tbz	w8, #0x1f, 0x30d1bc
000000000030d1b4	ldr	x0, [sp, #0x8]
000000000030d1b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d1bc	ldursb	w8, [x29, #-0x29]
000000000030d1c0	tbz	w8, #0x1f, 0x30d1cc
000000000030d1c4	ldur	x0, [x29, #-0x40]
000000000030d1c8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d1cc	ldursb	w8, [x29, #-0x49]
000000000030d1d0	tbz	w8, #0x1f, 0x30d1dc
000000000030d1d4	ldur	x0, [x29, #-0x60]
000000000030d1d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d1dc	ldrsb	w8, [sp, #0x37]
000000000030d1e0	tbz	w8, #0x1f, 0x30d1ec
000000000030d1e4	ldr	x0, [sp, #0x20]
000000000030d1e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d1ec	ldrsb	w8, [sp, #0x67]
000000000030d1f0	tbz	w8, #0x1f, 0x30d1fc
000000000030d1f4	ldr	x0, [sp, #0x50]
000000000030d1f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d1fc	ldrsb	w8, [sp, #0x4f]
000000000030d200	tbz	w8, #0x1f, 0x30d20c
000000000030d204	ldr	x0, [sp, #0x38]
000000000030d208	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d20c	ldp	x29, x30, [sp, #0xd0]
000000000030d210	ldp	x20, x19, [sp, #0xc0]
000000000030d214	ldp	x22, x21, [sp, #0xb0]
000000000030d218	add	sp, sp, #0xe0
000000000030d21c	ret
000000000030d220	mov	x19, x0
000000000030d224	ldrsb	w8, [sp, #0x1f]
000000000030d228	tbz	w8, #0x1f, 0x30d23c
000000000030d22c	ldr	x0, [sp, #0x8]
000000000030d230	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d234	b	0x30d23c
000000000030d238	mov	x19, x0
000000000030d23c	ldursb	w8, [x29, #-0x29]
000000000030d240	tbz	w8, #0x1f, 0x30d254
000000000030d244	ldur	x0, [x29, #-0x40]
000000000030d248	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d24c	b	0x30d254
000000000030d250	mov	x19, x0
000000000030d254	ldursb	w8, [x29, #-0x49]
000000000030d258	tbz	w8, #0x1f, 0x30d26c
000000000030d25c	ldur	x0, [x29, #-0x60]
000000000030d260	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d264	b	0x30d26c
000000000030d268	mov	x19, x0
000000000030d26c	ldrsb	w8, [sp, #0x37]
000000000030d270	tbz	w8, #0x1f, 0x30d284
000000000030d274	ldr	x0, [sp, #0x20]
000000000030d278	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d27c	b	0x30d284
000000000030d280	mov	x19, x0
000000000030d284	ldrsb	w8, [sp, #0x67]
000000000030d288	tbz	w8, #0x1f, 0x30d29c
000000000030d28c	ldr	x0, [sp, #0x50]
000000000030d290	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d294	b	0x30d29c
000000000030d298	mov	x19, x0
000000000030d29c	ldrsb	w8, [sp, #0x4f]
000000000030d2a0	tbz	w8, #0x1f, 0x30d2ac
000000000030d2a4	ldr	x0, [sp, #0x38]
000000000030d2a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000030d2ac	mov	x0, x19
000000000030d2b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::MinimizeUFF::DumpTerm(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10csMinimize11MinimizeUFF8DumpTermERNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEERKNS1_12basic_stringIcS4_NS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：132 行

```asm
0000000000113f6c	sub	sp, sp, #0x80
0000000000113f70	stp	x28, x27, [sp, #0x20]
0000000000113f74	stp	x26, x25, [sp, #0x30]
0000000000113f78	stp	x24, x23, [sp, #0x40]
0000000000113f7c	stp	x22, x21, [sp, #0x50]
0000000000113f80	stp	x20, x19, [sp, #0x60]
0000000000113f84	stp	x29, x30, [sp, #0x70]
0000000000113f88	add	x29, sp, #0x70
0000000000113f8c	mov	x19, x2
0000000000113f90	mov	x20, x1
0000000000113f94	add	x0, x0, #0x8
0000000000113f98	mov	x1, x2
0000000000113f9c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE19__equal_range_multiIS7_EENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEESQ_EERKT_
0000000000113fa0	cmp	x0, x1
0000000000113fa4	b.eq	0x114120
0000000000113fa8	mov	x24, x0
0000000000113fac	mov	x21, x1
0000000000113fb0	mov	w9, #0x1
0000000000113fb4	mov	x27, sp
0000000000113fb8	adrp	x22, 2193 ; 0x9a4000
0000000000113fbc	ldr	x22, [x22, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000113fc0	adrp	x23, 2054 ; 0x919000
0000000000113fc4	add	x23, x23, #0xfc2 ; literal pool for: "Dumping terms: "
0000000000113fc8	tbz	w9, #0x0, 0x11404c
0000000000113fcc	mov	x0, x20
0000000000113fd0	mov	x1, x23
0000000000113fd4	mov	w2, #0xf
0000000000113fd8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000113fdc	ldrb	w8, [x19, #0x17]
0000000000113fe0	sxtb	w9, w8
0000000000113fe4	ldp	x10, x11, [x19]
0000000000113fe8	cmp	w9, #0x0
0000000000113fec	csel	x1, x10, x19, lt
0000000000113ff0	csel	x2, x11, x8, lt
0000000000113ff4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000113ff8	mov	x25, x0
0000000000113ffc	ldr	x8, [x0]
0000000000114000	ldur	x8, [x8, #-0x18]
0000000000114004	add	x0, x0, x8
0000000000114008	mov	x8, sp
000000000011400c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000114010	mov	x0, sp
0000000000114014	mov	x1, x22
0000000000114018	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000011401c	ldr	x8, [x0]
0000000000114020	ldr	x8, [x8, #0x38]
0000000000114024	mov	w1, #0xa
0000000000114028	blr	x8
000000000011402c	mov	x26, x0
0000000000114030	mov	x0, sp
0000000000114034	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000114038	mov	x0, x25
000000000011403c	mov	x1, x26
0000000000114040	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000114044	mov	x0, x25
0000000000114048	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000011404c	ldr	x0, [x24, #0x38]
0000000000114050	ldr	x8, [x0]
0000000000114054	ldr	x9, [x8, #0x20]
0000000000114058	mov	x8, sp
000000000011405c	blr	x9
0000000000114060	ldrb	w8, [sp, #0x17]
0000000000114064	sxtb	w9, w8
0000000000114068	ldp	x10, x11, [sp]
000000000011406c	cmp	w9, #0x0
0000000000114070	csel	x1, x10, x27, lt
0000000000114074	csel	x2, x11, x8, lt
0000000000114078	mov	x0, x20
000000000011407c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000114080	mov	x25, x0
0000000000114084	ldr	x8, [x0]
0000000000114088	ldur	x8, [x8, #-0x18]
000000000011408c	add	x0, x0, x8
0000000000114090	add	x8, sp, #0x18
0000000000114094	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000114098	add	x0, sp, #0x18
000000000011409c	mov	x1, x22
00000000001140a0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000001140a4	ldr	x8, [x0]
00000000001140a8	ldr	x8, [x8, #0x38]
00000000001140ac	mov	w1, #0xa
00000000001140b0	blr	x8
00000000001140b4	mov	x26, x0
00000000001140b8	add	x0, sp, #0x18
00000000001140bc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000001140c0	mov	x0, x25
00000000001140c4	mov	x1, x26
00000000001140c8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000001140cc	mov	x0, x25
00000000001140d0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000001140d4	ldrsb	w8, [sp, #0x17]
00000000001140d8	tbz	w8, #0x1f, 0x1140e4
00000000001140dc	ldr	x0, [sp]
00000000001140e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001140e4	ldr	x9, [x24, #0x8]
00000000001140e8	cbz	x9, 0x1140fc
00000000001140ec	mov	x8, x9
00000000001140f0	ldr	x9, [x9]
00000000001140f4	cbnz	x9, 0x1140ec
00000000001140f8	b	0x114110
00000000001140fc	ldr	x8, [x24, #0x10]
0000000000114100	ldr	x9, [x8]
0000000000114104	cmp	x9, x24
0000000000114108	mov	x24, x8
000000000011410c	b.ne	0x1140fc
0000000000114110	mov	w9, #0x0
0000000000114114	mov	x24, x8
0000000000114118	cmp	x8, x21
000000000011411c	b.ne	0x113fc8
0000000000114120	ldp	x29, x30, [sp, #0x70]
0000000000114124	ldp	x20, x19, [sp, #0x60]
0000000000114128	ldp	x22, x21, [sp, #0x50]
000000000011412c	ldp	x24, x23, [sp, #0x40]
0000000000114130	ldp	x26, x25, [sp, #0x30]
0000000000114134	ldp	x28, x27, [sp, #0x20]
0000000000114138	add	sp, sp, #0x80
000000000011413c	ret
0000000000114140	mov	x19, x0
0000000000114144	mov	x0, sp
0000000000114148	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000011414c	b	0x114174
0000000000114150	mov	x19, x0
0000000000114154	add	x0, sp, #0x18
0000000000114158	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000011415c	b	0x114164
0000000000114160	mov	x19, x0
0000000000114164	ldrsb	w8, [sp, #0x17]
0000000000114168	tbz	w8, #0x1f, 0x114174
000000000011416c	ldr	x0, [sp]
0000000000114170	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114174	mov	x0, x19
0000000000114178	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::Minimizer::Minimizer(ccMolecule&, ccSet const*)`

- **符号原名**：`__ZN10csMinimize9MinimizerC2ER10ccMoleculePK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：114 行

```asm
00000000002ee1c4	sub	sp, sp, #0x70
00000000002ee1c8	stp	x28, x27, [sp, #0x10]
00000000002ee1cc	stp	x26, x25, [sp, #0x20]
00000000002ee1d0	stp	x24, x23, [sp, #0x30]
00000000002ee1d4	stp	x22, x21, [sp, #0x40]
00000000002ee1d8	stp	x20, x19, [sp, #0x50]
00000000002ee1dc	stp	x29, x30, [sp, #0x60]
00000000002ee1e0	add	x29, sp, #0x60
00000000002ee1e4	mov	x23, x2
00000000002ee1e8	mov	x25, x1
00000000002ee1ec	mov	x19, x0
00000000002ee1f0	adrp	x8, 1746 ; 0x9c0000
00000000002ee1f4	add	x8, x8, #0x450
00000000002ee1f8	add	x8, x8, #0x10
00000000002ee1fc	mov	x9, x0
00000000002ee200	str	xzr, [x9, #0x10]!
00000000002ee204	mov	x20, x0
00000000002ee208	str	x9, [x20, #0x8]!
00000000002ee20c	str	x8, [x0]
00000000002ee210	str	xzr, [x0, #0x18]
00000000002ee214	movi.2d	v0, #0000000000000000
00000000002ee218	mov	x26, x0
00000000002ee21c	str	q0, [x26, #0x20]!
00000000002ee220	mov	x8, x0
00000000002ee224	str	xzr, [x8, #0x70]!
00000000002ee228	mov	x21, x0
00000000002ee22c	str	x8, [x21, #0x68]!
00000000002ee230	str	xzr, [x0, #0x60]
00000000002ee234	stp	q0, q0, [x0, #0x40]
00000000002ee238	str	q0, [x0, #0x30]
00000000002ee23c	stp	xzr, x1, [x0, #0x78]
00000000002ee240	str	wzr, [x0, #0x88]
00000000002ee244	mov	x8, #0x68f1
00000000002ee248	movk	x8, #0x88e3, lsl #16
00000000002ee24c	movk	x8, #0xf8b5, lsl #32
00000000002ee250	movk	x8, #0x3ee4, lsl #48
00000000002ee254	str	x8, [x0, #0x90]
00000000002ee258	mov	x8, x0
00000000002ee25c	str	xzr, [x8, #0xa0]!
00000000002ee260	str	xzr, [x0, #0xa8]
00000000002ee264	mov	x22, x0
00000000002ee268	str	x8, [x22, #0x98]!
00000000002ee26c	ldr	x8, [x1]
00000000002ee270	ldr	x8, [x8, #0x130]
00000000002ee274	mov	x0, x1
00000000002ee278	blr	x8
00000000002ee27c	add	x24, x22, #0x18
00000000002ee280	sxtw	x1, w0
00000000002ee284	mov	x0, x24
00000000002ee288	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2Em
00000000002ee28c	cbz	x23, 0x2ee2f4
00000000002ee290	ldr	x8, [x25]
00000000002ee294	ldr	x8, [x8, #0x130]
00000000002ee298	mov	x0, x25
00000000002ee29c	blr	x8
00000000002ee2a0	cmp	w0, #0x1
00000000002ee2a4	b.lt	0x2ee2f4
00000000002ee2a8	mov	x25, #0x0
00000000002ee2ac	mov	w27, w0
00000000002ee2b0	mov	w28, #0x1
00000000002ee2b4	mov	x0, x23
00000000002ee2b8	mov	x1, x25
00000000002ee2bc	bl	__ZNK5ccSet5IsMemEi
00000000002ee2c0	ldr	x8, [x24]
00000000002ee2c4	lsr	x9, x25, #6
00000000002ee2c8	lsl	x10, x28, x25
00000000002ee2cc	cbz	w0, 0x2ee2dc
00000000002ee2d0	ldr	x11, [x8, x9, lsl #3]
00000000002ee2d4	orr	x10, x11, x10
00000000002ee2d8	b	0x2ee2e4
00000000002ee2dc	ldr	x11, [x8, x9, lsl #3]
00000000002ee2e0	bic	x10, x11, x10
00000000002ee2e4	str	x10, [x8, x9, lsl #3]
00000000002ee2e8	add	x25, x25, #0x1
00000000002ee2ec	cmp	x27, x25
00000000002ee2f0	b.ne	0x2ee2b4
00000000002ee2f4	mov	x0, x19
00000000002ee2f8	ldp	x29, x30, [sp, #0x60]
00000000002ee2fc	ldp	x20, x19, [sp, #0x50]
00000000002ee300	ldp	x22, x21, [sp, #0x40]
00000000002ee304	ldp	x24, x23, [sp, #0x30]
00000000002ee308	ldp	x26, x25, [sp, #0x20]
00000000002ee30c	ldp	x28, x27, [sp, #0x10]
00000000002ee310	add	sp, sp, #0x70
00000000002ee314	ret
00000000002ee318	b	0x2ee324
00000000002ee31c	mov	x23, x0
00000000002ee320	b	0x2ee334
00000000002ee324	mov	x23, x0
00000000002ee328	ldr	x0, [x24]
00000000002ee32c	cbz	x0, 0x2ee334
00000000002ee330	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ee334	add	x24, x19, #0x50
00000000002ee338	add	x25, x19, #0x38
00000000002ee33c	ldr	x1, [x19, #0xa0]
00000000002ee340	mov	x0, x22
00000000002ee344	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002ee348	ldr	x1, [x19, #0x70]
00000000002ee34c	mov	x0, x21
00000000002ee350	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_10shared_ptrIN10csMinimize5PointEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002ee354	str	x24, [sp, #0x8]
00000000002ee358	add	x0, sp, #0x8
00000000002ee35c	bl	__ZNSt3__16vectorINS_10shared_ptrIN10csMinimize12VirtualPointEEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000002ee360	str	x25, [sp, #0x8]
00000000002ee364	add	x0, sp, #0x8
00000000002ee368	bl	__ZNSt3__16vectorINS_10shared_ptrIN10csMinimize5PointEEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000002ee36c	str	x26, [sp, #0x8]
00000000002ee370	add	x0, sp, #0x8
00000000002ee374	bl	__ZNSt3__16vectorINS_10shared_ptrIN10csMinimize13VariablePointEEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000002ee378	ldr	x1, [x19, #0x10]
00000000002ee37c	mov	x0, x20
00000000002ee380	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrIN10csMinimize10EnergyTermEEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
00000000002ee384	mov	x0, x23
00000000002ee388	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::MinimizeUFF::BuildAngleTerms()`

- **符号原名**：`__ZN10csMinimize11MinimizeUFF15BuildAngleTermsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：110 行

```asm
0000000000110cbc	sub	sp, sp, #0x80
0000000000110cc0	stp	x28, x27, [sp, #0x20]
0000000000110cc4	stp	x26, x25, [sp, #0x30]
0000000000110cc8	stp	x24, x23, [sp, #0x40]
0000000000110ccc	stp	x22, x21, [sp, #0x50]
0000000000110cd0	stp	x20, x19, [sp, #0x60]
0000000000110cd4	stp	x29, x30, [sp, #0x70]
0000000000110cd8	add	x29, sp, #0x70
0000000000110cdc	mov	x19, x0
0000000000110ce0	bl	__ZN10csMinimize9Minimizer20GetMinimizedMoleculeEv
0000000000110ce4	mov	w1, #0x20
0000000000110ce8	mov	w2, #0x10
0000000000110cec	mov	w3, #0x0
0000000000110cf0	mov	x4, #0x0
0000000000110cf4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000110cf8	mov	x20, x0
0000000000110cfc	add	x0, x19, #0xc8
0000000000110d00	add	x8, sp, #0x8
0000000000110d04	bl	__ZNK13csForceFields19UniversalForceField27GetSpecialMulticenterAnglesEv
0000000000110d08	ldp	x21, x22, [sp, #0x8]
0000000000110d0c	cmp	x21, x22
0000000000110d10	b.eq	0x110d2c
0000000000110d14	ldp	w1, w2, [x21]
0000000000110d18	ldr	w3, [x21, #0x8]
0000000000110d1c	mov	x0, x19
0000000000110d20	bl	__ZN10csMinimize11MinimizeUFF12AddAngleTermEiii
0000000000110d24	add	x21, x21, #0xc
0000000000110d28	b	0x110d0c
0000000000110d2c	ldr	x0, [x19, #0x80]
0000000000110d30	ldr	x8, [x0]
0000000000110d34	ldr	x8, [x8, #0x130]
0000000000110d38	blr	x8
0000000000110d3c	cmp	w0, #0x1
0000000000110d40	b.lt	0x110dd4
0000000000110d44	mov	x21, #0x0
0000000000110d48	mov	w23, w0
0000000000110d4c	mov	w24, #0x38
0000000000110d50	ldr	x8, [x20, #0x38]
0000000000110d54	mul	x9, x21, x24
0000000000110d58	ldr	w25, [x8, x9]
0000000000110d5c	cmp	w25, #0x1
0000000000110d60	b.lt	0x110dc8
0000000000110d64	mov	x8, #0x0
0000000000110d68	mov	w26, #0x1
0000000000110d6c	add	x27, x8, #0x1
0000000000110d70	cmp	x27, x25
0000000000110d74	b.hs	0x110db8
0000000000110d78	ldr	x9, [x20, #0x38]
0000000000110d7c	madd	x9, x21, x24, x9
0000000000110d80	ldr	x9, [x9, #0x28]
0000000000110d84	ldr	w22, [x9, x8, lsl #2]
0000000000110d88	mov	x28, x26
0000000000110d8c	ldr	x8, [x20, #0x38]
0000000000110d90	madd	x8, x21, x24, x8
0000000000110d94	ldr	x8, [x8, #0x28]
0000000000110d98	ldr	w3, [x8, x28, lsl #2]
0000000000110d9c	mov	x0, x19
0000000000110da0	mov	x1, x21
0000000000110da4	mov	x2, x22
0000000000110da8	bl	__ZN10csMinimize11MinimizeUFF12AddAngleTermEiii
0000000000110dac	add	x28, x28, #0x1
0000000000110db0	cmp	x25, x28
0000000000110db4	b.ne	0x110d8c
0000000000110db8	add	x26, x26, #0x1
0000000000110dbc	mov	x8, x27
0000000000110dc0	cmp	x27, x25
0000000000110dc4	b.ne	0x110d6c
0000000000110dc8	add	x21, x21, #0x1
0000000000110dcc	cmp	x21, x23
0000000000110dd0	b.ne	0x110d50
0000000000110dd4	ldr	x0, [sp, #0x8]
0000000000110dd8	cbz	x0, 0x110de4
0000000000110ddc	str	x0, [sp, #0x10]
0000000000110de0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000110de4	ldp	x29, x30, [sp, #0x70]
0000000000110de8	ldp	x20, x19, [sp, #0x60]
0000000000110dec	ldp	x22, x21, [sp, #0x50]
0000000000110df0	ldp	x24, x23, [sp, #0x40]
0000000000110df4	ldp	x26, x25, [sp, #0x30]
0000000000110df8	ldp	x28, x27, [sp, #0x20]
0000000000110dfc	add	sp, sp, #0x80
0000000000110e00	ret
0000000000110e04	b	0x110e10
0000000000110e08	mov	x19, x0
0000000000110e0c	b	0x110e58
0000000000110e10	mov	x19, x0
0000000000110e14	cmp	w1, #0x1
0000000000110e18	b.ne	0x110e58
0000000000110e1c	mov	x0, x19
0000000000110e20	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000110e24	mov	x19, x0
0000000000110e28	mov	w0, #0x10
0000000000110e2c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000110e30	mov	x1, x19
0000000000110e34	bl	0x888c44 ; symbol stub for: __ZNSt13runtime_errorC1ERKS_
0000000000110e38	adrp	x1, 2196 ; 0x9a4000
0000000000110e3c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000110e40	adrp	x2, 2196 ; 0x9a4000
0000000000110e44	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000110e48	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000110e4c	brk	#0x1
0000000000110e50	mov	x19, x0
0000000000110e54	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000110e58	ldr	x0, [sp, #0x8]
0000000000110e5c	cbz	x0, 0x110e68
0000000000110e60	str	x0, [sp, #0x10]
0000000000110e64	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000110e68	mov	x0, x19
0000000000110e6c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
0000000000110e70	bl	___clang_call_terminate
```

### `csMinimize::BondMorseTerm::ComputeEnergyAndGradient()`

- **符号原名**：`__ZN10csMinimize13BondMorseTerm24ComputeEnergyAndGradientEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
000000000037104c	stp	d15, d14, [sp, #-0x70]!
0000000000371050	stp	d13, d12, [sp, #0x10]
0000000000371054	stp	d11, d10, [sp, #0x20]
0000000000371058	stp	d9, d8, [sp, #0x30]
000000000037105c	stp	x22, x21, [sp, #0x40]
0000000000371060	stp	x20, x19, [sp, #0x50]
0000000000371064	stp	x29, x30, [sp, #0x60]
0000000000371068	add	x29, sp, #0x60
000000000037106c	ldr	x20, [x0, #0x20]
0000000000371070	ldr	x21, [x0, #0x10]
0000000000371074	ldp	d0, d1, [x20, #0x10]
0000000000371078	ldp	d2, d3, [x21, #0x10]
000000000037107c	fsub	d11, d0, d2
0000000000371080	fsub	d10, d1, d3
0000000000371084	ldr	d0, [x20, #0x20]
0000000000371088	ldr	d1, [x21, #0x20]
000000000037108c	fsub	d13, d0, d1
0000000000371090	fmul	d0, d10, d10
0000000000371094	fmadd	d0, d11, d11, d0
0000000000371098	fmadd	d0, d13, d13, d0
000000000037109c	adrp	x8, 1651 ; 0x9e4000
00000000003710a0	add	x8, x8, #0x390
00000000003710a4	ldr	d1, [x8]
00000000003710a8	fcmp	d0, d1
00000000003710ac	b.ls	0x3711a0
00000000003710b0	mov	x19, x0
00000000003710b4	fsqrt	d12, d0
00000000003710b8	ldp	d0, d14, [x0, #0x38]
00000000003710bc	fneg	d1, d14
00000000003710c0	fsub	d0, d12, d0
00000000003710c4	fmul	d0, d0, d1
00000000003710c8	bl	0x8894d8 ; symbol stub for: _exp
00000000003710cc	fmov	d1, #-1.00000000
00000000003710d0	fadd	d8, d0, d1
00000000003710d4	ldr	d9, [x19, #0x30]
00000000003710d8	fmov	d1, #-2.00000000
00000000003710dc	fmul	d1, d9, d1
00000000003710e0	fmul	d1, d1, d8
00000000003710e4	fmul	d1, d14, d1
00000000003710e8	fmul	d0, d0, d1
00000000003710ec	fdiv	d0, d0, d12
00000000003710f0	fmul	d11, d11, d0
00000000003710f4	fmul	d12, d10, d0
00000000003710f8	fmul	d10, d13, d0
00000000003710fc	adrp	x1, 1613 ; 0x9be000
0000000000371100	add	x1, x1, #0xc48
0000000000371104	adrp	x2, 1613 ; 0x9be000
0000000000371108	add	x2, x2, #0xc58
000000000037110c	mov	x0, x21
0000000000371110	mov	x3, #0x0
0000000000371114	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000371118	cbz	x0, 0x371138
000000000037111c	ldp	d0, d1, [x0, #0x28]
0000000000371120	fsub	d0, d0, d11
0000000000371124	fsub	d1, d1, d12
0000000000371128	stp	d0, d1, [x0, #0x28]
000000000037112c	ldr	d0, [x0, #0x38]
0000000000371130	fsub	d0, d0, d10
0000000000371134	str	d0, [x0, #0x38]
0000000000371138	adrp	x1, 1613 ; 0x9be000
000000000037113c	add	x1, x1, #0xc48
0000000000371140	adrp	x2, 1613 ; 0x9be000
0000000000371144	add	x2, x2, #0xc58
0000000000371148	mov	x0, x20
000000000037114c	mov	x3, #0x0
0000000000371150	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000371154	cbz	x0, 0x371174
0000000000371158	ldp	d0, d1, [x0, #0x28]
000000000037115c	fadd	d0, d11, d0
0000000000371160	fadd	d1, d12, d1
0000000000371164	stp	d0, d1, [x0, #0x28]
0000000000371168	ldr	d0, [x0, #0x38]
000000000037116c	fadd	d0, d10, d0
0000000000371170	str	d0, [x0, #0x38]
0000000000371174	fmul	d0, d9, d8
0000000000371178	fmul	d0, d8, d0
000000000037117c	str	d0, [x19, #0x8]
0000000000371180	ldp	x29, x30, [sp, #0x60]
0000000000371184	ldp	x20, x19, [sp, #0x50]
0000000000371188	ldp	x22, x21, [sp, #0x40]
000000000037118c	ldp	d9, d8, [sp, #0x30]
0000000000371190	ldp	d11, d10, [sp, #0x20]
0000000000371194	ldp	d13, d12, [sp, #0x10]
0000000000371198	ldp	d15, d14, [sp], #0x70
000000000037119c	ret
00000000003711a0	mov	w0, #0x10
00000000003711a4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003711a8	mov	x19, x0
00000000003711ac	adrp	x1, 1462 ; 0x927000
00000000003711b0	add	x1, x1, #0x6ec ; literal pool for: "BondMorseTerm::ComputeEnergyAndGradient: zero length vector"
00000000003711b4	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003711b8	adrp	x1, 1587 ; 0x9a4000
00000000003711bc	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000003711c0	adrp	x2, 1587 ; 0x9a4000
00000000003711c4	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000003711c8	mov	x0, x19
00000000003711cc	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003711d0	mov	x20, x0
00000000003711d4	mov	x0, x19
00000000003711d8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003711dc	mov	x0, x20
00000000003711e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::VDWLennardJonesTerm::ComputeEnergyAndGradient()`

- **符号原名**：`__ZN10csMinimize19VDWLennardJonesTerm24ComputeEnergyAndGradientEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：96 行

```asm
00000000006d8f98	sub	sp, sp, #0x50
00000000006d8f9c	stp	d11, d10, [sp, #0x10]
00000000006d8fa0	stp	d9, d8, [sp, #0x20]
00000000006d8fa4	stp	x20, x19, [sp, #0x30]
00000000006d8fa8	stp	x29, x30, [sp, #0x40]
00000000006d8fac	add	x29, sp, #0x40
00000000006d8fb0	mov	x19, x0
00000000006d8fb4	ldr	x20, [x0, #0x20]
00000000006d8fb8	ldr	x0, [x0, #0x10]
00000000006d8fbc	ldr	q0, [x20, #0x10]
00000000006d8fc0	ldr	q1, [x0, #0x10]
00000000006d8fc4	fsub.2d	v0, v0, v1
00000000006d8fc8	ldr	d1, [x20, #0x20]
00000000006d8fcc	ldr	d2, [x0, #0x20]
00000000006d8fd0	fsub	d1, d1, d2
00000000006d8fd4	fmul.2d	v2, v0, v0
00000000006d8fd8	mov	d2, v2[1]
00000000006d8fdc	fmla.d	d2, d0, v0[0]
00000000006d8fe0	fmadd	d2, d1, d1, d2
00000000006d8fe4	adrp	x8, 780 ; 0x9e4000
00000000006d8fe8	add	x8, x8, #0x390
00000000006d8fec	ldr	d3, [x8]
00000000006d8ff0	fcmp	d2, d3
00000000006d8ff4	b.ls	0x6d90d4
00000000006d8ff8	fsqrt	d3, d2
00000000006d8ffc	ldp	d5, d4, [x19, #0x30]
00000000006d9000	fdiv	d3, d4, d3
00000000006d9004	fmul	d4, d3, d3
00000000006d9008	fmul	d3, d3, d4
00000000006d900c	fmul	d9, d3, d3
00000000006d9010	fmul	d8, d5, d9
00000000006d9014	fmov	d3, #-12.00000000
00000000006d9018	fmul	d3, d8, d3
00000000006d901c	fmov	d4, #-1.00000000
00000000006d9020	fadd	d4, d9, d4
00000000006d9024	fmul	d3, d4, d3
00000000006d9028	fdiv	d2, d3, d2
00000000006d902c	fmul.2d	v0, v0, v2[0]
00000000006d9030	str	q0, [sp]
00000000006d9034	fmul	d10, d1, d2
00000000006d9038	adrp	x1, 741 ; 0x9be000
00000000006d903c	add	x1, x1, #0xc48
00000000006d9040	adrp	x2, 741 ; 0x9be000
00000000006d9044	add	x2, x2, #0xc58
00000000006d9048	mov	x3, #0x0
00000000006d904c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006d9050	ldr	q1, [sp]
00000000006d9054	cbz	x0, 0x6d9070
00000000006d9058	ldur	q0, [x0, #0x28]
00000000006d905c	fsub.2d	v0, v0, v1
00000000006d9060	stur	q0, [x0, #0x28]
00000000006d9064	ldr	d0, [x0, #0x38]
00000000006d9068	fsub	d0, d0, d10
00000000006d906c	str	d0, [x0, #0x38]
00000000006d9070	adrp	x1, 741 ; 0x9be000
00000000006d9074	add	x1, x1, #0xc48
00000000006d9078	adrp	x2, 741 ; 0x9be000
00000000006d907c	add	x2, x2, #0xc58
00000000006d9080	mov	x0, x20
00000000006d9084	mov	x3, #0x0
00000000006d9088	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006d908c	cbz	x0, 0x6d90ac
00000000006d9090	ldur	q0, [x0, #0x28]
00000000006d9094	ldr	q1, [sp]
00000000006d9098	fadd.2d	v0, v1, v0
00000000006d909c	stur	q0, [x0, #0x28]
00000000006d90a0	ldr	d0, [x0, #0x38]
00000000006d90a4	fadd	d0, d10, d0
00000000006d90a8	str	d0, [x0, #0x38]
00000000006d90ac	fmov	d0, #-2.00000000
00000000006d90b0	fadd	d0, d9, d0
00000000006d90b4	fmul	d0, d8, d0
00000000006d90b8	str	d0, [x19, #0x8]
00000000006d90bc	ldp	x29, x30, [sp, #0x40]
00000000006d90c0	ldp	x20, x19, [sp, #0x30]
00000000006d90c4	ldp	d9, d8, [sp, #0x20]
00000000006d90c8	ldp	d11, d10, [sp, #0x10]
00000000006d90cc	add	sp, sp, #0x50
00000000006d90d0	ret
00000000006d90d4	mov	w0, #0x10
00000000006d90d8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006d90dc	mov	x19, x0
00000000006d90e0	adrp	x1, 612 ; 0x93d000
00000000006d90e4	add	x1, x1, #0x1a8 ; literal pool for: "VDWLennardJonesTerm::ComputeEnergyAndGradient: zero length vector"
00000000006d90e8	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000006d90ec	adrp	x1, 715 ; 0x9a4000
00000000006d90f0	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000006d90f4	adrp	x2, 715 ; 0x9a4000
00000000006d90f8	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000006d90fc	mov	x0, x19
00000000006d9100	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006d9104	mov	x20, x0
00000000006d9108	mov	x0, x19
00000000006d910c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000006d9110	mov	x0, x20
00000000006d9114	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::MinimizeUFF::operator()(Eigen::Matrix<double, -1, 1, 0, -1, 1> const&, Eigen::Matrix<double, -1, 1, 0, -1, 1>&)`

- **符号原名**：`__ZN10csMinimize11MinimizeUFFclERKN5Eigen6MatrixIdLin1ELi1ELi0ELin1ELi1EEERS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
00000000001135e4	sub	sp, sp, #0x80
00000000001135e8	stp	d9, d8, [sp, #0x20]
00000000001135ec	stp	x26, x25, [sp, #0x30]
00000000001135f0	stp	x24, x23, [sp, #0x40]
00000000001135f4	stp	x22, x21, [sp, #0x50]
00000000001135f8	stp	x20, x19, [sp, #0x60]
00000000001135fc	stp	x29, x30, [sp, #0x70]
0000000000113600	add	x29, sp, #0x70
0000000000113604	mov	x19, x2
0000000000113608	mov	x21, x1
000000000011360c	mov	x20, x0
0000000000113610	ldp	x22, x23, [x2]
0000000000113614	cmp	x23, #0x0
0000000000113618	cinc	x24, x23, lt
000000000011361c	and	x25, x24, #0xfffffffffffffffe
0000000000113620	cmp	x23, #0x2
0000000000113624	b.lt	0x11364c
0000000000113628	mov	w8, #0x2
000000000011362c	cmp	x25, #0x2
0000000000113630	csel	x8, x25, x8, gt
0000000000113634	lsl	x8, x8, #3
0000000000113638	sub	x8, x8, #0x8
000000000011363c	and	x8, x8, #0xfffffffffffffff0
0000000000113640	add	x1, x8, #0x10
0000000000113644	mov	x0, x22
0000000000113648	bl	0x889454 ; symbol stub for: _bzero
000000000011364c	cmp	x25, x23
0000000000113650	b.ge	0x113668
0000000000113654	asr	x8, x24, #1
0000000000113658	add	x0, x22, x8, lsl #4
000000000011365c	lsl	x9, x23, #3
0000000000113660	sub	x1, x9, x8, lsl #4
0000000000113664	bl	0x889454 ; symbol stub for: _bzero
0000000000113668	mov	x0, x20
000000000011366c	bl	__ZN10csMinimize9Minimizer23ResetAllTermTotalEnergyEv
0000000000113670	mov	x0, x20
0000000000113674	mov	x1, x21
0000000000113678	bl	__ZN10csMinimize9Minimizer37CopyBFGSCoordinatesToPointCoordinatesERKN5Eigen6MatrixIdLin1ELi1ELi0ELin1ELi1EEE
000000000011367c	ldr	x22, [x20, #0x8]
0000000000113680	add	x21, x20, #0x10
0000000000113684	movi	d8, #0000000000000000
0000000000113688	cmp	x22, x21
000000000011368c	b.eq	0x113714
0000000000113690	ldr	x0, [x22, #0x38]
0000000000113694	ldr	x8, [x0]
0000000000113698	ldr	x8, [x8, #0x10]
000000000011369c	blr	x8
00000000001136a0	fmov	d9, d0
00000000001136a4	ldr	x0, [x22, #0x38]
00000000001136a8	ldr	x8, [x0]
00000000001136ac	ldr	x9, [x8, #0x18]
00000000001136b0	add	x8, sp, #0x8
00000000001136b4	blr	x9
00000000001136b8	add	x1, sp, #0x8
00000000001136bc	mov	x0, x20
00000000001136c0	fmov	d0, d9
00000000001136c4	bl	__ZN10csMinimize9Minimizer24IncrementTermTotalEnergyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEd
00000000001136c8	ldrsb	w8, [sp, #0x1f]
00000000001136cc	tbz	w8, #0x1f, 0x1136d8
00000000001136d0	ldr	x0, [sp, #0x8]
00000000001136d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001136d8	ldr	x9, [x22, #0x8]
00000000001136dc	cbz	x9, 0x1136f0
00000000001136e0	mov	x8, x9
00000000001136e4	ldr	x9, [x9]
00000000001136e8	cbnz	x9, 0x1136e0
00000000001136ec	b	0x113704
00000000001136f0	ldr	x8, [x22, #0x10]
00000000001136f4	ldr	x9, [x8]
00000000001136f8	cmp	x9, x22
00000000001136fc	mov	x22, x8
0000000000113700	b.ne	0x1136f0
0000000000113704	fadd	d8, d8, d9
0000000000113708	mov	x22, x8
000000000011370c	cmp	x8, x21
0000000000113710	b.ne	0x113690
0000000000113714	mov	x0, x20
0000000000113718	mov	x1, x19
000000000011371c	bl	__ZN10csMinimize9Minimizer34CopyPointsGradientsToBFGSGradientsERN5Eigen6MatrixIdLin1ELi1ELi0ELin1ELi1EEE
0000000000113720	fmov	d0, d8
0000000000113724	ldp	x29, x30, [sp, #0x70]
0000000000113728	ldp	x20, x19, [sp, #0x60]
000000000011372c	ldp	x22, x21, [sp, #0x50]
0000000000113730	ldp	x24, x23, [sp, #0x40]
0000000000113734	ldp	x26, x25, [sp, #0x30]
0000000000113738	ldp	d9, d8, [sp, #0x20]
000000000011373c	add	sp, sp, #0x80
0000000000113740	ret
0000000000113744	mov	x19, x0
0000000000113748	ldrsb	w8, [sp, #0x1f]
000000000011374c	tbz	w8, #0x1f, 0x113758
0000000000113750	ldr	x0, [sp, #0x8]
0000000000113754	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000113758	mov	x0, x19
000000000011375c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::BondHarmonicTerm::ComputeEnergyAndGradient()`

- **符号原名**：`__ZN10csMinimize16BondHarmonicTerm24ComputeEnergyAndGradientEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：87 行

```asm
00000000006f6d1c	sub	sp, sp, #0x50
00000000006f6d20	stp	d11, d10, [sp, #0x10]
00000000006f6d24	stp	d9, d8, [sp, #0x20]
00000000006f6d28	stp	x20, x19, [sp, #0x30]
00000000006f6d2c	stp	x29, x30, [sp, #0x40]
00000000006f6d30	add	x29, sp, #0x40
00000000006f6d34	mov	x19, x0
00000000006f6d38	ldr	x20, [x0, #0x20]
00000000006f6d3c	ldr	x0, [x0, #0x10]
00000000006f6d40	ldr	q0, [x20, #0x10]
00000000006f6d44	ldr	q1, [x0, #0x10]
00000000006f6d48	fsub.2d	v0, v0, v1
00000000006f6d4c	ldr	d1, [x20, #0x20]
00000000006f6d50	ldr	d2, [x0, #0x20]
00000000006f6d54	fsub	d1, d1, d2
00000000006f6d58	fmul.2d	v2, v0, v0
00000000006f6d5c	mov	d2, v2[1]
00000000006f6d60	fmla.d	d2, d0, v0[0]
00000000006f6d64	fmadd	d2, d1, d1, d2
00000000006f6d68	adrp	x8, 750 ; 0x9e4000
00000000006f6d6c	add	x8, x8, #0x390
00000000006f6d70	ldr	d3, [x8]
00000000006f6d74	fcmp	d2, d3
00000000006f6d78	b.ls	0x6f6e34
00000000006f6d7c	fsqrt	d2, d2
00000000006f6d80	ldp	d4, d3, [x19, #0x30]
00000000006f6d84	fsub	d8, d2, d3
00000000006f6d88	fmul	d9, d4, d8
00000000006f6d8c	fadd	d3, d9, d9
00000000006f6d90	fdiv	d2, d3, d2
00000000006f6d94	fmul.2d	v0, v0, v2[0]
00000000006f6d98	str	q0, [sp]
00000000006f6d9c	fmul	d10, d1, d2
00000000006f6da0	adrp	x1, 712 ; 0x9be000
00000000006f6da4	add	x1, x1, #0xc48
00000000006f6da8	adrp	x2, 712 ; 0x9be000
00000000006f6dac	add	x2, x2, #0xc58
00000000006f6db0	mov	x3, #0x0
00000000006f6db4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006f6db8	ldr	q1, [sp]
00000000006f6dbc	cbz	x0, 0x6f6dd8
00000000006f6dc0	ldur	q0, [x0, #0x28]
00000000006f6dc4	fsub.2d	v0, v0, v1
00000000006f6dc8	stur	q0, [x0, #0x28]
00000000006f6dcc	ldr	d0, [x0, #0x38]
00000000006f6dd0	fsub	d0, d0, d10
00000000006f6dd4	str	d0, [x0, #0x38]
00000000006f6dd8	adrp	x1, 712 ; 0x9be000
00000000006f6ddc	add	x1, x1, #0xc48
00000000006f6de0	adrp	x2, 712 ; 0x9be000
00000000006f6de4	add	x2, x2, #0xc58
00000000006f6de8	mov	x0, x20
00000000006f6dec	mov	x3, #0x0
00000000006f6df0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006f6df4	cbz	x0, 0x6f6e14
00000000006f6df8	ldur	q0, [x0, #0x28]
00000000006f6dfc	ldr	q1, [sp]
00000000006f6e00	fadd.2d	v0, v1, v0
00000000006f6e04	stur	q0, [x0, #0x28]
00000000006f6e08	ldr	d0, [x0, #0x38]
00000000006f6e0c	fadd	d0, d10, d0
00000000006f6e10	str	d0, [x0, #0x38]
00000000006f6e14	fmul	d0, d8, d9
00000000006f6e18	str	d0, [x19, #0x8]
00000000006f6e1c	ldp	x29, x30, [sp, #0x40]
00000000006f6e20	ldp	x20, x19, [sp, #0x30]
00000000006f6e24	ldp	d9, d8, [sp, #0x20]
00000000006f6e28	ldp	d11, d10, [sp, #0x10]
00000000006f6e2c	add	sp, sp, #0x50
00000000006f6e30	ret
00000000006f6e34	mov	w0, #0x10
00000000006f6e38	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006f6e3c	mov	x19, x0
00000000006f6e40	adrp	x1, 601 ; 0x94f000
00000000006f6e44	add	x1, x1, #0x96b ; literal pool for: "BondHarmonicTerm::ComputeEnergyAndGradient: zero length vector"
00000000006f6e48	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000006f6e4c	adrp	x1, 686 ; 0x9a4000
00000000006f6e50	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000006f6e54	adrp	x2, 686 ; 0x9a4000
00000000006f6e58	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000006f6e5c	mov	x0, x19
00000000006f6e60	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006f6e64	mov	x20, x0
00000000006f6e68	mov	x0, x19
00000000006f6e6c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000006f6e70	mov	x0, x20
00000000006f6e74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::Minimizer::GetEnergyTermNames()`

- **符号原名**：`__ZN10csMinimize9Minimizer18GetEnergyTermNamesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：83 行

```asm
00000000002ee9f8	sub	sp, sp, #0x50
00000000002ee9fc	stp	x22, x21, [sp, #0x20]
00000000002eea00	stp	x20, x19, [sp, #0x30]
00000000002eea04	stp	x29, x30, [sp, #0x40]
00000000002eea08	add	x29, sp, #0x40
00000000002eea0c	stp	xzr, xzr, [x8]
00000000002eea10	str	xzr, [x8, #0x10]
00000000002eea14	ldr	x22, [x0, #0x98]
00000000002eea18	add	x21, x0, #0xa0
00000000002eea1c	cmp	x22, x21
00000000002eea20	b.eq	0x2eeaf0
00000000002eea24	mov	x19, x8
00000000002eea28	ldrsb	w8, [x22, #0x37]
00000000002eea2c	tbnz	w8, #0x1f, 0x2eea48
00000000002eea30	add	x8, x22, #0x20
00000000002eea34	ldr	q0, [x8]
00000000002eea38	str	q0, [sp]
00000000002eea3c	ldr	x8, [x8, #0x10]
00000000002eea40	str	x8, [sp, #0x10]
00000000002eea44	b	0x2eea54
00000000002eea48	ldp	x1, x2, [x22, #0x20]
00000000002eea4c	mov	x0, sp
00000000002eea50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002eea54	ldr	d0, [x22, #0x38]
00000000002eea58	str	d0, [sp, #0x18]
00000000002eea5c	ldp	x20, x8, [x19, #0x8]
00000000002eea60	cmp	x20, x8
00000000002eea64	b.eq	0x2eea84
00000000002eea68	ldrsb	w8, [sp, #0x17]
00000000002eea6c	tbnz	w8, #0x1f, 0x2eea94
00000000002eea70	ldr	q0, [sp]
00000000002eea74	ldr	x8, [sp, #0x10]
00000000002eea78	str	x8, [x20, #0x10]
00000000002eea7c	str	q0, [x20]
00000000002eea80	b	0x2eeaa0
00000000002eea84	mov	x1, sp
00000000002eea88	mov	x0, x19
00000000002eea8c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000002eea90	b	0x2eeaa8
00000000002eea94	ldp	x1, x2, [sp]
00000000002eea98	mov	x0, x20
00000000002eea9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002eeaa0	add	x8, x20, #0x18
00000000002eeaa4	str	x8, [x19, #0x8]
00000000002eeaa8	ldrsb	w8, [sp, #0x17]
00000000002eeaac	tbz	w8, #0x1f, 0x2eeab8
00000000002eeab0	ldr	x0, [sp]
00000000002eeab4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002eeab8	ldr	x9, [x22, #0x8]
00000000002eeabc	cbz	x9, 0x2eead0
00000000002eeac0	mov	x8, x9
00000000002eeac4	ldr	x9, [x9]
00000000002eeac8	cbnz	x9, 0x2eeac0
00000000002eeacc	b	0x2eeae4
00000000002eead0	ldr	x8, [x22, #0x10]
00000000002eead4	ldr	x9, [x8]
00000000002eead8	cmp	x9, x22
00000000002eeadc	mov	x22, x8
00000000002eeae0	b.ne	0x2eead0
00000000002eeae4	mov	x22, x8
00000000002eeae8	cmp	x8, x21
00000000002eeaec	b.ne	0x2eea28
00000000002eeaf0	ldp	x29, x30, [sp, #0x40]
00000000002eeaf4	ldp	x20, x19, [sp, #0x30]
00000000002eeaf8	ldp	x22, x21, [sp, #0x20]
00000000002eeafc	add	sp, sp, #0x50
00000000002eeb00	ret
00000000002eeb04	mov	x8, x20
00000000002eeb08	mov	x20, x0
00000000002eeb0c	str	x8, [x19, #0x8]
00000000002eeb10	b	0x2eeb18
00000000002eeb14	mov	x20, x0
00000000002eeb18	ldrsb	w8, [sp, #0x17]
00000000002eeb1c	tbz	w8, #0x1f, 0x2eeb30
00000000002eeb20	ldr	x0, [sp]
00000000002eeb24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002eeb28	b	0x2eeb30
00000000002eeb2c	mov	x20, x0
00000000002eeb30	str	x19, [sp]
00000000002eeb34	mov	x0, sp
00000000002eeb38	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002eeb3c	mov	x0, x20
00000000002eeb40	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::Minimizer::CreateTermTotalEnergy(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10csMinimize9Minimizer21CreateTermTotalEnergyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000002eeb44	sub	sp, sp, #0x50
00000000002eeb48	stp	x22, x21, [sp, #0x20]
00000000002eeb4c	stp	x20, x19, [sp, #0x30]
00000000002eeb50	stp	x29, x30, [sp, #0x40]
00000000002eeb54	add	x29, sp, #0x40
00000000002eeb58	mov	x20, x1
00000000002eeb5c	mov	x21, x0
00000000002eeb60	add	x19, x0, #0x98
00000000002eeb64	mov	x0, x19
00000000002eeb68	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000002eeb6c	add	x8, x21, #0xa0
00000000002eeb70	cmp	x8, x0
00000000002eeb74	b.ne	0x2eebd8
00000000002eeb78	ldrsb	w8, [x20, #0x17]
00000000002eeb7c	tbnz	w8, #0x1f, 0x2eeb94
00000000002eeb80	ldr	q0, [x20]
00000000002eeb84	str	q0, [sp]
00000000002eeb88	ldr	x8, [x20, #0x10]
00000000002eeb8c	str	x8, [sp, #0x10]
00000000002eeb90	b	0x2eeba0
00000000002eeb94	ldp	x1, x2, [x20]
00000000002eeb98	mov	x0, sp
00000000002eeb9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002eeba0	str	xzr, [sp, #0x18]
00000000002eeba4	mov	x1, sp
00000000002eeba8	mov	x2, sp
00000000002eebac	mov	x0, x19
00000000002eebb0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_dEEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002eebb4	ldrsb	w8, [sp, #0x17]
00000000002eebb8	tbz	w8, #0x1f, 0x2eebc4
00000000002eebbc	ldr	x0, [sp]
00000000002eebc0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002eebc4	ldp	x29, x30, [sp, #0x40]
00000000002eebc8	ldp	x20, x19, [sp, #0x30]
00000000002eebcc	ldp	x22, x21, [sp, #0x20]
00000000002eebd0	add	sp, sp, #0x50
00000000002eebd4	ret
00000000002eebd8	mov	w0, #0x10
00000000002eebdc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002eebe0	mov	x19, x0
00000000002eebe4	adrp	x0, 1589 ; 0x923000
00000000002eebe8	add	x0, x0, #0x222 ; literal pool for: "Minimizer::CreateTermTotalEnergy: already found an energy term named: "
00000000002eebec	mov	x8, sp
00000000002eebf0	mov	x1, x20
00000000002eebf4	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002eebf8	mov	w21, #0x1
00000000002eebfc	mov	x1, sp
00000000002eec00	mov	x0, x19
00000000002eec04	bl	0x888c38 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002eec08	mov	w21, #0x0
00000000002eec0c	adrp	x1, 1718 ; 0x9a4000
00000000002eec10	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000002eec14	adrp	x2, 1718 ; 0x9a4000
00000000002eec18	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000002eec1c	mov	x0, x19
00000000002eec20	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002eec24	brk	#0x1
00000000002eec28	mov	x20, x0
00000000002eec2c	ldrsb	w8, [sp, #0x17]
00000000002eec30	tbz	w8, #0x1f, 0x2eec44
00000000002eec34	ldr	x0, [sp]
00000000002eec38	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002eec3c	tbnz	w21, #0x0, 0x2eec50
00000000002eec40	b	0x2eec70
00000000002eec44	cbnz	w21, 0x2eec50
00000000002eec48	b	0x2eec70
00000000002eec4c	mov	x20, x0
00000000002eec50	mov	x0, x19
00000000002eec54	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002eec58	b	0x2eec70
00000000002eec5c	mov	x20, x0
00000000002eec60	ldrsb	w8, [sp, #0x17]
00000000002eec64	tbz	w8, #0x1f, 0x2eec70
00000000002eec68	ldr	x0, [sp]
00000000002eec6c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002eec70	mov	x0, x20
00000000002eec74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::DihedralTerm::Report()`

- **符号原名**：`__ZN10csMinimize12DihedralTerm6ReportEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
0000000000114758	sub	sp, sp, #0x70
000000000011475c	stp	x20, x19, [sp, #0x50]
0000000000114760	stp	x29, x30, [sp, #0x60]
0000000000114764	add	x29, sp, #0x60
0000000000114768	mov	x20, x0
000000000011476c	mov	x19, x8
0000000000114770	ldr	x8, [x0, #0x28]
0000000000114774	ldr	w0, [x8, #0x8]
0000000000114778	add	x8, sp, #0x18
000000000011477c	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
0000000000114780	adrp	x1, 2049 ; 0x915000
0000000000114784	add	x1, x1, #0x8d3 ; literal pool for: ", "
0000000000114788	add	x0, sp, #0x18
000000000011478c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000114790	ldr	q0, [x0]
0000000000114794	ldr	x8, [x0, #0x10]
0000000000114798	str	x8, [sp, #0x40]
000000000011479c	str	q0, [sp, #0x30]
00000000001147a0	stp	xzr, xzr, [x0, #0x8]
00000000001147a4	str	xzr, [x0]
00000000001147a8	ldr	x8, [x20, #0x38]
00000000001147ac	ldr	w0, [x8, #0x8]
00000000001147b0	mov	x20, sp
00000000001147b4	mov	x8, sp
00000000001147b8	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
00000000001147bc	ldrb	w8, [sp, #0x17]
00000000001147c0	sxtb	w9, w8
00000000001147c4	ldp	x10, x11, [sp]
00000000001147c8	cmp	w9, #0x0
00000000001147cc	csel	x1, x10, x20, lt
00000000001147d0	csel	x2, x11, x8, lt
00000000001147d4	add	x0, sp, #0x30
00000000001147d8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001147dc	ldr	q0, [x0]
00000000001147e0	str	q0, [x19]
00000000001147e4	ldr	x8, [x0, #0x10]
00000000001147e8	str	x8, [x19, #0x10]
00000000001147ec	stp	xzr, xzr, [x0, #0x8]
00000000001147f0	str	xzr, [x0]
00000000001147f4	ldrsb	w8, [sp, #0x17]
00000000001147f8	tbz	w8, #0x1f, 0x114804
00000000001147fc	ldr	x0, [sp]
0000000000114800	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114804	ldrsb	w8, [sp, #0x47]
0000000000114808	tbz	w8, #0x1f, 0x114814
000000000011480c	ldr	x0, [sp, #0x30]
0000000000114810	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114814	ldrsb	w8, [sp, #0x2f]
0000000000114818	tbz	w8, #0x1f, 0x114824
000000000011481c	ldr	x0, [sp, #0x18]
0000000000114820	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114824	ldp	x29, x30, [sp, #0x60]
0000000000114828	ldp	x20, x19, [sp, #0x50]
000000000011482c	add	sp, sp, #0x70
0000000000114830	ret
0000000000114834	mov	x19, x0
0000000000114838	ldrsb	w8, [sp, #0x17]
000000000011483c	tbz	w8, #0x1f, 0x114850
0000000000114840	ldr	x0, [sp]
0000000000114844	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114848	b	0x114850
000000000011484c	mov	x19, x0
0000000000114850	ldrsb	w8, [sp, #0x47]
0000000000114854	tbz	w8, #0x1f, 0x114868
0000000000114858	ldr	x0, [sp, #0x30]
000000000011485c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114860	b	0x114868
0000000000114864	mov	x19, x0
0000000000114868	ldrsb	w8, [sp, #0x2f]
000000000011486c	tbz	w8, #0x1f, 0x114878
0000000000114870	ldr	x0, [sp, #0x18]
0000000000114874	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114878	mov	x0, x19
000000000011487c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::VDWTerm::Report()`

- **符号原名**：`__ZN10csMinimize7VDWTerm6ReportEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
0000000000114e94	sub	sp, sp, #0x70
0000000000114e98	stp	x20, x19, [sp, #0x50]
0000000000114e9c	stp	x29, x30, [sp, #0x60]
0000000000114ea0	add	x29, sp, #0x60
0000000000114ea4	mov	x20, x0
0000000000114ea8	mov	x19, x8
0000000000114eac	ldr	x8, [x0, #0x10]
0000000000114eb0	ldr	w0, [x8, #0x8]
0000000000114eb4	add	x8, sp, #0x18
0000000000114eb8	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
0000000000114ebc	adrp	x1, 2049 ; 0x915000
0000000000114ec0	add	x1, x1, #0x8d3 ; literal pool for: ", "
0000000000114ec4	add	x0, sp, #0x18
0000000000114ec8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000114ecc	ldr	q0, [x0]
0000000000114ed0	ldr	x8, [x0, #0x10]
0000000000114ed4	str	x8, [sp, #0x40]
0000000000114ed8	str	q0, [sp, #0x30]
0000000000114edc	stp	xzr, xzr, [x0, #0x8]
0000000000114ee0	str	xzr, [x0]
0000000000114ee4	ldr	x8, [x20, #0x20]
0000000000114ee8	ldr	w0, [x8, #0x8]
0000000000114eec	mov	x20, sp
0000000000114ef0	mov	x8, sp
0000000000114ef4	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
0000000000114ef8	ldrb	w8, [sp, #0x17]
0000000000114efc	sxtb	w9, w8
0000000000114f00	ldp	x10, x11, [sp]
0000000000114f04	cmp	w9, #0x0
0000000000114f08	csel	x1, x10, x20, lt
0000000000114f0c	csel	x2, x11, x8, lt
0000000000114f10	add	x0, sp, #0x30
0000000000114f14	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000114f18	ldr	q0, [x0]
0000000000114f1c	str	q0, [x19]
0000000000114f20	ldr	x8, [x0, #0x10]
0000000000114f24	str	x8, [x19, #0x10]
0000000000114f28	stp	xzr, xzr, [x0, #0x8]
0000000000114f2c	str	xzr, [x0]
0000000000114f30	ldrsb	w8, [sp, #0x17]
0000000000114f34	tbz	w8, #0x1f, 0x114f40
0000000000114f38	ldr	x0, [sp]
0000000000114f3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114f40	ldrsb	w8, [sp, #0x47]
0000000000114f44	tbz	w8, #0x1f, 0x114f50
0000000000114f48	ldr	x0, [sp, #0x30]
0000000000114f4c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114f50	ldrsb	w8, [sp, #0x2f]
0000000000114f54	tbz	w8, #0x1f, 0x114f60
0000000000114f58	ldr	x0, [sp, #0x18]
0000000000114f5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114f60	ldp	x29, x30, [sp, #0x60]
0000000000114f64	ldp	x20, x19, [sp, #0x50]
0000000000114f68	add	sp, sp, #0x70
0000000000114f6c	ret
0000000000114f70	mov	x19, x0
0000000000114f74	ldrsb	w8, [sp, #0x17]
0000000000114f78	tbz	w8, #0x1f, 0x114f8c
0000000000114f7c	ldr	x0, [sp]
0000000000114f80	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114f84	b	0x114f8c
0000000000114f88	mov	x19, x0
0000000000114f8c	ldrsb	w8, [sp, #0x47]
0000000000114f90	tbz	w8, #0x1f, 0x114fa4
0000000000114f94	ldr	x0, [sp, #0x30]
0000000000114f98	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114f9c	b	0x114fa4
0000000000114fa0	mov	x19, x0
0000000000114fa4	ldrsb	w8, [sp, #0x2f]
0000000000114fa8	tbz	w8, #0x1f, 0x114fb4
0000000000114fac	ldr	x0, [sp, #0x18]
0000000000114fb0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000114fb4	mov	x0, x19
0000000000114fb8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::BondTerm::Report()`

- **符号原名**：`__ZN10csMinimize8BondTerm6ReportEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
000000000037168c	sub	sp, sp, #0x70
0000000000371690	stp	x20, x19, [sp, #0x50]
0000000000371694	stp	x29, x30, [sp, #0x60]
0000000000371698	add	x29, sp, #0x60
000000000037169c	mov	x20, x0
00000000003716a0	mov	x19, x8
00000000003716a4	ldr	x8, [x0, #0x10]
00000000003716a8	ldr	w0, [x8, #0x8]
00000000003716ac	add	x8, sp, #0x18
00000000003716b0	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
00000000003716b4	adrp	x1, 1444 ; 0x915000
00000000003716b8	add	x1, x1, #0x8d3 ; literal pool for: ", "
00000000003716bc	add	x0, sp, #0x18
00000000003716c0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003716c4	ldr	q0, [x0]
00000000003716c8	ldr	x8, [x0, #0x10]
00000000003716cc	str	x8, [sp, #0x40]
00000000003716d0	str	q0, [sp, #0x30]
00000000003716d4	stp	xzr, xzr, [x0, #0x8]
00000000003716d8	str	xzr, [x0]
00000000003716dc	ldr	x8, [x20, #0x20]
00000000003716e0	ldr	w0, [x8, #0x8]
00000000003716e4	mov	x20, sp
00000000003716e8	mov	x8, sp
00000000003716ec	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
00000000003716f0	ldrb	w8, [sp, #0x17]
00000000003716f4	sxtb	w9, w8
00000000003716f8	ldp	x10, x11, [sp]
00000000003716fc	cmp	w9, #0x0
0000000000371700	csel	x1, x10, x20, lt
0000000000371704	csel	x2, x11, x8, lt
0000000000371708	add	x0, sp, #0x30
000000000037170c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000371710	ldr	q0, [x0]
0000000000371714	str	q0, [x19]
0000000000371718	ldr	x8, [x0, #0x10]
000000000037171c	str	x8, [x19, #0x10]
0000000000371720	stp	xzr, xzr, [x0, #0x8]
0000000000371724	str	xzr, [x0]
0000000000371728	ldrsb	w8, [sp, #0x17]
000000000037172c	tbz	w8, #0x1f, 0x371738
0000000000371730	ldr	x0, [sp]
0000000000371734	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000371738	ldrsb	w8, [sp, #0x47]
000000000037173c	tbz	w8, #0x1f, 0x371748
0000000000371740	ldr	x0, [sp, #0x30]
0000000000371744	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000371748	ldrsb	w8, [sp, #0x2f]
000000000037174c	tbz	w8, #0x1f, 0x371758
0000000000371750	ldr	x0, [sp, #0x18]
0000000000371754	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000371758	ldp	x29, x30, [sp, #0x60]
000000000037175c	ldp	x20, x19, [sp, #0x50]
0000000000371760	add	sp, sp, #0x70
0000000000371764	ret
0000000000371768	mov	x19, x0
000000000037176c	ldrsb	w8, [sp, #0x17]
0000000000371770	tbz	w8, #0x1f, 0x371784
0000000000371774	ldr	x0, [sp]
0000000000371778	bl	0x889280 ; symbol stub for: __ZdlPv
000000000037177c	b	0x371784
0000000000371780	mov	x19, x0
0000000000371784	ldrsb	w8, [sp, #0x47]
0000000000371788	tbz	w8, #0x1f, 0x37179c
000000000037178c	ldr	x0, [sp, #0x30]
0000000000371790	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000371794	b	0x37179c
0000000000371798	mov	x19, x0
000000000037179c	ldrsb	w8, [sp, #0x2f]
00000000003717a0	tbz	w8, #0x1f, 0x3717ac
00000000003717a4	ldr	x0, [sp, #0x18]
00000000003717a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003717ac	mov	x0, x19
00000000003717b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::MinimizeUFF::MinimizeUFF(ccMolecule&, ccSet const*)`

- **符号原名**：`__ZN10csMinimize11MinimizeUFFC2ER10ccMoleculePK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
0000000000110550	stp	x22, x21, [sp, #-0x30]!
0000000000110554	stp	x20, x19, [sp, #0x10]
0000000000110558	stp	x29, x30, [sp, #0x20]
000000000011055c	add	x29, sp, #0x20
0000000000110560	mov	x19, x0
0000000000110564	bl	__ZN10csMinimize9MinimizerC2ER10ccMoleculePK5ccSet
0000000000110568	adrp	x8, 2224 ; 0x9c0000
000000000011056c	add	x8, x8, #0x3c0
0000000000110570	adrp	x9, 2232 ; 0x9c8000
0000000000110574	add	x9, x9, #0xe40
0000000000110578	add	x9, x9, #0x10
000000000011057c	mov	x22, x0
0000000000110580	str	x9, [x22, #0xc8]!
0000000000110584	mov	x9, x0
0000000000110588	str	xzr, [x9, #0xd8]!
000000000011058c	str	x8, [x0]
0000000000110590	mov	x20, x0
0000000000110594	str	x9, [x20, #0xd0]!
0000000000110598	stp	xzr, xzr, [x0, #0xe0]
000000000011059c	add	x8, x0, #0x100
00000000001105a0	mov	x21, x0
00000000001105a4	str	x8, [x21, #0xf8]!
00000000001105a8	stp	xzr, xzr, [x0, #0x100]
00000000001105ac	bl	__ZN10csMinimize9Minimizer20GetMinimizedMoleculeEv
00000000001105b0	mov	x1, x0
00000000001105b4	mov	x0, x22
00000000001105b8	bl	__ZN13csForceFields19UniversalForceField16RegisterMoleculeERK10ccMolecule
00000000001105bc	mov	x0, x19
00000000001105c0	bl	__ZN10csMinimize11MinimizeUFF11BuildPointsEv
00000000001105c4	mov	x0, x19
00000000001105c8	mov	w1, #0x0
00000000001105cc	bl	__ZN10csMinimize11MinimizeUFF14BuildBondTermsENS0_22BondTermFunctionalFormE
00000000001105d0	mov	x0, x19
00000000001105d4	bl	__ZN10csMinimize11MinimizeUFF15BuildAngleTermsEv
00000000001105d8	mov	x0, x19
00000000001105dc	bl	__ZN10csMinimize11MinimizeUFF18BuildDihedralTermsEv
00000000001105e0	mov	x0, x19
00000000001105e4	bl	__ZN10csMinimize11MinimizeUFF32BuildCumulatedDieneDihedralTermsEv
00000000001105e8	mov	x0, x19
00000000001105ec	bl	__ZN10csMinimize11MinimizeUFF19BuildInversionTermsEv
00000000001105f0	mov	x0, x19
00000000001105f4	bl	__ZN10csMinimize11MinimizeUFF13BuildVDWTermsEv
00000000001105f8	mov	x0, x19
00000000001105fc	bl	__ZN10csMinimize9Minimizer36CopyMolCoordinatesToPointCoordinatesEv
0000000000110600	str	wzr, [x19, #0xf0]
0000000000110604	mov	x0, x19
0000000000110608	ldp	x29, x30, [sp, #0x20]
000000000011060c	ldp	x20, x19, [sp, #0x10]
0000000000110610	ldp	x22, x21, [sp], #0x30
0000000000110614	ret
0000000000110618	mov	x22, x0
000000000011061c	ldr	x1, [x19, #0x100]
0000000000110620	mov	x0, x21
0000000000110624	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000110628	adrp	x8, 2224 ; 0x9c0000
000000000011062c	add	x8, x8, #0x408
0000000000110630	add	x8, x8, #0x10
0000000000110634	str	x8, [x19, #0xc8]
0000000000110638	ldr	x1, [x19, #0xd8]
000000000011063c	mov	x0, x20
0000000000110640	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000110644	mov	x0, x19
0000000000110648	bl	__ZN10csMinimize9MinimizerD2Ev
000000000011064c	mov	x0, x22
0000000000110650	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csMinimize::MinimizeUFF::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, csMinimize::MinimizeUFF::TermMask)`

- **符号原名**：`__ZN10csMinimize11MinimizeUFF4DumpERNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEENS0_8TermMaskE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
000000000011417c	stp	x22, x21, [sp, #-0x30]!
0000000000114180	stp	x20, x19, [sp, #0x10]
0000000000114184	stp	x29, x30, [sp, #0x20]
0000000000114188	add	x29, sp, #0x20
000000000011418c	mov	x21, x2
0000000000114190	mov	x19, x1
0000000000114194	mov	x20, x0
0000000000114198	tbnz	w2, #0x0, 0x1141bc
000000000011419c	tbnz	w21, #0x1, 0x1141e8
00000000001141a0	tbnz	w21, #0x2, 0x114228
00000000001141a4	tbnz	w21, #0x3, 0x114240
00000000001141a8	tbnz	w21, #0x4, 0x114258
00000000001141ac	ldp	x29, x30, [sp, #0x20]
00000000001141b0	ldp	x20, x19, [sp, #0x10]
00000000001141b4	ldp	x22, x21, [sp], #0x30
00000000001141b8	ret
00000000001141bc	adrp	x2, 2273 ; 0x9f5000
00000000001141c0	add	x2, x2, #0x7c8
00000000001141c4	mov	x0, x20
00000000001141c8	mov	x1, x19
00000000001141cc	bl	__ZN10csMinimize11MinimizeUFF8DumpTermERNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEERKNS1_12basic_stringIcS4_NS1_9allocatorIcEEEE
00000000001141d0	adrp	x2, 2273 ; 0x9f5000
00000000001141d4	add	x2, x2, #0x7e0
00000000001141d8	mov	x0, x20
00000000001141dc	mov	x1, x19
00000000001141e0	bl	__ZN10csMinimize11MinimizeUFF8DumpTermERNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEERKNS1_12basic_stringIcS4_NS1_9allocatorIcEEEE
00000000001141e4	tbz	w21, #0x1, 0x1141a0
00000000001141e8	adrp	x2, 2273 ; 0x9f5000
00000000001141ec	add	x2, x2, #0x7f8
00000000001141f0	mov	x0, x20
00000000001141f4	mov	x1, x19
00000000001141f8	bl	__ZN10csMinimize11MinimizeUFF8DumpTermERNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEERKNS1_12basic_stringIcS4_NS1_9allocatorIcEEEE
00000000001141fc	adrp	x2, 2273 ; 0x9f5000
0000000000114200	add	x2, x2, #0x810
0000000000114204	mov	x0, x20
0000000000114208	mov	x1, x19
000000000011420c	bl	__ZN10csMinimize11MinimizeUFF8DumpTermERNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEERKNS1_12basic_stringIcS4_NS1_9allocatorIcEEEE
0000000000114210	adrp	x2, 2273 ; 0x9f5000
0000000000114214	add	x2, x2, #0x828
0000000000114218	mov	x0, x20
000000000011421c	mov	x1, x19
0000000000114220	bl	__ZN10csMinimize11MinimizeUFF8DumpTermERNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEERKNS1_12basic_stringIcS4_NS1_9allocatorIcEEEE
0000000000114224	tbz	w21, #0x2, 0x1141a4
0000000000114228	adrp	x2, 2273 ; 0x9f5000
000000000011422c	add	x2, x2, #0x840
0000000000114230	mov	x0, x20
0000000000114234	mov	x1, x19
0000000000114238	bl	__ZN10csMinimize11MinimizeUFF8DumpTermERNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEERKNS1_12basic_stringIcS4_NS1_9allocatorIcEEEE
000000000011423c	tbz	w21, #0x3, 0x1141a8
0000000000114240	adrp	x2, 2273 ; 0x9f5000
0000000000114244	add	x2, x2, #0x858
0000000000114248	mov	x0, x20
000000000011424c	mov	x1, x19
0000000000114250	bl	__ZN10csMinimize11MinimizeUFF8DumpTermERNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEERKNS1_12basic_stringIcS4_NS1_9allocatorIcEEEE
0000000000114254	tbz	w21, #0x4, 0x1141ac
0000000000114258	adrp	x2, 2273 ; 0x9f5000
000000000011425c	add	x2, x2, #0x870
0000000000114260	mov	x0, x20
0000000000114264	mov	x1, x19
0000000000114268	ldp	x29, x30, [sp, #0x20]
000000000011426c	ldp	x20, x19, [sp, #0x10]
0000000000114270	ldp	x22, x21, [sp], #0x30
0000000000114274	b	__ZN10csMinimize11MinimizeUFF8DumpTermERNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEERKNS1_12basic_stringIcS4_NS1_9allocatorIcEEEE
```

