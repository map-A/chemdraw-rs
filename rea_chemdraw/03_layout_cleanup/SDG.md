# 类反汇编规范：`SDG`

- **所属子系统**：`03_layout_cleanup`
- **二进制来源**：`CoreChemistry`
- **方法总数**：127

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SDG::CfsRing(int, int, cs::CW_Sense, int*, ccSector*, ccSet&, ccSet&, ccSet&)` | 510 | Complex |
| `SDG::BondOverlap(ccSet const&) const` | 163 | Complex |
| `SDG::CCWNeighbs(int, int&, ccSet const*, std::__1::vector<ccSector, std::__1::allocator<ccSector>>*, std::__1::vector<ccAngle, std::__1::allocator<ccAngle>>*, double*, double*)` | 347 | Complex |
| `SDG::LocElm(short*, int, short)` | 14 | Medium |
| `SDG::RD_CalcToughCFS(ccSet const&)` | 412 | Complex |
| `SDG::DefaultFrozenAcyclicSubstituents(ccSet const&, ccSet const&, int)` | 547 | Complex |
| `SDG::DefaultFrozenCFS(ccSet const&, ccSet const&, int)` | 234 | Complex |
| `SDG::CleanUp(ccMolecule*, unsigned int, ccSet const*, ccSet const*, double, SdgStyles*, csTimeout_Base*, ccSet const*)` | 526 | Complex |
| `SDG::SDG(ccMolecule&, int, ccSet const*, ccSet const*, double, csTimeout_Base*)` | 1 | Trivial/Inline |
| `SDG::CleanFragmentDeluxe(int)` | 397 | Complex |
| `SDG::SDG(ccMolecule&, int, ccSet const*, ccSet const*, double, csTimeout_Base*)` | 983 | Complex |
| `SDG::~SDG()` | 178 | Complex |
| `SDG::~SDG()` | 1 | Trivial/Inline |
| `SDG::~SDG()` | 5 | Medium |
| `SDG::CleanFragment()` | 736 | Complex |
| `SDG::PMM::~PMM()` | 1 | Trivial/Inline |
| `SDG::StashAnyVirtualSpiro(ccSet const&, int, double)` | 102 | Complex |
| `SDG::PMM::~PMM()` | 17 | Medium |
| `SDG::PMM::~PMM()` | 5 | Medium |
| `SDG::AAligned(double, double, double, double*)` | 58 | Complex |
| `SDG::HVD30_Aligned(double, double, double*)` | 32 | Medium |
| `SDG::FrgSubstitutentsTowardsBottom(ccSet const&)` | 148 | Complex |
| `SDG::FrgAcidsTowardsRight(ccSet const&)` | 341 | Complex |
| `SDG::MakeFusionSubstituentsVertical(ccSet const&)` | 724 | Complex |
| `SDG::RD_DesignRings()` | 398 | Complex |
| `SDG::RD_DesignInorganicComplex(int)` | 633 | Complex |
| `SDG::RD_MakeSimpleCore(int)` | 303 | Complex |
| `SDG::RD_AttachSimpleRing(int)` | 817 | Complex |
| `SDG::RD_AttachPeeledBridge(int, bool)` | 1493 | Complex |
| `SDG::RD_Macrocycle(int, ccPoint2D const&, ccPoint2D const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>>&, std::__1::vector<int, std::__1::allocator<int>>*, cs::CW_Sense, ccSector*, int)` | 501 | Complex |
| `SDG::RD_PerfectPolygon(int, ccPoint2D const&, ccPoint2D const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>>&, cs::CW_Sense, ccSector*)` | 116 | Complex |
| `SDG::RA_GetRingJunction(int, ccSet const&, int&, int&)` | 80 | Complex |
| `SDG::RD_AttachPeeledTrypticeneBridge(int, int, int, ccRingTransit&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&)` | 426 | Complex |
| `SDG::RD_AttachThing(int, int, int, ccRingTransit&, int, int, int, double, double)` | 558 | Complex |
| `SDG::CheckIncomingStereochemistry()` | 1003 | Complex |
| `SDG::ApplySp3Stereochemistry()` | 466 | Complex |
| `SDG::VerifyStereochemistry()` | 378 | Complex |
| `SDG::Sp2StereoFix(int)` | 374 | Complex |
| `SDG::RA_AssignRingStrategies()` | 265 | Complex |
| `SDG::ChooseMostConnectedFirstRing(ccSet const&) const` | 75 | Complex |
| `SDG::RA_AnalyzeRingSystem(int)` | 323 | Complex |
| `SDG::RA_IsSimpleRingSystem(bool, ccSet const&, ccSet const&, ccSet const&, bool*)` | 102 | Complex |
| `SDG::RA_InnerLoop(int)` | 319 | Complex |
| `SDG::RA_AssignRingStep(ccSet const&, int, R_STRATEGY)` | 86 | Complex |
| `SDG::RA_CombineAdjacentStrategies()` | 1 | Trivial/Inline |
| `SDG::RA_DumpRingDrawingUnit(int, bool, bool)` | 299 | Complex |
| `SDG::RA_IsCentralRing(int) const` | 28 | Medium |
| `SDG::RD_IsRingFullyFused(int) const` | 59 | Complex |
| `SDG::RingStrategyString(R_STRATEGY)` | 82 | Complex |
| `SDG::RingAtomHasOneBigAndOneSmallSubstituent(int, int*, int*)` | 190 | Complex |
| `SDG::GetCFSAdjustmentForAtom(int, double, double&, double&)` | 352 | Complex |
| `SDG::LayDownGlob(int, int, int, bool)` | 1714 | Complex |
| `SDG::Red_Potent(ccSet const&, ccSet const&, int&, double, std::__1::vector<OverlapPacket, std::__1::allocator<OverlapPacket>>*) const` | 104 | Complex |
| `SDG::Red_Potent(ccSet const&, ccSet const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&, ccSet const&, ccSet const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&, int&, double, std::__1::vector<OverlapPacket, std::__1::allocator<OverlapPacket>>*) const` | 116 | Complex |
| `SDG::Potential_AA(ccSet const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&, ccSet const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&, double, std::__1::vector<OverlapPacket, std::__1::allocator<OverlapPacket>>*) const` | 291 | Complex |
| `SDG::Potential_BB(ccSet const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&, ccSet const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&, double, int&, std::__1::vector<OverlapPacket, std::__1::allocator<OverlapPacket>>*, bool) const` | 2157 | Complex |
| `SDG::Potential_AB(ccSet const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&, ccSet const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&, double, std::__1::vector<OverlapPacket, std::__1::allocator<OverlapPacket>>*) const` | 283 | Complex |
| `SDG::Potential_AB(int, ccSet const&, double) const` | 154 | Complex |
| `SDG::RedCongest(ccPoint2D const&, ccSet const&, double) const` | 103 | Complex |
| `SDG::Fix_Overlap(int, int, ccSet const&, ccSet const&, bool)` | 92 | Complex |
| `SDG::TreatableOverlap(ccSet const&, ccSet const&, int&, std::__1::map<int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>>>>*, double*, int*, int*, OverlapPacket*) const` | 626 | Complex |
| `SDG::PMM::PMM(SDG*)` | 506 | Complex |
| `SDG::PMM::PMM(SDG*)` | 1 | Trivial/Inline |
| `SDG::PMM::RestoreRotation()` | 516 | Complex |
| `SDG::PMM::Recenter()` | 97 | Complex |
| `SDG::FindPrimaryRingBlock()` | 507 | Complex |
| `SDG::AlignPrimaryRingBlock(int, ccSet const&)` | 375 | Complex |
| `SDG::RD_OpenPolygon(ccPoint2D const&, ccPoint2D const&, int, double, cs::CW_Sense, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>>&, double*, std::__1::vector<ccSector, std::__1::allocator<ccSector>>*, int, int, int, int)` | 544 | Complex |
| `SDG::AtoA_Angle(int, int) const` | 38 | Complex |
| `SDG::AtoA_AngleV(int, int) const` | 25 | Medium |
| `SDG::GetVXY(int) const` | 4 | Trivial/Inline |
| `SDG::SetVXY(int, ccPoint2D const&)` | 4 | Trivial/Inline |
| `SDG::CopyRealToLocalCoordinates(ccSet const&)` | 30 | Medium |
| `SDG::CopyLocalToRealCoordinates(ccSet const&)` | 30 | Medium |
| `SDG::SaveCoordinates(ccSet const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>>&) const` | 43 | Complex |
| `SDG::SaveCoordinates(std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>>&) const` | 29 | Medium |
| `SDG::RestoreCoordinates(ccSet const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&)` | 35 | Complex |
| `SDG::RestoreCoordinates(std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&)` | 26 | Medium |
| `SDG::CoordinatesEqualTo(ccSet const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&, double, bool) const` | 68 | Complex |
| `SDG::AugmentMode(unsigned int&, ccRingInfo const&, ccSet const*, sdgChainMgr*)` | 138 | Complex |
| `SDG::sdg_Reflector::sdg_Reflector(SDG*, int)` | 33 | Complex |
| `SDG::sdg_Reflector::sdg_Reflector(SDG*, int)` | 1 | Trivial/Inline |
| `SDG::sdg_Reflector::sdg_Reflector(SDG*, int, double const&)` | 26 | Medium |
| `SDG::sdg_Reflector::sdg_Reflector(SDG*, int, double const&)` | 26 | Medium |
| `SDG::sdg_Reflector::Reflect(int, bool, bool, bool, bool)` | 178 | Complex |
| `SDG::sdg_Reflector::Reflect(ccSet const&, bool, bool, bool, bool)` | 37 | Complex |
| `SDG::sdg_Reflector::Magnitude() const` | 4 | Trivial/Inline |
| `SDG::GetPreexistingAngle(int, int, int) const` | 32 | Medium |
| `SDG::SetPreexistingAngle(int)` | 30 | Medium |
| `SDG::AllNeighborsHaveCoords(int)` | 46 | Complex |
| `SDG::Rotate_Z(ccPoint2D const&, double, ccSet const&)` | 55 | Complex |
| `SDG::Transform(cs::MatrixTemplate2D<double> const&, ccSet const&, bool)` | 70 | Complex |
| `SDG::TransformCFS(cs::MatrixTemplate2D<double> const&, ccPoint2D&, ccSector&)` | 97 | Complex |
| `SDG::SmallestBoundingRect(ccPoint2D&, ccPoint2D&, ccSet const&) const` | 29 | Medium |
| `SDG::HashOfFloat(double const&)` | 8 | Medium |
| `SDG::HashOfPoint(ccPoint2D const&)` | 8 | Medium |
| `SDG::DumpCoords(SDG::WhichFrags) const` | 9 | Medium |
| `SDG::DumpInput() const` | 276 | Complex |
| `SDG::RD_Dynamics(ccSet const&)` | 124 | Complex |
| `SDG::PerceiveDoubleBondsOffsetting(int, bool*) const` | 103 | Complex |
| `SDG::ReadAuxData(SdgStyles*)` | 95 | Complex |
| `SDG::SetDoubleBondOffsetting(SdgStyles*)` | 61 | Complex |
| `SDG::IsLargestRingInBridgedSystem(int)` | 359 | Complex |
| `SDG::IsVerticallyDesiringCarbonylHeteroatom(int)` | 56 | Complex |
| `SDG::FindMetalFusions()` | 217 | Complex |
| `SDG::Initialize()` | 676 | Complex |
| `SDG::Allocate(bool)` | 156 | Complex |
| `SDG::MakeCCWorderA(int, bool, double*)` | 110 | Complex |
| `SDG::MakeRingTransDB()` | 290 | Complex |
| `SDG::NoteZigZags()` | 66 | Complex |
| `SDG::AdjustRingBondsToRedraw()` | 619 | Complex |
| `SDG::AssignAtomPriorities()` | 1080 | Complex |
| `SDG::AreThereCoordinates(ccSet const*, ccSet const*) const` | 52 | Complex |
| `SDG::Reposition(ccSet const*)` | 1286 | Complex |
| `SDG::Reposition_Analytic(ccSet const*)` | 431 | Complex |
| `SDG::Reposition_Analytic(ccSet const&, double, double)` | 76 | Complex |
| `SDG::Assemble()` | 692 | Complex |
| `SDG::Red_Q(int, ccSet const&, std::__1::deque<int, std::__1::allocator<int>>&)` | 33 | Complex |
| `SDG::DoRingAtom()` | 983 | Complex |
| `SDG::DoChainAtom()` | 408 | Complex |
| `SDG::DoNonRingAtom()` | 407 | Complex |
| `SDG::SequenceSubstituents(int, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<double, std::__1::allocator<double>>&)` | 3114 | Complex |
| `SDG::PlaceOneAtom(int)` | 814 | Complex |
| `SDG::GetChainAngle(int)` | 120 | Complex |
| `SDG::GetSubstituentSpacing(int)` | 128 | Complex |
| `SDG::LowestCongestionAtom(int, ccSet const&)` | 155 | Complex |
| `SDG::RestoreOriginalFragment()` | 61 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SDG::SequenceSubstituents(int, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<double, std::__1::allocator<double>>&)`

- **符号原名**：`__ZN3SDG20SequenceSubstituentsEiRNSt3__16vectorIiNS0_9allocatorIiEEEERNS1_IdNS2_IdEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：3114 行

```asm
00000000005b6138	stp	d15, d14, [sp, #-0xa0]!
00000000005b613c	stp	d13, d12, [sp, #0x10]
00000000005b6140	stp	d11, d10, [sp, #0x20]
00000000005b6144	stp	d9, d8, [sp, #0x30]
00000000005b6148	stp	x28, x27, [sp, #0x40]
00000000005b614c	stp	x26, x25, [sp, #0x50]
00000000005b6150	stp	x24, x23, [sp, #0x60]
00000000005b6154	stp	x22, x21, [sp, #0x70]
00000000005b6158	stp	x20, x19, [sp, #0x80]
00000000005b615c	stp	x29, x30, [sp, #0x90]
00000000005b6160	add	x29, sp, #0x90
00000000005b6164	sub	sp, sp, #0x250
00000000005b6168	str	x3, [sp, #0x38]
00000000005b616c	mov	x19, x2
00000000005b6170	mov	x22, x1
00000000005b6174	mov	x21, x0
00000000005b6178	ldr	x8, [x2]
00000000005b617c	str	x8, [x2, #0x8]
00000000005b6180	mov	x24, x0
00000000005b6184	ldr	x8, [x24, #0x30]!
00000000005b6188	ldr	x8, [x8, #0x38]
00000000005b618c	mov	w9, #0x38
00000000005b6190	smull	x9, w1, w9
00000000005b6194	ldr	w23, [x8, x9]
00000000005b6198	ldr	x8, [x24, #0x8]
00000000005b619c	add	x0, x8, #0x38
00000000005b61a0	bl	__ZNK10ccSetArrayixEi
00000000005b61a4	add	x20, x24, #0xb28
00000000005b61a8	sub	x8, x29, #0xf0
00000000005b61ac	mov	x1, x20
00000000005b61b0	bl	__ZNK5ccSetmiERKS_
00000000005b61b4	str	x24, [sp, #0x60]
00000000005b61b8	ldr	x8, [x24, #0x8]
00000000005b61bc	add	x0, x8, #0x38
00000000005b61c0	mov	x1, x22
00000000005b61c4	bl	__ZNK10ccSetArrayixEi
00000000005b61c8	add	x8, sp, #0x198
00000000005b61cc	mov	x1, x20
00000000005b61d0	bl	__ZNK5ccSetanERKS_
00000000005b61d4	add	x0, x21, #0x1a8
00000000005b61d8	str	x0, [sp, #0x48]
00000000005b61dc	mov	x1, x22
00000000005b61e0	bl	__ZNK5ccSet5IsMemEi
00000000005b61e4	cbz	w0, 0x5b61f8
00000000005b61e8	ldrb	w8, [x21, #0x68]
00000000005b61ec	tst	w8, #0x1
00000000005b61f0	cset	w25, eq
00000000005b61f4	b	0x5b61fc
00000000005b61f8	mov	w25, #0x0
00000000005b61fc	str	x19, [sp, #0x50]
00000000005b6200	ldr	x0, [x21, #0x778]
00000000005b6204	mov	x1, x22
00000000005b6208	bl	__ZNK5ccSet5IsMemEi
00000000005b620c	eor	w8, w0, #0x1
00000000005b6210	orr	w8, w8, w25
00000000005b6214	mov	w24, #-0x1
00000000005b6218	str	x20, [sp, #0x8]
00000000005b621c	str	w25, [sp, #0x4]
00000000005b6220	tbz	w8, #0x0, 0x5b6234
00000000005b6224	str	wzr, [sp, #0x1c]
00000000005b6228	mov	w10, #-0x1
00000000005b622c	mov	w11, #-0x1
00000000005b6230	b	0x5b6264
00000000005b6234	ldr	x0, [x21, #0x778]
00000000005b6238	add	x2, sp, #0x140
00000000005b623c	mov	x1, x22
00000000005b6240	bl	__ZN11sdgChainMgr17DescribeChainAtomEiP14sdgChainPacket
00000000005b6244	ldr	w11, [sp, #0x140]
00000000005b6248	ldr	w10, [sp, #0x144]
00000000005b624c	ldr	w8, [sp, #0x14c]
00000000005b6250	ldr	w9, [sp, #0x148]
00000000005b6254	cmp	w8, #0x0
00000000005b6258	ccmp	w8, w9, #0x4, ne
00000000005b625c	cset	w8, ne
00000000005b6260	str	w8, [sp, #0x1c]
00000000005b6264	sxtw	x26, w22
00000000005b6268	sxtw	x8, w23
00000000005b626c	str	x8, [sp, #0x10]
00000000005b6270	stp	w10, w11, [sp, #0x58]
00000000005b6274	cmn	w11, #0x1
00000000005b6278	ccmp	w10, w24, #0x4, ne
00000000005b627c	cset	w8, ne
00000000005b6280	str	w8, [sp, #0x44]
00000000005b6284	add	x9, x21, #0xca0
00000000005b6288	add	x28, x21, #0xca8
00000000005b628c	add	x8, x21, #0xd00
00000000005b6290	stp	x9, x8, [sp, #0x28]
00000000005b6294	ldr	x8, [sp, #0x50]
00000000005b6298	add	x8, x8, #0x10
00000000005b629c	str	x8, [sp, #0x20]
00000000005b62a0	mov	w25, #-0x2
00000000005b62a4	ldur	w8, [x29, #-0xa0]
00000000005b62a8	cmn	w8, #0x1
00000000005b62ac	b.eq	0x5b66f8
00000000005b62b0	ldr	w8, [sp, #0x5c]
00000000005b62b4	cmp	w25, w8
00000000005b62b8	b.ne	0x5b62cc
00000000005b62bc	add	x0, sp, #0x198
00000000005b62c0	ldr	w1, [sp, #0x58]
00000000005b62c4	bl	__ZNK5ccSet5IsMemEi
00000000005b62c8	tbz	w0, #0x0, 0x5b64a0
00000000005b62cc	ldr	w8, [sp, #0x44]
00000000005b62d0	cbz	w8, 0x5b6338
00000000005b62d4	ldr	x0, [sp, #0x48]
00000000005b62d8	ldr	w1, [sp, #0x58]
00000000005b62dc	bl	__ZNK5ccSet5IsMemEi
00000000005b62e0	cbz	w0, 0x5b6304
00000000005b62e4	ldr	x0, [sp, #0x48]
00000000005b62e8	ldr	w1, [sp, #0x5c]
00000000005b62ec	bl	__ZNK5ccSet5IsMemEi
00000000005b62f0	tbnz	w0, #0x0, 0x5b6304
00000000005b62f4	add	x0, sp, #0x198
00000000005b62f8	ldr	w1, [sp, #0x58]
00000000005b62fc	bl	__ZNK5ccSet5IsMemEi
00000000005b6300	cbz	w0, 0x5b64a0
00000000005b6304	ldr	x0, [sp, #0x48]
00000000005b6308	ldr	w1, [sp, #0x5c]
00000000005b630c	bl	__ZNK5ccSet5IsMemEi
00000000005b6310	cbz	w0, 0x5b6344
00000000005b6314	ldr	x0, [sp, #0x48]
00000000005b6318	ldr	w1, [sp, #0x58]
00000000005b631c	bl	__ZNK5ccSet5IsMemEi
00000000005b6320	tbnz	w0, #0x0, 0x5b6344
00000000005b6324	add	x0, sp, #0x198
00000000005b6328	ldr	w1, [sp, #0x5c]
00000000005b632c	bl	__ZNK5ccSet5IsMemEi
00000000005b6330	cbnz	w0, 0x5b6344
00000000005b6334	b	0x5b6350
00000000005b6338	ldr	w8, [sp, #0x5c]
00000000005b633c	cmn	w8, #0x1
00000000005b6340	b.eq	0x5b6358
00000000005b6344	ldr	w8, [sp, #0x1e8]
00000000005b6348	cmn	w8, #0x1
00000000005b634c	b.ne	0x5b6364
00000000005b6350	ldr	w25, [sp, #0x5c]
00000000005b6354	b	0x5b64ec
00000000005b6358	ldr	w8, [sp, #0x1e8]
00000000005b635c	cmn	w8, #0x1
00000000005b6360	b.eq	0x5b64a8
00000000005b6364	ldrb	w8, [x21, #0x69]
00000000005b6368	tbnz	w8, #0x1, 0x5b637c
00000000005b636c	ldr	x0, [sp, #0x48]
00000000005b6370	mov	x1, x22
00000000005b6374	bl	__ZNK5ccSet5IsMemEi
00000000005b6378	tbz	w0, #0x0, 0x5b6454
00000000005b637c	tbnz	w24, #0x1f, 0x5b63c4
00000000005b6380	add	w24, w24, #0x1
00000000005b6384	mov	x19, x23
00000000005b6388	cmp	w23, #0x1
00000000005b638c	b.lt	0x5b64c4
00000000005b6390	cmp	w24, w23
00000000005b6394	csel	w24, wzr, w24, eq
00000000005b6398	ldr	x8, [x21, #0x530]
00000000005b639c	ldr	x8, [x8, x26, lsl #3]
00000000005b63a0	ldr	w25, [x8, w24, sxtw #2]
00000000005b63a4	add	x0, sp, #0x198
00000000005b63a8	mov	x1, x25
00000000005b63ac	bl	__ZNK5ccSet5IsMemEi
00000000005b63b0	tbz	w0, #0x0, 0x5b64c4
00000000005b63b4	add	w24, w24, #0x1
00000000005b63b8	subs	w19, w19, #0x1
00000000005b63bc	b.ne	0x5b6390
00000000005b63c0	b	0x5b64c4
00000000005b63c4	ldr	w8, [sp, #0x1c]
00000000005b63c8	cbz	w8, 0x5b6410
00000000005b63cc	cbz	w23, 0x5b6410
00000000005b63d0	ldr	x8, [x21, #0x530]
00000000005b63d4	ldr	x9, [x8, x26, lsl #3]
00000000005b63d8	ldr	x8, [sp, #0x10]
00000000005b63dc	add	x8, x9, x8, lsl #2
00000000005b63e0	sub	x8, x8, #0x4
00000000005b63e4	cmp	x8, x9
00000000005b63e8	b.ls	0x5b6410
00000000005b63ec	add	x9, x9, #0x4
00000000005b63f0	ldur	w10, [x9, #-0x4]
00000000005b63f4	ldr	w11, [x8]
00000000005b63f8	stur	w11, [x9, #-0x4]
00000000005b63fc	str	w10, [x8], #-0x4
00000000005b6400	add	x10, x9, #0x4
00000000005b6404	cmp	x9, x8
00000000005b6408	mov	x9, x10
00000000005b640c	b.lo	0x5b63f0
00000000005b6410	add	x0, sp, #0x198
00000000005b6414	mov	w1, #-0x1
00000000005b6418	bl	__ZNK5ccSet7NextMemEi
00000000005b641c	cmp	w23, #0x1
00000000005b6420	b.lt	0x5b64c0
00000000005b6424	mov	x8, x0
00000000005b6428	mov	x24, #0x0
00000000005b642c	ldr	x9, [x21, #0x530]
00000000005b6430	ldr	x9, [x9, x26, lsl #3]
00000000005b6434	ldr	w10, [x9, x24, lsl #2]
00000000005b6438	cmp	w10, w8
00000000005b643c	b.eq	0x5b6380
00000000005b6440	add	x24, x24, #0x1
00000000005b6444	cmp	x23, x24
00000000005b6448	b.ne	0x5b6434
00000000005b644c	mov	x24, x23
00000000005b6450	b	0x5b6380
00000000005b6454	ldr	w8, [sp, #0x5c]
00000000005b6458	cmn	w8, #0x1
00000000005b645c	b.eq	0x5b6470
00000000005b6460	add	x0, sp, #0x198
00000000005b6464	ldr	w1, [sp, #0x5c]
00000000005b6468	bl	__ZNK5ccSet5IsMemEi
00000000005b646c	cbz	w0, 0x5b6350
00000000005b6470	ldr	w8, [sp, #0x58]
00000000005b6474	cmn	w8, #0x1
00000000005b6478	b.eq	0x5b648c
00000000005b647c	add	x0, sp, #0x198
00000000005b6480	ldr	w1, [sp, #0x58]
00000000005b6484	bl	__ZNK5ccSet5IsMemEi
00000000005b6488	cbz	w0, 0x5b64a0
00000000005b648c	sub	x2, x29, #0xf0
00000000005b6490	mov	x0, x21
00000000005b6494	mov	x1, x22
00000000005b6498	bl	__ZN3SDG20LowestCongestionAtomEiRK5ccSet
00000000005b649c	b	0x5b64b8
00000000005b64a0	ldr	w25, [sp, #0x58]
00000000005b64a4	b	0x5b64ec
00000000005b64a8	sub	x2, x29, #0xf0
00000000005b64ac	mov	x0, x21
00000000005b64b0	mov	x1, x22
00000000005b64b4	bl	__ZN3SDG20LowestCongestionAtomEiRK5ccSet
00000000005b64b8	mov	x25, x0
00000000005b64bc	b	0x5b64ec
00000000005b64c0	mov	w24, #0x1
00000000005b64c4	ldr	w8, [sp, #0x58]
00000000005b64c8	cmp	w25, w8
00000000005b64cc	b.ne	0x5b64ec
00000000005b64d0	add	x0, sp, #0x198
00000000005b64d4	ldr	w19, [sp, #0x5c]
00000000005b64d8	mov	x1, x19
00000000005b64dc	bl	__ZNK5ccSet5IsMemEi
00000000005b64e0	cmp	w0, #0x0
00000000005b64e4	ldr	w8, [sp, #0x58]
00000000005b64e8	csel	w25, w8, w19, ne
00000000005b64ec	mov	x0, x28
00000000005b64f0	mov	x1, x22
00000000005b64f4	bl	__ZNK5ccSet5IsMemEi
00000000005b64f8	cbz	w0, 0x5b662c
00000000005b64fc	mov	x0, x28
00000000005b6500	mov	x1, x25
00000000005b6504	bl	__ZNK5ccSet5IsMemEi
00000000005b6508	cbz	w0, 0x5b662c
00000000005b650c	ldr	x8, [sp, #0x60]
00000000005b6510	ldr	x0, [x8]
00000000005b6514	mov	x1, x22
00000000005b6518	mov	x2, x25
00000000005b651c	bl	__ZNK5ccAdj8FindBondEii
; ... (truncated 2864 instructions)
```

### `SDG::Potential_BB(ccSet const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&, ccSet const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>> const&, double, int&, std::__1::vector<OverlapPacket, std::__1::allocator<OverlapPacket>>*, bool) const`

- **符号原名**：`__ZNK3SDG12Potential_BBERK5ccSetRKNSt3__16vectorI9ccPoint2DNS3_9allocatorIS5_EEEES2_SA_dRiPNS4_I13OverlapPacketNS6_ISC_EEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2157 行

```asm
00000000003346fc	stp	d15, d14, [sp, #-0xa0]!
0000000000334700	stp	d13, d12, [sp, #0x10]
0000000000334704	stp	d11, d10, [sp, #0x20]
0000000000334708	stp	d9, d8, [sp, #0x30]
000000000033470c	stp	x28, x27, [sp, #0x40]
0000000000334710	stp	x26, x25, [sp, #0x50]
0000000000334714	stp	x24, x23, [sp, #0x60]
0000000000334718	stp	x22, x21, [sp, #0x70]
000000000033471c	stp	x20, x19, [sp, #0x80]
0000000000334720	stp	x29, x30, [sp, #0x90]
0000000000334724	add	x29, sp, #0x90
0000000000334728	sub	sp, sp, #0x260
000000000033472c	stp	x2, x4, [sp, #0xa8]
0000000000334730	adrp	x8, 1648 ; 0x9a4000
0000000000334734	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000334738	ldr	x8, [x8]
000000000033473c	stur	x8, [x29, #-0xa8]
0000000000334740	ldr	w8, [x1, #0x50]
0000000000334744	ldr	w9, [x3, #0x50]
0000000000334748	movi	d8, #0000000000000000
000000000033474c	cmn	w8, #0x1
0000000000334750	ccmn	w9, #0x1, #0x4, ne
0000000000334754	b.eq	0x3366b4
0000000000334758	mov	x23, x5
000000000033475c	mov	x26, x3
0000000000334760	fmov	d9, d0
0000000000334764	mov	x19, x0
0000000000334768	str	x6, [sp, #0x38]
000000000033476c	str	w7, [sp, #0x54]
0000000000334770	add	x24, sp, #0x150
0000000000334774	ldr	d10, [x0, #0x78]
0000000000334778	str	x1, [sp, #0x80]
000000000033477c	mov	x0, x1
0000000000334780	mov	x1, x3
0000000000334784	bl	__ZNK5ccSeteqERKS_
0000000000334788	str	w0, [sp, #0x50]
000000000033478c	add	x8, sp, #0x168
0000000000334790	add	x9, x8, #0x8
0000000000334794	stp	xzr, xzr, [x24, #0x20]
0000000000334798	add	x8, x24, #0x8
000000000033479c	str	x9, [sp, #0x10]
00000000003347a0	stp	xzr, x9, [x24, #0x10]
00000000003347a4	stp	x8, xzr, [sp, #0x150]
00000000003347a8	ldr	w22, [x19, #0xbac]
00000000003347ac	tbz	w22, #0x1f, 0x3347c0
00000000003347b0	add	x0, x19, #0xb58
00000000003347b4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003347b8	mov	x22, x0
00000000003347bc	str	w0, [x19, #0xbac]
00000000003347c0	ldr	w0, [x19, #0x9f4]
00000000003347c4	tbz	w0, #0x1f, 0x3347d4
00000000003347c8	add	x0, x19, #0x9a0
00000000003347cc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003347d0	str	w0, [x19, #0x9f4]
00000000003347d4	fmul	d0, d10, d10
00000000003347d8	str	d0, [sp, #0x20]
00000000003347dc	movi	d8, #0000000000000000
00000000003347e0	cmp	w22, w0
00000000003347e4	str	x23, [sp, #0x58]
00000000003347e8	stp	x26, x19, [sp, #0xc8]
00000000003347ec	b.ne	0x334a54
00000000003347f0	ldr	x20, [x19, #0x58]!
00000000003347f4	ldr	x8, [x20, #0x440]
00000000003347f8	ldr	x9, [x20, #0x438]
00000000003347fc	sub	x8, x8, x9
0000000000334800	lsr	x8, x8, #3
0000000000334804	mov	w9, #0x8ba3
0000000000334808	movk	w9, #0xba2e, lsl #16
000000000033480c	mul	w8, w8, w9
0000000000334810	cmp	w8, #0x2
0000000000334814	ldr	w22, [sp, #0x54]
0000000000334818	b.lt	0x334fe0
000000000033481c	ldr	w0, [x20, #0x64c]
0000000000334820	tbz	w0, #0x1f, 0x334830
0000000000334824	add	x0, x20, #0x5f8
0000000000334828	bl	__ZNK5ccSet14CountTotalBitsEv
000000000033482c	str	w0, [x20, #0x64c]
0000000000334830	sxtw	x1, w0
0000000000334834	add	x0, sp, #0x130
0000000000334838	bl	__ZNSt3__16vectorI9ccPoint2DNS_9allocatorIS1_EEEC2Em
000000000033483c	ldr	x20, [x19]
0000000000334840	ldr	w0, [x20, #0x64c]
0000000000334844	tbz	w0, #0x1f, 0x334854
0000000000334848	add	x0, x20, #0x5f8
000000000033484c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000334850	str	w0, [x20, #0x64c]
0000000000334854	sxtw	x1, w0
0000000000334858	sturb	wzr, [x29, #-0x100]
000000000033485c	add	x0, sp, #0x118
0000000000334860	sub	x2, x29, #0x100
0000000000334864	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2EmRKb
0000000000334868	ldr	x8, [x19]
000000000033486c	add	x0, x8, #0x5f8
0000000000334870	mov	w1, #-0x1
0000000000334874	bl	__ZNK5ccSet7NextMemEi
0000000000334878	mov	x22, x0
000000000033487c	mov	w20, #0x869f
0000000000334880	movk	w20, #0x1, lsl #16
0000000000334884	mov	w8, #0x11e0
0000000000334888	ldr	x9, [sp, #0xd0]
000000000033488c	add	x23, x9, x8
0000000000334890	mov	w24, #0x8
0000000000334894	mov	w26, #0x9
0000000000334898	mov	w27, #0x1
000000000033489c	cmn	w22, #0x1
00000000003348a0	b.eq	0x334a5c
00000000003348a4	ldr	x8, [x19]
00000000003348a8	ldr	x8, [x8, #0x420]
00000000003348ac	ldr	x25, [x8, w22, sxtw #3]
00000000003348b0	ldr	w0, [x25, #0x54]
00000000003348b4	tbz	w0, #0x1f, 0x3348c4
00000000003348b8	mov	x0, x25
00000000003348bc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003348c0	str	w0, [x25, #0x54]
00000000003348c4	sxtw	x28, w22
00000000003348c8	ldrb	w8, [x23]
00000000003348cc	cmp	w8, #0x0
00000000003348d0	csel	w9, w24, w20, eq
00000000003348d4	cmp	w0, w9
00000000003348d8	b.le	0x334910
00000000003348dc	ldr	x9, [x19]
00000000003348e0	ldr	x9, [x9, #0x420]
00000000003348e4	ldr	x25, [x9, x28, lsl #3]
00000000003348e8	ldr	w0, [x25, #0x54]
00000000003348ec	tbz	w0, #0x1f, 0x334900
00000000003348f0	mov	x0, x25
00000000003348f4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003348f8	str	w0, [x25, #0x54]
00000000003348fc	ldrb	w8, [x23]
0000000000334900	cmp	w8, #0x0
0000000000334904	csel	w8, w26, w20, eq
0000000000334908	cmp	w0, w8
000000000033490c	b.lt	0x334a3c
0000000000334910	ldr	x8, [x19]
0000000000334914	ldr	x8, [x8, #0x420]
0000000000334918	ldr	x8, [x8, x28, lsl #3]
000000000033491c	add	x1, x8, #0x58
0000000000334920	ldr	x0, [sp, #0x80]
0000000000334924	bl	__ZNK5ccSet8ContainsERKS_
0000000000334928	mov	x8, x0
000000000033492c	ldr	x9, [x19]
0000000000334930	ldr	x9, [x9, #0x420]
0000000000334934	ldr	x0, [x9, x28, lsl #3]
0000000000334938	cbz	w8, 0x334984
000000000033493c	mov	w1, #-0x1
0000000000334940	bl	__ZNK5ccSet7NextMemEi
0000000000334944	mov	x1, x0
0000000000334948	cmn	w1, #0x1
000000000033494c	b.eq	0x3349e8
0000000000334950	ldr	x8, [sp, #0x130]
0000000000334954	ldr	x9, [sp, #0xa8]
0000000000334958	ldr	x9, [x9]
000000000033495c	ldr	q0, [x8, x28, lsl #4]
0000000000334960	ldr	q1, [x9, w1, sxtw #4]
0000000000334964	fadd.2d	v0, v0, v1
0000000000334968	str	q0, [x8, x28, lsl #4]
000000000033496c	ldr	x8, [x19]
0000000000334970	ldr	x8, [x8, #0x420]
0000000000334974	ldr	x0, [x8, x28, lsl #3]
0000000000334978	bl	__ZNK5ccSet7NextMemEi
000000000033497c	mov	x1, x0
0000000000334980	b	0x334948
0000000000334984	add	x1, x0, #0x58
0000000000334988	ldr	x0, [sp, #0xc8]
000000000033498c	bl	__ZNK5ccSet8ContainsERKS_
0000000000334990	cbz	w0, 0x334a3c
0000000000334994	ldr	x8, [x19]
0000000000334998	ldr	x8, [x8, #0x420]
000000000033499c	ldr	x0, [x8, x28, lsl #3]
00000000003349a0	mov	w1, #-0x1
00000000003349a4	bl	__ZNK5ccSet7NextMemEi
00000000003349a8	mov	x1, x0
00000000003349ac	cmn	w1, #0x1
00000000003349b0	b.eq	0x3349e8
00000000003349b4	ldr	x8, [sp, #0x130]
00000000003349b8	ldr	x9, [sp, #0xb0]
00000000003349bc	ldr	x9, [x9]
00000000003349c0	ldr	q0, [x8, x28, lsl #4]
00000000003349c4	ldr	q1, [x9, w1, sxtw #4]
00000000003349c8	fadd.2d	v0, v0, v1
00000000003349cc	str	q0, [x8, x28, lsl #4]
00000000003349d0	ldr	x8, [x19]
00000000003349d4	ldr	x8, [x8, #0x420]
00000000003349d8	ldr	x0, [x8, x28, lsl #3]
00000000003349dc	bl	__ZNK5ccSet7NextMemEi
00000000003349e0	mov	x1, x0
00000000003349e4	b	0x3349ac
00000000003349e8	ldr	x8, [x19]
00000000003349ec	ldr	x8, [x8, #0x420]
00000000003349f0	ldr	x25, [x8, x28, lsl #3]
00000000003349f4	ldr	w0, [x25, #0x54]
00000000003349f8	tbz	w0, #0x1f, 0x334a08
00000000003349fc	mov	x0, x25
0000000000334a00	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000334a04	str	w0, [x25, #0x54]
0000000000334a08	scvtf	d0, w0
0000000000334a0c	ldr	x8, [sp, #0x130]
0000000000334a10	ldr	q1, [x8, x28, lsl #4]
0000000000334a14	dup.2d	v0, v0[0]
0000000000334a18	fdiv.2d	v0, v1, v0
0000000000334a1c	str	q0, [x8, x28, lsl #4]
0000000000334a20	ldr	x8, [sp, #0x118]
0000000000334a24	lsr	x9, x28, #3
0000000000334a28	and	x9, x9, #0x1ffffffffffffff8
0000000000334a2c	lsl	x10, x27, x28
0000000000334a30	ldr	x11, [x8, x9]
0000000000334a34	orr	x10, x11, x10
0000000000334a38	str	x10, [x8, x9]
0000000000334a3c	ldr	x8, [x19]
0000000000334a40	add	x0, x8, #0x5f8
0000000000334a44	mov	x1, x22
0000000000334a48	bl	__ZNK5ccSet7NextMemEi
0000000000334a4c	mov	x22, x0
0000000000334a50	b	0x33489c
0000000000334a54	ldr	w22, [sp, #0x54]
0000000000334a58	b	0x334fe0
0000000000334a5c	stp	xzr, xzr, [sp, #0x100]
0000000000334a60	str	xzr, [sp, #0x110]
0000000000334a64	ldr	x8, [x19]
0000000000334a68	ldr	w9, [x8, #0x50]
0000000000334a6c	cmn	w9, #0x1
0000000000334a70	b.eq	0x334bbc
0000000000334a74	ldr	x9, [x8, #0x440]
0000000000334a78	ldr	x8, [x8, #0x438]
0000000000334a7c	sub	x8, x9, x8
0000000000334a80	lsr	x8, x8, #3
0000000000334a84	mov	w9, #0x8ba3
0000000000334a88	movk	w9, #0xba2e, lsl #16
0000000000334a8c	mul	w8, w8, w9
0000000000334a90	sxtw	x1, w8
0000000000334a94	add	x0, sp, #0x100
0000000000334a98	add	x24, sp, #0x150
0000000000334a9c	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE6resizeEm
0000000000334aa0	ldr	x23, [sp, #0x58]
0000000000334aa4	ldr	x26, [sp, #0xc8]
0000000000334aa8	ldr	x0, [x19]
0000000000334aac	mov	w1, #-0x1
0000000000334ab0	bl	__ZNK5ccSet7NextMemEi
0000000000334ab4	mov	x22, x0
0000000000334ab8	mov	w20, #0x58
0000000000334abc	cmn	w22, #0x1
0000000000334ac0	b.eq	0x334bb4
0000000000334ac4	ldr	x8, [sp, #0xd0]
0000000000334ac8	ldr	x0, [x8, #0x30]
0000000000334acc	sub	x8, x29, #0x100
0000000000334ad0	mov	x1, x22
0000000000334ad4	bl	__ZNK5ccAdj8Alpha_ABEi
0000000000334ad8	ldr	x8, [x19]
0000000000334adc	add	x1, x8, #0x4c0
0000000000334ae0	sub	x0, x29, #0x100
; ... (truncated 1907 instructions)
```

### `SDG::LayDownGlob(int, int, int, bool)`

- **符号原名**：`__ZN3SDG11LayDownGlobEiiib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1714 行

```asm
00000000002f486c	stp	d15, d14, [sp, #-0xa0]!
00000000002f4870	stp	d13, d12, [sp, #0x10]
00000000002f4874	stp	d11, d10, [sp, #0x20]
00000000002f4878	stp	d9, d8, [sp, #0x30]
00000000002f487c	stp	x28, x27, [sp, #0x40]
00000000002f4880	stp	x26, x25, [sp, #0x50]
00000000002f4884	stp	x24, x23, [sp, #0x60]
00000000002f4888	stp	x22, x21, [sp, #0x70]
00000000002f488c	stp	x20, x19, [sp, #0x80]
00000000002f4890	stp	x29, x30, [sp, #0x90]
00000000002f4894	add	x29, sp, #0x90
00000000002f4898	sub	sp, sp, #0x490
00000000002f489c	mov	x25, x3
00000000002f48a0	mov	x27, x2
00000000002f48a4	mov	x21, x1
00000000002f48a8	mov	x19, x0
00000000002f48ac	add	x22, x0, #0xca0
00000000002f48b0	mov	x0, x22
00000000002f48b4	bl	__ZNK13GlobOrganizer12GetGlobIndexEi
00000000002f48b8	ldr	x8, [x19, #0xd60]
00000000002f48bc	mov	w9, #0xe0
00000000002f48c0	str	w0, [sp, #0xa4]
00000000002f48c4	smaddl	x23, w0, w9, x8
00000000002f48c8	add	x24, x23, #0x88
00000000002f48cc	mov	x0, x22
00000000002f48d0	mov	x1, x21
00000000002f48d4	bl	__ZN13GlobOrganizer8RetrieveEi
00000000002f48d8	sub	x0, x29, #0xf0
00000000002f48dc	mov	x1, x24
00000000002f48e0	bl	__ZN5ccSetC1ERKS_
00000000002f48e4	sub	x0, x29, #0xf0
00000000002f48e8	mov	x1, x27
00000000002f48ec	mov	w2, #0x0
00000000002f48f0	bl	__ZN5ccSet6SetMemEib
00000000002f48f4	sub	x0, x29, #0xf0
00000000002f48f8	mov	x1, x25
00000000002f48fc	mov	w2, #0x0
00000000002f4900	bl	__ZN5ccSet6SetMemEib
00000000002f4904	adrp	x20, 1793 ; 0x9f5000
00000000002f4908	add	x20, x20, #0x4c4
00000000002f490c	ldrh	w8, [x20]
00000000002f4910	mov	w9, #0x401
00000000002f4914	tst	w8, w9
00000000002f4918	b.eq	0x2f499c
00000000002f491c	adrp	x1, 1583 ; 0x923000
00000000002f4920	add	x1, x1, #0x5fc ; literal pool for: "LayDownGlob: bOrigin=%d;  a_1=%d;  a_2=%d; "
00000000002f4924	add	x0, sp, #0x3b0
00000000002f4928	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f492c	adrp	x0, 1793 ; 0x9f5000
00000000002f4930	add	x0, x0, #0x968
00000000002f4934	add	x1, sp, #0x3b0
00000000002f4938	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002f493c	adrp	x0, 1793 ; 0x9f5000
00000000002f4940	add	x0, x0, #0x968
00000000002f4944	mov	x1, x21
00000000002f4948	bl	__ZN8ccOutputlsEi
00000000002f494c	mov	x1, x27
00000000002f4950	bl	__ZN8ccOutputlsEi
00000000002f4954	mov	x1, x25
00000000002f4958	bl	__ZN8ccOutputlsEi
00000000002f495c	ldrsb	w8, [sp, #0x3c7]
00000000002f4960	tbz	w8, #0x1f, 0x2f496c
00000000002f4964	ldr	x0, [sp, #0x3b0]
00000000002f4968	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f496c	adrp	x1, 1583 ; 0x923000
00000000002f4970	add	x1, x1, #0x628 ; literal pool for: "asToBeMoved"
00000000002f4974	add	x0, sp, #0x3b0
00000000002f4978	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f497c	sub	x0, x29, #0xf0
00000000002f4980	add	x1, sp, #0x3b0
00000000002f4984	mov	w2, #-0x1
00000000002f4988	bl	__ZNK5ccSet4DumpERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000002f498c	ldrsb	w8, [sp, #0x3c7]
00000000002f4990	tbz	w8, #0x1f, 0x2f499c
00000000002f4994	ldr	x0, [sp, #0x3b0]
00000000002f4998	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f499c	ldr	x0, [x19, #0x28]
00000000002f49a0	ldr	x8, [x0]
00000000002f49a4	ldr	x8, [x8, #0x198]
00000000002f49a8	mov	x1, x27
00000000002f49ac	blr	x8
00000000002f49b0	ldr	d1, [x0, #0x18]
00000000002f49b4	ldr	d0, [x0, #0x20]
00000000002f49b8	stp	d0, d1, [sp, #0xc0]
00000000002f49bc	ldr	x0, [x19, #0x28]
00000000002f49c0	ldr	x8, [x0]
00000000002f49c4	ldr	x8, [x8, #0x198]
00000000002f49c8	mov	x1, x25
00000000002f49cc	blr	x8
00000000002f49d0	ldp	d9, d10, [x0, #0x18]
00000000002f49d4	mov	x0, x19
00000000002f49d8	mov	x1, x27
00000000002f49dc	mov	x2, x25
00000000002f49e0	bl	__ZNK3SDG10AtoA_AngleEii
00000000002f49e4	fmov	d8, d0
00000000002f49e8	mov	x0, x19
00000000002f49ec	mov	x1, x27
00000000002f49f0	mov	x2, x25
00000000002f49f4	bl	__ZNK3SDG11AtoA_AngleVEii
00000000002f49f8	fsub	d0, d8, d0
00000000002f49fc	adrp	x8, 1636 ; 0x958000
00000000002f4a00	ldr	d12, [x8, #0x3c8]
00000000002f4a04	fadd	d1, d0, d12
00000000002f4a08	fcmp	d0, #0.0
00000000002f4a0c	fcsel	d14, d1, d0, mi
00000000002f4a10	adrp	x8, 1637 ; 0x959000
00000000002f4a14	ldr	d0, [x8, #0x478]
00000000002f4a18	str	d0, [sp, #0xa8]
00000000002f4a1c	fmul	d0, d14, d0
00000000002f4a20	fcmp	d0, #0.0
00000000002f4a24	fmov	d1, #-0.50000000
00000000002f4a28	fmov	d2, #0.50000000
00000000002f4a2c	fcsel	d1, d2, d1, gt
00000000002f4a30	fadd	d0, d0, d1
00000000002f4a34	fcvtzs	w8, d0
00000000002f4a38	cmp	w8, #0x168
00000000002f4a3c	csel	w10, wzr, w8, eq
00000000002f4a40	ldp	d1, d0, [sp, #0xc0]
00000000002f4a44	fsub	d0, d9, d0
00000000002f4a48	fsub	d1, d10, d1
00000000002f4a4c	fmul	d1, d1, d1
00000000002f4a50	fmadd	d0, d0, d0, d1
00000000002f4a54	ldr	x8, [x19, #0x7d0]
00000000002f4a58	add	x9, x8, w25, sxtw #4
00000000002f4a5c	add	x8, x8, w27, sxtw #4
00000000002f4a60	ldp	d1, d2, [x9]
00000000002f4a64	ldp	d3, d4, [x8]
00000000002f4a68	fsub	d1, d1, d3
00000000002f4a6c	fsub	d2, d2, d4
00000000002f4a70	fmul	d2, d2, d2
00000000002f4a74	fmadd	d1, d1, d1, d2
00000000002f4a78	fcmp	d1, #0.0
00000000002f4a7c	fmov	d2, #1.00000000
00000000002f4a80	fcsel	d1, d2, d1, eq
00000000002f4a84	fdiv	d0, d0, d1
00000000002f4a88	fsqrt	d1, d0
00000000002f4a8c	fmov	d0, #-1.00000000
00000000002f4a90	str	d1, [sp, #0x98]
00000000002f4a94	fadd	d0, d1, d0
00000000002f4a98	fabs	d0, d0
00000000002f4a9c	adrp	x8, 1636 ; 0x958000
00000000002f4aa0	ldr	d1, [x8, #0x8b8]
00000000002f4aa4	fcmp	d0, d1
00000000002f4aa8	str	w10, [sp, #0xa0]
00000000002f4aac	ccmp	w10, #0x0, #0x0, mi
00000000002f4ab0	cset	w21, eq
00000000002f4ab4	ldrh	w8, [x20]
00000000002f4ab8	tbz	w8, #0x6, 0x2f4ae0
00000000002f4abc	str	wzr, [sp, #0xa0]
00000000002f4ac0	mov	w21, #0x1
00000000002f4ac4	movi	d14, #0000000000000000
00000000002f4ac8	movi	d0, #0000000000000000
00000000002f4acc	str	d0, [sp, #0xc8]
00000000002f4ad0	movi	d0, #0000000000000000
00000000002f4ad4	str	d0, [sp, #0xc0]
00000000002f4ad8	fmov	d0, #1.00000000
00000000002f4adc	str	d0, [sp, #0x98]
00000000002f4ae0	str	d1, [sp, #0x60]
00000000002f4ae4	str	x24, [sp, #0xb8]
00000000002f4ae8	sub	x0, x29, #0xf0
00000000002f4aec	mov	w1, #-0x1
00000000002f4af0	bl	__ZNK5ccSet7NextMemEi
00000000002f4af4	mov	x1, x0
00000000002f4af8	adrp	x26, 1793 ; 0x9f5000
00000000002f4afc	add	x26, x26, #0x968
00000000002f4b00	add	x8, x23, #0x30
00000000002f4b04	stp	x8, x25, [sp, #0x88]
00000000002f4b08	sxtw	x8, w25
00000000002f4b0c	stp	x8, x27, [sp, #0x78]
00000000002f4b10	sxtw	x25, w27
00000000002f4b14	add	x8, x19, #0x58
00000000002f4b18	str	x8, [sp, #0xd0]
00000000002f4b1c	add	x27, x19, #0xd80
00000000002f4b20	add	x8, x19, #0xb58
00000000002f4b24	str	x8, [sp, #0xb0]
00000000002f4b28	add	x28, x19, #0x7a0
00000000002f4b2c	mov	w23, #0x401
00000000002f4b30	fmov	d11, #0.50000000
00000000002f4b34	adrp	x8, 1636 ; 0x958000
00000000002f4b38	ldr	d13, [x8, #0x3d8]
00000000002f4b3c	stur	w1, [x29, #-0xf4]
00000000002f4b40	cmn	w1, #0x1
00000000002f4b44	b.eq	0x2f4e64
00000000002f4b48	ldr	x8, [sp, #0xd0]
00000000002f4b4c	ldr	x0, [x8]
00000000002f4b50	bl	__ZNK5ccSet5IsMemEi
00000000002f4b54	cbz	w0, 0x2f4b68
00000000002f4b58	ldur	w1, [x29, #-0xf4]
00000000002f4b5c	mov	x0, x27
00000000002f4b60	ldr	w2, [sp, #0xa4]
00000000002f4b64	bl	__ZN10CSpiroList13DownloadSpiroEii
00000000002f4b68	ldr	x8, [x19, #0x7d0]
00000000002f4b6c	ldursw	x24, [x29, #-0xf4]
00000000002f4b70	add	x9, x8, x24, lsl #4
00000000002f4b74	add	x8, x8, x25, lsl #4
00000000002f4b78	ldp	d0, d1, [x9]
00000000002f4b7c	ldp	d2, d3, [x8]
00000000002f4b80	fsub	d9, d0, d2
00000000002f4b84	fsub	d10, d1, d3
00000000002f4b88	tbnz	w21, #0x0, 0x2f4c04
00000000002f4b8c	ldr	d0, [x19, #0x78]
00000000002f4b90	fmov	d1, #25.00000000
00000000002f4b94	fdiv	d0, d0, d1
00000000002f4b98	fabs	d1, d9
00000000002f4b9c	fabs	d2, d10
00000000002f4ba0	fcmp	d1, d0
00000000002f4ba4	fccmp	d2, d0, #0x0, le
00000000002f4ba8	b.le	0x2f4c04
00000000002f4bac	ldr	w8, [sp, #0xa0]
00000000002f4bb0	cbz	w8, 0x2f4bf8
00000000002f4bb4	fmov	d0, d10
00000000002f4bb8	fmov	d1, d9
00000000002f4bbc	bl	0x889424 ; symbol stub for: _atan2
00000000002f4bc0	fadd	d0, d14, d0
00000000002f4bc4	fadd	d1, d0, d13
00000000002f4bc8	fcmp	d0, d12
00000000002f4bcc	fcsel	d8, d1, d0, gt
00000000002f4bd0	fmul	d0, d10, d10
00000000002f4bd4	fmadd	d0, d9, d9, d0
00000000002f4bd8	fsqrt	d0, d0
00000000002f4bdc	ldr	d1, [sp, #0x98]
00000000002f4be0	fmul	d10, d1, d0
00000000002f4be4	fmov	d0, d8
00000000002f4be8	bl	0x889388 ; symbol stub for: ___sincos_stret
00000000002f4bec	fmul	d9, d10, d1
00000000002f4bf0	fmul	d10, d10, d0
00000000002f4bf4	b	0x2f4c04
00000000002f4bf8	ldr	d0, [sp, #0x98]
00000000002f4bfc	fmul	d9, d0, d9
00000000002f4c00	fmul	d10, d0, d10
00000000002f4c04	ldr	x0, [x19, #0x28]
00000000002f4c08	ldr	x8, [x0]
00000000002f4c0c	ldr	x8, [x8, #0x190]
00000000002f4c10	mov	x1, x24
00000000002f4c14	blr	x8
00000000002f4c18	ldr	d0, [sp, #0xc8]
00000000002f4c1c	fadd	d15, d0, d9
00000000002f4c20	ldr	d0, [sp, #0xc0]
00000000002f4c24	fadd	d9, d0, d10
00000000002f4c28	stp	d15, d9, [x0, #0x18]
00000000002f4c2c	ldur	w1, [x29, #-0xf4]
00000000002f4c30	ldr	x0, [sp, #0xb0]
00000000002f4c34	mov	w2, #0x1
00000000002f4c38	bl	__ZN5ccSet6SetMemEib
00000000002f4c3c	sub	x1, x29, #0xf4
00000000002f4c40	mov	x0, x28
00000000002f4c44	bl	__ZNSt3__15dequeIiNS_9allocatorIiEEE9push_backERKi
00000000002f4c48	ldr	x8, [x19, #0x788]
00000000002f4c4c	ldursw	x24, [x29, #-0xf4]
00000000002f4c50	lsl	x9, x24, #4
; ... (truncated 1464 instructions)
```

### `SDG::RD_AttachPeeledBridge(int, bool)`

- **符号原名**：`__ZN3SDG21RD_AttachPeeledBridgeEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1493 行

```asm
00000000001e63a4	stp	d15, d14, [sp, #-0xa0]!
00000000001e63a8	stp	d13, d12, [sp, #0x10]
00000000001e63ac	stp	d11, d10, [sp, #0x20]
00000000001e63b0	stp	d9, d8, [sp, #0x30]
00000000001e63b4	stp	x28, x27, [sp, #0x40]
00000000001e63b8	stp	x26, x25, [sp, #0x50]
00000000001e63bc	stp	x24, x23, [sp, #0x60]
00000000001e63c0	stp	x22, x21, [sp, #0x70]
00000000001e63c4	stp	x20, x19, [sp, #0x80]
00000000001e63c8	stp	x29, x30, [sp, #0x90]
00000000001e63cc	add	x29, sp, #0x90
00000000001e63d0	sub	sp, sp, #0x4a0
00000000001e63d4	mov	x24, x2
00000000001e63d8	mov	x19, x1
00000000001e63dc	mov	x20, x0
00000000001e63e0	ldr	x8, [x0, #0x58]
00000000001e63e4	ldr	x8, [x8, #0x420]
00000000001e63e8	ldr	x0, [x8, w1, sxtw #3]
00000000001e63ec	add	x21, x20, #0xec0
00000000001e63f0	sub	x8, x29, #0xf0
00000000001e63f4	mov	x1, x21
00000000001e63f8	bl	__ZNK5ccSetmiERKS_
00000000001e63fc	ldr	x8, [x20, #0x58]
00000000001e6400	ldr	x8, [x8, #0x420]
00000000001e6404	stp	x19, x20, [sp, #0x60]
00000000001e6408	ldr	x22, [x8, w19, sxtw #3]
00000000001e640c	ldr	x0, [x20, #0x38]
00000000001e6410	add	x8, sp, #0x78
00000000001e6414	sub	x1, x29, #0xf0
00000000001e6418	bl	__ZNK5ccAlf8Alpha_AAERK5ccSet
00000000001e641c	add	x8, sp, #0x1a0
00000000001e6420	add	x0, sp, #0x78
00000000001e6424	str	x21, [sp, #0x58]
00000000001e6428	mov	x1, x21
00000000001e642c	bl	__ZNK5ccSetanERKS_
00000000001e6430	add	x8, sp, #0x3e8
00000000001e6434	add	x1, sp, #0x1a0
00000000001e6438	mov	x0, x22
00000000001e643c	bl	__ZNK5ccSetanERKS_
00000000001e6440	add	x0, sp, #0x1a0
00000000001e6444	bl	__ZN5ccSetD1Ev
00000000001e6448	add	x0, sp, #0x78
00000000001e644c	bl	__ZN5ccSetD1Ev
00000000001e6450	ldr	w19, [sp, #0x43c]
00000000001e6454	tbz	w19, #0x1f, 0x1e6468
00000000001e6458	add	x0, sp, #0x3e8
00000000001e645c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001e6460	mov	x19, x0
00000000001e6464	str	w0, [sp, #0x43c]
00000000001e6468	cmp	w19, #0x1
00000000001e646c	b.le	0x1e78ac
00000000001e6470	cmp	w19, #0x2
00000000001e6474	b.ne	0x1e7860
00000000001e6478	add	x0, sp, #0x3e8
00000000001e647c	mov	w1, #-0x1
00000000001e6480	bl	__ZNK5ccSet7NextMemEi
00000000001e6484	mov	x1, x0
00000000001e6488	str	w1, [sp, #0x3e4]
00000000001e648c	add	x0, sp, #0x3e8
00000000001e6490	bl	__ZNK5ccSet7NextMemEi
00000000001e6494	mov	x22, x0
00000000001e6498	ldp	x2, x8, [sp, #0x60]
00000000001e649c	ldr	x1, [x8, #0x28]
00000000001e64a0	add	x0, sp, #0x390
00000000001e64a4	mov	w3, #0x0
00000000001e64a8	mov	w4, #0x2
00000000001e64ac	bl	__ZN13ccRingTransitC1ERK10ccMoleculei16ccAtomOrBondEnumN2cs8CW_SenseE
00000000001e64b0	add	x28, sp, #0x78
00000000001e64b4	ldr	w1, [sp, #0x3e4]
00000000001e64b8	add	x0, sp, #0x390
00000000001e64bc	bl	__ZN13ccRingTransit6MoveToEi
00000000001e64c0	ldr	w1, [sp, #0x3a0]
00000000001e64c4	ldr	x0, [sp, #0x58]
00000000001e64c8	bl	__ZNK5ccSet5IsMemEi
00000000001e64cc	ldr	x8, [sp, #0x60]
00000000001e64d0	sxtw	x8, w8
00000000001e64d4	str	x8, [sp, #0x30]
00000000001e64d8	ldr	w23, [sp, #0x3e4]
00000000001e64dc	cbz	w0, 0x1e64ec
00000000001e64e0	str	w22, [sp, #0x3e4]
00000000001e64e4	mov	x2, x22
00000000001e64e8	b	0x1e64f4
00000000001e64ec	mov	x2, x23
00000000001e64f0	mov	x23, x22
00000000001e64f4	str	w19, [sp, #0x14]
00000000001e64f8	str	xzr, [x28, #0x308]
00000000001e64fc	str	xzr, [x28, #0x300]
00000000001e6500	str	xzr, [x28, #0x310]
00000000001e6504	ldr	x9, [sp, #0x68]
00000000001e6508	ldr	x8, [x9, #0x58]
00000000001e650c	ldr	x8, [x8, #0x420]
00000000001e6510	ldr	x10, [sp, #0x30]
00000000001e6514	ldr	x22, [x8, x10, lsl #3]
00000000001e6518	ldr	x8, [x9, #0x38]
00000000001e651c	add	x0, x8, #0x38
00000000001e6520	mov	x1, x2
00000000001e6524	bl	__ZNK10ccSetArrayixEi
00000000001e6528	mov	x1, x0
00000000001e652c	add	x8, sp, #0x320
00000000001e6530	mov	x0, x22
00000000001e6534	bl	__ZNK5ccSetanERKS_
00000000001e6538	ldr	w1, [sp, #0x3e4]
00000000001e653c	add	x0, sp, #0x320
00000000001e6540	mov	w2, #0x0
00000000001e6544	bl	__ZN5ccSet6SetMemEib
00000000001e6548	ldr	x8, [sp, #0x68]
00000000001e654c	ldr	x0, [x8, #0x28]
00000000001e6550	ldr	w1, [sp, #0x3e4]
00000000001e6554	mov	x2, x23
00000000001e6558	bl	__Z10ccFindBondRK10ccMoleculeii
00000000001e655c	cmn	w0, #0x1
00000000001e6560	b.eq	0x1e65f8
00000000001e6564	ldr	w25, [sp, #0x3e4]
00000000001e6568	ldr	x8, [sp, #0x68]
00000000001e656c	ldr	x8, [x8, #0x38]
00000000001e6570	add	x0, x8, #0x38
00000000001e6574	mov	x1, x25
00000000001e6578	bl	__ZNK10ccSetArrayixEi
00000000001e657c	mov	x1, x0
00000000001e6580	add	x8, sp, #0x1a0
00000000001e6584	ldr	x0, [sp, #0x58]
00000000001e6588	bl	__ZNK5ccSetanERKS_
00000000001e658c	ldr	w0, [sp, #0x1f4]
00000000001e6590	tbz	w0, #0x1f, 0x1e65a0
00000000001e6594	add	x0, sp, #0x1a0
00000000001e6598	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001e659c	str	w0, [sp, #0x1f4]
00000000001e65a0	cmp	w0, #0x2
00000000001e65a4	b.ne	0x1e662c
00000000001e65a8	add	x0, sp, #0x1a0
00000000001e65ac	mov	w1, #-0x1
00000000001e65b0	bl	__ZNK5ccSet7NextMemEi
00000000001e65b4	mov	x25, x0
00000000001e65b8	cmp	w0, w23
00000000001e65bc	b.ne	0x1e65d0
00000000001e65c0	add	x0, sp, #0x1a0
00000000001e65c4	mov	x1, x23
00000000001e65c8	bl	__ZNK5ccSet7NextMemEi
00000000001e65cc	mov	x25, x0
00000000001e65d0	ldr	w1, [sp, #0x3e4]
00000000001e65d4	add	x0, sp, #0x320
00000000001e65d8	mov	w2, #0x1
00000000001e65dc	bl	__ZN5ccSet6SetMemEib
00000000001e65e0	add	x0, sp, #0x320
00000000001e65e4	mov	x1, x23
00000000001e65e8	mov	w2, #0x0
00000000001e65ec	bl	__ZN5ccSet6SetMemEib
00000000001e65f0	mov	x22, x23
00000000001e65f4	b	0x1e66a4
00000000001e65f8	ldr	x8, [sp, #0x68]
00000000001e65fc	ldr	x0, [x8, #0x30]
00000000001e6600	ldr	w1, [sp, #0x3e4]
00000000001e6604	add	x8, sp, #0x1a0
00000000001e6608	bl	__ZNK5ccAdj8Alpha_AAEi
00000000001e660c	add	x0, sp, #0x1a0
00000000001e6610	ldr	x1, [sp, #0x58]
00000000001e6614	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000001e6618	cmp	w0, #0x1
00000000001e661c	b.ne	0x1e6744
00000000001e6620	add	x0, sp, #0x1a0
00000000001e6624	bl	__ZN5ccSetD1Ev
00000000001e6628	b	0x1e6780
00000000001e662c	ldr	x8, [sp, #0x68]
00000000001e6630	ldr	x8, [x8, #0x38]
00000000001e6634	add	x0, x8, #0x38
00000000001e6638	mov	x1, x23
00000000001e663c	bl	__ZNK10ccSetArrayixEi
00000000001e6640	mov	x1, x0
00000000001e6644	add	x8, sp, #0x78
00000000001e6648	ldr	x0, [sp, #0x58]
00000000001e664c	bl	__ZNK5ccSetanERKS_
00000000001e6650	ldr	w0, [sp, #0xcc]
00000000001e6654	tbz	w0, #0x1f, 0x1e6664
00000000001e6658	add	x0, sp, #0x78
00000000001e665c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001e6660	str	w0, [sp, #0xcc]
00000000001e6664	mov	x22, x23
00000000001e6668	cmp	w0, #0x2
00000000001e666c	b.ne	0x1e669c
00000000001e6670	add	x0, sp, #0x1a0
00000000001e6674	mov	w1, #-0x1
00000000001e6678	bl	__ZNK5ccSet7NextMemEi
00000000001e667c	mov	x22, x0
00000000001e6680	ldr	w8, [sp, #0x3e4]
00000000001e6684	cmp	w0, w8
00000000001e6688	b.ne	0x1e669c
00000000001e668c	add	x0, sp, #0x78
00000000001e6690	mov	x1, x22
00000000001e6694	bl	__ZNK5ccSet7NextMemEi
00000000001e6698	mov	x22, x0
00000000001e669c	add	x0, sp, #0x78
00000000001e66a0	bl	__ZN5ccSetD1Ev
00000000001e66a4	cmp	w25, w22
00000000001e66a8	b.eq	0x1e66c8
00000000001e66ac	ldr	x8, [sp, #0x68]
00000000001e66b0	ldr	x0, [x8, #0x28]
00000000001e66b4	mov	x1, x25
00000000001e66b8	mov	x2, x22
00000000001e66bc	bl	__Z10ccFindBondRK10ccMoleculeii
00000000001e66c0	cmn	w0, #0x1
00000000001e66c4	b.eq	0x1e67ac
00000000001e66c8	ldr	x10, [x28, #0x308]
00000000001e66cc	add	x8, sp, #0x378
00000000001e66d0	add	x22, x8, #0x10
00000000001e66d4	ldr	x9, [x28, #0x310]
00000000001e66d8	cmp	x10, x9
00000000001e66dc	b.eq	0x1e66f4
00000000001e66e0	ldr	w8, [sp, #0x3e4]
00000000001e66e4	str	w8, [x10], #0x4
00000000001e66e8	str	x10, [x28, #0x308]
00000000001e66ec	mov	x8, x10
00000000001e66f0	b	0x1e6850
00000000001e66f4	ldr	x0, [x28, #0x300]
00000000001e66f8	sub	x8, x10, x0
00000000001e66fc	asr	x19, x8, #2
00000000001e6700	add	x9, x19, #0x1
00000000001e6704	lsr	x11, x9, #62
00000000001e6708	cbnz	x11, 0x1e78e4
00000000001e670c	asr	x11, x8, #1
00000000001e6710	cmp	x11, x9
00000000001e6714	csel	x9, x11, x9, hi
00000000001e6718	mov	x11, #0x7ffffffffffffffc
00000000001e671c	mov	x12, #0x3fffffffffffffff
00000000001e6720	cmp	x8, x11
00000000001e6724	csel	x1, x9, x12, lo
00000000001e6728	cbz	x1, 0x1e6808
00000000001e672c	mov	x0, x22
00000000001e6730	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000001e6734	mov	x8, x0
00000000001e6738	ldr	x10, [x28, #0x308]
00000000001e673c	ldr	x0, [x28, #0x300]
00000000001e6740	b	0x1e680c
00000000001e6744	ldr	x8, [sp, #0x68]
00000000001e6748	ldr	x0, [x8, #0x30]
00000000001e674c	add	x8, sp, #0x78
00000000001e6750	mov	x1, x23
00000000001e6754	bl	__ZNK5ccAdj8Alpha_AAEi
00000000001e6758	add	x0, sp, #0x78
00000000001e675c	ldr	x1, [sp, #0x58]
00000000001e6760	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000001e6764	mov	x22, x0
00000000001e6768	add	x0, sp, #0x78
00000000001e676c	bl	__ZN5ccSetD1Ev
00000000001e6770	add	x0, sp, #0x1a0
00000000001e6774	bl	__ZN5ccSetD1Ev
00000000001e6778	cmp	w22, #0x1
00000000001e677c	b.ne	0x1e6788
00000000001e6780	add	x0, sp, #0x320
00000000001e6784	bl	__ZN5ccSet5clearEv
00000000001e6788	ldr	x8, [sp, #0x68]
; ... (truncated 1243 instructions)
```

### `SDG::Reposition(ccSet const*)`

- **符号原名**：`__ZN3SDG10RepositionEPK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1286 行

```asm
0000000000560a60	stp	d9, d8, [sp, #-0x70]!
0000000000560a64	stp	x28, x27, [sp, #0x10]
0000000000560a68	stp	x26, x25, [sp, #0x20]
0000000000560a6c	stp	x24, x23, [sp, #0x30]
0000000000560a70	stp	x22, x21, [sp, #0x40]
0000000000560a74	stp	x20, x19, [sp, #0x50]
0000000000560a78	stp	x29, x30, [sp, #0x60]
0000000000560a7c	add	x29, sp, #0x60
0000000000560a80	sub	sp, sp, #0x430
0000000000560a84	str	x1, [sp, #0x10]
0000000000560a88	mov	x19, x0
0000000000560a8c	ldr	x0, [x0, #0x30]
0000000000560a90	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000560a94	ldr	w8, [x0, #0x48]
0000000000560a98	cmp	w8, #0x2
0000000000560a9c	b.lt	0x561ccc
0000000000560aa0	ldr	w8, [x19, #0x68]
0000000000560aa4	mov	w9, #0x1
0000000000560aa8	movk	w9, #0x40, lsl #16
0000000000560aac	tst	w8, w9
0000000000560ab0	b.eq	0x561ccc
0000000000560ab4	ldr	x1, [x19, #0x28]
0000000000560ab8	add	x0, sp, #0x310
0000000000560abc	bl	__ZN10ccMoleculeC1ERKS_
0000000000560ac0	ldr	w1, [x19, #0x18]
0000000000560ac4	cmp	w1, #0x1
0000000000560ac8	b.lt	0x560b90
0000000000560acc	ldr	x8, [x19, #0x30]
0000000000560ad0	ldr	x8, [x8, #0x38]
0000000000560ad4	ldr	x9, [sp, #0x3f0]
0000000000560ad8	mov	x10, x1
0000000000560adc	mov	x11, x9
0000000000560ae0	ldr	w13, [x8]
0000000000560ae4	ldr	x12, [x11]
0000000000560ae8	cmp	w13, #0x1
0000000000560aec	b.ne	0x560b7c
0000000000560af0	mov	x13, x12
0000000000560af4	ldr	w14, [x13, #0x30]!
0000000000560af8	cbz	w14, 0x560b7c
0000000000560afc	cmp	w14, #0xffd
0000000000560b00	b.gt	0x560b7c
0000000000560b04	ldr	x15, [x8, #0x28]
0000000000560b08	ldrsw	x15, [x15]
0000000000560b0c	ldr	x17, [x9, x15, lsl #3]
0000000000560b10	mov	x15, x17
0000000000560b14	ldr	w16, [x15, #0x30]!
0000000000560b18	cbz	w16, 0x560b7c
0000000000560b1c	cmp	w16, #0xffd
0000000000560b20	b.gt	0x560b7c
0000000000560b24	cmp	w14, #0x1
0000000000560b28	cset	w0, lt
0000000000560b2c	cmp	w16, #0x0
0000000000560b30	cset	w2, gt
0000000000560b34	eor	w0, w0, w2
0000000000560b38	tbnz	w0, #0x0, 0x560b7c
0000000000560b3c	ldr	w0, [x12, #0x14]
0000000000560b40	cmp	w0, #0x6
0000000000560b44	b.eq	0x560b7c
0000000000560b48	ldr	w17, [x17, #0x14]
0000000000560b4c	cmp	w17, #0x6
0000000000560b50	b.eq	0x560b7c
0000000000560b54	cmp	w14, #0x0
0000000000560b58	cneg	w17, w14, mi
0000000000560b5c	cmp	w16, #0x0
0000000000560b60	cneg	w0, w16, mi
0000000000560b64	add	w14, w16, w14
0000000000560b68	cmp	w17, w0
0000000000560b6c	csel	x16, x13, x15, hi
0000000000560b70	csel	x13, x15, x13, hi
0000000000560b74	str	w14, [x16]
0000000000560b78	str	wzr, [x13]
0000000000560b7c	str	wzr, [x12, #0x3c]
0000000000560b80	add	x8, x8, #0x38
0000000000560b84	add	x11, x11, #0x8
0000000000560b88	subs	x10, x10, #0x1
0000000000560b8c	b.ne	0x560ae0
0000000000560b90	add	x0, sp, #0x2b8
0000000000560b94	bl	__ZN5ccSetC1Ei
0000000000560b98	ldr	w1, [x19, #0x1c]
0000000000560b9c	add	x0, sp, #0x260
0000000000560ba0	bl	__ZN5ccSetC1Ei
0000000000560ba4	add	x0, sp, #0x2b8
0000000000560ba8	mov	w1, #-0x1
0000000000560bac	bl	__ZN5ccSet4FillEi
0000000000560bb0	add	x0, sp, #0x260
0000000000560bb4	mov	w1, #-0x1
0000000000560bb8	bl	__ZN5ccSet4FillEi
0000000000560bbc	ldr	d8, [x19, #0x70]
0000000000560bc0	add	x0, sp, #0x208
0000000000560bc4	mov	w1, #-0x1
0000000000560bc8	bl	__ZN5ccSetC1Ei
0000000000560bcc	str	wzr, [sp, #0xc]
0000000000560bd0	add	x8, sp, #0x310
0000000000560bd4	add	x21, x8, #0x90
0000000000560bd8	add	x8, x19, #0x300
0000000000560bdc	str	x8, [sp, #0x28]
0000000000560be0	add	x0, sp, #0x310
0000000000560be4	mov	w1, #0x20
0000000000560be8	mov	w2, #0x10
0000000000560bec	mov	w3, #0x0
0000000000560bf0	mov	x4, #0x0
0000000000560bf4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000560bf8	mov	x24, x0
0000000000560bfc	add	x0, sp, #0x310
0000000000560c00	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000560c04	mov	x26, x0
0000000000560c08	mov	x0, x24
0000000000560c0c	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000560c10	ldr	w20, [x0, #0x48]
0000000000560c14	cmp	w20, #0x1
0000000000560c18	str	w20, [sp, #0x40]
0000000000560c1c	b.eq	0x5616ec
0000000000560c20	add	x0, sp, #0x1b0
0000000000560c24	mov	x1, x20
0000000000560c28	bl	__ZN5ccSetC1Ei
0000000000560c2c	add	x0, sp, #0x158
0000000000560c30	mov	x1, x20
0000000000560c34	bl	__ZN5ccSetC1Ei
0000000000560c38	mov	x8, x20
0000000000560c3c	mov	w20, #-0x1
0000000000560c40	cmp	w8, #0x1
0000000000560c44	b.lt	0x560cc4
0000000000560c48	mov	w23, #0x0
0000000000560c4c	mov	x0, x24
0000000000560c50	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000560c54	add	x0, x0, #0x18
0000000000560c58	mov	x1, x23
0000000000560c5c	bl	__ZNK10ccSetArrayixEi
0000000000560c60	mov	x1, x0
0000000000560c64	add	x0, sp, #0x310
0000000000560c68	bl	__ZL11TotalChargeRK10ccMoleculeRK5ccSet
0000000000560c6c	cmp	w0, #0x0
0000000000560c70	b.le	0x560c88
0000000000560c74	add	x0, sp, #0x1b0
0000000000560c78	mov	x1, x23
0000000000560c7c	mov	w2, #0x1
0000000000560c80	bl	__ZN5ccSet6SetMemEib
0000000000560c84	b	0x560c8c
0000000000560c88	tbnz	w0, #0x1f, 0x560cbc
0000000000560c8c	ldr	x8, [sp, #0x3a0]
0000000000560c90	ldr	x9, [sp, #0x3a8]
0000000000560c94	ldr	w10, [sp, #0x200]
0000000000560c98	ldr	w11, [sp, #0x1a8]
0000000000560c9c	cmn	w11, #0x1
0000000000560ca0	ccmp	w10, w20, #0x4, ne
0000000000560ca4	ccmp	x8, x9, #0x0, ne
0000000000560ca8	add	w23, w23, #0x1
0000000000560cac	ldr	w10, [sp, #0x40]
0000000000560cb0	ccmp	w23, w10, #0x0, ne
0000000000560cb4	b.lt	0x560c4c
0000000000560cb8	b	0x560ccc
0000000000560cbc	add	x0, sp, #0x158
0000000000560cc0	b	0x560c78
0000000000560cc4	ldr	x8, [sp, #0x3a0]
0000000000560cc8	ldr	x9, [sp, #0x3a8]
0000000000560ccc	cmp	x8, x9
0000000000560cd0	b.eq	0x560d40
0000000000560cd4	add	x0, sp, #0x1b0
0000000000560cd8	mov	w1, #-0x1
0000000000560cdc	bl	__ZNK5ccSet7NextMemEi
0000000000560ce0	mov	x23, x0
0000000000560ce4	cmn	w23, #0x1
0000000000560ce8	b.eq	0x5610b4
0000000000560cec	add	x0, sp, #0x158
0000000000560cf0	mov	w1, #-0x1
0000000000560cf4	bl	__ZNK5ccSet7NextMemEi
0000000000560cf8	mov	x25, x0
0000000000560cfc	cmn	w25, #0x1
0000000000560d00	b.eq	0x560d2c
0000000000560d04	mov	x0, x21
0000000000560d08	mov	x1, x23
0000000000560d0c	mov	x2, x25
0000000000560d10	bl	__ZL22FragsAreInSamePropertyRK10ccMoleculeRNSt3__16vectorIP18ccMoleculePropertyNS2_9allocatorIS5_EEEEii
0000000000560d14	tbnz	w0, #0x0, 0x560d60
0000000000560d18	add	x0, sp, #0x158
0000000000560d1c	mov	x1, x25
0000000000560d20	bl	__ZNK5ccSet7NextMemEi
0000000000560d24	mov	x25, x0
0000000000560d28	b	0x560cfc
0000000000560d2c	add	x0, sp, #0x1b0
0000000000560d30	mov	x1, x23
0000000000560d34	bl	__ZNK5ccSet7NextMemEi
0000000000560d38	mov	x23, x0
0000000000560d3c	b	0x560ce4
0000000000560d40	add	x0, sp, #0x1b0
0000000000560d44	mov	w1, #-0x1
0000000000560d48	bl	__ZNK5ccSet7NextMemEi
0000000000560d4c	mov	x23, x0
0000000000560d50	add	x0, sp, #0x158
0000000000560d54	mov	w1, #-0x1
0000000000560d58	bl	__ZNK5ccSet7NextMemEi
0000000000560d5c	mov	x25, x0
0000000000560d60	mov	w20, #0x0
0000000000560d64	tbnz	w23, #0x1f, 0x5616d8
0000000000560d68	tbnz	w25, #0x1f, 0x5616d8
0000000000560d6c	mov	x0, x24
0000000000560d70	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000560d74	add	x0, x0, #0x18
0000000000560d78	mov	x1, x23
0000000000560d7c	bl	__ZNK10ccSetArrayixEi
0000000000560d80	mov	x28, x0
0000000000560d84	mov	x0, x24
0000000000560d88	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000560d8c	add	x0, x0, #0x18
0000000000560d90	mov	x1, x25
0000000000560d94	bl	__ZNK10ccSetArrayixEi
0000000000560d98	mov	x22, x0
0000000000560d9c	mov	x0, x28
0000000000560da0	mov	w1, #-0x1
0000000000560da4	bl	__ZNK5ccSet7NextMemEi
0000000000560da8	mov	x27, x0
0000000000560dac	add	x20, x26, #0x38
0000000000560db0	mov	w25, #-0x1
0000000000560db4	cmn	w27, #0x1
0000000000560db8	b.eq	0x560eac
0000000000560dbc	ldr	x8, [sp, #0x3f0]
0000000000560dc0	ldr	x8, [x8, w27, sxtw #3]
0000000000560dc4	ldr	w23, [x8, #0x30]
0000000000560dc8	sub	w8, w23, #0x1
0000000000560dcc	cmp	w8, #0xffc
0000000000560dd0	b.hi	0x560e44
0000000000560dd4	mov	x0, x20
0000000000560dd8	mov	x1, x27
0000000000560ddc	bl	__ZNK10ccSetArrayixEi
0000000000560de0	mov	x2, x0
0000000000560de4	add	x0, sp, #0x310
0000000000560de8	mov	x1, x27
0000000000560dec	bl	__ZL19TotalOpposingChargeRK10ccMoleculeiRK5ccSet
0000000000560df0	add	w8, w0, w23
0000000000560df4	cmp	w8, #0x1
0000000000560df8	b.lt	0x560e38
0000000000560dfc	mov	x23, x27
0000000000560e00	cmn	w25, #0x1
0000000000560e04	b.eq	0x560e94
0000000000560e08	ldr	x0, [x19, #0x28]
0000000000560e0c	ldr	x8, [x0]
0000000000560e10	ldr	x8, [x8, #0x198]
0000000000560e14	mov	x1, x25
0000000000560e18	blr	x8
0000000000560e1c	ldr	d9, [x0, #0x18]
0000000000560e20	ldr	x0, [x19, #0x28]
0000000000560e24	ldr	x8, [x0]
0000000000560e28	ldr	x8, [x8, #0x198]
0000000000560e2c	mov	x1, x27
0000000000560e30	blr	x8
0000000000560e34	b	0x560e80
0000000000560e38	cmp	w23, #0x2
0000000000560e3c	ccmp	w8, #0x0, #0x4, hs
0000000000560e40	b.ne	0x560e4c
0000000000560e44	mov	x23, x25
; ... (truncated 1036 instructions)
```

### `SDG::AssignAtomPriorities()`

- **符号原名**：`__ZN3SDG20AssignAtomPrioritiesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1080 行

```asm
0000000000548f90	stp	x28, x27, [sp, #-0x60]!
0000000000548f94	stp	x26, x25, [sp, #0x10]
0000000000548f98	stp	x24, x23, [sp, #0x20]
0000000000548f9c	stp	x22, x21, [sp, #0x30]
0000000000548fa0	stp	x20, x19, [sp, #0x40]
0000000000548fa4	stp	x29, x30, [sp, #0x50]
0000000000548fa8	add	x29, sp, #0x50
0000000000548fac	sub	sp, sp, #0x270
0000000000548fb0	mov	x20, x0
0000000000548fb4	ldrsw	x1, [x0, #0x18]
0000000000548fb8	sub	x0, x29, #0x70
0000000000548fbc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
0000000000548fc0	ldrsw	x1, [x20, #0x18]
0000000000548fc4	sub	x0, x29, #0x88
0000000000548fc8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
0000000000548fcc	ldp	x8, x9, [x29, #-0x70]
0000000000548fd0	cmp	x8, x9
0000000000548fd4	csel	x19, xzr, x8, eq
0000000000548fd8	add	x21, x20, #0x7d8
0000000000548fdc	mov	x0, x21
0000000000548fe0	mov	w1, #-0x1
0000000000548fe4	bl	__ZNK5ccSet7NextMemEi
0000000000548fe8	mov	x1, x0
0000000000548fec	mov	w22, #0x38
0000000000548ff0	mov	w23, #0x7
0000000000548ff4	cmn	w1, #0x1
0000000000548ff8	b.eq	0x549028
0000000000548ffc	ldr	x8, [x20, #0x30]
0000000000549000	ldr	x8, [x8, #0x38]
0000000000549004	smull	x9, w1, w22
0000000000549008	ldr	w8, [x8, x9]
000000000054900c	cmp	w8, #0x7
0000000000549010	csel	w8, w8, w23, lt
0000000000549014	str	w8, [x19, w1, sxtw #2]
0000000000549018	mov	x0, x21
000000000054901c	bl	__ZNK5ccSet7NextMemEi
0000000000549020	mov	x1, x0
0000000000549024	b	0x548ff4
0000000000549028	mov	w22, #0x1
000000000054902c	mov	w23, #0x38
0000000000549030	ldp	x8, x9, [x29, #-0x88]
0000000000549034	cmp	x8, x9
0000000000549038	csel	x8, xzr, x8, eq
000000000054903c	ldp	x9, x10, [x29, #-0x70]
0000000000549040	cmp	x9, x10
0000000000549044	csel	x9, xzr, x9, eq
0000000000549048	cmp	x19, x8
000000000054904c	csel	x24, x9, x8, eq
0000000000549050	mov	x0, x21
0000000000549054	mov	w1, #-0x1
0000000000549058	bl	__ZNK5ccSet7NextMemEi
000000000054905c	mov	x8, x0
0000000000549060	cmn	w8, #0x1
0000000000549064	b.eq	0x5490c0
0000000000549068	sxtw	x9, w8
000000000054906c	ldr	w10, [x19, w8, sxtw #2]
0000000000549070	add	w10, w10, w10, lsl #1
0000000000549074	ldr	x11, [x20, #0x30]
0000000000549078	ldr	x12, [x11, #0x38]
000000000054907c	smull	x11, w8, w23
0000000000549080	ldr	w11, [x12, x11]
0000000000549084	cmp	w11, #0x1
0000000000549088	b.lt	0x5490a8
000000000054908c	smaddl	x12, w9, w23, x12
0000000000549090	ldr	x12, [x12, #0x28]
0000000000549094	ldrsw	x13, [x12], #0x4
0000000000549098	ldr	w13, [x19, x13, lsl #2]
000000000054909c	add	w10, w13, w10
00000000005490a0	subs	x11, x11, #0x1
00000000005490a4	b.ne	0x549094
00000000005490a8	str	w10, [x24, x9, lsl #2]
00000000005490ac	mov	x0, x21
00000000005490b0	mov	x1, x8
00000000005490b4	bl	__ZNK5ccSet7NextMemEi
00000000005490b8	mov	x8, x0
00000000005490bc	b	0x549060
00000000005490c0	add	w22, w22, #0x1
00000000005490c4	mov	x19, x24
00000000005490c8	cmp	w22, #0x6
00000000005490cc	b.ne	0x549030
00000000005490d0	add	x26, x20, #0x518
00000000005490d4	ldrsw	x1, [x20, #0x18]
00000000005490d8	mov	x0, x26
00000000005490dc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000005490e0	add	x19, x20, #0x500
00000000005490e4	mov	x0, x21
00000000005490e8	mov	x1, x19
00000000005490ec	bl	__Z13ccSetToVectorIiEvRK5ccSetRNSt3__16vectorIT_NS3_9allocatorIS5_EEEE
00000000005490f0	add	x25, x20, #0x8e8
00000000005490f4	add	x23, x20, #0x9a0
00000000005490f8	sub	x8, x29, #0xe0
00000000005490fc	mov	x0, x25
0000000000549100	mov	x1, x23
0000000000549104	bl	__ZNK5ccSetanERKS_
0000000000549108	ldr	x0, [x20, #0x778]
000000000054910c	bl	__ZN11sdgChainMgr12LongestChainEv
0000000000549110	mov	x24, x0
0000000000549114	cmn	w0, #0x1
0000000000549118	b.eq	0x5497f4
000000000054911c	ldr	w1, [x20, #0x888]
0000000000549120	ldur	w8, [x29, #-0x90]
0000000000549124	cmn	w1, #0x1
0000000000549128	b.eq	0x549154
000000000054912c	cmn	w8, #0x1
0000000000549130	b.eq	0x549154
0000000000549134	mov	x28, x23
0000000000549138	mov	x23, x26
000000000054913c	ldr	w8, [x20, #0x11d0]
0000000000549140	cmn	w8, #0x1
0000000000549144	b.eq	0x54945c
0000000000549148	ldur	w8, [x29, #-0x90]
000000000054914c	mov	x26, x23
0000000000549150	mov	x23, x28
0000000000549154	cmn	w8, #0x1
0000000000549158	b.ne	0x549bcc
000000000054915c	ldr	x0, [x20, #0x778]
0000000000549160	adrp	x1, 1196 ; 0x9f5000
0000000000549164	add	x1, x1, #0xca0
0000000000549168	tbnz	w24, #0x1f, 0x5491a0
000000000054916c	ldp	x9, x8, [x0, #0x58]
0000000000549170	sub	x8, x8, x9
0000000000549174	asr	x8, x8, #3
0000000000549178	mov	x10, #0x7bdf
000000000054917c	movk	x10, #0xbdef, lsl #16
0000000000549180	movk	x10, #0xdef7, lsl #32
0000000000549184	movk	x10, #0xef7b, lsl #48
0000000000549188	mul	x8, x8, x10
000000000054918c	mov	w10, #0xf8
0000000000549190	umaddl	x9, w24, w10, x9
0000000000549194	add	x9, x9, #0x58
0000000000549198	cmp	x8, w24, uxtw
000000000054919c	csel	x1, x9, x1, hi
00000000005491a0	add	x8, sp, #0xd8
00000000005491a4	bl	__ZNK5ccSetanERKS_
00000000005491a8	ldr	x8, [x20, #0x48]
00000000005491ac	add	x1, x8, #0x2e8
00000000005491b0	add	x8, sp, #0x130
00000000005491b4	add	x0, sp, #0xd8
00000000005491b8	bl	__ZNK5ccSetmiERKS_
00000000005491bc	add	x8, sp, #0x188
00000000005491c0	add	x0, sp, #0x130
00000000005491c4	mov	x1, x23
00000000005491c8	bl	__ZNK5ccSetanERKS_
00000000005491cc	sub	x0, x29, #0xe0
00000000005491d0	add	x1, sp, #0x188
00000000005491d4	bl	__ZN5ccSetaSERKS_
00000000005491d8	add	x0, sp, #0x188
00000000005491dc	bl	__ZN5ccSetD1Ev
00000000005491e0	add	x0, sp, #0x130
00000000005491e4	bl	__ZN5ccSetD1Ev
00000000005491e8	add	x0, sp, #0xd8
00000000005491ec	bl	__ZN5ccSetD1Ev
00000000005491f0	ldur	w8, [x29, #-0x90]
00000000005491f4	cmn	w8, #0x1
00000000005491f8	b.ne	0x5492d8
00000000005491fc	ldr	x0, [x20, #0x778]
0000000000549200	adrp	x1, 1196 ; 0x9f5000
0000000000549204	add	x1, x1, #0xca0
0000000000549208	tbnz	w24, #0x1f, 0x549240
000000000054920c	ldp	x9, x8, [x0, #0x58]
0000000000549210	sub	x8, x8, x9
0000000000549214	asr	x8, x8, #3
0000000000549218	mov	x10, #0x7bdf
000000000054921c	movk	x10, #0xbdef, lsl #16
0000000000549220	movk	x10, #0xdef7, lsl #32
0000000000549224	movk	x10, #0xef7b, lsl #48
0000000000549228	mul	x8, x8, x10
000000000054922c	mov	w10, #0xf8
0000000000549230	umaddl	x9, w24, w10, x9
0000000000549234	add	x9, x9, #0x58
0000000000549238	cmp	x8, w24, uxtw
000000000054923c	csel	x1, x9, x1, hi
0000000000549240	add	x8, sp, #0xd8
0000000000549244	bl	__ZNK5ccSetanERKS_
0000000000549248	ldr	x8, [x20, #0x48]
000000000054924c	add	x0, x8, #0x2e8
0000000000549250	add	x1, x8, #0x80
0000000000549254	add	x8, sp, #0x80
0000000000549258	bl	__ZNK5ccSetanERKS_
000000000054925c	add	x8, sp, #0x130
0000000000549260	add	x0, sp, #0xd8
0000000000549264	add	x1, sp, #0x80
0000000000549268	bl	__ZNK5ccSetmiERKS_
000000000054926c	add	x8, sp, #0x188
0000000000549270	add	x0, sp, #0x130
0000000000549274	mov	x1, x23
0000000000549278	bl	__ZNK5ccSetanERKS_
000000000054927c	sub	x0, x29, #0xe0
0000000000549280	add	x1, sp, #0x188
0000000000549284	bl	__ZN5ccSetaSERKS_
0000000000549288	add	x0, sp, #0x188
000000000054928c	bl	__ZN5ccSetD1Ev
0000000000549290	add	x0, sp, #0x130
0000000000549294	bl	__ZN5ccSetD1Ev
0000000000549298	add	x0, sp, #0x80
000000000054929c	bl	__ZN5ccSetD1Ev
00000000005492a0	add	x0, sp, #0xd8
00000000005492a4	bl	__ZN5ccSetD1Ev
00000000005492a8	ldur	w0, [x29, #-0x8c]
00000000005492ac	tbz	w0, #0x1f, 0x5492bc
00000000005492b0	sub	x0, x29, #0xe0
00000000005492b4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005492b8	stur	w0, [x29, #-0x8c]
00000000005492bc	cmp	w0, #0x1
00000000005492c0	b.ne	0x5492cc
00000000005492c4	sub	x0, x29, #0xe0
00000000005492c8	bl	__ZN5ccSet5clearEv
00000000005492cc	ldur	w8, [x29, #-0x90]
00000000005492d0	cmn	w8, #0x1
00000000005492d4	b.eq	0x5495d8
00000000005492d8	add	x0, sp, #0x188
00000000005492dc	mov	w1, #-0x1
00000000005492e0	bl	__ZN5ccSetC1Ei
00000000005492e4	sub	x0, x29, #0xe0
00000000005492e8	mov	w1, #-0x1
00000000005492ec	bl	__ZNK5ccSet7NextMemEi
00000000005492f0	mov	x25, x0
00000000005492f4	mov	w22, #0x38
00000000005492f8	cmn	w25, #0x1
00000000005492fc	b.eq	0x549378
0000000000549300	mov	x0, x20
0000000000549304	mov	x1, x25
0000000000549308	bl	__ZN3SDG13GetChainAngleEi
000000000054930c	ldr	d1, [x20, #0x770]
0000000000549310	fcmp	d0, d1
0000000000549314	b.eq	0x54932c
0000000000549318	add	x0, sp, #0x188
000000000054931c	mov	x1, x25
0000000000549320	mov	w2, #0x1
0000000000549324	bl	__ZN5ccSet6SetMemEib
0000000000549328	b	0x549364
000000000054932c	ldr	x8, [x20, #0x30]
0000000000549330	ldr	x8, [x8, #0x38]
0000000000549334	smull	x9, w25, w22
0000000000549338	ldr	w9, [x8, x9]
000000000054933c	cmp	w9, #0x1
0000000000549340	b.ne	0x549364
0000000000549344	sxtw	x9, w25
0000000000549348	smaddl	x9, w9, w22, x8
000000000054934c	ldr	x9, [x9, #0x28]
0000000000549350	ldrsw	x9, [x9]
0000000000549354	smull	x9, w9, w22
0000000000549358	ldr	w8, [x8, x9]
000000000054935c	cmp	w8, #0x3
0000000000549360	b.gt	0x549318
0000000000549364	sub	x0, x29, #0xe0
0000000000549368	mov	x1, x25
000000000054936c	bl	__ZNK5ccSet7NextMemEi
0000000000549370	mov	x25, x0
0000000000549374	b	0x5492f8
; ... (truncated 830 instructions)
```

### `SDG::CheckIncomingStereochemistry()`

- **符号原名**：`__ZN3SDG28CheckIncomingStereochemistryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1003 行

```asm
00000000001f75d4	stp	d9, d8, [sp, #-0x70]!
00000000001f75d8	stp	x28, x27, [sp, #0x10]
00000000001f75dc	stp	x26, x25, [sp, #0x20]
00000000001f75e0	stp	x24, x23, [sp, #0x30]
00000000001f75e4	stp	x22, x21, [sp, #0x40]
00000000001f75e8	stp	x20, x19, [sp, #0x50]
00000000001f75ec	stp	x29, x30, [sp, #0x60]
00000000001f75f0	add	x29, sp, #0x60
00000000001f75f4	sub	sp, sp, #0x260
00000000001f75f8	mov	x19, x0
00000000001f75fc	add	x22, x0, #0x3c8
00000000001f7600	ldrsw	x1, [x0, #0x18]
00000000001f7604	stur	wzr, [x29, #-0xc8]
00000000001f7608	sub	x2, x29, #0xc8
00000000001f760c	mov	x0, x22
00000000001f7610	bl	__ZNSt3__16vectorI14ccStereoCodeNGNS_9allocatorIS1_EEE6resizeEmRKS1_
00000000001f7614	add	x20, x19, #0x3e0
00000000001f7618	ldrsw	x1, [x19, #0x1c]
00000000001f761c	stur	wzr, [x29, #-0xc8]
00000000001f7620	sub	x2, x29, #0xc8
00000000001f7624	mov	x0, x20
00000000001f7628	bl	__ZNSt3__16vectorI14ccStereoCodeNGNS_9allocatorIS1_EEE6resizeEmRKS1_
00000000001f762c	add	x21, x19, #0x4a8
00000000001f7630	ldr	w1, [x19, #0x18]
00000000001f7634	mov	x0, x21
00000000001f7638	bl	__ZN5ccSet14EmptyAndResizeEi
00000000001f763c	ldr	w8, [x19, #0x18]
00000000001f7640	cmp	w8, #0x1
00000000001f7644	b.lt	0x1f76a0
00000000001f7648	mov	x23, #0x0
00000000001f764c	ldr	x0, [x19, #0x28]
00000000001f7650	ldr	x8, [x0]
00000000001f7654	ldr	x8, [x8, #0x190]
00000000001f7658	mov	x1, x23
00000000001f765c	blr	x8
00000000001f7660	ldr	w8, [x0, #0x48]
00000000001f7664	ubfx	w9, w8, #11, #3
00000000001f7668	cbz	w9, 0x1f7690
00000000001f766c	cmp	w9, #0x3
00000000001f7670	b.hi	0x1f7680
00000000001f7674	ldr	x8, [x22]
00000000001f7678	str	w9, [x8, x23, lsl #2]
00000000001f767c	b	0x1f7690
00000000001f7680	ldrb	w9, [x19, #0x6b]
00000000001f7684	tbnz	w9, #0x4, 0x1f7690
00000000001f7688	and	w8, w8, #0xffffc7ff
00000000001f768c	str	w8, [x0, #0x48]
00000000001f7690	add	x23, x23, #0x1
00000000001f7694	ldrsw	x8, [x19, #0x18]
00000000001f7698	cmp	x23, x8
00000000001f769c	b.lt	0x1f764c
00000000001f76a0	ldr	w8, [x19, #0x1c]
00000000001f76a4	cmp	w8, #0x1
00000000001f76a8	b.lt	0x1f7728
00000000001f76ac	mov	x22, #0x0
00000000001f76b0	ldr	x0, [x19, #0x28]
00000000001f76b4	ldr	x8, [x0]
00000000001f76b8	ldr	x8, [x8, #0x1a0]
00000000001f76bc	mov	x1, x22
00000000001f76c0	blr	x8
00000000001f76c4	ldr	x8, [x19, #0x60]
00000000001f76c8	ldp	x8, x9, [x8, #0x198]
00000000001f76cc	sub	x9, x9, x8
00000000001f76d0	cmp	x22, x9, asr #2
00000000001f76d4	b.hs	0x1f76e0
00000000001f76d8	ldr	w8, [x8, x22, lsl #2]
00000000001f76dc	b	0x1f76e4
00000000001f76e0	mov	w8, #0x4
00000000001f76e4	ldr	w9, [x0, #0x28]
00000000001f76e8	ubfx	w10, w9, #12, #3
00000000001f76ec	cbz	w10, 0x1f7718
00000000001f76f0	cmp	w10, #0x3
00000000001f76f4	ccmp	w8, #0x1, #0x8, ls
00000000001f76f8	b.ge	0x1f7710
00000000001f76fc	ldrb	w8, [x19, #0x6b]
00000000001f7700	tbnz	w8, #0x4, 0x1f7718
00000000001f7704	and	w8, w9, #0xffff8fff
00000000001f7708	str	w8, [x0, #0x28]
00000000001f770c	b	0x1f7718
00000000001f7710	ldr	x8, [x20]
00000000001f7714	str	w10, [x8, x22, lsl #2]
00000000001f7718	add	x22, x22, #0x1
00000000001f771c	ldrsw	x8, [x19, #0x1c]
00000000001f7720	cmp	x22, x8
00000000001f7724	b.lt	0x1f76b0
00000000001f7728	str	x21, [sp, #0x30]
00000000001f772c	ldrb	w8, [x19, #0x68]
00000000001f7730	tbz	w8, #0x0, 0x1f7ba4
00000000001f7734	add	x22, x19, #0x150
00000000001f7738	mov	x0, x22
00000000001f773c	mov	w1, #-0x1
00000000001f7740	bl	__ZNK5ccSet7NextMemEi
00000000001f7744	cmn	w0, #0x1
00000000001f7748	b.eq	0x1f7ba4
00000000001f774c	mov	x23, x0
00000000001f7750	mov	w8, #0x11e0
00000000001f7754	add	x8, x19, x8
00000000001f7758	str	x8, [sp, #0x28]
00000000001f775c	add	x9, x19, #0x6c0
00000000001f7760	add	x8, x19, #0x450
00000000001f7764	stp	x8, x9, [sp, #0x18]
00000000001f7768	ldr	x0, [x19, #0x28]
00000000001f776c	ldr	x8, [x0]
00000000001f7770	ldr	x8, [x8, #0x1a0]
00000000001f7774	mov	x1, x23
00000000001f7778	blr	x8
00000000001f777c	mov	x28, x0
00000000001f7780	tbnz	w23, #0x1f, 0x1f77ac
00000000001f7784	ldr	x9, [x19, #0x60]
00000000001f7788	mov	w8, w23
00000000001f778c	ldp	x9, x10, [x9, #0x198]
00000000001f7790	sub	x10, x10, x9
00000000001f7794	cmp	x8, x10, asr #2
00000000001f7798	b.hs	0x1f77ac
00000000001f779c	ldr	w8, [x9, x8, lsl #2]
00000000001f77a0	cmp	w8, #0x1
00000000001f77a4	b.ge	0x1f77b0
00000000001f77a8	b	0x1f7b18
00000000001f77ac	mov	w8, #0x4
00000000001f77b0	ldr	x9, [x20]
00000000001f77b4	ldr	w9, [x9, w23, sxtw #2]
00000000001f77b8	cmp	w9, #0x3
00000000001f77bc	b.ne	0x1f7b18
00000000001f77c0	cmp	w8, #0x3
00000000001f77c4	b.eq	0x1f77d0
00000000001f77c8	ldr	w8, [x19, #0x68]
00000000001f77cc	tbz	w8, #0x1, 0x1f7b18
00000000001f77d0	ldr	x8, [x19, #0x58]
00000000001f77d4	add	x0, x8, #0x4c0
00000000001f77d8	mov	x1, x23
00000000001f77dc	bl	__ZNK5ccSet5IsMemEi
00000000001f77e0	ldr	w8, [x19, #0x68]
00000000001f77e4	tbz	w0, #0x0, 0x1f78bc
00000000001f77e8	tst	w8, #0x6000000
00000000001f77ec	b.eq	0x1f7b18
00000000001f77f0	ldr	x0, [x19, #0x58]
00000000001f77f4	sub	x8, x29, #0xc8
00000000001f77f8	mov	x1, x23
00000000001f77fc	mov	w2, #0x1
00000000001f7800	bl	__ZNK10ccRingInfo13GetBondsRingsEiNS_8RingTypeE
00000000001f7804	sub	x0, x29, #0xc8
00000000001f7808	mov	w1, #-0x1
00000000001f780c	bl	__ZNK5ccSet7NextMemEi
00000000001f7810	mov	x25, x0
00000000001f7814	ldr	x0, [x19, #0x58]
00000000001f7818	ldr	x8, [x0, #0x420]
00000000001f781c	ldr	x21, [x8, w25, sxtw #3]
00000000001f7820	ldr	w26, [x21, #0x54]
00000000001f7824	tbz	w26, #0x1f, 0x1f783c
00000000001f7828	mov	x0, x21
00000000001f782c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001f7830	mov	x26, x0
00000000001f7834	str	w0, [x21, #0x54]
00000000001f7838	ldr	x0, [x19, #0x58]
00000000001f783c	sub	x1, x29, #0xc8
00000000001f7840	bl	__ZNK10ccRingInfo11LargestRingERK5ccSet
00000000001f7844	mov	x27, x0
00000000001f7848	ldr	x8, [x19, #0x58]
00000000001f784c	ldr	x8, [x8, #0x420]
00000000001f7850	ldr	x21, [x8, w0, sxtw #3]
00000000001f7854	ldr	w24, [x21, #0x54]
00000000001f7858	tbz	w24, #0x1f, 0x1f786c
00000000001f785c	mov	x0, x21
00000000001f7860	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001f7864	mov	x24, x0
00000000001f7868	str	w0, [x21, #0x54]
00000000001f786c	ldr	x8, [sp, #0x28]
00000000001f7870	ldrb	w8, [x8]
00000000001f7874	cmp	w8, #0x0
00000000001f7878	mov	w8, #0x869f
00000000001f787c	movk	w8, #0x1, lsl #16
00000000001f7880	mov	w9, #0x8
00000000001f7884	csel	w8, w9, w8, eq
00000000001f7888	cmp	w24, w8
00000000001f788c	b.ge	0x1f7898
00000000001f7890	ldrb	w8, [x19, #0x6b]
00000000001f7894	tbnz	w8, #0x1, 0x1f7ad0
00000000001f7898	cmp	w26, #0x8
00000000001f789c	b.lt	0x1f7b10
00000000001f78a0	ldrb	w8, [x19, #0x6b]
00000000001f78a4	tbz	w8, #0x2, 0x1f7b10
00000000001f78a8	ldr	x0, [sp, #0x18]
00000000001f78ac	mov	x1, x23
00000000001f78b0	mov	w2, #0x1
00000000001f78b4	bl	__ZN5ccSet6SetMemEib
00000000001f78b8	b	0x1f7b10
00000000001f78bc	mov	w9, #0x9000000
00000000001f78c0	tst	w8, w9
00000000001f78c4	mov	w25, #0x3
00000000001f78c8	csel	w27, w25, wzr, eq
00000000001f78cc	tbz	w8, #0x1b, 0x1f7904
00000000001f78d0	ldr	x8, [x19, #0x38]
00000000001f78d4	add	x0, x8, #0xa8
00000000001f78d8	mov	x1, x23
00000000001f78dc	bl	__ZNK10ccSetArrayixEi
00000000001f78e0	mov	x21, x0
00000000001f78e4	ldr	w0, [x0, #0x54]
00000000001f78e8	tbz	w0, #0x1f, 0x1f78f8
00000000001f78ec	mov	x0, x21
00000000001f78f0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001f78f4	str	w0, [x21, #0x54]
00000000001f78f8	cmp	w0, #0x2
00000000001f78fc	mov	w8, #0x2
00000000001f7900	cinc	w25, w8, ne
00000000001f7904	sxtw	x26, w23
00000000001f7908	ldr	x8, [x20]
00000000001f790c	ldr	w9, [x8, x26, lsl #2]
00000000001f7910	cmp	w9, w25
00000000001f7914	b.ne	0x1f7924
00000000001f7918	ldr	w9, [x28, #0x20]
00000000001f791c	cmp	w9, w27
00000000001f7920	b.eq	0x1f7b18
00000000001f7924	adrp	x9, 2046 ; 0x9f5000
00000000001f7928	add	x9, x9, #0x4c4
00000000001f792c	ldrh	w9, [x9]
00000000001f7930	mov	w10, #0x401
00000000001f7934	tst	w9, w10
00000000001f7938	b.eq	0x1f7aa0
00000000001f793c	adrp	x0, 2046 ; 0x9f5000
00000000001f7940	add	x0, x0, #0x968
00000000001f7944	adrp	x1, 1829 ; 0x91c000
00000000001f7948	add	x1, x1, #0xe20 ; literal pool for: "Modifying bond "
00000000001f794c	bl	__ZN8ccOutputlsEPKc
00000000001f7950	mov	x1, x23
00000000001f7954	bl	__ZN8ccOutputlsEi
00000000001f7958	adrp	x1, 1829 ; 0x91c000
00000000001f795c	add	x1, x1, #0xe30 ; literal pool for: "'s stereo from "
00000000001f7960	bl	__ZN8ccOutputlsEPKc
00000000001f7964	mov	x21, x0
00000000001f7968	ldr	x8, [x20]
00000000001f796c	ldr	w0, [x8, x26, lsl #2]
00000000001f7970	bl	__Z16ccStereoNgString14ccStereoCodeNG
00000000001f7974	mov	x1, x0
00000000001f7978	mov	x0, x21
00000000001f797c	bl	__ZN8ccOutputlsEPKc
00000000001f7980	adrp	x24, 1829 ; 0x91c000
00000000001f7984	add	x24, x24, #0xe40 ; literal pool for: " to "
00000000001f7988	mov	x1, x24
00000000001f798c	bl	__ZN8ccOutputlsEPKc
00000000001f7990	mov	x21, x0
00000000001f7994	mov	x0, x25
00000000001f7998	bl	__Z16ccStereoNgString14ccStereoCodeNG
00000000001f799c	mov	x1, x0
00000000001f79a0	mov	x0, x21
00000000001f79a4	bl	__ZN8ccOutputlsEPKc
00000000001f79a8	adrp	x1, 1829 ; 0x91c000
00000000001f79ac	add	x1, x1, #0xe45 ; literal pool for: ", gstereo from "
00000000001f79b0	bl	__ZN8ccOutputlsEPKc
00000000001f79b4	mov	x21, x0
00000000001f79b8	ldr	w0, [x28, #0x20]
; ... (truncated 753 instructions)
```

### `SDG::SDG(ccMolecule&, int, ccSet const*, ccSet const*, double, csTimeout_Base*)`

- **符号原名**：`__ZN3SDGC2ER10ccMoleculeiPK5ccSetS4_dP14csTimeout_Base`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：983 行

```asm
000000000014f544	stp	d9, d8, [sp, #-0x70]!
000000000014f548	stp	x28, x27, [sp, #0x10]
000000000014f54c	stp	x26, x25, [sp, #0x20]
000000000014f550	stp	x24, x23, [sp, #0x30]
000000000014f554	stp	x22, x21, [sp, #0x40]
000000000014f558	stp	x20, x19, [sp, #0x50]
000000000014f55c	stp	x29, x30, [sp, #0x60]
000000000014f560	add	x29, sp, #0x60
000000000014f564	sub	sp, sp, #0x1b0
000000000014f568	mov	x20, x5
000000000014f56c	fmov	d8, d0
000000000014f570	mov	x23, x4
000000000014f574	mov	x24, x3
000000000014f578	mov	x21, x2
000000000014f57c	mov	x28, x1
000000000014f580	mov	x19, x0
000000000014f584	bl	__ZN8ccObjectC2Ev
000000000014f588	adrp	x8, 2162 ; 0x9c1000
000000000014f58c	add	x8, x8, #0xe20
000000000014f590	str	x8, [x19]
000000000014f594	strb	wzr, [x19, #0x14]
000000000014f598	ldr	x8, [x28]
000000000014f59c	ldr	x8, [x8, #0x130]
000000000014f5a0	mov	x0, x28
000000000014f5a4	blr	x8
000000000014f5a8	str	w0, [x19, #0x18]
000000000014f5ac	ldr	x8, [x28]
000000000014f5b0	ldr	x8, [x8, #0x138]
000000000014f5b4	mov	x0, x28
000000000014f5b8	blr	x8
000000000014f5bc	str	w0, [x19, #0x1c]
000000000014f5c0	mov	x0, x28
000000000014f5c4	mov	w1, #0x0
000000000014f5c8	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000014f5cc	mov	x22, x0
000000000014f5d0	ldr	w0, [x0, #0x104]
000000000014f5d4	tbz	w0, #0x1f, 0x14f5e4
000000000014f5d8	add	x0, x22, #0xb0
000000000014f5dc	bl	__ZNK5ccSet14CountTotalBitsEv
000000000014f5e0	str	w0, [x22, #0x104]
000000000014f5e4	str	w0, [x19, #0x20]
000000000014f5e8	str	x28, [x19, #0x28]
000000000014f5ec	mov	x0, x28
000000000014f5f0	mov	w1, #0x20
000000000014f5f4	mov	w2, #0x10
000000000014f5f8	mov	w3, #0x0
000000000014f5fc	mov	x4, #0x0
000000000014f600	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000014f604	str	x0, [x19, #0x30]
000000000014f608	mov	x0, x28
000000000014f60c	mov	w1, #0x0
000000000014f610	bl	__ZNK10ccMolecule12GetAlphaInfoEb
000000000014f614	str	x0, [x19, #0x38]
000000000014f618	mov	x0, x28
000000000014f61c	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000014f620	str	x0, [x19, #0x40]
000000000014f624	mov	x0, x28
000000000014f628	bl	__ZNK10ccMolecule5GetPDEv
000000000014f62c	str	x0, [x19, #0x48]
000000000014f630	mov	x0, x28
000000000014f634	bl	__ZNK10ccMolecule18GetAromaticityInfoEv
000000000014f638	str	x0, [x19, #0x50]
000000000014f63c	mov	x0, x28
000000000014f640	mov	w1, #0x0
000000000014f644	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000014f648	str	x0, [x19, #0x58]
000000000014f64c	mov	x0, x28
000000000014f650	bl	__ZNK10ccMolecule9GetStereoEv
000000000014f654	str	x0, [x19, #0x60]
000000000014f658	str	w21, [x19, #0x68]
000000000014f65c	fabs	d0, d8
000000000014f660	stp	d0, d0, [x19, #0x70]
000000000014f664	sturh	wzr, [x19, #0x81]
000000000014f668	cbz	x20, 0x14f67c
000000000014f66c	adrp	x8, 2214 ; 0x9f5000
000000000014f670	ldrh	w8, [x8, #0x4c4]
000000000014f674	mov	x21, x20
000000000014f678	tbz	w8, #0x0, 0x14f6a4
000000000014f67c	mov	w0, #0x40
000000000014f680	bl	0x889298 ; symbol stub for: __Znwm
000000000014f684	mov	x21, x0
000000000014f688	adrp	x8, 2214 ; 0x9f5000
000000000014f68c	ldrh	w8, [x8, #0x4c4]
000000000014f690	tst	w8, #0x1
000000000014f694	mov	w8, #0x1388
000000000014f698	csel	w1, w8, wzr, eq
000000000014f69c	mov	w2, #0x1
000000000014f6a0	bl	__ZN9csTimeoutC2Eib
000000000014f6a4	cmp	x20, #0x0
000000000014f6a8	cset	w8, eq
000000000014f6ac	str	x21, [x19, #0x88]
000000000014f6b0	strb	w8, [x19, #0x90]
000000000014f6b4	mov	w0, #0x118
000000000014f6b8	bl	0x889298 ; symbol stub for: __Znwm
000000000014f6bc	mov	x20, x0
000000000014f6c0	mov	x1, x28
000000000014f6c4	bl	__ZN10ccMoleculeC1ERKS_
000000000014f6c8	str	x20, [x19, #0x98]
000000000014f6cc	add	x26, x19, #0xa0
000000000014f6d0	mov	x0, x26
000000000014f6d4	mov	w1, #-0x1
000000000014f6d8	bl	__ZN5ccSetC1Ei
000000000014f6dc	add	x21, x19, #0xf8
000000000014f6e0	mov	x0, x21
000000000014f6e4	mov	w1, #-0x1
000000000014f6e8	stur	x26, [x29, #-0xd8]
000000000014f6ec	bl	__ZN5ccSetC1Ei
000000000014f6f0	add	x22, x19, #0x150
000000000014f6f4	mov	x0, x22
000000000014f6f8	mov	w1, #-0x1
000000000014f6fc	bl	__ZN5ccSetC1Ei
000000000014f700	ldr	x8, [x28]
000000000014f704	ldr	x8, [x8, #0x130]
000000000014f708	mov	x0, x28
000000000014f70c	blr	x8
000000000014f710	mov	x1, x0
000000000014f714	add	x20, x19, #0x1a8
000000000014f718	mov	x0, x20
000000000014f71c	bl	__ZN5ccSetC1Ei
000000000014f720	str	xzr, [x19, #0x210]
000000000014f724	movi.2d	v0, #0000000000000000
000000000014f728	str	q0, [x19, #0x200]
000000000014f72c	ldr	x8, [x28]
000000000014f730	ldr	x8, [x8, #0x130]
000000000014f734	mov	x0, x28
000000000014f738	stur	x20, [x29, #-0xd0]
000000000014f73c	blr	x8
000000000014f740	mov	x20, x0
000000000014f744	mov	x0, x28
000000000014f748	mov	w1, #0x0
000000000014f74c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000014f750	mov	x25, x0
000000000014f754	ldr	w2, [x0, #0x104]
000000000014f758	tbz	w2, #0x1f, 0x14f76c
000000000014f75c	add	x0, x25, #0xb0
000000000014f760	bl	__ZNK5ccSet14CountTotalBitsEv
000000000014f764	mov	x2, x0
000000000014f768	str	w0, [x25, #0x104]
000000000014f76c	add	x27, x19, #0x218
000000000014f770	mov	x0, x27
000000000014f774	mov	x1, x20
000000000014f778	bl	__ZN10ccSetArrayC1Eii
000000000014f77c	mov	x0, x28
000000000014f780	mov	w1, #0x0
000000000014f784	stur	x27, [x29, #-0xe0]
000000000014f788	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000014f78c	mov	x20, x0
000000000014f790	ldr	w1, [x0, #0x104]
000000000014f794	tbz	w1, #0x1f, 0x14f7a8
000000000014f798	add	x0, x20, #0xb0
000000000014f79c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000014f7a0	mov	x1, x0
000000000014f7a4	str	w1, [x20, #0x104]
000000000014f7a8	add	x25, x19, #0x250
000000000014f7ac	mov	x0, x25
000000000014f7b0	bl	__ZN5ccSetC1Ei
000000000014f7b4	ldr	x8, [x28]
000000000014f7b8	ldr	x8, [x8, #0x130]
000000000014f7bc	mov	x0, x28
000000000014f7c0	stur	x25, [x29, #-0xe8]
000000000014f7c4	blr	x8
000000000014f7c8	mov	x1, x0
000000000014f7cc	add	x20, x19, #0x2a8
000000000014f7d0	mov	x0, x20
000000000014f7d4	bl	__ZN5ccSetC1Ei
000000000014f7d8	ldr	x8, [x28]
000000000014f7dc	ldr	x8, [x8, #0x130]
000000000014f7e0	mov	x0, x28
000000000014f7e4	stur	x20, [x29, #-0xf0]
000000000014f7e8	blr	x8
000000000014f7ec	mov	x1, x0
000000000014f7f0	add	x0, x19, #0x300
000000000014f7f4	stur	x0, [x29, #-0xf8]
000000000014f7f8	bl	__ZN5ccSetC1Ei
000000000014f7fc	add	x0, x19, #0x358
000000000014f800	stur	x0, [x29, #-0x100]
000000000014f804	mov	w1, #-0x1
000000000014f808	bl	__ZN5ccSetC1Ei
000000000014f80c	add	x0, x19, #0x3f8
000000000014f810	str	xzr, [x19, #0x3f0]
000000000014f814	movi.2d	v0, #0000000000000000
000000000014f818	stp	q0, q0, [x19, #0x3d0]
000000000014f81c	stp	q0, q0, [x19, #0x3b0]
000000000014f820	str	x0, [sp, #0x108]
000000000014f824	mov	w1, #-0x1
000000000014f828	bl	__ZN5ccSetC1Ei
000000000014f82c	add	x0, x19, #0x450
000000000014f830	str	x0, [sp, #0x100]
000000000014f834	mov	w1, #-0x1
000000000014f838	bl	__ZN5ccSetC1Ei
000000000014f83c	add	x0, x19, #0x4a8
000000000014f840	str	x0, [sp, #0xf8]
000000000014f844	mov	w1, #-0x1
000000000014f848	bl	__ZN5ccSetC1Ei
000000000014f84c	add	x0, x19, #0x548
000000000014f850	str	xzr, [x19, #0x540]
000000000014f854	movi.2d	v0, #0000000000000000
000000000014f858	str	q0, [x19, #0x530]
000000000014f85c	str	q0, [x19, #0x520]
000000000014f860	str	q0, [x19, #0x510]
000000000014f864	str	q0, [x19, #0x500]
000000000014f868	str	x0, [sp, #0xf0]
000000000014f86c	mov	w1, #-0x1
000000000014f870	bl	__ZN5ccSetC1Ei
000000000014f874	add	x0, x19, #0x5a0
000000000014f878	str	x0, [sp, #0xe8]
000000000014f87c	mov	w1, #-0x1
000000000014f880	bl	__ZN5ccSetC1Ei
000000000014f884	add	x0, x19, #0x5f8
000000000014f888	str	x0, [sp, #0xe0]
000000000014f88c	mov	w1, #-0x1
000000000014f890	bl	__ZN5ccSetC1Ei
000000000014f894	add	x0, x19, #0x650
000000000014f898	str	x0, [sp, #0xd8]
000000000014f89c	mov	w1, #-0x1
000000000014f8a0	bl	__ZN5ccSetC1Ei
000000000014f8a4	add	x8, x19, #0x6b0
000000000014f8a8	str	xzr, [x19, #0x6b8]
000000000014f8ac	str	xzr, [x19, #0x6b0]
000000000014f8b0	str	x8, [x19, #0x6a8]
000000000014f8b4	add	x0, x19, #0x6c0
000000000014f8b8	stp	x0, x8, [sp, #0xc8]
000000000014f8bc	mov	w1, #-0x1
000000000014f8c0	bl	__ZN5ccSetC1Ei
000000000014f8c4	add	x0, x19, #0x718
000000000014f8c8	str	x0, [sp, #0xc0]
000000000014f8cc	mov	w1, #-0x1
000000000014f8d0	bl	__ZN5ccSetC1Ei
000000000014f8d4	add	x0, x19, #0x7d8
000000000014f8d8	str	xzr, [x19, #0x7d0]
000000000014f8dc	movi.2d	v0, #0000000000000000
000000000014f8e0	str	q0, [x19, #0x7c0]
000000000014f8e4	str	q0, [x19, #0x7b0]
000000000014f8e8	str	q0, [x19, #0x7a0]
000000000014f8ec	str	q0, [x19, #0x790]
000000000014f8f0	str	q0, [x19, #0x780]
000000000014f8f4	str	q0, [x19, #0x770]
000000000014f8f8	str	x0, [sp, #0xb8]
000000000014f8fc	mov	w1, #-0x1
000000000014f900	bl	__ZN5ccSetC1Ei
000000000014f904	add	x0, x19, #0x830
000000000014f908	mov	w20, #-0x1
000000000014f90c	str	x0, [sp, #0xb0]
000000000014f910	mov	w1, #-0x1
000000000014f914	bl	__ZN5ccSetC1Ei
000000000014f918	str	w20, [x19, #0x888]
000000000014f91c	add	x0, x19, #0x890
000000000014f920	str	x0, [sp, #0xa8]
000000000014f924	mov	w1, #-0x1
000000000014f928	bl	__ZN5ccSetC1Ei
; ... (truncated 733 instructions)
```

### `SDG::DoRingAtom()`

- **符号原名**：`__ZN3SDG10DoRingAtomEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：983 行

```asm
00000000005b44a0	stp	d15, d14, [sp, #-0xa0]!
00000000005b44a4	stp	d13, d12, [sp, #0x10]
00000000005b44a8	stp	d11, d10, [sp, #0x20]
00000000005b44ac	stp	d9, d8, [sp, #0x30]
00000000005b44b0	stp	x28, x27, [sp, #0x40]
00000000005b44b4	stp	x26, x25, [sp, #0x50]
00000000005b44b8	stp	x24, x23, [sp, #0x60]
00000000005b44bc	stp	x22, x21, [sp, #0x70]
00000000005b44c0	stp	x20, x19, [sp, #0x80]
00000000005b44c4	stp	x29, x30, [sp, #0x90]
00000000005b44c8	add	x29, sp, #0x90
00000000005b44cc	sub	sp, sp, #0x3c0
00000000005b44d0	mov	x19, x0
00000000005b44d4	ldr	x0, [x0, #0x58]
00000000005b44d8	ldr	w1, [x19, #0xc0c]
00000000005b44dc	bl	__ZNK5ccSet5IsMemEi
00000000005b44e0	mov	x24, x0
00000000005b44e4	ldr	x8, [x19, #0x38]
00000000005b44e8	ldr	w1, [x19, #0xc0c]
00000000005b44ec	add	x0, x8, #0x38
00000000005b44f0	bl	__ZNK10ccSetArrayixEi
00000000005b44f4	mov	x22, x0
00000000005b44f8	ldr	x8, [x19, #0x38]
00000000005b44fc	ldr	w1, [x19, #0xc0c]
00000000005b4500	add	x0, x8, #0x70
00000000005b4504	bl	__ZNK10ccSetArrayixEi
00000000005b4508	mov	x21, x0
00000000005b450c	add	x23, x19, #0xbb0
00000000005b4510	sub	x8, x29, #0xf0
00000000005b4514	mov	x1, x23
00000000005b4518	bl	__ZNK5ccSetmiERKS_
00000000005b451c	add	x20, x19, #0xb58
00000000005b4520	add	x8, sp, #0x308
00000000005b4524	mov	x0, x22
00000000005b4528	mov	x1, x20
00000000005b452c	bl	__ZNK5ccSetanERKS_
00000000005b4530	ldur	w8, [x29, #-0xa0]
00000000005b4534	cmn	w8, #0x1
00000000005b4538	b.eq	0x5b51e4
00000000005b453c	str	xzr, [sp, #0x2f8]
00000000005b4540	str	xzr, [sp, #0x2f0]
00000000005b4544	str	xzr, [sp, #0x300]
00000000005b4548	ldr	x8, [x19, #0x30]
00000000005b454c	ldrsw	x9, [x19, #0xc0c]
00000000005b4550	ldr	x8, [x8, #0x38]
00000000005b4554	mov	w10, #0x38
00000000005b4558	smull	x9, w9, w10
00000000005b455c	ldrsw	x1, [x8, x9]
00000000005b4560	add	x0, sp, #0x2d8
00000000005b4564	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
00000000005b4568	ldr	w1, [x19, #0xc0c]
00000000005b456c	add	x2, sp, #0x2d8
00000000005b4570	add	x3, sp, #0x2f0
00000000005b4574	mov	x0, x19
00000000005b4578	bl	__ZN3SDG20SequenceSubstituentsEiRNSt3__16vectorIiNS0_9allocatorIiEEEERNS1_IdNS2_IdEEEE
00000000005b457c	stp	x23, x21, [sp, #0x20]
00000000005b4580	ldr	x26, [sp, #0x2f0]
00000000005b4584	ldr	x8, [sp, #0x2d8]
00000000005b4588	ldr	x9, [sp, #0x2e0]
00000000005b458c	cmp	x8, x9
00000000005b4590	b.eq	0x5b4660
00000000005b4594	ldrb	w8, [x19, #0xc20]
00000000005b4598	cbz	w8, 0x5b4660
00000000005b459c	ldr	x8, [x19, #0x58]
00000000005b45a0	ldr	w1, [x19, #0xc0c]
00000000005b45a4	add	x0, x8, #0x468
00000000005b45a8	bl	__ZNK5ccSet5IsMemEi
00000000005b45ac	cbz	w0, 0x5b4660
00000000005b45b0	ldr	x8, [sp, #0x2e0]
00000000005b45b4	ldr	x9, [sp, #0x2d8]
00000000005b45b8	sub	x8, x8, x9
00000000005b45bc	lsr	x8, x8, #2
00000000005b45c0	cmp	w8, #0x1
00000000005b45c4	b.lt	0x5b4660
00000000005b45c8	add	x25, x19, #0x8e8
00000000005b45cc	add	w21, w8, #0x1
00000000005b45d0	ldr	w1, [x19, #0xc0c]
00000000005b45d4	mov	x0, x25
00000000005b45d8	bl	__ZNK5ccSet5IsMemEi
00000000005b45dc	cbz	w0, 0x5b45f4
00000000005b45e0	ldr	x8, [sp, #0x2d8]
00000000005b45e4	ldr	w1, [x8]
00000000005b45e8	mov	x0, x25
00000000005b45ec	bl	__ZNK5ccSet5IsMemEi
00000000005b45f0	tbz	w0, #0x0, 0x5b4644
00000000005b45f4	ldr	w1, [x19, #0xc0c]
00000000005b45f8	mov	x0, x25
00000000005b45fc	bl	__ZNK5ccSet5IsMemEi
00000000005b4600	tbnz	w0, #0x0, 0x5b4660
00000000005b4604	ldr	x8, [x19, #0x58]
00000000005b4608	ldr	w1, [x19, #0xc0c]
00000000005b460c	add	x0, x8, #0x468
00000000005b4610	bl	__ZNK5ccSet5IsMemEi
00000000005b4614	cbz	w0, 0x5b4660
00000000005b4618	ldr	x8, [x19, #0x58]
00000000005b461c	ldr	x9, [sp, #0x2d8]
00000000005b4620	ldr	w1, [x9]
00000000005b4624	add	x0, x8, #0x468
00000000005b4628	bl	__ZNK5ccSet5IsMemEi
00000000005b462c	tbnz	w0, #0x0, 0x5b4660
00000000005b4630	ldr	x0, [sp, #0x2d8]
00000000005b4634	ldr	x2, [sp, #0x2e0]
00000000005b4638	add	x1, x0, #0x4
00000000005b463c	bl	__ZNSt3__18__rotateB8ue170006INS_17_ClassicAlgPolicyENS_11__wrap_iterIPiEES4_EENS_4pairIT0_S6_EES6_S6_T1_
00000000005b4640	b	0x5b4654
00000000005b4644	ldr	x0, [sp, #0x2d8]
00000000005b4648	ldr	x2, [sp, #0x2e0]
00000000005b464c	add	x1, x0, #0x4
00000000005b4650	bl	__ZNSt3__18__rotateB8ue170006INS_17_ClassicAlgPolicyENS_11__wrap_iterIPiEES4_EENS_4pairIT0_S6_EES6_S6_T1_
00000000005b4654	sub	w21, w21, #0x1
00000000005b4658	cmp	w21, #0x1
00000000005b465c	b.hi	0x5b45d0
00000000005b4660	str	x22, [sp, #0x18]
00000000005b4664	ldr	x8, [sp, #0x2e0]
00000000005b4668	ldr	x25, [sp, #0x2d8]
00000000005b466c	sub	x9, x8, x25
00000000005b4670	asr	x9, x9, #2
00000000005b4674	ldr	x10, [x19, #0x30]
00000000005b4678	ldrsw	x11, [x19, #0xc0c]
00000000005b467c	ldr	x10, [x10, #0x38]
00000000005b4680	mov	w12, #0x38
00000000005b4684	smull	x11, w11, w12
00000000005b4688	ldrsw	x10, [x10, x11]
00000000005b468c	add	x9, x9, #0x1
00000000005b4690	cmp	x9, x10
00000000005b4694	b.hs	0x5b46d8
00000000005b4698	cmp	x25, x8
00000000005b469c	b.eq	0x5b498c
00000000005b46a0	ldr	x21, [x19, #0x58]
00000000005b46a4	ldr	x0, [x19, #0x28]
00000000005b46a8	ldr	w1, [x19, #0xc0c]
00000000005b46ac	ldr	w2, [x25]
00000000005b46b0	bl	__Z10ccFindBondRK10ccMoleculeii
00000000005b46b4	mov	x1, x0
00000000005b46b8	add	x0, x21, #0x4c0
00000000005b46bc	bl	__ZNK5ccSet5IsMemEi
00000000005b46c0	cbnz	w0, 0x5b46e0
00000000005b46c4	add	x25, x25, #0x4
00000000005b46c8	ldr	x8, [sp, #0x2e0]
00000000005b46cc	cmp	x25, x8
00000000005b46d0	b.ne	0x5b46a0
00000000005b46d4	b	0x5b46e4
00000000005b46d8	mov	w21, #0x0
00000000005b46dc	b	0x5b46f0
00000000005b46e0	ldr	x25, [sp, #0x2e0]
00000000005b46e4	mov	x8, x25
00000000005b46e8	eor	w21, w0, #0x1
00000000005b46ec	ldr	x25, [sp, #0x2d8]
00000000005b46f0	cmp	x8, x25
00000000005b46f4	b.eq	0x5b498c
00000000005b46f8	mov	x23, #0x0
00000000005b46fc	ldrb	w22, [x19, #0xc20]
00000000005b4700	add	x9, x19, #0xca0
00000000005b4704	add	x8, x19, #0xd80
00000000005b4708	stp	x8, x9, [sp, #0x8]
00000000005b470c	adrp	x8, 932 ; 0x958000
00000000005b4710	ldr	d8, [x8, #0x3c8]
00000000005b4714	add	x8, x19, #0xd00
00000000005b4718	str	x8, [sp]
00000000005b471c	adrp	x8, 932 ; 0x958000
00000000005b4720	ldr	d9, [x8, #0x3d8]
00000000005b4724	ldr	w28, [x25, x23, lsl #2]
00000000005b4728	mov	x0, x20
00000000005b472c	mov	x1, x28
00000000005b4730	bl	__ZNK5ccSet5IsMemEi
00000000005b4734	tbnz	w0, #0x0, 0x5b4974
00000000005b4738	tbnz	w24, #0x0, 0x5b4750
00000000005b473c	ldrb	w8, [x19, #0xc20]
00000000005b4740	cmp	w8, #0x0
00000000005b4744	cset	w9, eq
00000000005b4748	orr	w9, w21, w9
00000000005b474c	tbnz	w9, #0x0, 0x5b47c0
00000000005b4750	ldr	x0, [x19, #0x30]
00000000005b4754	ldr	w1, [x19, #0xc0c]
00000000005b4758	mov	x2, x28
00000000005b475c	bl	__ZNK5ccAdj8FindBondEii
00000000005b4760	mov	x27, x0
00000000005b4764	cbz	w24, 0x5b47a0
00000000005b4768	ldr	x8, [x19, #0x58]
00000000005b476c	add	x0, x8, #0x4c0
00000000005b4770	mov	x1, x27
00000000005b4774	bl	__ZNK5ccSet5IsMemEi
00000000005b4778	cbz	w0, 0x5b47bc
00000000005b477c	ldr	w25, [x19, #0xc0c]
00000000005b4780	ldr	x0, [sp, #0x10]
00000000005b4784	mov	x1, x27
00000000005b4788	bl	__ZNK13GlobOrganizer12GetGlobIndexEi
00000000005b478c	mov	x2, x0
00000000005b4790	ldr	x0, [sp, #0x8]
00000000005b4794	mov	x1, x25
00000000005b4798	bl	__ZN10CSpiroList13DownloadSpiroEii
00000000005b479c	b	0x5b47bc
00000000005b47a0	ldrb	w8, [x19, #0xc20]
00000000005b47a4	cbz	w8, 0x5b47bc
00000000005b47a8	ldr	x8, [x19, #0x58]
00000000005b47ac	add	x0, x8, #0x4c0
00000000005b47b0	mov	x1, x27
00000000005b47b4	bl	__ZNK5ccSet5IsMemEi
00000000005b47b8	cbz	w0, 0x5b4974
00000000005b47bc	ldrb	w8, [x19, #0xc20]
00000000005b47c0	str	xzr, [sp, #0x280]
00000000005b47c4	str	xzr, [sp, #0x228]
00000000005b47c8	movi	d10, #0000000000000000
00000000005b47cc	cbnz	w8, 0x5b48d8
00000000005b47d0	ldr	x8, [x19, #0x58]
00000000005b47d4	ldr	w1, [x19, #0xc0c]
00000000005b47d8	add	x0, x8, #0x468
00000000005b47dc	bl	__ZNK5ccSet5IsMemEi
00000000005b47e0	cbz	w0, 0x5b48d8
00000000005b47e4	ldr	x0, [x19, #0x30]
00000000005b47e8	ldr	w1, [x19, #0xc0c]
00000000005b47ec	mov	x2, x28
00000000005b47f0	bl	__ZNK5ccAdj8FindBondEii
00000000005b47f4	mov	x1, x0
00000000005b47f8	cmn	w1, #0x1
00000000005b47fc	b.eq	0x5b48d8
00000000005b4800	ldr	x0, [sp]
00000000005b4804	bl	__ZNK5ccSet5IsMemEi
00000000005b4808	cbz	w0, 0x5b4854
00000000005b480c	ldr	x8, [x19, #0x30]
00000000005b4810	ldrsw	x27, [x19, #0xc0c]
00000000005b4814	ldr	x8, [x8, #0x38]
00000000005b4818	mov	w9, #0x38
00000000005b481c	smull	x9, w27, w9
00000000005b4820	ldr	w8, [x8, x9]
00000000005b4824	cmp	w8, #0x4
00000000005b4828	b.ne	0x5b48d8
00000000005b482c	ldr	x8, [x19, #0x788]
00000000005b4830	add	x0, x8, x27, lsl #4
00000000005b4834	mov	w1, #0x1
00000000005b4838	bl	__ZNK8ccSector4SizeENS_13BisectorSenseE
00000000005b483c	add	x2, sp, #0x280
00000000005b4840	add	x3, sp, #0x228
00000000005b4844	mov	x0, x19
00000000005b4848	mov	x1, x27
00000000005b484c	bl	__ZN3SDG23GetCFSAdjustmentForAtomEidRdS0_
00000000005b4850	b	0x5b48d8
00000000005b4854	str	xzr, [sp, #0x1d0]
00000000005b4858	ldr	x8, [x19, #0x780]
00000000005b485c	ldrsw	x9, [x19, #0xc0c]
00000000005b4860	lsl	x9, x9, #4
00000000005b4864	ldr	d0, [x8, x9]
00000000005b4868	ldr	d1, [x26]
00000000005b486c	fadd	d0, d0, d1
00000000005b4870	fcmp	d0, d8
00000000005b4874	b.lt	0x5b4884
00000000005b4878	fadd	d0, d0, d9
00000000005b487c	b	0x5b4870
00000000005b4880	fadd	d0, d0, d8
00000000005b4884	fcmp	d0, #0.0
; ... (truncated 733 instructions)
```

### `SDG::RD_AttachSimpleRing(int)`

- **符号原名**：`__ZN3SDG19RD_AttachSimpleRingEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：817 行

```asm
00000000001e56e0	stp	d11, d10, [sp, #-0x80]!
00000000001e56e4	stp	d9, d8, [sp, #0x10]
00000000001e56e8	stp	x28, x27, [sp, #0x20]
00000000001e56ec	stp	x26, x25, [sp, #0x30]
00000000001e56f0	stp	x24, x23, [sp, #0x40]
00000000001e56f4	stp	x22, x21, [sp, #0x50]
00000000001e56f8	stp	x20, x19, [sp, #0x60]
00000000001e56fc	stp	x29, x30, [sp, #0x70]
00000000001e5700	add	x29, sp, #0x70
00000000001e5704	sub	sp, sp, #0x180
00000000001e5708	mov	x19, x1
00000000001e570c	mov	x20, x0
00000000001e5710	ldr	x8, [x0, #0x58]
00000000001e5714	sxtw	x28, w19
00000000001e5718	ldr	x8, [x8, #0x420]
00000000001e571c	ldr	x23, [x8, w1, sxtw #3]
00000000001e5720	ldr	w21, [x23, #0x54]
00000000001e5724	tbz	w21, #0x1f, 0x1e5744
00000000001e5728	mov	x0, x23
00000000001e572c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001e5730	mov	x21, x0
00000000001e5734	str	w0, [x23, #0x54]
00000000001e5738	ldr	x8, [x20, #0x58]
00000000001e573c	ldr	x8, [x8, #0x420]
00000000001e5740	ldr	x23, [x8, x28, lsl #3]
00000000001e5744	add	x22, x20, #0xec0
00000000001e5748	mov	x0, x22
00000000001e574c	mov	x1, x23
00000000001e5750	bl	__ZNK5ccSet8ContainsERKS_
00000000001e5754	tbnz	w0, #0x0, 0x1e6228
00000000001e5758	add	x25, x20, #0xe68
00000000001e575c	sub	x3, x29, #0x7c
00000000001e5760	sub	x4, x29, #0x80
00000000001e5764	mov	x0, x20
00000000001e5768	mov	x1, x19
00000000001e576c	mov	x2, x25
00000000001e5770	bl	__ZN3SDG18RA_GetRingJunctionEiRK5ccSetRiS3_
00000000001e5774	cmp	w0, #0x2
00000000001e5778	b.ne	0x1e6250
00000000001e577c	adrp	x8, 2064 ; 0x9f5000
00000000001e5780	add	x8, x8, #0x4c4
00000000001e5784	ldrh	w8, [x8]
00000000001e5788	mov	w9, #0x401
00000000001e578c	tst	w8, w9
00000000001e5790	b.eq	0x1e5800
00000000001e5794	adrp	x1, 1847 ; 0x91c000
00000000001e5798	add	x1, x1, #0xd40 ; literal pool for: "RD_AttachSimpleRing: Ring = %d, atoms %d -> %d.  Atoms ="
00000000001e579c	add	x0, sp, #0xe8
00000000001e57a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e57a4	adrp	x0, 2064 ; 0x9f5000
00000000001e57a8	add	x0, x0, #0x968
00000000001e57ac	add	x1, sp, #0xe8
00000000001e57b0	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001e57b4	adrp	x0, 2064 ; 0x9f5000
00000000001e57b8	add	x0, x0, #0x968
00000000001e57bc	mov	x1, x19
00000000001e57c0	bl	__ZN8ccOutputlsEi
00000000001e57c4	ldur	w23, [x29, #-0x7c]
00000000001e57c8	mov	x1, x23
00000000001e57cc	bl	__ZN8ccOutputlsEi
00000000001e57d0	ldur	w24, [x29, #-0x80]
00000000001e57d4	mov	x1, x24
00000000001e57d8	bl	__ZN8ccOutputlsEi
00000000001e57dc	ldrsb	w8, [sp, #0xff]
00000000001e57e0	tbz	w8, #0x1f, 0x1e57ec
00000000001e57e4	ldr	x0, [sp, #0xe8]
00000000001e57e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e57ec	ldr	x8, [x20, #0x58]
00000000001e57f0	ldr	x8, [x8, #0x420]
00000000001e57f4	ldr	x0, [x8, x28, lsl #3]
00000000001e57f8	bl	__ZNK5ccSet4DumpEv
00000000001e57fc	b	0x1e5804
00000000001e5800	ldp	w24, w23, [x29, #-0x80]
00000000001e5804	mov	x0, x20
00000000001e5808	mov	x1, x23
00000000001e580c	mov	x2, x24
00000000001e5810	bl	__ZNK3SDG11AtoA_AngleVEii
00000000001e5814	adrp	x8, 1907 ; 0x958000
00000000001e5818	ldr	d9, [x8, #0x3c8]
00000000001e581c	fcmp	d0, d9
00000000001e5820	b.lt	0x1e5840
00000000001e5824	adrp	x8, 1907 ; 0x958000
00000000001e5828	ldr	d1, [x8, #0x3d8]
00000000001e582c	fadd	d0, d0, d1
00000000001e5830	fcmp	d0, d9
00000000001e5834	b.ge	0x1e582c
00000000001e5838	b	0x1e5840
00000000001e583c	fadd	d0, d0, d9
00000000001e5840	fcmp	d0, #0.0
00000000001e5844	b.mi	0x1e583c
00000000001e5848	stur	d0, [x29, #-0x88]
00000000001e584c	ldr	x8, [x20, #0x788]
00000000001e5850	add	x8, x8, w23, sxtw #4
00000000001e5854	add	x1, x8, #0x8
00000000001e5858	sub	x8, x29, #0x90
00000000001e585c	sub	x0, x29, #0x88
00000000001e5860	mov	x2, #0x0
00000000001e5864	bl	__ZN7ccAngle10SeparationERKS_S1_Pb
00000000001e5868	sxtw	x8, w23
00000000001e586c	ldr	x9, [x20, #0x788]
00000000001e5870	add	x1, x9, x8, lsl #4
00000000001e5874	sub	x8, x29, #0x98
00000000001e5878	sub	x0, x29, #0x88
00000000001e587c	mov	x2, #0x0
00000000001e5880	bl	__ZN7ccAngle10SeparationERKS_S1_Pb
00000000001e5884	mov	x0, x20
00000000001e5888	mov	x1, x24
00000000001e588c	mov	x2, x23
00000000001e5890	bl	__ZNK3SDG11AtoA_AngleVEii
00000000001e5894	fcmp	d0, d9
00000000001e5898	b.lt	0x1e58b8
00000000001e589c	adrp	x8, 1907 ; 0x958000
00000000001e58a0	ldr	d1, [x8, #0x3d8]
00000000001e58a4	fadd	d0, d0, d1
00000000001e58a8	fcmp	d0, d9
00000000001e58ac	b.ge	0x1e58a4
00000000001e58b0	b	0x1e58b8
00000000001e58b4	fadd	d0, d0, d9
00000000001e58b8	fcmp	d0, #0.0
00000000001e58bc	b.mi	0x1e58b4
00000000001e58c0	stur	d0, [x29, #-0xa0]
00000000001e58c4	ldr	x8, [x20, #0x788]
00000000001e58c8	add	x8, x8, w24, sxtw #4
00000000001e58cc	add	x1, x8, #0x8
00000000001e58d0	sub	x8, x29, #0xa8
00000000001e58d4	sub	x0, x29, #0xa0
00000000001e58d8	mov	x2, #0x0
00000000001e58dc	bl	__ZN7ccAngle10SeparationERKS_S1_Pb
00000000001e58e0	sxtw	x8, w24
00000000001e58e4	ldr	x9, [x20, #0x788]
00000000001e58e8	add	x1, x9, x8, lsl #4
00000000001e58ec	sub	x8, x29, #0xb0
00000000001e58f0	sub	x0, x29, #0xa0
00000000001e58f4	mov	x2, #0x0
00000000001e58f8	bl	__ZN7ccAngle10SeparationERKS_S1_Pb
00000000001e58fc	ldp	d1, d0, [x29, #-0x98]
00000000001e5900	fcmp	d0, d1
00000000001e5904	mov	w8, #0x2
00000000001e5908	csinc	w8, w8, wzr, gt
00000000001e590c	str	w8, [sp, #0x10]
00000000001e5910	cset	w8, le
00000000001e5914	ldp	d1, d0, [x29, #-0xb0]
00000000001e5918	fcmp	d0, d1
00000000001e591c	cset	w9, gt
00000000001e5920	cmp	w8, w9
00000000001e5924	b.eq	0x1e5a98
00000000001e5928	mov	x0, x25
00000000001e592c	mov	w1, #-0x1
00000000001e5930	bl	__ZNK5ccSet7NextMemEi
00000000001e5934	mov	x26, x0
00000000001e5938	cmn	w26, #0x1
00000000001e593c	b.eq	0x1e5a98
00000000001e5940	ldr	x8, [x20, #0x58]
00000000001e5944	add	x0, x8, #0x468
00000000001e5948	mov	x1, x23
00000000001e594c	bl	__ZNK5ccSet5IsMemEi
00000000001e5950	cbz	w0, 0x1e59bc
00000000001e5954	ldr	x8, [x20, #0x58]
00000000001e5958	add	x0, x8, #0x468
00000000001e595c	mov	x1, x24
00000000001e5960	bl	__ZNK5ccSet5IsMemEi
00000000001e5964	cbz	w0, 0x1e59bc
00000000001e5968	ldr	x0, [x20, #0x30]
00000000001e596c	add	x8, sp, #0x90
00000000001e5970	mov	x1, x23
00000000001e5974	bl	__ZNK5ccAdj8Alpha_AAEi
00000000001e5978	ldr	x8, [x20, #0x58]
00000000001e597c	ldr	x8, [x8, #0x420]
00000000001e5980	ldr	x1, [x8, w26, sxtw #3]
00000000001e5984	add	x8, sp, #0xe8
00000000001e5988	add	x0, sp, #0x90
00000000001e598c	bl	__ZNK5ccSetanERKS_
00000000001e5990	add	x0, sp, #0x90
00000000001e5994	bl	__ZN5ccSetD1Ev
00000000001e5998	add	x0, sp, #0xe8
00000000001e599c	mov	x1, x24
00000000001e59a0	mov	w2, #0x0
00000000001e59a4	bl	__ZN5ccSet6SetMemEib
00000000001e59a8	ldr	w8, [sp, #0x138]
00000000001e59ac	cmn	w8, #0x1
00000000001e59b0	b.ne	0x1e59d0
00000000001e59b4	add	x0, sp, #0xe8
00000000001e59b8	bl	__ZN5ccSetD1Ev
00000000001e59bc	mov	x0, x25
00000000001e59c0	mov	x1, x26
00000000001e59c4	bl	__ZNK5ccSet7NextMemEi
00000000001e59c8	mov	x26, x0
00000000001e59cc	b	0x1e5938
00000000001e59d0	add	x0, sp, #0xe8
00000000001e59d4	mov	w1, #-0x1
00000000001e59d8	bl	__ZNK5ccSet7NextMemEi
00000000001e59dc	mov	x26, x0
00000000001e59e0	mov	x0, x20
00000000001e59e4	mov	x1, x26
00000000001e59e8	mov	x2, x23
00000000001e59ec	bl	__ZNK3SDG11AtoA_AngleVEii
00000000001e59f0	fcmp	d0, d9
00000000001e59f4	b.lt	0x1e5a14
00000000001e59f8	adrp	x8, 1907 ; 0x958000
00000000001e59fc	ldr	d1, [x8, #0x3d8]
00000000001e5a00	fadd	d0, d0, d1
00000000001e5a04	fcmp	d0, d9
00000000001e5a08	b.ge	0x1e5a00
00000000001e5a0c	b	0x1e5a14
00000000001e5a10	fadd	d0, d0, d9
00000000001e5a14	fcmp	d0, #0.0
00000000001e5a18	b.mi	0x1e5a10
00000000001e5a1c	str	d0, [sp, #0x90]
00000000001e5a20	ldr	x8, [x20, #0x788]
00000000001e5a24	add	x8, x8, w26, sxtw #4
00000000001e5a28	add	x1, x8, #0x8
00000000001e5a2c	add	x8, sp, #0x30
00000000001e5a30	add	x0, sp, #0x90
00000000001e5a34	mov	x2, #0x0
00000000001e5a38	bl	__ZN7ccAngle10SeparationERKS_S1_Pb
00000000001e5a3c	sxtw	x8, w26
00000000001e5a40	ldr	x9, [x20, #0x788]
00000000001e5a44	add	x1, x9, x8, lsl #4
00000000001e5a48	add	x8, sp, #0x88
00000000001e5a4c	add	x0, sp, #0x90
00000000001e5a50	mov	x2, #0x0
00000000001e5a54	bl	__ZN7ccAngle10SeparationERKS_S1_Pb
00000000001e5a58	ldp	d1, d0, [x29, #-0x98]
00000000001e5a5c	ldr	d2, [sp, #0x30]
00000000001e5a60	ldr	d3, [sp, #0x88]
00000000001e5a64	fcmp	d2, d3
00000000001e5a68	cset	w8, gt
00000000001e5a6c	fcmp	d0, d1
00000000001e5a70	cset	w9, le
00000000001e5a74	eor	w8, w9, w8
00000000001e5a78	mov	w9, #0x2
00000000001e5a7c	csinc	w9, w9, wzr, le
00000000001e5a80	cmp	w8, #0x0
00000000001e5a84	ldr	w8, [sp, #0x10]
00000000001e5a88	csel	w8, w8, w9, ne
00000000001e5a8c	str	w8, [sp, #0x10]
00000000001e5a90	add	x0, sp, #0xe8
00000000001e5a94	bl	__ZN5ccSetD1Ev
00000000001e5a98	ldr	x0, [x20, #0x28]
00000000001e5a9c	mov	x1, x23
00000000001e5aa0	mov	x2, x24
00000000001e5aa4	bl	__Z10ccFindBondRK10ccMoleculeii
00000000001e5aa8	mov	x26, x0
00000000001e5aac	cmn	w0, #0x1
00000000001e5ab0	b.eq	0x1e5c98
00000000001e5ab4	add	x0, sp, #0xe8
00000000001e5ab8	mov	w1, #-0x1
00000000001e5abc	bl	__ZN5ccSetC1Ei
00000000001e5ac0	mov	x0, x25
00000000001e5ac4	mov	w1, #-0x1
; ... (truncated 567 instructions)
```

### `SDG::PlaceOneAtom(int)`

- **符号原名**：`__ZN3SDG12PlaceOneAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：814 行

```asm
00000000005b91e0	sub	sp, sp, #0x150
00000000005b91e4	stp	d11, d10, [sp, #0xd0]
00000000005b91e8	stp	d9, d8, [sp, #0xe0]
00000000005b91ec	stp	x28, x27, [sp, #0xf0]
00000000005b91f0	stp	x26, x25, [sp, #0x100]
00000000005b91f4	stp	x24, x23, [sp, #0x110]
00000000005b91f8	stp	x22, x21, [sp, #0x120]
00000000005b91fc	stp	x20, x19, [sp, #0x130]
00000000005b9200	stp	x29, x30, [sp, #0x140]
00000000005b9204	add	x29, sp, #0x140
00000000005b9208	mov	x23, x1
00000000005b920c	mov	x19, x0
00000000005b9210	stur	w1, [x29, #-0x7c]
00000000005b9214	ldr	x0, [x0, #0x30]
00000000005b9218	ldr	w1, [x19, #0xc0c]
00000000005b921c	mov	x2, x23
00000000005b9220	bl	__ZNK5ccAdj8FindBondEii
00000000005b9224	mov	x20, x0
00000000005b9228	add	x0, x19, #0xd00
00000000005b922c	mov	x1, x20
00000000005b9230	bl	__ZNK5ccSet5IsMemEi
00000000005b9234	mov	x22, x0
00000000005b9238	add	x0, x19, #0xaa8
00000000005b923c	mov	x1, x20
00000000005b9240	bl	__ZNK5ccSet5IsMemEi
00000000005b9244	mov	x21, x0
00000000005b9248	add	x0, sp, #0x68
00000000005b924c	mov	w1, #-0x1
00000000005b9250	bl	__ZN5ccSetC1Ei
00000000005b9254	cbz	w22, 0x5b9270
00000000005b9258	add	x0, x19, #0xca0
00000000005b925c	mov	x1, x20
00000000005b9260	bl	__ZN13GlobOrganizer8RetrieveEi
00000000005b9264	mov	x1, x0
00000000005b9268	add	x0, sp, #0x68
00000000005b926c	bl	__ZN5ccSetaSERKS_
00000000005b9270	ldrb	w8, [x19, #0xc20]
00000000005b9274	adrp	x28, 927 ; 0x958000
00000000005b9278	adrp	x27, 1084 ; 0x9f5000
00000000005b927c	add	x27, x27, #0x4c4
00000000005b9280	cbz	w8, 0x5b936c
00000000005b9284	strb	wzr, [x19, #0xc20]
00000000005b9288	str	xzr, [sp, #0x60]
00000000005b928c	ldrb	w8, [x19, #0x81]
00000000005b9290	cbz	w8, 0x5b92a4
00000000005b9294	add	x0, x19, #0x1a8
00000000005b9298	mov	x1, x23
00000000005b929c	bl	__ZNK5ccSet5IsMemEi
00000000005b92a0	tbz	w0, #0x0, 0x5b9378
00000000005b92a4	ldr	x0, [x19, #0x28]
00000000005b92a8	ldr	x8, [x0]
00000000005b92ac	ldr	x8, [x8, #0x198]
00000000005b92b0	mov	x1, x23
00000000005b92b4	blr	x8
00000000005b92b8	ldp	d1, d0, [x0, #0x18]
00000000005b92bc	ldr	d2, [x19, #0xc18]
00000000005b92c0	fsub	d0, d0, d2
00000000005b92c4	ldr	d2, [x19, #0xc10]
00000000005b92c8	fsub	d1, d1, d2
00000000005b92cc	mov	x0, #0x0
00000000005b92d0	bl	__Z7ccAtan2ddPb
00000000005b92d4	str	d0, [sp, #0x60]
00000000005b92d8	tbnz	w21, #0x0, 0x5b989c
00000000005b92dc	ldr	x8, [x19, #0x58]
00000000005b92e0	add	x0, x8, #0x4c0
00000000005b92e4	mov	x1, x20
00000000005b92e8	bl	__ZNK5ccSet5IsMemEi
00000000005b92ec	cbz	w0, 0x5b9390
00000000005b92f0	ldr	x8, [x19, #0x58]
00000000005b92f4	add	x0, x8, #0x548
00000000005b92f8	mov	w1, #-0x1
00000000005b92fc	bl	__ZNK5ccSet7NextMemEi
00000000005b9300	mov	x24, x0
00000000005b9304	mov	x28, x27
00000000005b9308	mov	w26, #0x0
00000000005b930c	mov	w27, #0x6
00000000005b9310	cmn	w24, #0x1
00000000005b9314	b.eq	0x5b93a4
00000000005b9318	ldr	x8, [x19, #0x58]
00000000005b931c	ldr	x9, [x8, #0x420]
00000000005b9320	ldr	x25, [x9, w24, sxtw #3]
00000000005b9324	ldr	w0, [x25, #0x54]
00000000005b9328	tbz	w0, #0x1f, 0x5b933c
00000000005b932c	mov	x0, x25
00000000005b9330	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005b9334	str	w0, [x25, #0x54]
00000000005b9338	ldr	x8, [x19, #0x58]
00000000005b933c	cmp	w0, #0x8
00000000005b9340	csel	w9, w27, w0, gt
00000000005b9344	cmp	w26, #0x6
00000000005b9348	csel	w10, w26, w9, eq
00000000005b934c	cmp	w26, #0x0
00000000005b9350	ccmp	w9, #0x6, #0x4, ne
00000000005b9354	csel	w26, w9, w10, eq
00000000005b9358	add	x0, x8, #0x548
00000000005b935c	mov	x1, x24
00000000005b9360	bl	__ZNK5ccSet7NextMemEi
00000000005b9364	mov	x24, x0
00000000005b9368	b	0x5b9310
00000000005b936c	ldr	x8, [x19, #0x780]
00000000005b9370	ldr	w9, [x19, #0xc0c]
00000000005b9374	b	0x5b9900
00000000005b9378	cbz	w22, 0x5b9450
00000000005b937c	ldr	w1, [x19, #0xc0c]
00000000005b9380	mov	x0, x19
00000000005b9384	mov	x2, x23
00000000005b9388	bl	__ZNK3SDG11AtoA_AngleVEii
00000000005b938c	b	0x5b989c
00000000005b9390	ldr	d0, [sp, #0x60]
00000000005b9394	fmov	d1, #15.00000000
00000000005b9398	add	x0, sp, #0x60
00000000005b939c	bl	__ZN3SDG13HVD30_AlignedEddPd
00000000005b93a0	b	0x5b9898
00000000005b93a4	cmp	w26, #0x6
00000000005b93a8	mov	x27, x28
00000000005b93ac	b.eq	0x5b94c0
00000000005b93b0	ldrh	w8, [x27]
00000000005b93b4	tbnz	w8, #0x4, 0x5b94c0
00000000005b93b8	ldr	d0, [sp, #0x60]
00000000005b93bc	adrp	x8, 934 ; 0x95f000
00000000005b93c0	ldr	d1, [x8, #0x340]
00000000005b93c4	fadd	d0, d0, d1
00000000005b93c8	str	d0, [sp, #0x60]
00000000005b93cc	mov	w8, #0x168
00000000005b93d0	sdiv	w8, w8, w26
00000000005b93d4	scvtf	d2, w8
00000000005b93d8	fmov	d1, #0.50000000
00000000005b93dc	fmul	d1, d2, d1
00000000005b93e0	fmov	d3, #0.25000000
00000000005b93e4	fmul	d2, d2, d3
00000000005b93e8	add	x0, sp, #0x60
00000000005b93ec	bl	__ZN3SDG8AAlignedEdddPd
00000000005b93f0	adrp	x28, 927 ; 0x958000
00000000005b93f4	tbnz	w0, #0x0, 0x5b9408
00000000005b93f8	ldr	d0, [sp, #0x60]
00000000005b93fc	fmov	d1, #15.00000000
00000000005b9400	add	x0, sp, #0x60
00000000005b9404	bl	__ZN3SDG13HVD30_AlignedEddPd
00000000005b9408	ldr	d0, [sp, #0x60]
00000000005b940c	adrp	x8, 927 ; 0x958000
00000000005b9410	ldr	d1, [x8, #0x598]
00000000005b9414	fadd	d0, d0, d1
00000000005b9418	str	d0, [sp, #0x60]
00000000005b941c	ldr	d1, [x28, #0x3c8]
00000000005b9420	fcmp	d0, d1
00000000005b9424	b.lt	0x5b9444
00000000005b9428	adrp	x8, 927 ; 0x958000
00000000005b942c	ldr	d2, [x8, #0x3d8]
00000000005b9430	fadd	d0, d0, d2
00000000005b9434	fcmp	d0, d1
00000000005b9438	b.ge	0x5b9430
00000000005b943c	b	0x5b9444
00000000005b9440	fadd	d0, d0, d1
00000000005b9444	fcmp	d0, #0.0
00000000005b9448	b.mi	0x5b9440
00000000005b944c	b	0x5b989c
00000000005b9450	add	x24, x19, #0x7d8
00000000005b9454	ldr	w0, [x19, #0x82c]
00000000005b9458	tbz	w0, #0x1f, 0x5b9468
00000000005b945c	mov	x0, x24
00000000005b9460	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005b9464	str	w0, [x19, #0x82c]
00000000005b9468	cmp	w0, #0x3
00000000005b946c	b.lt	0x5b94d8
00000000005b9470	ldr	x0, [x19, #0x778]
00000000005b9474	ldr	w1, [x19, #0xc0c]
00000000005b9478	bl	__ZNK5ccSet5IsMemEi
00000000005b947c	cbz	w0, 0x5b9560
00000000005b9480	ldr	x0, [x19, #0x778]
00000000005b9484	ldr	w1, [x19, #0xc0c]
00000000005b9488	add	x2, sp, #0x8
00000000005b948c	bl	__ZN11sdgChainMgr17DescribeChainAtomEiP14sdgChainPacket
00000000005b9490	ldp	w1, w8, [sp, #0x8]
00000000005b9494	cmp	w1, w23
00000000005b9498	b.ne	0x5b957c
00000000005b949c	cmn	w8, #0x1
00000000005b94a0	b.eq	0x5b95c0
00000000005b94a4	ldr	x9, [x19, #0x58]
00000000005b94a8	add	x0, x9, #0x468
00000000005b94ac	mov	x1, x8
00000000005b94b0	bl	__ZNK5ccSet5IsMemEi
00000000005b94b4	cbz	w0, 0x5b95c0
00000000005b94b8	ldr	d0, [x19, #0x770]
00000000005b94bc	b	0x5b95cc
00000000005b94c0	ldr	d0, [sp, #0x60]
00000000005b94c4	fmov	d1, #15.00000000
00000000005b94c8	add	x0, sp, #0x60
00000000005b94cc	bl	__ZN3SDG13HVD30_AlignedEddPd
00000000005b94d0	adrp	x28, 927 ; 0x958000
00000000005b94d4	b	0x5b9898
00000000005b94d8	tbz	w0, #0x1f, 0x5b94e8
00000000005b94dc	mov	x0, x24
00000000005b94e0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005b94e4	str	w0, [x19, #0x82c]
00000000005b94e8	cmp	w0, #0x2
00000000005b94ec	b.ne	0x5b9898
00000000005b94f0	ldr	x0, [x19, #0x28]
00000000005b94f4	ldr	w1, [x19, #0xc0c]
00000000005b94f8	ldr	x8, [x0]
00000000005b94fc	ldr	x8, [x8, #0x190]
00000000005b9500	blr	x8
00000000005b9504	ldr	w24, [x0, #0x30]
00000000005b9508	ldp	x0, x8, [x19, #0x28]
00000000005b950c	ldrsw	x9, [x19, #0xc0c]
00000000005b9510	ldr	x8, [x8, #0x38]
00000000005b9514	mov	w10, #0x38
00000000005b9518	smaddl	x8, w9, w10, x8
00000000005b951c	ldr	x8, [x8, #0x28]
00000000005b9520	ldr	w1, [x8]
00000000005b9524	ldr	x8, [x0]
00000000005b9528	ldr	x8, [x8, #0x190]
00000000005b952c	blr	x8
00000000005b9530	ldr	w8, [x0, #0x30]
00000000005b9534	movi	d0, #0000000000000000
00000000005b9538	cmp	w24, #0x0
00000000005b953c	ccmp	w8, #0x0, #0x4, eq
00000000005b9540	b.ne	0x5b9c48
00000000005b9544	cmp	w8, #0x0
00000000005b9548	ccmp	w24, #0x0, #0x4, eq
00000000005b954c	adrp	x9, 927 ; 0x958000
00000000005b9550	ccmp	w24, w8, #0x8, eq
00000000005b9554	b.ge	0x5b95ec
00000000005b9558	ldr	d0, [x9, #0x3d0]
00000000005b955c	b	0x5b9c48
00000000005b9560	ldr	w1, [x19, #0xc0c]
00000000005b9564	mov	x0, x19
00000000005b9568	bl	__ZN3SDG38IsVerticallyDesiringCarbonylHeteroatomEi
00000000005b956c	tbz	w0, #0x0, 0x5b95a4
00000000005b9570	adrp	x8, 934 ; 0x95f000
00000000005b9574	ldr	d0, [x8, #0x340]
00000000005b9578	b	0x5b9c48
00000000005b957c	cmp	w8, w23
00000000005b9580	b.ne	0x5b95e4
00000000005b9584	cmn	w1, #0x1
00000000005b9588	b.eq	0x5b9778
00000000005b958c	ldr	x8, [x19, #0x58]
00000000005b9590	add	x0, x8, #0x468
00000000005b9594	bl	__ZNK5ccSet5IsMemEi
00000000005b9598	cbz	w0, 0x5b9778
00000000005b959c	ldr	d0, [x19, #0x770]
00000000005b95a0	b	0x5b9784
00000000005b95a4	mov	x0, x19
00000000005b95a8	mov	x1, x23
00000000005b95ac	bl	__ZN3SDG38IsVerticallyDesiringCarbonylHeteroatomEi
00000000005b95b0	adrp	x24, 927 ; 0x958000
00000000005b95b4	tbz	w0, #0x0, 0x5b967c
00000000005b95b8	ldr	d0, [x24, #0x598]
00000000005b95bc	b	0x5b9c48
00000000005b95c0	ldr	w1, [x19, #0xc0c]
00000000005b95c4	mov	x0, x19
; ... (truncated 564 instructions)
```

### `SDG::CleanFragment()`

- **符号原名**：`__ZN3SDG13CleanFragmentEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：736 行

```asm
00000000001507d0	stp	d9, d8, [sp, #-0x70]!
00000000001507d4	stp	x28, x27, [sp, #0x10]
00000000001507d8	stp	x26, x25, [sp, #0x20]
00000000001507dc	stp	x24, x23, [sp, #0x30]
00000000001507e0	stp	x22, x21, [sp, #0x40]
00000000001507e4	stp	x20, x19, [sp, #0x50]
00000000001507e8	stp	x29, x30, [sp, #0x60]
00000000001507ec	add	x29, sp, #0x60
00000000001507f0	sub	sp, sp, #0x2d0
00000000001507f4	mov	x19, x0
00000000001507f8	adrp	x21, 2213 ; 0x9f5000
00000000001507fc	ldrh	w8, [x21, #0x4c4]
0000000000150800	mov	w9, #0x401
0000000000150804	tst	w8, w9
0000000000150808	b.eq	0x150828
000000000015080c	ldr	w8, [x19, #0xc24]
0000000000150810	str	x8, [sp]
0000000000150814	adrp	x0, 2213 ; 0x9f5000
0000000000150818	add	x0, x0, #0x968
000000000015081c	adrp	x1, 1995 ; 0x91b000
0000000000150820	add	x1, x1, #0x1cb ; literal pool for: "\nWorking on fragment #%d\n"
0000000000150824	bl	__ZN8ccOutput6FormatEPKcz
0000000000150828	add	x0, x19, #0xb58
000000000015082c	bl	__ZN5ccSet5clearEv
0000000000150830	add	x0, x19, #0xbb0
0000000000150834	bl	__ZN5ccSet5clearEv
0000000000150838	add	x22, x19, #0xca0
000000000015083c	mov	x0, x22
0000000000150840	bl	__ZN13GlobOrganizer4FreeEv
0000000000150844	add	x0, x19, #0xd98
0000000000150848	mov	x1, #0x0
000000000015084c	bl	__ZNSt3__16vectorI11SpiroPacketNS_9allocatorIS1_EEE6resizeEm
0000000000150850	add	x0, x19, #0x150
0000000000150854	add	x28, x19, #0x830
0000000000150858	add	x8, sp, #0x130
000000000015085c	mov	x1, x28
0000000000150860	bl	__ZNK5ccSetanERKS_
0000000000150864	add	x0, x19, #0x9f8
0000000000150868	add	x1, sp, #0x130
000000000015086c	str	x0, [sp, #0x18]
0000000000150870	bl	__ZN5ccSetaSERKS_
0000000000150874	add	x0, sp, #0x130
0000000000150878	bl	__ZN5ccSetD1Ev
000000000015087c	strb	wzr, [x19, #0xc80]
0000000000150880	add	x20, x19, #0x7d8
0000000000150884	mov	x0, x19
0000000000150888	mov	x1, x20
000000000015088c	mov	x2, #0x0
0000000000150890	bl	__ZNK3SDG19AreThereCoordinatesEPK5ccSetS2_
0000000000150894	eor	w8, w0, #0x1
0000000000150898	ldrb	w9, [x19, #0x80]
000000000015089c	cmp	w9, #0x0
00000000001508a0	cset	w9, ne
00000000001508a4	orr	w9, w9, w8
00000000001508a8	strb	w9, [x19, #0x81]
00000000001508ac	tbnz	w8, #0x0, 0x1508bc
00000000001508b0	ldrb	w8, [x19, #0x68]
00000000001508b4	ubfx	w8, w8, #1, #1
00000000001508b8	b	0x1508c0
00000000001508bc	mov	w8, #0x1
00000000001508c0	strb	w8, [x19, #0x82]
00000000001508c4	add	x23, x19, #0xa50
00000000001508c8	mov	x0, x23
00000000001508cc	bl	__ZN5ccSet5clearEv
00000000001508d0	add	x26, x19, #0xaa8
00000000001508d4	mov	x0, x26
00000000001508d8	bl	__ZN5ccSet5clearEv
00000000001508dc	add	x25, x19, #0xb00
00000000001508e0	mov	x0, x25
00000000001508e4	bl	__ZN5ccSet5clearEv
00000000001508e8	ldrb	w8, [x19, #0x82]
00000000001508ec	cbz	w8, 0x150930
00000000001508f0	ldr	x8, [x19, #0x3e0]
00000000001508f4	ldr	x9, [x19, #0x3e8]
00000000001508f8	cmp	x8, x9
00000000001508fc	b.eq	0x150918
0000000000150900	ldr	w10, [x8]
0000000000150904	sub	w10, w10, #0x1
0000000000150908	cmp	w10, #0x2
000000000015090c	b.lo	0x150930
0000000000150910	add	x8, x8, #0x4
0000000000150914	b	0x1508f8
0000000000150918	add	x0, x19, #0x548
000000000015091c	mov	x1, x28
0000000000150920	bl	__ZN5ccSetmIERKS_
0000000000150924	add	x0, x19, #0x5a0
0000000000150928	mov	x1, x28
000000000015092c	bl	__ZN5ccSetmIERKS_
0000000000150930	mov	x0, x20
0000000000150934	mov	w1, #-0x1
0000000000150938	bl	__ZNK5ccSet7NextMemEi
000000000015093c	cmn	w0, #0x1
0000000000150940	b.eq	0x15096c
0000000000150944	mov	x1, x0
0000000000150948	ldr	x8, [x19, #0x790]
000000000015094c	strb	wzr, [x8, w1, sxtw]
0000000000150950	ldr	x8, [x19, #0x798]
0000000000150954	strb	wzr, [x8, w1, sxtw]
0000000000150958	mov	x0, x20
000000000015095c	bl	__ZNK5ccSet7NextMemEi
0000000000150960	mov	x1, x0
0000000000150964	cmn	w0, #0x1
0000000000150968	b.ne	0x150948
000000000015096c	ldr	x0, [x19, #0x38]
0000000000150970	sub	x8, x29, #0xc0
0000000000150974	ldr	x1, [sp, #0x18]
0000000000150978	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
000000000015097c	add	x24, x19, #0x1a8
0000000000150980	add	x8, sp, #0x130
0000000000150984	sub	x0, x29, #0xc0
0000000000150988	mov	x1, x24
000000000015098c	bl	__ZNK5ccSetmiERKS_
0000000000150990	add	x0, x19, #0x9a0
0000000000150994	add	x1, sp, #0x130
0000000000150998	str	x0, [sp, #0x20]
000000000015099c	bl	__ZN5ccSetaSERKS_
00000000001509a0	add	x0, sp, #0x130
00000000001509a4	bl	__ZN5ccSetD1Ev
00000000001509a8	sub	x0, x29, #0xc0
00000000001509ac	bl	__ZN5ccSetD1Ev
00000000001509b0	ldr	w8, [x19, #0x9f0]
00000000001509b4	cmn	w8, #0x1
00000000001509b8	b.eq	0x1511c4
00000000001509bc	ldrb	w8, [x19, #0x68]
00000000001509c0	tbnz	w8, #0x6, 0x150b58
00000000001509c4	ldr	w8, [x19, #0x4f8]
00000000001509c8	cmn	w8, #0x1
00000000001509cc	b.eq	0x150b58
00000000001509d0	str	x24, [sp, #0x10]
00000000001509d4	add	x1, x19, #0x4a8
00000000001509d8	add	x0, sp, #0x130
00000000001509dc	bl	__ZN5ccSetC1ERKS_
00000000001509e0	sub	x0, x29, #0xc0
00000000001509e4	mov	w1, #-0x1
00000000001509e8	bl	__ZN5ccSetC1Ei
00000000001509ec	ldr	x8, [x19, #0x58]
00000000001509f0	add	x0, x8, #0x548
00000000001509f4	mov	w1, #-0x1
00000000001509f8	bl	__ZNK5ccSet7NextMemEi
00000000001509fc	mov	x27, x0
0000000000150a00	mov	w24, #0x0
0000000000150a04	cmn	w27, #0x1
0000000000150a08	b.eq	0x150a78
0000000000150a0c	sub	x0, x29, #0xc0
0000000000150a10	mov	x1, x27
0000000000150a14	bl	__ZNK5ccSet5IsMemEi
0000000000150a18	tbnz	w0, #0x0, 0x150a60
0000000000150a1c	ldr	x8, [x19, #0x58]
0000000000150a20	ldr	x8, [x8, #0x420]
0000000000150a24	ldr	x0, [x8, w27, sxtw #3]
0000000000150a28	add	x1, sp, #0x130
0000000000150a2c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000150a30	cbz	w0, 0x150a60
0000000000150a34	sub	x0, x29, #0xc0
0000000000150a38	mov	x1, x27
0000000000150a3c	mov	w2, #0x1
0000000000150a40	bl	__ZN5ccSet6SetMemEib
0000000000150a44	sxtw	x8, w27
0000000000150a48	ldr	x9, [x19, #0x58]
0000000000150a4c	ldr	x9, [x9, #0x420]
0000000000150a50	ldr	x1, [x9, x8, lsl #3]
0000000000150a54	add	x0, sp, #0x130
0000000000150a58	bl	__ZN5ccSetpLERKS_
0000000000150a5c	mov	w24, #0x1
0000000000150a60	ldr	x8, [x19, #0x58]
0000000000150a64	add	x0, x8, #0x548
0000000000150a68	mov	x1, x27
0000000000150a6c	bl	__ZNK5ccSet7NextMemEi
0000000000150a70	mov	x27, x0
0000000000150a74	b	0x150a04
0000000000150a78	tbnz	w24, #0x0, 0x1509ec
0000000000150a7c	add	x1, sp, #0x130
0000000000150a80	mov	x0, x23
0000000000150a84	bl	__ZN5ccSetpLERKS_
0000000000150a88	ldr	x24, [sp, #0x10]
0000000000150a8c	ldr	x0, [x19, #0x38]
0000000000150a90	add	x8, sp, #0x218
0000000000150a94	add	x1, sp, #0x130
0000000000150a98	bl	__ZNK5ccAlf8Alpha_ABERK5ccSet
0000000000150a9c	add	x1, sp, #0x218
0000000000150aa0	mov	x0, x26
0000000000150aa4	bl	__ZN5ccSetpLERKS_
0000000000150aa8	add	x0, sp, #0x218
0000000000150aac	bl	__ZN5ccSetD1Ev
0000000000150ab0	ldr	x0, [sp, #0x20]
0000000000150ab4	mov	x1, x23
0000000000150ab8	bl	__ZN5ccSetmIERKS_
0000000000150abc	ldr	x0, [sp, #0x18]
0000000000150ac0	mov	x1, x26
0000000000150ac4	bl	__ZN5ccSetmIERKS_
0000000000150ac8	ldrh	w8, [x21, #0x4c4]
0000000000150acc	mov	w9, #0x401
0000000000150ad0	tst	w8, w9
0000000000150ad4	b.eq	0x150b48
0000000000150ad8	adrp	x1, 1995 ; 0x91b000
0000000000150adc	add	x1, x1, #0x1e5 ; literal pool for: "Preliminary m_asFrozen_F"
0000000000150ae0	add	x0, sp, #0x218
0000000000150ae4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000150ae8	add	x1, sp, #0x218
0000000000150aec	mov	x0, x23
0000000000150af0	mov	w2, #0xc
0000000000150af4	bl	__ZNK5ccSet4WSNZERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
0000000000150af8	ldrsb	w8, [sp, #0x22f]
0000000000150afc	tbz	w8, #0x1f, 0x150b08
0000000000150b00	ldr	x0, [sp, #0x218]
0000000000150b04	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000150b08	ldrh	w8, [x21, #0x4c4]
0000000000150b0c	mov	w9, #0x401
0000000000150b10	tst	w8, w9
0000000000150b14	b.eq	0x150b48
0000000000150b18	adrp	x1, 1995 ; 0x91b000
0000000000150b1c	add	x1, x1, #0x1fe ; literal pool for: "Preliminary m_bsFrozen_F"
0000000000150b20	add	x0, sp, #0x218
0000000000150b24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000150b28	add	x1, sp, #0x218
0000000000150b2c	mov	x0, x26
0000000000150b30	mov	w2, #0xc
0000000000150b34	bl	__ZNK5ccSet4WSNZERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
0000000000150b38	ldrsb	w8, [sp, #0x22f]
0000000000150b3c	tbz	w8, #0x1f, 0x150b48
0000000000150b40	ldr	x0, [sp, #0x218]
0000000000150b44	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000150b48	sub	x0, x29, #0xc0
0000000000150b4c	bl	__ZN5ccSetD1Ev
0000000000150b50	add	x0, sp, #0x130
0000000000150b54	bl	__ZN5ccSetD1Ev
0000000000150b58	ldr	x0, [x19, #0x778]
0000000000150b5c	bl	__ZN11sdgChainMgr7AnalyzeEv
0000000000150b60	ldrh	w8, [x21, #0x4c4]
0000000000150b64	mov	w9, #0x401
0000000000150b68	tst	w8, w9
0000000000150b6c	b.eq	0x150b78
0000000000150b70	ldr	x0, [x19, #0x778]
0000000000150b74	bl	__ZN11sdgChainMgr4DumpEv
0000000000150b78	mov	x0, x19
0000000000150b7c	bl	__ZN3SDG20AssignAtomPrioritiesEv
0000000000150b80	mov	x0, x19
0000000000150b84	bl	__ZN3SDG23RA_AssignRingStrategiesEv
0000000000150b88	add	x8, sp, #0x130
0000000000150b8c	mov	x0, x20
0000000000150b90	ldr	x1, [sp, #0x20]
0000000000150b94	bl	__ZNK5ccSetmiERKS_
0000000000150b98	add	x1, sp, #0x130
0000000000150b9c	mov	x0, x23
0000000000150ba0	bl	__ZN5ccSetaSERKS_
0000000000150ba4	add	x0, sp, #0x130
0000000000150ba8	bl	__ZN5ccSetD1Ev
0000000000150bac	add	x8, sp, #0x130
0000000000150bb0	mov	x0, x28
0000000000150bb4	ldr	x1, [sp, #0x18]
; ... (truncated 486 instructions)
```

### `SDG::MakeFusionSubstituentsVertical(ccSet const&)`

- **符号原名**：`__ZN3SDG30MakeFusionSubstituentsVerticalERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：724 行

```asm
000000000018eb70	stp	d15, d14, [sp, #-0xa0]!
000000000018eb74	stp	d13, d12, [sp, #0x10]
000000000018eb78	stp	d11, d10, [sp, #0x20]
000000000018eb7c	stp	d9, d8, [sp, #0x30]
000000000018eb80	stp	x28, x27, [sp, #0x40]
000000000018eb84	stp	x26, x25, [sp, #0x50]
000000000018eb88	stp	x24, x23, [sp, #0x60]
000000000018eb8c	stp	x22, x21, [sp, #0x70]
000000000018eb90	stp	x20, x19, [sp, #0x80]
000000000018eb94	stp	x29, x30, [sp, #0x90]
000000000018eb98	add	x29, sp, #0x90
000000000018eb9c	sub	sp, sp, #0x2c0
000000000018eba0	ldrb	w8, [x0, #0x69]
000000000018eba4	tbz	w8, #0x5, 0x18f54c
000000000018eba8	mov	x19, x1
000000000018ebac	mov	x20, x0
000000000018ebb0	ldr	x0, [x0, #0x58]
000000000018ebb4	add	x8, sp, #0x200
000000000018ebb8	bl	__ZNK10ccRingInfo11FusionAtomsEv
000000000018ebbc	sub	x8, x29, #0xf8
000000000018ebc0	add	x0, sp, #0x200
000000000018ebc4	mov	x1, x19
000000000018ebc8	bl	__ZNK5ccSetanERKS_
000000000018ebcc	add	x0, sp, #0x200
000000000018ebd0	bl	__ZN5ccSetD1Ev
000000000018ebd4	ldur	w8, [x29, #-0xa8]
000000000018ebd8	cmn	w8, #0x1
000000000018ebdc	b.eq	0x18f544
000000000018ebe0	add	x0, sp, #0x200
000000000018ebe4	mov	w1, #-0x1
000000000018ebe8	bl	__ZN5ccSetC1Ei
000000000018ebec	ldr	x8, [x20, #0x58]
000000000018ebf0	add	x0, x8, #0x548
000000000018ebf4	mov	w1, #-0x1
000000000018ebf8	bl	__ZNK5ccSet7NextMemEi
000000000018ebfc	mov	x21, x0
000000000018ec00	cmn	w21, #0x1
000000000018ec04	b.eq	0x18ec78
000000000018ec08	ldr	x8, [x20, #0x58]
000000000018ec0c	ldr	x8, [x8, #0x420]
000000000018ec10	ldr	x22, [x8, w21, sxtw #3]
000000000018ec14	ldr	w0, [x22, #0x54]
000000000018ec18	tbz	w0, #0x1f, 0x18ec28
000000000018ec1c	mov	x0, x22
000000000018ec20	bl	__ZNK5ccSet14CountTotalBitsEv
000000000018ec24	str	w0, [x22, #0x54]
000000000018ec28	cmp	w0, #0x3
000000000018ec2c	b.ne	0x18ec60
000000000018ec30	sxtw	x8, w21
000000000018ec34	ldr	x9, [x20, #0x58]
000000000018ec38	ldr	x9, [x9, #0x420]
000000000018ec3c	ldr	x0, [x9, x8, lsl #3]
000000000018ec40	add	x8, sp, #0x1a8
000000000018ec44	mov	x1, x19
000000000018ec48	bl	__ZNK5ccSetanERKS_
000000000018ec4c	add	x0, sp, #0x200
000000000018ec50	add	x1, sp, #0x1a8
000000000018ec54	bl	__ZN5ccSetpLERKS_
000000000018ec58	add	x0, sp, #0x1a8
000000000018ec5c	bl	__ZN5ccSetD1Ev
000000000018ec60	ldr	x8, [x20, #0x58]
000000000018ec64	add	x0, x8, #0x548
000000000018ec68	mov	x1, x21
000000000018ec6c	bl	__ZNK5ccSet7NextMemEi
000000000018ec70	mov	x21, x0
000000000018ec74	b	0x18ec00
000000000018ec78	add	x0, sp, #0x1a8
000000000018ec7c	mov	w1, #-0x1
000000000018ec80	bl	__ZN5ccSetC1Ei
000000000018ec84	sub	x0, x29, #0xf8
000000000018ec88	mov	w1, #-0x1
000000000018ec8c	bl	__ZNK5ccSet7NextMemEi
000000000018ec90	mov	x21, x0
000000000018ec94	adrp	x8, 1994 ; 0x958000
000000000018ec98	ldr	d8, [x8, #0x3d0]
000000000018ec9c	cmn	w21, #0x1
000000000018eca0	b.eq	0x18edac
000000000018eca4	add	x0, sp, #0x200
000000000018eca8	mov	x1, x21
000000000018ecac	bl	__ZNK5ccSet5IsMemEi
000000000018ecb0	tbnz	w0, #0x0, 0x18ed98
000000000018ecb4	ldr	x22, [x20, #0x58]
000000000018ecb8	ldr	x0, [x20, #0x30]
000000000018ecbc	add	x8, sp, #0xf8
000000000018ecc0	mov	x1, x21
000000000018ecc4	bl	__ZNK5ccAdj8Alpha_ABEi
000000000018ecc8	add	x0, x22, #0x1b8
000000000018eccc	add	x8, sp, #0x150
000000000018ecd0	add	x1, sp, #0xf8
000000000018ecd4	bl	__ZNK5ccSetanERKS_
000000000018ecd8	ldr	w22, [sp, #0x1a4]
000000000018ecdc	tbz	w22, #0x1f, 0x18ecf0
000000000018ece0	add	x0, sp, #0x150
000000000018ece4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000018ece8	mov	x22, x0
000000000018ecec	str	w0, [sp, #0x1a4]
000000000018ecf0	add	x0, sp, #0x150
000000000018ecf4	bl	__ZN5ccSetD1Ev
000000000018ecf8	add	x0, sp, #0xf8
000000000018ecfc	bl	__ZN5ccSetD1Ev
000000000018ed00	cmp	w22, #0x3
000000000018ed04	b.lt	0x18ed1c
000000000018ed08	add	x0, sp, #0x1a8
000000000018ed0c	mov	x1, x21
000000000018ed10	mov	w2, #0x1
000000000018ed14	bl	__ZN5ccSet6SetMemEib
000000000018ed18	b	0x18ed88
000000000018ed1c	ldr	x22, [x20, #0x58]
000000000018ed20	ldr	x0, [x20, #0x30]
000000000018ed24	add	x8, sp, #0xf8
000000000018ed28	mov	x1, x21
000000000018ed2c	bl	__ZNK5ccAdj8Alpha_ABEi
000000000018ed30	add	x0, x22, #0x4c0
000000000018ed34	add	x8, sp, #0x150
000000000018ed38	add	x1, sp, #0xf8
000000000018ed3c	bl	__ZNK5ccSetanERKS_
000000000018ed40	ldr	w22, [sp, #0x1a4]
000000000018ed44	tbz	w22, #0x1f, 0x18ed58
000000000018ed48	add	x0, sp, #0x150
000000000018ed4c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000018ed50	mov	x22, x0
000000000018ed54	str	w0, [sp, #0x1a4]
000000000018ed58	add	x0, sp, #0x150
000000000018ed5c	bl	__ZN5ccSetD1Ev
000000000018ed60	add	x0, sp, #0xf8
000000000018ed64	bl	__ZN5ccSetD1Ev
000000000018ed68	cmp	w22, #0x3
000000000018ed6c	b.gt	0x18ed88
000000000018ed70	ldr	x8, [x20, #0x780]
000000000018ed74	add	x0, x8, w21, sxtw #4
000000000018ed78	mov	w1, #0x1
000000000018ed7c	bl	__ZNK8ccSector4SizeENS_13BisectorSenseE
000000000018ed80	fcmp	d0, d8
000000000018ed84	b.le	0x18ed98
000000000018ed88	sub	x0, x29, #0xf8
000000000018ed8c	mov	x1, x21
000000000018ed90	mov	w2, #0x0
000000000018ed94	bl	__ZN5ccSet6SetMemEib
000000000018ed98	sub	x0, x29, #0xf8
000000000018ed9c	mov	x1, x21
000000000018eda0	bl	__ZNK5ccSet7NextMemEi
000000000018eda4	mov	x21, x0
000000000018eda8	b	0x18ec9c
000000000018edac	add	x0, sp, #0x150
000000000018edb0	sub	x1, x29, #0xf8
000000000018edb4	bl	__ZN5ccSetC1ERKS_
000000000018edb8	sub	x0, x29, #0xf8
000000000018edbc	mov	w1, #-0x1
000000000018edc0	bl	__ZNK5ccSet7NextMemEi
000000000018edc4	mov	x21, x0
000000000018edc8	mov	w22, #0x38
000000000018edcc	cmn	w21, #0x1
000000000018edd0	b.eq	0x18ee10
000000000018edd4	ldr	x8, [x20, #0x30]
000000000018edd8	ldr	x8, [x8, #0x38]
000000000018eddc	smull	x9, w21, w22
000000000018ede0	ldr	w8, [x8, x9]
000000000018ede4	cmp	w8, #0x3
000000000018ede8	b.gt	0x18edfc
000000000018edec	sub	x0, x29, #0xf8
000000000018edf0	mov	x1, x21
000000000018edf4	mov	w2, #0x0
000000000018edf8	bl	__ZN5ccSet6SetMemEib
000000000018edfc	sub	x0, x29, #0xf8
000000000018ee00	mov	x1, x21
000000000018ee04	bl	__ZNK5ccSet7NextMemEi
000000000018ee08	mov	x21, x0
000000000018ee0c	b	0x18edcc
000000000018ee10	ldr	x0, [x20, #0x30]
000000000018ee14	add	x8, sp, #0xa0
000000000018ee18	sub	x1, x29, #0xf8
000000000018ee1c	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
000000000018ee20	ldr	x8, [x20, #0x58]
000000000018ee24	add	x1, x8, #0x1b8
000000000018ee28	add	x8, sp, #0xf8
000000000018ee2c	add	x0, sp, #0xa0
000000000018ee30	bl	__ZNK5ccSetmiERKS_
000000000018ee34	add	x0, sp, #0xa0
000000000018ee38	bl	__ZN5ccSetD1Ev
000000000018ee3c	ldr	w8, [sp, #0x148]
000000000018ee40	cmn	w8, #0x1
000000000018ee44	b.eq	0x18eee0
000000000018ee48	sub	x0, x29, #0xf8
000000000018ee4c	add	x1, sp, #0x150
000000000018ee50	bl	__ZN5ccSetaSERKS_
000000000018ee54	ldr	x0, [x20, #0x30]
000000000018ee58	add	x8, sp, #0x48
000000000018ee5c	sub	x1, x29, #0xf8
000000000018ee60	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
000000000018ee64	ldr	x8, [x20, #0x58]
000000000018ee68	add	x1, x8, #0x1b8
000000000018ee6c	add	x8, sp, #0xa0
000000000018ee70	add	x0, sp, #0x48
000000000018ee74	bl	__ZNK5ccSetmiERKS_
000000000018ee78	add	x0, sp, #0xf8
000000000018ee7c	add	x1, sp, #0xa0
000000000018ee80	bl	__ZN5ccSetaSERKS_
000000000018ee84	add	x0, sp, #0xa0
000000000018ee88	bl	__ZN5ccSetD1Ev
000000000018ee8c	add	x0, sp, #0x48
000000000018ee90	bl	__ZN5ccSetD1Ev
000000000018ee94	ldr	x0, [x20, #0x38]
000000000018ee98	add	x8, sp, #0x48
000000000018ee9c	add	x1, sp, #0xf8
000000000018eea0	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
000000000018eea4	add	x8, sp, #0xa0
000000000018eea8	add	x0, sp, #0x48
000000000018eeac	sub	x1, x29, #0xf8
000000000018eeb0	bl	__ZNK5ccSetanERKS_
000000000018eeb4	sub	x0, x29, #0xf8
000000000018eeb8	add	x1, sp, #0xa0
000000000018eebc	bl	__ZN5ccSetaSERKS_
000000000018eec0	add	x0, sp, #0xa0
000000000018eec4	bl	__ZN5ccSetD1Ev
000000000018eec8	add	x0, sp, #0x48
000000000018eecc	bl	__ZN5ccSetD1Ev
000000000018eed0	sub	x0, x29, #0xf8
000000000018eed4	add	x1, sp, #0x1a8
000000000018eed8	bl	__ZN5ccSetpLERKS_
000000000018eedc	b	0x18eef8
000000000018eee0	ldr	w8, [sp, #0x1f8]
000000000018eee4	cmn	w8, #0x1
000000000018eee8	b.eq	0x18f524
000000000018eeec	sub	x0, x29, #0xf8
000000000018eef0	add	x1, sp, #0x1a8
000000000018eef4	bl	__ZN5ccSetaSERKS_
000000000018eef8	add	x0, sp, #0x200
000000000018eefc	mov	w1, #-0x1
000000000018ef00	bl	__ZNK5ccSet7NextMemEi
000000000018ef04	mov	x21, x0
000000000018ef08	cmn	w21, #0x1
000000000018ef0c	b.eq	0x18ef98
000000000018ef10	sub	x0, x29, #0xf8
000000000018ef14	mov	x1, x21
000000000018ef18	bl	__ZNK5ccSet5IsMemEi
000000000018ef1c	cbz	w0, 0x18ef84
000000000018ef20	ldr	x22, [x20, #0x58]
000000000018ef24	ldr	x0, [x20, #0x30]
000000000018ef28	add	x8, sp, #0x48
000000000018ef2c	mov	x1, x21
000000000018ef30	bl	__ZNK5ccAdj8Alpha_ABEi
000000000018ef34	add	x0, x22, #0x1b8
000000000018ef38	add	x8, sp, #0xa0
000000000018ef3c	add	x1, sp, #0x48
000000000018ef40	bl	__ZNK5ccSetanERKS_
000000000018ef44	ldr	w22, [sp, #0xf4]
000000000018ef48	tbz	w22, #0x1f, 0x18ef5c
000000000018ef4c	add	x0, sp, #0xa0
000000000018ef50	bl	__ZNK5ccSet14CountTotalBitsEv
000000000018ef54	mov	x22, x0
; ... (truncated 474 instructions)
```

### `SDG::Assemble()`

- **符号原名**：`__ZN3SDG8AssembleEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：692 行

```asm
00000000005b394c	stp	d11, d10, [sp, #-0x80]!
00000000005b3950	stp	d9, d8, [sp, #0x10]
00000000005b3954	stp	x28, x27, [sp, #0x20]
00000000005b3958	stp	x26, x25, [sp, #0x30]
00000000005b395c	stp	x24, x23, [sp, #0x40]
00000000005b3960	stp	x22, x21, [sp, #0x50]
00000000005b3964	stp	x20, x19, [sp, #0x60]
00000000005b3968	stp	x29, x30, [sp, #0x70]
00000000005b396c	add	x29, sp, #0x70
00000000005b3970	sub	sp, sp, #0x1b0
00000000005b3974	mov	x19, x0
00000000005b3978	ldr	x8, [x0, #0x7a8]
00000000005b397c	ldr	x9, [x0, #0x7b0]
00000000005b3980	str	xzr, [x0, #0x7c8]
00000000005b3984	sub	x9, x9, x8
00000000005b3988	cmp	x9, #0x11
00000000005b398c	b.lo	0x5b39b4
00000000005b3990	ldr	x0, [x8]
00000000005b3994	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005b3998	ldr	x8, [x19, #0x7a8]
00000000005b399c	add	x8, x8, #0x8
00000000005b39a0	str	x8, [x19, #0x7a8]
00000000005b39a4	ldr	x9, [x19, #0x7b0]
00000000005b39a8	sub	x9, x9, x8
00000000005b39ac	cmp	x9, #0x10
00000000005b39b0	b.hi	0x5b3990
00000000005b39b4	lsr	x8, x9, #3
00000000005b39b8	cmp	x8, #0x1
00000000005b39bc	b.eq	0x5b39d0
00000000005b39c0	cmp	x8, #0x2
00000000005b39c4	b.ne	0x5b39d8
00000000005b39c8	mov	w8, #0x400
00000000005b39cc	b	0x5b39d4
00000000005b39d0	mov	w8, #0x200
00000000005b39d4	str	x8, [x19, #0x7c0]
00000000005b39d8	sub	x0, x29, #0xd0
00000000005b39dc	mov	w1, #-0x1
00000000005b39e0	bl	__ZN5ccSetC1Ei
00000000005b39e4	add	x8, x19, #0xa50
00000000005b39e8	str	x8, [sp, #0x10]
00000000005b39ec	ldr	w8, [x19, #0xaa0]
00000000005b39f0	cmn	w8, #0x1
00000000005b39f4	b.eq	0x5b3c44
00000000005b39f8	add	x20, x19, #0x300
00000000005b39fc	mov	x0, x20
00000000005b3a00	ldr	x1, [sp, #0x10]
00000000005b3a04	bl	__ZNK5ccSet8ContainsERKS_
00000000005b3a08	tbnz	w0, #0x0, 0x5b3c44
00000000005b3a0c	sub	x0, x29, #0xd0
00000000005b3a10	ldr	x1, [sp, #0x10]
00000000005b3a14	bl	__ZN5ccSetaSERKS_
00000000005b3a18	add	x0, sp, #0xf0
00000000005b3a1c	mov	w1, #-0x1
00000000005b3a20	bl	__ZN5ccSetC1Ei
00000000005b3a24	add	x0, x19, #0x7d8
00000000005b3a28	add	x8, sp, #0x90
00000000005b3a2c	sub	x1, x29, #0xd0
00000000005b3a30	bl	__ZNK5ccSetmiERKS_
00000000005b3a34	ldr	x0, [x19, #0x778]
00000000005b3a38	bl	__ZN11sdgChainMgr12LongestChainEv
00000000005b3a3c	ldur	w8, [x29, #-0x80]
00000000005b3a40	cmn	w8, #0x1
00000000005b3a44	b.eq	0x5b3bb0
00000000005b3a48	mov	x21, x0
00000000005b3a4c	adrp	x23, 1090 ; 0x9f5000
00000000005b3a50	add	x23, x23, #0xca0
00000000005b3a54	mov	x24, #0x7bdf
00000000005b3a58	movk	x24, #0xbdef, lsl #16
00000000005b3a5c	movk	x24, #0xdef7, lsl #32
00000000005b3a60	movk	x24, #0xef7b, lsl #48
00000000005b3a64	mov	w25, #0xf8
00000000005b3a68	mov	w26, w0
00000000005b3a6c	sub	x0, x29, #0xd0
00000000005b3a70	mov	w1, #-0x1
00000000005b3a74	bl	__ZNK5ccSet7NextMemEi
00000000005b3a78	mov	x1, x0
00000000005b3a7c	ldr	x0, [x19, #0x30]
00000000005b3a80	add	x8, sp, #0x38
00000000005b3a84	add	x2, sp, #0x90
00000000005b3a88	bl	__ZNK5ccAdj7Path_AAEiRK5ccSet
00000000005b3a8c	cmn	w21, #0x1
00000000005b3a90	b.eq	0x5b3b3c
00000000005b3a94	tbnz	w21, #0x1f, 0x5b3ac0
00000000005b3a98	ldr	x8, [x19, #0x778]
00000000005b3a9c	ldp	x8, x9, [x8, #0x58]
00000000005b3aa0	sub	x9, x9, x8
00000000005b3aa4	asr	x9, x9, #3
00000000005b3aa8	mul	x9, x9, x24
00000000005b3aac	madd	x8, x26, x25, x8
00000000005b3ab0	add	x8, x8, #0x58
00000000005b3ab4	cmp	x9, x26
00000000005b3ab8	csel	x0, x8, x23, hi
00000000005b3abc	b	0x5b3ac4
00000000005b3ac0	mov	x0, x23
00000000005b3ac4	add	x1, sp, #0xf0
00000000005b3ac8	bl	__ZNK5ccSet10IntersectsERKS_
00000000005b3acc	mov	x22, x0
00000000005b3ad0	tbnz	w21, #0x1f, 0x5b3afc
00000000005b3ad4	ldr	x8, [x19, #0x778]
00000000005b3ad8	ldp	x8, x9, [x8, #0x58]
00000000005b3adc	sub	x9, x9, x8
00000000005b3ae0	asr	x9, x9, #3
00000000005b3ae4	mul	x9, x9, x24
00000000005b3ae8	madd	x8, x26, x25, x8
00000000005b3aec	add	x8, x8, #0x58
00000000005b3af0	cmp	x9, x26
00000000005b3af4	csel	x0, x8, x23, hi
00000000005b3af8	b	0x5b3b00
00000000005b3afc	mov	x0, x23
00000000005b3b00	add	x1, sp, #0x38
00000000005b3b04	bl	__ZNK5ccSet10IntersectsERKS_
00000000005b3b08	cmp	w22, w0
00000000005b3b0c	b.eq	0x5b3b3c
00000000005b3b10	tbnz	w21, #0x1f, 0x5b3b74
00000000005b3b14	ldr	x8, [x19, #0x778]
00000000005b3b18	ldp	x8, x9, [x8, #0x58]
00000000005b3b1c	sub	x9, x9, x8
00000000005b3b20	asr	x9, x9, #3
00000000005b3b24	mul	x9, x9, x24
00000000005b3b28	madd	x8, x26, x25, x8
00000000005b3b2c	add	x8, x8, #0x58
00000000005b3b30	cmp	x9, x26
00000000005b3b34	csel	x0, x8, x23, hi
00000000005b3b38	b	0x5b3b78
00000000005b3b3c	ldr	w22, [sp, #0x8c]
00000000005b3b40	tbz	w22, #0x1f, 0x5b3b54
00000000005b3b44	add	x0, sp, #0x38
00000000005b3b48	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005b3b4c	mov	x22, x0
00000000005b3b50	str	w0, [sp, #0x8c]
00000000005b3b54	ldr	w0, [sp, #0x144]
00000000005b3b58	tbz	w0, #0x1f, 0x5b3b68
00000000005b3b5c	add	x0, sp, #0xf0
00000000005b3b60	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005b3b64	str	w0, [sp, #0x144]
00000000005b3b68	cmp	w22, w0
00000000005b3b6c	b.gt	0x5b3b84
00000000005b3b70	b	0x5b3b90
00000000005b3b74	mov	x0, x23
00000000005b3b78	add	x1, sp, #0x38
00000000005b3b7c	bl	__ZNK5ccSet10IntersectsERKS_
00000000005b3b80	tbz	w0, #0x0, 0x5b3b90
00000000005b3b84	add	x0, sp, #0xf0
00000000005b3b88	add	x1, sp, #0x38
00000000005b3b8c	bl	__ZN5ccSetaSERKS_
00000000005b3b90	sub	x0, x29, #0xd0
00000000005b3b94	add	x1, sp, #0x38
00000000005b3b98	bl	__ZN5ccSetmIERKS_
00000000005b3b9c	add	x0, sp, #0x38
00000000005b3ba0	bl	__ZN5ccSetD1Ev
00000000005b3ba4	ldur	w8, [x29, #-0x80]
00000000005b3ba8	cmn	w8, #0x1
00000000005b3bac	b.ne	0x5b3a6c
00000000005b3bb0	sub	x0, x29, #0xd0
00000000005b3bb4	add	x1, sp, #0xf0
00000000005b3bb8	bl	__ZN5ccSetaSERKS_
00000000005b3bbc	sub	x0, x29, #0xd0
00000000005b3bc0	mov	w1, #-0x1
00000000005b3bc4	bl	__ZNK5ccSet7NextMemEi
00000000005b3bc8	mov	x21, x0
00000000005b3bcc	mov	w22, #0x38
00000000005b3bd0	cmn	w21, #0x1
00000000005b3bd4	b.eq	0x5b3c34
00000000005b3bd8	ldr	x8, [x19, #0x30]
00000000005b3bdc	ldr	x8, [x8, #0x38]
00000000005b3be0	smull	x9, w21, w22
00000000005b3be4	ldr	w8, [x8, x9]
00000000005b3be8	cmp	w8, #0x1
00000000005b3bec	b.le	0x5b3c10
00000000005b3bf0	mov	x0, x20
00000000005b3bf4	mov	x1, x21
00000000005b3bf8	bl	__ZNK5ccSet5IsMemEi
00000000005b3bfc	tbnz	w0, #0x0, 0x5b3c10
00000000005b3c00	mov	x0, x19
00000000005b3c04	mov	x1, x21
00000000005b3c08	bl	__ZN3SDG22AllNeighborsHaveCoordsEi
00000000005b3c0c	cbnz	w0, 0x5b3c20
00000000005b3c10	sub	x0, x29, #0xd0
00000000005b3c14	mov	x1, x21
00000000005b3c18	mov	w2, #0x0
00000000005b3c1c	bl	__ZN5ccSet6SetMemEib
00000000005b3c20	sub	x0, x29, #0xd0
00000000005b3c24	mov	x1, x21
00000000005b3c28	bl	__ZNK5ccSet7NextMemEi
00000000005b3c2c	mov	x21, x0
00000000005b3c30	b	0x5b3bd0
00000000005b3c34	add	x0, sp, #0x90
00000000005b3c38	bl	__ZN5ccSetD1Ev
00000000005b3c3c	add	x0, sp, #0xf0
00000000005b3c40	bl	__ZN5ccSetD1Ev
00000000005b3c44	ldur	w8, [x29, #-0x80]
00000000005b3c48	cmn	w8, #0x1
00000000005b3c4c	b.ne	0x5b3c74
00000000005b3c50	sub	x0, x29, #0xd0
00000000005b3c54	ldr	x1, [sp, #0x10]
00000000005b3c58	bl	__ZN5ccSetaSERKS_
00000000005b3c5c	ldur	w8, [x29, #-0x80]
00000000005b3c60	cmn	w8, #0x1
00000000005b3c64	b.ne	0x5b3c74
00000000005b3c68	add	x1, x19, #0x7d8
00000000005b3c6c	sub	x0, x29, #0xd0
00000000005b3c70	bl	__ZN5ccSetaSERKS_
00000000005b3c74	add	x3, x19, #0x7a0
00000000005b3c78	mov	w20, #0x1
00000000005b3c7c	sub	x2, x29, #0xd0
00000000005b3c80	mov	x0, x19
00000000005b3c84	mov	w1, #0x1
00000000005b3c88	str	x3, [sp, #0x28]
00000000005b3c8c	bl	__ZN3SDG5Red_QEiRK5ccSetRNSt3__15dequeIiNS3_9allocatorIiEEEE
00000000005b3c90	strb	w20, [x19, #0xc20]
00000000005b3c94	ldr	x8, [x19, #0x7c8]
00000000005b3c98	cbz	x8, 0x5b42ac
00000000005b3c9c	mov	w22, #0x0
00000000005b3ca0	add	x9, x19, #0xc0c
00000000005b3ca4	str	x9, [sp, #0x30]
00000000005b3ca8	add	x23, x19, #0xb58
00000000005b3cac	add	x10, x19, #0xca8
00000000005b3cb0	add	x9, x19, #0xc28
00000000005b3cb4	stp	x10, x9, [sp, #0x18]
00000000005b3cb8	add	x10, x19, #0x9a0
00000000005b3cbc	add	x9, x19, #0x7d8
00000000005b3cc0	stp	x9, x10, [sp]
00000000005b3cc4	adrp	x9, 933 ; 0x958000
00000000005b3cc8	ldr	d8, [x9, #0x8b8]
00000000005b3ccc	fmov	d9, #0.50000000
00000000005b3cd0	adrp	x28, 1090 ; 0x9f5000
00000000005b3cd4	add	x28, x28, #0x968
00000000005b3cd8	adrp	x9, 934 ; 0x959000
00000000005b3cdc	ldr	d10, [x9, #0x478]
00000000005b3ce0	fmov	d11, #-0.50000000
00000000005b3ce4	adrp	x20, 871 ; 0x91a000
00000000005b3ce8	add	x20, x20, #0x3a3 ; literal pool for: "%3d"
00000000005b3cec	ldr	x9, [x19, #0x7a8]
00000000005b3cf0	ldr	x10, [x19, #0x7c0]
00000000005b3cf4	lsr	x11, x10, #7
00000000005b3cf8	and	x11, x11, #0x1fffffffffffff8
00000000005b3cfc	ldr	x9, [x9, x11]
00000000005b3d00	and	x11, x10, #0x3ff
00000000005b3d04	ldr	w9, [x9, x11, lsl #2]
00000000005b3d08	str	w9, [x19, #0xc0c]
00000000005b3d0c	sub	x8, x8, #0x1
00000000005b3d10	str	x8, [x19, #0x7c8]
00000000005b3d14	add	x8, x10, #0x1
00000000005b3d18	str	x8, [x19, #0x7c0]
00000000005b3d1c	ldr	x0, [sp, #0x28]
00000000005b3d20	mov	w1, #0x1
00000000005b3d24	bl	__ZNSt3__15dequeIiNS_9allocatorIiEEE26__maybe_remove_front_spareB8ue170006Eb
00000000005b3d28	ldr	x8, [x19, #0x58]
00000000005b3d2c	add	x0, x8, #0x468
00000000005b3d30	ldr	w1, [x19, #0xc0c]
; ... (truncated 442 instructions)
```

### `SDG::Initialize()`

- **符号原名**：`__ZN3SDG10InitializeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：676 行

```asm
000000000054719c	stp	d11, d10, [sp, #-0x80]!
00000000005471a0	stp	d9, d8, [sp, #0x10]
00000000005471a4	stp	x28, x27, [sp, #0x20]
00000000005471a8	stp	x26, x25, [sp, #0x30]
00000000005471ac	stp	x24, x23, [sp, #0x40]
00000000005471b0	stp	x22, x21, [sp, #0x50]
00000000005471b4	stp	x20, x19, [sp, #0x60]
00000000005471b8	stp	x29, x30, [sp, #0x70]
00000000005471bc	add	x29, sp, #0x70
00000000005471c0	sub	sp, sp, #0x1c0
00000000005471c4	mov	x19, x0
00000000005471c8	mov	w1, #0x1
00000000005471cc	bl	__ZN3SDG8AllocateEb
00000000005471d0	adrp	x24, 1198 ; 0x9f5000
00000000005471d4	add	x24, x24, #0x4c4
00000000005471d8	ldrh	w8, [x24]
00000000005471dc	mov	w9, #0x401
00000000005471e0	tst	w8, w9
00000000005471e4	b.eq	0x547260
00000000005471e8	add	x20, x19, #0xf8
00000000005471ec	adrp	x1, 999 ; 0x92e000
00000000005471f0	add	x1, x1, #0x6ab ; literal pool for: "m_atomsToPlace_W (not final; all frags)"
00000000005471f4	sub	x0, x29, #0xd0
00000000005471f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005471fc	sub	x1, x29, #0xd0
0000000000547200	mov	x0, x20
0000000000547204	mov	w2, #-0x1
0000000000547208	bl	__ZNK5ccSet4DumpERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
000000000054720c	ldursb	w8, [x29, #-0xb9]
0000000000547210	tbz	w8, #0x1f, 0x54721c
0000000000547214	ldur	x0, [x29, #-0xd0]
0000000000547218	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054721c	ldrh	w8, [x24]
0000000000547220	mov	w9, #0x401
0000000000547224	tst	w8, w9
0000000000547228	b.eq	0x547260
000000000054722c	add	x20, x19, #0x150
0000000000547230	adrp	x1, 999 ; 0x92e000
0000000000547234	add	x1, x1, #0x6d3 ; literal pool for: "m_bondsToPlace_W (not final; all frags)"
0000000000547238	sub	x0, x29, #0xd0
000000000054723c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000547240	sub	x1, x29, #0xd0
0000000000547244	mov	x0, x20
0000000000547248	mov	w2, #-0x1
000000000054724c	bl	__ZNK5ccSet4DumpERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
0000000000547250	ldursb	w8, [x29, #-0xb9]
0000000000547254	tbz	w8, #0x1f, 0x547260
0000000000547258	ldur	x0, [x29, #-0xd0]
000000000054725c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000547260	add	x20, x19, #0xa0
0000000000547264	ldr	x0, [x19, #0x30]
0000000000547268	bl	__ZNK5ccAdj11GetFragInfoEv
000000000054726c	ldr	w1, [x0, #0x48]
0000000000547270	mov	x0, x20
0000000000547274	mov	w2, #0x0
0000000000547278	mov	w3, #0x1
000000000054727c	bl	__ZN5ccSet6ResizeEibb
0000000000547280	mov	x0, x20
0000000000547284	bl	__ZN5ccSet5clearEv
0000000000547288	ldr	w1, [x19, #0x18]
000000000054728c	sub	x0, x29, #0xd0
0000000000547290	bl	__ZN5ccSetC1Ei
0000000000547294	ldr	w1, [x19, #0x1c]
0000000000547298	add	x0, sp, #0x108
000000000054729c	bl	__ZN5ccSetC1Ei
00000000005472a0	mov	w21, #0x0
00000000005472a4	add	x22, x19, #0x150
00000000005472a8	add	x23, x19, #0xf8
00000000005472ac	ldr	x0, [x19, #0x30]
00000000005472b0	bl	__ZNK5ccAdj11GetFragInfoEv
00000000005472b4	ldr	w8, [x0, #0x48]
00000000005472b8	cmp	w21, w8
00000000005472bc	b.ge	0x547358
00000000005472c0	ldr	x0, [x19, #0x30]
00000000005472c4	bl	__ZNK5ccAdj11GetFragInfoEv
00000000005472c8	add	x0, x0, #0x50
00000000005472cc	mov	x1, x21
00000000005472d0	bl	__ZNK10ccSetArrayixEi
00000000005472d4	mov	x1, x22
00000000005472d8	bl	__ZNK5ccSet10IntersectsERKS_
00000000005472dc	tbnz	w0, #0x0, 0x547300
00000000005472e0	ldr	x0, [x19, #0x30]
00000000005472e4	bl	__ZNK5ccAdj11GetFragInfoEv
00000000005472e8	add	x0, x0, #0x18
00000000005472ec	mov	x1, x21
00000000005472f0	bl	__ZNK10ccSetArrayixEi
00000000005472f4	mov	x1, x23
00000000005472f8	bl	__ZNK5ccSet10IntersectsERKS_
00000000005472fc	cbz	w0, 0x547350
0000000000547300	mov	x0, x20
0000000000547304	mov	x1, x21
0000000000547308	mov	w2, #0x1
000000000054730c	bl	__ZN5ccSet6SetMemEib
0000000000547310	ldr	x0, [x19, #0x30]
0000000000547314	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000547318	add	x0, x0, #0x18
000000000054731c	mov	x1, x21
0000000000547320	bl	__ZNK10ccSetArrayixEi
0000000000547324	mov	x1, x0
0000000000547328	sub	x0, x29, #0xd0
000000000054732c	bl	__ZN5ccSetpLERKS_
0000000000547330	ldr	x0, [x19, #0x30]
0000000000547334	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000547338	add	x0, x0, #0x50
000000000054733c	mov	x1, x21
0000000000547340	bl	__ZNK10ccSetArrayixEi
0000000000547344	mov	x1, x0
0000000000547348	add	x0, sp, #0x108
000000000054734c	bl	__ZN5ccSetpLERKS_
0000000000547350	add	w21, w21, #0x1
0000000000547354	b	0x5472ac
0000000000547358	ldr	w8, [x19, #0x148]
000000000054735c	cmn	w8, #0x1
0000000000547360	b.ne	0x547370
0000000000547364	ldr	w8, [x19, #0x1a0]
0000000000547368	cmn	w8, #0x1
000000000054736c	b.eq	0x547ae0
0000000000547370	add	x21, x19, #0x200
0000000000547374	sub	x0, x29, #0xd0
0000000000547378	mov	x1, x21
000000000054737c	bl	__Z13ccSetToVectorIiEvRK5ccSetRNSt3__16vectorIT_NS3_9allocatorIS5_EEEE
0000000000547380	ldr	x8, [x19, #0x208]
0000000000547384	ldr	x9, [x19, #0x200]
0000000000547388	sub	x8, x8, x9
000000000054738c	add	x20, x19, #0x218
0000000000547390	ubfx	x22, x8, #2, #32
0000000000547394	cmp	w22, #0x1
0000000000547398	b.lt	0x5473bc
000000000054739c	ldr	x8, [x21]
00000000005473a0	add	x8, x8, x22, lsl #2
00000000005473a4	ldur	w1, [x8, #-0x4]
00000000005473a8	mov	x0, x20
00000000005473ac	bl	__ZN10ccSetArrayixEi
00000000005473b0	sub	x22, x22, #0x1
00000000005473b4	bl	__ZN5ccSet5clearEv
00000000005473b8	b	0x547394
00000000005473bc	ldr	x8, [x19, #0x58]
00000000005473c0	add	x0, x8, #0xb0
00000000005473c4	mov	w1, #-0x1
00000000005473c8	bl	__ZNK5ccSet7NextMemEi
00000000005473cc	mov	x21, x0
00000000005473d0	cmn	w21, #0x1
00000000005473d4	b.eq	0x547454
00000000005473d8	ldr	x8, [x19, #0x58]
00000000005473dc	ldr	x8, [x8, #0x420]
00000000005473e0	ldr	x0, [x8, w21, sxtw #3]
00000000005473e4	add	x8, sp, #0xb0
00000000005473e8	sub	x1, x29, #0xd0
00000000005473ec	bl	__ZNK5ccSetanERKS_
00000000005473f0	add	x0, sp, #0xb0
00000000005473f4	mov	w1, #-0x1
00000000005473f8	bl	__ZNK5ccSet7NextMemEi
00000000005473fc	mov	x22, x0
0000000000547400	cmn	w22, #0x1
0000000000547404	b.eq	0x547434
0000000000547408	mov	x0, x20
000000000054740c	mov	x1, x22
0000000000547410	bl	__ZN10ccSetArrayixEi
0000000000547414	mov	x1, x21
0000000000547418	mov	w2, #0x1
000000000054741c	bl	__ZN5ccSet6SetMemEib
0000000000547420	add	x0, sp, #0xb0
0000000000547424	mov	x1, x22
0000000000547428	bl	__ZNK5ccSet7NextMemEi
000000000054742c	mov	x22, x0
0000000000547430	b	0x547400
0000000000547434	add	x0, sp, #0xb0
0000000000547438	bl	__ZN5ccSetD1Ev
000000000054743c	ldr	x8, [x19, #0x58]
0000000000547440	add	x0, x8, #0xb0
0000000000547444	mov	x1, x21
0000000000547448	bl	__ZNK5ccSet7NextMemEi
000000000054744c	mov	x21, x0
0000000000547450	b	0x5473d0
0000000000547454	ldrb	w8, [x19, #0x68]
0000000000547458	tbnz	w8, #0x0, 0x547560
000000000054745c	ldrh	w8, [x24]
0000000000547460	tbnz	w8, #0x5, 0x547560
0000000000547464	ldr	x8, [x19, #0x58]
0000000000547468	add	x0, x8, #0x5f8
000000000054746c	mov	w1, #-0x1
0000000000547470	bl	__ZNK5ccSet7NextMemEi
0000000000547474	mov	x20, x0
0000000000547478	add	x21, x19, #0x250
000000000054747c	adrp	x8, 1041 ; 0x958000
0000000000547480	ldr	d9, [x8, #0x3c8]
0000000000547484	adrp	x8, 1041 ; 0x958000
0000000000547488	ldr	d10, [x8, #0x3d0]
000000000054748c	cmn	w20, #0x1
0000000000547490	b.eq	0x547560
0000000000547494	ldr	x8, [x19, #0x58]
0000000000547498	ldr	x8, [x8, #0x420]
000000000054749c	ldr	x0, [x8, w20, sxtw #3]
00000000005474a0	mov	w1, #-0x1
00000000005474a4	bl	__ZNK5ccSet7NextMemEi
00000000005474a8	mov	x22, x0
00000000005474ac	ldr	x8, [x19, #0x38]
00000000005474b0	add	x0, x8, #0x38
00000000005474b4	mov	x1, x22
00000000005474b8	bl	__ZNK10ccSetArrayixEi
00000000005474bc	sxtw	x8, w20
00000000005474c0	ldr	x9, [x19, #0x58]
00000000005474c4	ldr	x9, [x9, #0x420]
00000000005474c8	ldr	x1, [x9, x8, lsl #3]
00000000005474cc	add	x8, sp, #0xb0
00000000005474d0	bl	__ZNK5ccSetanERKS_
00000000005474d4	add	x0, sp, #0xb0
00000000005474d8	mov	w1, #-0x1
00000000005474dc	bl	__ZNK5ccSet7NextMemEi
00000000005474e0	mov	x24, x0
00000000005474e4	add	x0, sp, #0xb0
00000000005474e8	mov	x1, x24
00000000005474ec	bl	__ZNK5ccSet7NextMemEi
00000000005474f0	mov	x23, x0
00000000005474f4	add	x0, sp, #0xb0
00000000005474f8	bl	__ZN5ccSetD1Ev
00000000005474fc	mov	x0, x19
0000000000547500	mov	x1, x22
0000000000547504	mov	x2, x24
0000000000547508	bl	__ZNK3SDG10AtoA_AngleEii
000000000054750c	fmov	d8, d0
0000000000547510	mov	x0, x19
0000000000547514	mov	x1, x22
0000000000547518	mov	x2, x23
000000000054751c	bl	__ZNK3SDG10AtoA_AngleEii
0000000000547520	fsub	d0, d8, d0
0000000000547524	fadd	d1, d0, d9
0000000000547528	fcmp	d0, #0.0
000000000054752c	fcsel	d0, d1, d0, mi
0000000000547530	fcmp	d0, d10
0000000000547534	b.pl	0x547548
0000000000547538	mov	x0, x21
000000000054753c	mov	x1, x20
0000000000547540	mov	w2, #0x1
0000000000547544	bl	__ZN5ccSet6SetMemEib
0000000000547548	ldr	x8, [x19, #0x58]
000000000054754c	add	x0, x8, #0x5f8
0000000000547550	mov	x1, x20
0000000000547554	bl	__ZNK5ccSet7NextMemEi
0000000000547558	mov	x20, x0
000000000054755c	b	0x54748c
0000000000547560	add	x0, sp, #0x108
0000000000547564	mov	w1, #-0x1
0000000000547568	bl	__ZNK5ccSet7NextMemEi
000000000054756c	mov	x20, x0
0000000000547570	cmn	w20, #0x1
0000000000547574	b.eq	0x547598
0000000000547578	mov	x0, x19
000000000054757c	mov	x1, x20
0000000000547580	bl	__ZN3SDG19SetPreexistingAngleEi
; ... (truncated 426 instructions)
```

### `SDG::RD_DesignInorganicComplex(int)`

- **符号原名**：`__ZN3SDG25RD_DesignInorganicComplexEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：633 行

```asm
00000000001e4840	stp	d15, d14, [sp, #-0x90]!
00000000001e4844	stp	d13, d12, [sp, #0x10]
00000000001e4848	stp	d11, d10, [sp, #0x20]
00000000001e484c	stp	d9, d8, [sp, #0x30]
00000000001e4850	stp	x26, x25, [sp, #0x40]
00000000001e4854	stp	x24, x23, [sp, #0x50]
00000000001e4858	stp	x22, x21, [sp, #0x60]
00000000001e485c	stp	x20, x19, [sp, #0x70]
00000000001e4860	stp	x29, x30, [sp, #0x80]
00000000001e4864	add	x29, sp, #0x80
00000000001e4868	sub	sp, sp, #0x430
00000000001e486c	ldr	w8, [x0, #0x710]
00000000001e4870	cmn	w8, #0x1
00000000001e4874	b.eq	0x1e4b08
00000000001e4878	mov	x20, x1
00000000001e487c	mov	x19, x0
00000000001e4880	add	x21, x0, #0xf8
00000000001e4884	ldr	x0, [x0, #0x58]
00000000001e4888	add	x8, sp, #0xe8
00000000001e488c	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
00000000001e4890	sub	x8, x29, #0xd8
00000000001e4894	add	x1, sp, #0xe8
00000000001e4898	mov	x0, x21
00000000001e489c	bl	__ZNK5ccSetanERKS_
00000000001e48a0	add	x0, sp, #0xe8
00000000001e48a4	bl	__ZN5ccSetD1Ev
00000000001e48a8	ldr	x0, [x19, #0x58]
00000000001e48ac	add	x8, sp, #0xe8
00000000001e48b0	bl	__ZNK10ccRingInfo11FusionAtomsEv
00000000001e48b4	add	x8, sp, #0x380
00000000001e48b8	add	x0, sp, #0xe8
00000000001e48bc	sub	x1, x29, #0xd8
00000000001e48c0	bl	__ZNK5ccSetanERKS_
00000000001e48c4	add	x0, sp, #0xe8
00000000001e48c8	bl	__ZN5ccSetD1Ev
00000000001e48cc	add	x8, sp, #0x368
00000000001e48d0	str	xzr, [sp, #0x378]
00000000001e48d4	add	x23, x8, #0x8
00000000001e48d8	str	xzr, [sp, #0x370]
00000000001e48dc	str	x23, [sp, #0x368]
00000000001e48e0	add	x0, sp, #0x380
00000000001e48e4	mov	w1, #-0x1
00000000001e48e8	bl	__ZNK5ccSet7NextMemEi
00000000001e48ec	mov	x1, x0
00000000001e48f0	add	x22, sp, #0x364
00000000001e48f4	adrp	x21, 1984 ; 0x9a4000
00000000001e48f8	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001e48fc	str	w1, [sp, #0x364]
00000000001e4900	cmn	w1, #0x1
00000000001e4904	b.eq	0x1e4a38
00000000001e4908	ldr	x0, [x19, #0x28]
00000000001e490c	ldr	x8, [x0]
00000000001e4910	ldr	x8, [x8, #0x190]
00000000001e4914	blr	x8
00000000001e4918	ldr	w8, [x0, #0x14]
00000000001e491c	cmp	w8, #0xb
00000000001e4920	b.lt	0x1e4a24
00000000001e4924	ldr	x0, [x19, #0x30]
00000000001e4928	ldr	w1, [sp, #0x364]
00000000001e492c	add	x8, sp, #0x308
00000000001e4930	bl	__ZNK5ccAdj8Alpha_ABEi
00000000001e4934	ldr	x0, [x19, #0x58]
00000000001e4938	add	x8, sp, #0x2b0
00000000001e493c	mov	x1, x20
00000000001e4940	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
00000000001e4944	add	x8, sp, #0xe8
00000000001e4948	add	x0, sp, #0x308
00000000001e494c	add	x1, sp, #0x2b0
00000000001e4950	bl	__ZNK5ccSetanERKS_
00000000001e4954	add	x0, sp, #0x2b0
00000000001e4958	bl	__ZN5ccSetD1Ev
00000000001e495c	add	x0, sp, #0x308
00000000001e4960	bl	__ZN5ccSetD1Ev
00000000001e4964	ldr	x0, [x19, #0x30]
00000000001e4968	ldr	w1, [sp, #0x364]
00000000001e496c	add	x8, sp, #0x258
00000000001e4970	bl	__ZNK5ccAdj8Alpha_ABEi
00000000001e4974	ldr	x8, [x19, #0x58]
00000000001e4978	add	x1, x8, #0x1b8
00000000001e497c	add	x8, sp, #0x2b0
00000000001e4980	add	x0, sp, #0x258
00000000001e4984	bl	__ZNK5ccSetanERKS_
00000000001e4988	ldr	x0, [x19, #0x58]
00000000001e498c	add	x8, sp, #0x200
00000000001e4990	mov	x1, x20
00000000001e4994	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
00000000001e4998	add	x8, sp, #0x308
00000000001e499c	add	x0, sp, #0x2b0
00000000001e49a0	add	x1, sp, #0x200
00000000001e49a4	bl	__ZNK5ccSetanERKS_
00000000001e49a8	add	x0, sp, #0x200
00000000001e49ac	bl	__ZN5ccSetD1Ev
00000000001e49b0	add	x0, sp, #0x2b0
00000000001e49b4	bl	__ZN5ccSetD1Ev
00000000001e49b8	add	x0, sp, #0x258
00000000001e49bc	bl	__ZN5ccSetD1Ev
00000000001e49c0	ldr	w0, [sp, #0x35c]
00000000001e49c4	tbz	w0, #0x1f, 0x1e49d4
00000000001e49c8	add	x0, sp, #0x308
00000000001e49cc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001e49d0	str	w0, [sp, #0x35c]
00000000001e49d4	cmp	w0, #0x2
00000000001e49d8	b.lt	0x1e4a14
00000000001e49dc	add	x0, sp, #0x308
00000000001e49e0	add	x1, sp, #0xe8
00000000001e49e4	bl	__ZNK5ccSet8ContainsERKS_
00000000001e49e8	cbz	w0, 0x1e4a14
00000000001e49ec	str	x22, [sp, #0x2b0]
00000000001e49f0	add	x0, sp, #0x368
00000000001e49f4	add	x1, sp, #0x364
00000000001e49f8	add	x3, sp, #0x2b0
00000000001e49fc	add	x4, sp, #0x258
00000000001e4a00	mov	x2, x21
00000000001e4a04	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000001e4a08	add	x0, x0, #0x28
00000000001e4a0c	add	x1, sp, #0x308
00000000001e4a10	bl	__ZN5ccSetaSERKS_
00000000001e4a14	add	x0, sp, #0x308
00000000001e4a18	bl	__ZN5ccSetD1Ev
00000000001e4a1c	add	x0, sp, #0xe8
00000000001e4a20	bl	__ZN5ccSetD1Ev
00000000001e4a24	ldr	w1, [sp, #0x364]
00000000001e4a28	add	x0, sp, #0x380
00000000001e4a2c	bl	__ZNK5ccSet7NextMemEi
00000000001e4a30	mov	x1, x0
00000000001e4a34	b	0x1e48fc
00000000001e4a38	ldr	x8, [sp, #0x378]
00000000001e4a3c	cbz	x8, 0x1e4b00
00000000001e4a40	ldr	x1, [x19, #0x28]
00000000001e4a44	add	x0, sp, #0xe8
00000000001e4a48	bl	__ZN10ccMoleculeC1ERKS_
00000000001e4a4c	add	x0, sp, #0x308
00000000001e4a50	mov	w1, #-0x1
00000000001e4a54	bl	__ZN5ccSetC1Ei
00000000001e4a58	add	x0, sp, #0x2b0
00000000001e4a5c	mov	w1, #-0x1
00000000001e4a60	bl	__ZN5ccSetC1Ei
00000000001e4a64	ldr	x20, [sp, #0x368]
00000000001e4a68	cmp	x20, x23
00000000001e4a6c	b.eq	0x1e4ac4
00000000001e4a70	ldr	w1, [x20, #0x20]
00000000001e4a74	add	x0, sp, #0x2b0
00000000001e4a78	mov	w2, #0x1
00000000001e4a7c	bl	__ZN5ccSet6SetMemEib
00000000001e4a80	add	x1, x20, #0x28
00000000001e4a84	add	x0, sp, #0x308
00000000001e4a88	bl	__ZN5ccSetpLERKS_
00000000001e4a8c	ldr	x9, [x20, #0x8]
00000000001e4a90	cbz	x9, 0x1e4aa4
00000000001e4a94	mov	x8, x9
00000000001e4a98	ldr	x9, [x9]
00000000001e4a9c	cbnz	x9, 0x1e4a94
00000000001e4aa0	b	0x1e4ab8
00000000001e4aa4	ldr	x8, [x20, #0x10]
00000000001e4aa8	ldr	x9, [x8]
00000000001e4aac	cmp	x9, x20
00000000001e4ab0	mov	x20, x8
00000000001e4ab4	b.ne	0x1e4aa4
00000000001e4ab8	mov	x20, x8
00000000001e4abc	cmp	x8, x23
00000000001e4ac0	b.ne	0x1e4a70
00000000001e4ac4	ldr	x0, [x19, #0x30]
00000000001e4ac8	add	x8, sp, #0x258
00000000001e4acc	add	x1, sp, #0x2b0
00000000001e4ad0	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
00000000001e4ad4	ldr	w20, [sp, #0x2a8]
00000000001e4ad8	add	x0, sp, #0x258
00000000001e4adc	bl	__ZN5ccSetD1Ev
00000000001e4ae0	cmn	w20, #0x1
00000000001e4ae4	b.eq	0x1e4b10
00000000001e4ae8	add	x0, sp, #0x2b0
00000000001e4aec	bl	__ZN5ccSetD1Ev
00000000001e4af0	add	x0, sp, #0x308
00000000001e4af4	bl	__ZN5ccSetD1Ev
00000000001e4af8	add	x0, sp, #0xe8
00000000001e4afc	bl	__ZN10ccMoleculeD1Ev
00000000001e4b00	mov	w19, #0x0
00000000001e4b04	b	0x1e4fdc
00000000001e4b08	mov	w19, #0x0
00000000001e4b0c	b	0x1e4ff8
00000000001e4b10	add	x8, sp, #0x258
00000000001e4b14	sub	x0, x29, #0xd8
00000000001e4b18	add	x1, sp, #0x2b0
00000000001e4b1c	bl	__ZNK5ccSetmiERKS_
00000000001e4b20	add	x0, sp, #0x308
00000000001e4b24	bl	__ZNK5ccSet7LastMemEv
00000000001e4b28	mov	x20, x0
00000000001e4b2c	cmn	w20, #0x1
00000000001e4b30	b.eq	0x1e4b68
00000000001e4b34	ldr	x8, [sp, #0xe8]
00000000001e4b38	ldr	x8, [x8, #0x1a0]
00000000001e4b3c	add	x0, sp, #0xe8
00000000001e4b40	mov	x1, x20
00000000001e4b44	blr	x8
00000000001e4b48	bl	__ZN6ccBond6DeleteEv
00000000001e4b4c	ldr	x8, [sp, #0x1e0]
00000000001e4b50	str	xzr, [x8, w20, sxtw #3]
00000000001e4b54	add	x0, sp, #0x308
00000000001e4b58	mov	x1, x20
00000000001e4b5c	bl	__ZNK5ccSet7PrevMemEi
00000000001e4b60	mov	x20, x0
00000000001e4b64	b	0x1e4b2c
00000000001e4b68	add	x0, sp, #0xe8
00000000001e4b6c	mov	x1, #0x0
00000000001e4b70	mov	x2, #0x0
00000000001e4b74	bl	__ZN10ccMolecule8CompressEPNSt3__16vectorIiNS0_9allocatorIiEEEES5_
00000000001e4b78	ldr	w8, [x19, #0x68]
00000000001e4b7c	orr	w1, w8, #0x1000
00000000001e4b80	ldr	d0, [x19, #0x78]
00000000001e4b84	add	x0, sp, #0xe8
00000000001e4b88	sub	x2, x29, #0xd8
00000000001e4b8c	mov	x3, #0x0
00000000001e4b90	mov	x4, #0x0
00000000001e4b94	mov	x5, #0x0
00000000001e4b98	mov	x6, #0x0
00000000001e4b9c	bl	__ZN3SDG7CleanUpEP10ccMoleculejPK5ccSetS4_dP9SdgStylesP14csTimeout_BaseS4_
00000000001e4ba0	sub	x0, x29, #0xd8
00000000001e4ba4	mov	w1, #-0x1
00000000001e4ba8	bl	__ZNK5ccSet7NextMemEi
00000000001e4bac	mov	x1, x0
00000000001e4bb0	str	w1, [sp, #0x364]
00000000001e4bb4	cmn	w1, #0x1
00000000001e4bb8	b.eq	0x1e4bf8
00000000001e4bbc	ldr	x0, [x19, #0x28]
00000000001e4bc0	ldr	x8, [sp, #0x1c8]
00000000001e4bc4	ldr	x8, [x8, w1, sxtw #3]
00000000001e4bc8	ldur	q0, [x8, #0x18]
00000000001e4bcc	str	q0, [sp, #0x20]
00000000001e4bd0	ldr	x8, [x0]
00000000001e4bd4	ldr	x8, [x8, #0x190]
00000000001e4bd8	blr	x8
00000000001e4bdc	ldr	q0, [sp, #0x20]
00000000001e4be0	stur	q0, [x0, #0x18]
00000000001e4be4	ldr	w1, [sp, #0x364]
00000000001e4be8	sub	x0, x29, #0xd8
00000000001e4bec	bl	__ZNK5ccSet7NextMemEi
00000000001e4bf0	mov	x1, x0
00000000001e4bf4	b	0x1e4bb0
00000000001e4bf8	add	x0, sp, #0x200
00000000001e4bfc	bl	__ZN5ccSetC1Ei
00000000001e4c00	ldr	x24, [sp, #0x368]
00000000001e4c04	cmp	x24, x23
00000000001e4c08	b.eq	0x1e4ee8
00000000001e4c0c	fmov	d8, #0.50000000
00000000001e4c10	adrp	x8, 1908 ; 0x958000
00000000001e4c14	ldr	d10, [x8, #0x598]
00000000001e4c18	adrp	x8, 1915 ; 0x95f000
00000000001e4c1c	ldr	d11, [x8, #0x340]
00000000001e4c20	adrp	x8, 1908 ; 0x958000
00000000001e4c24	ldr	d0, [x8, #0x3d0]
; ... (truncated 383 instructions)
```

### `SDG::TreatableOverlap(ccSet const&, ccSet const&, int&, std::__1::map<int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>>>>*, double*, int*, int*, OverlapPacket*) const`

- **符号原名**：`__ZNK3SDG16TreatableOverlapERK5ccSetS2_RiPNSt3__13mapIiNS4_3setIiNS4_4lessIiEENS4_9allocatorIiEEEES8_NS9_INS4_4pairIKiSB_EEEEEEPdPiSJ_P13OverlapPacket`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：626 行

```asm
0000000000377a20	stp	d15, d14, [sp, #-0xa0]!
0000000000377a24	stp	d13, d12, [sp, #0x10]
0000000000377a28	stp	d11, d10, [sp, #0x20]
0000000000377a2c	stp	d9, d8, [sp, #0x30]
0000000000377a30	stp	x28, x27, [sp, #0x40]
0000000000377a34	stp	x26, x25, [sp, #0x50]
0000000000377a38	stp	x24, x23, [sp, #0x60]
0000000000377a3c	stp	x22, x21, [sp, #0x70]
0000000000377a40	stp	x20, x19, [sp, #0x80]
0000000000377a44	stp	x29, x30, [sp, #0x90]
0000000000377a48	add	x29, sp, #0x90
0000000000377a4c	sub	sp, sp, #0x180
0000000000377a50	mov	x25, x7
0000000000377a54	mov	x26, x6
0000000000377a58	mov	x21, x4
0000000000377a5c	mov	x19, x3
0000000000377a60	mov	x23, x2
0000000000377a64	mov	x22, x0
0000000000377a68	adrp	x8, 1581 ; 0x9a4000
0000000000377a6c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000377a70	ldr	x8, [x8]
0000000000377a74	stur	x8, [x29, #-0xa0]
0000000000377a78	stp	xzr, xzr, [sp, #0xa0]
0000000000377a7c	str	xzr, [sp, #0xb0]
0000000000377a80	add	x8, sp, #0x98
0000000000377a84	cmp	x5, #0x0
0000000000377a88	csel	x20, x8, x5, eq
0000000000377a8c	add	x24, x0, #0xb58
0000000000377a90	add	x8, sp, #0x40
0000000000377a94	mov	x0, x1
0000000000377a98	mov	x1, x24
0000000000377a9c	bl	__ZNK5ccSetanERKS_
0000000000377aa0	add	x8, sp, #0xe8
0000000000377aa4	mov	x0, x23
0000000000377aa8	mov	x1, x24
0000000000377aac	bl	__ZNK5ccSetanERKS_
0000000000377ab0	add	x1, sp, #0x40
0000000000377ab4	add	x2, sp, #0xe8
0000000000377ab8	fmov	d0, #0.50000000
0000000000377abc	add	x4, sp, #0xa0
0000000000377ac0	mov	x0, x22
0000000000377ac4	mov	x3, x19
0000000000377ac8	bl	__ZNK3SDG10Red_PotentERK5ccSetS2_RidPNSt3__16vectorI13OverlapPacketNS4_9allocatorIS6_EEEE
0000000000377acc	str	d0, [x20]
0000000000377ad0	add	x0, sp, #0xe8
0000000000377ad4	bl	__ZN5ccSetD1Ev
0000000000377ad8	add	x0, sp, #0x40
0000000000377adc	bl	__ZN5ccSetD1Ev
0000000000377ae0	cbz	x26, 0x378270
0000000000377ae4	ldr	x0, [x22, #0x88]
0000000000377ae8	ldr	w1, [x0, #0x10]
0000000000377aec	cbz	w1, 0x377b00
0000000000377af0	ldr	x8, [x0]
0000000000377af4	ldr	x8, [x8, #0x20]
0000000000377af8	blr	x8
0000000000377afc	tbnz	w0, #0x0, 0x378268
0000000000377b00	ldp	x0, x1, [sp, #0xa0]
0000000000377b04	subs	x8, x1, x0
0000000000377b08	asr	x8, x8, #4
0000000000377b0c	mov	x9, #-0x5555555555555556
0000000000377b10	movk	x9, #0xaaab
0000000000377b14	mul	x8, x8, x9
0000000000377b18	clz	x8, x8
0000000000377b1c	mov	w9, #0x7e
0000000000377b20	sub	x8, x9, x8, lsl #1
0000000000377b24	cmp	x1, x0
0000000000377b28	csel	x3, xzr, x8, eq
0000000000377b2c	add	x2, sp, #0x40
0000000000377b30	mov	w4, #0x1
0000000000377b34	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_7greaterI13OverlapPacketEEPS3_Lb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
0000000000377b38	ldp	x20, x8, [sp, #0xa0]
0000000000377b3c	cmp	x20, x8
0000000000377b40	b.eq	0x378268
0000000000377b44	stp	x26, x25, [sp, #0x18]
0000000000377b48	ldr	x8, [x29, #0x10]
0000000000377b4c	str	x8, [sp, #0x10]
0000000000377b50	add	x23, sp, #0xe8
0000000000377b54	sub	x28, x29, #0xd0
0000000000377b58	adrp	x26, 1581 ; 0x9a4000
0000000000377b5c	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000377b60	ldr	q0, [x20]
0000000000377b64	str	q0, [sp, #0x40]
0000000000377b68	ldr	q0, [x20, #0x10]
0000000000377b6c	str	q0, [sp, #0x50]
0000000000377b70	ldr	q0, [x20, #0x20]
0000000000377b74	str	q0, [sp, #0x60]
0000000000377b78	ldr	w8, [x20]
0000000000377b7c	cbz	w8, 0x377be8
0000000000377b80	cmp	w8, #0x1
0000000000377b84	b.ne	0x378170
0000000000377b88	ldr	x8, [x22, #0x30]
0000000000377b8c	ldr	w1, [x20, #0x8]
0000000000377b90	ldr	x0, [x8, #0x18]
0000000000377b94	ldr	x8, [x0]
0000000000377b98	ldr	x8, [x8, #0x1a8]
0000000000377b9c	blr	x8
0000000000377ba0	ldp	w24, w19, [x0, #0x14]
0000000000377ba4	stp	xzr, xzr, [sp, #0xf0]
0000000000377ba8	str	xzr, [sp, #0xe8]
0000000000377bac	ldr	x0, [x22, #0x30]
0000000000377bb0	ldr	w1, [x20, #0x4]
0000000000377bb4	add	x3, sp, #0xe8
0000000000377bb8	mov	x2, x24
0000000000377bbc	mov	x4, #0x0
0000000000377bc0	bl	__ZNK5ccAdj11FindPath_AAEiiRNSt3__16vectorIiNS0_9allocatorIiEEEEPK5ccSet
0000000000377bc4	ldp	x0, x8, [sp, #0xe8]
0000000000377bc8	sub	x8, x8, x0
0000000000377bcc	cmp	x8, #0xb
0000000000377bd0	b.hi	0x377d5c
0000000000377bd4	str	w19, [x20, #0x8]
0000000000377bd8	adrp	x26, 1581 ; 0x9a4000
0000000000377bdc	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000377be0	cbnz	x0, 0x377e80
0000000000377be4	b	0x378170
0000000000377be8	ldp	w19, w8, [x20, #0x4]
0000000000377bec	str	w8, [sp, #0x3c]
0000000000377bf0	ldr	x8, [x22, #0x30]
0000000000377bf4	ldr	x0, [x8, #0x18]
0000000000377bf8	ldr	x8, [x0]
0000000000377bfc	ldr	x8, [x8, #0x1a8]
0000000000377c00	mov	x1, x19
0000000000377c04	blr	x8
0000000000377c08	ldp	w24, w25, [x0, #0x14]
0000000000377c0c	stp	w24, w25, [x29, #-0xa8]
0000000000377c10	ldr	x8, [x22, #0x30]
0000000000377c14	ldr	w1, [x20, #0x8]
0000000000377c18	ldr	x0, [x8, #0x18]
0000000000377c1c	ldr	x8, [x0]
0000000000377c20	ldr	x8, [x8, #0x1a8]
0000000000377c24	blr	x8
0000000000377c28	ldp	w27, w26, [x0, #0x14]
0000000000377c2c	stp	w27, w26, [x29, #-0xb0]
0000000000377c30	ldr	x0, [x22, #0x28]
0000000000377c34	ldr	x8, [x0]
0000000000377c38	ldr	x8, [x8, #0x198]
0000000000377c3c	mov	x1, x24
0000000000377c40	blr	x8
0000000000377c44	ldp	d8, d9, [x0, #0x18]
0000000000377c48	stp	d8, d9, [sp, #0xe8]
0000000000377c4c	ldr	x0, [x22, #0x28]
0000000000377c50	ldr	x8, [x0]
0000000000377c54	ldr	x8, [x8, #0x198]
0000000000377c58	mov	x1, x25
0000000000377c5c	blr	x8
0000000000377c60	ldp	d10, d11, [x0, #0x18]
0000000000377c64	stp	d10, d11, [sp, #0xf8]
0000000000377c68	ldr	x0, [x22, #0x28]
0000000000377c6c	ldr	x8, [x0]
0000000000377c70	ldr	x8, [x8, #0x198]
0000000000377c74	mov	x1, x27
0000000000377c78	blr	x8
0000000000377c7c	ldp	d12, d13, [x0, #0x18]
0000000000377c80	stp	d12, d13, [x29, #-0xd0]
0000000000377c84	ldr	x0, [x22, #0x28]
0000000000377c88	ldr	x8, [x0]
0000000000377c8c	ldr	x8, [x8, #0x198]
0000000000377c90	mov	x1, x26
0000000000377c94	blr	x8
0000000000377c98	mov	x10, #0x0
0000000000377c9c	mov	w8, #0x0
0000000000377ca0	mov	w9, #0x0
0000000000377ca4	ldp	d7, d16, [x0, #0x18]
0000000000377ca8	stp	d7, d16, [x29, #-0xc0]
0000000000377cac	mov	w13, #0x1
0000000000377cb0	mov	x12, #0x0
0000000000377cb4	mov	x11, x13
0000000000377cb8	add	x13, x23, x10, lsl #4
0000000000377cbc	ldp	d0, d1, [x13]
0000000000377cc0	mov	w13, #0x1
0000000000377cc4	add	x14, x28, x12, lsl #4
0000000000377cc8	ldp	d2, d3, [x14]
0000000000377ccc	fsub	d2, d0, d2
0000000000377cd0	fsub	d3, d1, d3
0000000000377cd4	fmul	d3, d3, d3
0000000000377cd8	fmadd	d2, d2, d2, d3
0000000000377cdc	add	x14, x23, w9, uxtw #4
0000000000377ce0	add	x15, x28, w8, uxtw #4
0000000000377ce4	ldp	d3, d4, [x14]
0000000000377ce8	ldp	d5, d6, [x15]
0000000000377cec	fsub	d3, d3, d5
0000000000377cf0	mov	x14, x13
0000000000377cf4	fsub	d4, d4, d6
0000000000377cf8	fmul	d4, d4, d4
0000000000377cfc	fmadd	d3, d3, d3, d4
0000000000377d00	fcmp	d2, d3
0000000000377d04	csel	w9, w10, w9, mi
0000000000377d08	csel	w8, w12, w8, mi
0000000000377d0c	mov	w12, #0x1
0000000000377d10	mov	w13, #0x0
0000000000377d14	tbnz	w14, #0x0, 0x377cc4
0000000000377d18	mov	w13, #0x0
0000000000377d1c	mov	w10, #0x1
0000000000377d20	tbnz	w11, #0x0, 0x377cb0
0000000000377d24	sub	x11, x29, #0xa8
0000000000377d28	ldr	w10, [x11, w9, uxtw #2]
0000000000377d2c	sub	x12, x29, #0xb0
0000000000377d30	ldr	w1, [x12, w8, uxtw #2]
0000000000377d34	stp	w10, w1, [x20, #0x4]
0000000000377d38	cmp	w10, w1
0000000000377d3c	b.ne	0x377dd0
0000000000377d40	mov	w10, #0x1
0000000000377d44	sub	w9, w10, w9
0000000000377d48	ldr	w9, [x11, w9, uxtw #2]
0000000000377d4c	sub	w8, w10, w8
0000000000377d50	ldr	w8, [x12, w8, uxtw #2]
0000000000377d54	stp	w9, w8, [x20, #0x4]
0000000000377d58	b	0x378160
0000000000377d5c	ldr	x8, [x22, #0x58]
0000000000377d60	ldr	w1, [x20, #0x8]
0000000000377d64	add	x0, x8, #0x4c0
0000000000377d68	bl	__ZNK5ccSet5IsMemEi
0000000000377d6c	cbz	w0, 0x377e64
0000000000377d70	stp	xzr, xzr, [x29, #-0xc8]
0000000000377d74	stur	xzr, [x29, #-0xd0]
0000000000377d78	ldr	x0, [x22, #0x30]
0000000000377d7c	ldr	w1, [x20, #0x4]
0000000000377d80	sub	x3, x29, #0xd0
0000000000377d84	mov	x2, x19
0000000000377d88	mov	x4, #0x0
0000000000377d8c	bl	__ZNK5ccAdj11FindPath_AAEiiRNSt3__16vectorIiNS0_9allocatorIiEEEEPK5ccSet
0000000000377d90	ldp	x0, x8, [x29, #-0xd0]
0000000000377d94	sub	x8, x8, x0
0000000000377d98	asr	x8, x8, #2
0000000000377d9c	ldp	x10, x9, [sp, #0xe8]
0000000000377da0	sub	x9, x9, x10
0000000000377da4	cmp	x8, x9, asr #2
0000000000377da8	adrp	x26, 1581 ; 0x9a4000
0000000000377dac	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000377db0	b.ls	0x377e8c
0000000000377db4	str	w19, [x20, #0x8]
0000000000377db8	cbz	x0, 0x377dc4
0000000000377dbc	stur	x0, [x29, #-0xc8]
0000000000377dc0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000377dc4	ldr	x0, [sp, #0xe8]
0000000000377dc8	cbnz	x0, 0x377e80
0000000000377dcc	b	0x378170
0000000000377dd0	stp	d16, d7, [sp, #0x28]
0000000000377dd4	ldr	x0, [x22, #0x28]
0000000000377dd8	ldr	x8, [x0]
0000000000377ddc	ldr	x8, [x8, #0x198]
0000000000377de0	blr	x8
0000000000377de4	ldp	d14, d15, [x0, #0x18]
0000000000377de8	ldr	w1, [x20, #0x4]
0000000000377dec	ldr	x0, [x22, #0x28]
0000000000377df0	ldr	x8, [x0]
0000000000377df4	ldr	x8, [x8, #0x198]
0000000000377df8	blr	x8
0000000000377dfc	ldp	d0, d1, [x0, #0x18]
0000000000377e00	fsub	d0, d14, d0
0000000000377e04	fsub	d1, d15, d1
; ... (truncated 376 instructions)
```

### `SDG::AdjustRingBondsToRedraw()`

- **符号原名**：`__ZN3SDG23AdjustRingBondsToRedrawEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：619 行

```asm
00000000005485e4	stp	x28, x27, [sp, #-0x50]!
00000000005485e8	stp	x24, x23, [sp, #0x10]
00000000005485ec	stp	x22, x21, [sp, #0x20]
00000000005485f0	stp	x20, x19, [sp, #0x30]
00000000005485f4	stp	x29, x30, [sp, #0x40]
00000000005485f8	add	x29, sp, #0x40
00000000005485fc	sub	sp, sp, #0x440
0000000000548600	mov	x20, x0
0000000000548604	ldr	w1, [x0, #0x1c]
0000000000548608	sub	x0, x29, #0x98
000000000054860c	bl	__ZN5ccSetC1Ei
0000000000548610	ldr	w1, [x20, #0x1c]
0000000000548614	sub	x0, x29, #0xf0
0000000000548618	bl	__ZN5ccSetC1Ei
000000000054861c	ldr	w1, [x20, #0x18]
0000000000548620	add	x0, sp, #0x338
0000000000548624	bl	__ZN5ccSetC1Ei
0000000000548628	ldr	w1, [x20, #0x18]
000000000054862c	add	x0, sp, #0x2e0
0000000000548630	bl	__ZN5ccSetC1Ei
0000000000548634	ldr	w1, [x20, #0x1c]
0000000000548638	add	x0, sp, #0x288
000000000054863c	bl	__ZN5ccSetC1Ei
0000000000548640	ldr	x8, [x20, #0x58]
0000000000548644	add	x0, x8, #0x5f8
0000000000548648	mov	w1, #-0x1
000000000054864c	bl	__ZNK5ccSet7NextMemEi
0000000000548650	mov	x21, x0
0000000000548654	add	x19, x20, #0x150
0000000000548658	cmn	w21, #0x1
000000000054865c	b.eq	0x5486e0
0000000000548660	ldr	x8, [x20, #0x58]
0000000000548664	ldr	x8, [x8, #0x420]
0000000000548668	ldr	x8, [x8, w21, sxtw #3]
000000000054866c	add	x22, x8, #0x58
0000000000548670	mov	x0, x19
0000000000548674	mov	x1, x22
0000000000548678	bl	__ZNK5ccSet8ContainsERKS_
000000000054867c	sxtw	x23, w21
0000000000548680	cbz	w0, 0x5486a0
0000000000548684	ldr	x8, [x20, #0x58]
0000000000548688	ldr	x8, [x8, #0x420]
000000000054868c	ldr	x1, [x8, x23, lsl #3]
0000000000548690	add	x0, sp, #0x338
0000000000548694	bl	__ZN5ccSetpLERKS_
0000000000548698	sub	x0, x29, #0x98
000000000054869c	b	0x5486b4
00000000005486a0	mov	x0, x19
00000000005486a4	mov	x1, x22
00000000005486a8	bl	__ZNK5ccSet10IntersectsERKS_
00000000005486ac	cbz	w0, 0x5486c8
00000000005486b0	add	x0, sp, #0x288
00000000005486b4	ldr	x8, [x20, #0x58]
00000000005486b8	ldr	x8, [x8, #0x420]
00000000005486bc	ldr	x8, [x8, x23, lsl #3]
00000000005486c0	add	x1, x8, #0x58
00000000005486c4	bl	__ZN5ccSetpLERKS_
00000000005486c8	ldr	x8, [x20, #0x58]
00000000005486cc	add	x0, x8, #0x5f8
00000000005486d0	mov	x1, x21
00000000005486d4	bl	__ZNK5ccSet7NextMemEi
00000000005486d8	mov	x21, x0
00000000005486dc	b	0x548658
00000000005486e0	add	x8, sp, #0x1d8
00000000005486e4	add	x0, sp, #0x288
00000000005486e8	sub	x1, x29, #0x98
00000000005486ec	bl	__ZNK5ccSetmiERKS_
00000000005486f0	add	x8, sp, #0x230
00000000005486f4	add	x0, sp, #0x1d8
00000000005486f8	mov	x1, x19
00000000005486fc	bl	__ZNK5ccSetanERKS_
0000000000548700	add	x0, sp, #0x1d8
0000000000548704	bl	__ZN5ccSetD1Ev
0000000000548708	ldr	w8, [sp, #0x280]
000000000054870c	cmn	w8, #0x1
0000000000548710	b.eq	0x548d10
0000000000548714	adrp	x23, 1197 ; 0x9f5000
0000000000548718	add	x23, x23, #0x4c4
000000000054871c	ldrh	w8, [x23]
0000000000548720	mov	w9, #0x401
0000000000548724	tst	w8, w9
0000000000548728	b.eq	0x54878c
000000000054872c	adrp	x1, 998 ; 0x92e000
0000000000548730	add	x1, x1, #0x70d ; literal pool for: "bsIncompleteRingBds_initial"
0000000000548734	add	x0, sp, #0x1d8
0000000000548738	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000054873c	add	x0, sp, #0x230
0000000000548740	add	x1, sp, #0x1d8
0000000000548744	mov	w2, #0xc
0000000000548748	bl	__ZNK5ccSet4WSNZERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
000000000054874c	ldrsb	w8, [sp, #0x1ef]
0000000000548750	tbz	w8, #0x1f, 0x54875c
0000000000548754	ldr	x0, [sp, #0x1d8]
0000000000548758	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054875c	adrp	x1, 998 ; 0x92e000
0000000000548760	add	x1, x1, #0x729 ; literal pool for: "bsCompleteRingBds"
0000000000548764	add	x0, sp, #0x1d8
0000000000548768	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000054876c	sub	x0, x29, #0x98
0000000000548770	add	x1, sp, #0x1d8
0000000000548774	mov	w2, #0xc
0000000000548778	bl	__ZNK5ccSet4WSNZERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
000000000054877c	ldrsb	w8, [sp, #0x1ef]
0000000000548780	tbz	w8, #0x1f, 0x54878c
0000000000548784	ldr	x0, [sp, #0x1d8]
0000000000548788	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054878c	add	x0, sp, #0x1d8
0000000000548790	mov	w1, #-0x1
0000000000548794	bl	__ZN5ccSetC1Ei
0000000000548798	add	x0, sp, #0x180
000000000054879c	add	x1, sp, #0x230
00000000005487a0	bl	__ZN5ccSetC1ERKS_
00000000005487a4	add	x0, sp, #0x180
00000000005487a8	mov	w1, #-0x1
00000000005487ac	bl	__ZNK5ccSet7NextMemEi
00000000005487b0	mov	x21, x0
00000000005487b4	cmn	w21, #0x1
00000000005487b8	b.eq	0x54881c
00000000005487bc	ldr	x8, [x20, #0x58]
00000000005487c0	add	x0, x8, #0x1b8
00000000005487c4	mov	x1, x21
00000000005487c8	bl	__ZNK5ccSet5IsMemEi
00000000005487cc	tbnz	w0, #0x0, 0x548808
00000000005487d0	ldr	x0, [x20, #0x58]
00000000005487d4	add	x8, sp, #0x128
00000000005487d8	mov	x1, x21
00000000005487dc	mov	w2, #0x0
00000000005487e0	bl	__ZNK10ccRingInfo13GetBondsRingsEiNS_8RingTypeE
00000000005487e4	add	x0, sp, #0x128
00000000005487e8	mov	w1, #-0x1
00000000005487ec	bl	__ZNK5ccSet7NextMemEi
00000000005487f0	mov	x1, x0
00000000005487f4	add	x0, sp, #0x1d8
00000000005487f8	mov	w2, #0x1
00000000005487fc	bl	__ZN5ccSet6SetMemEib
0000000000548800	add	x0, sp, #0x128
0000000000548804	bl	__ZN5ccSetD1Ev
0000000000548808	add	x0, sp, #0x180
000000000054880c	mov	x1, x21
0000000000548810	bl	__ZNK5ccSet7NextMemEi
0000000000548814	mov	x21, x0
0000000000548818	b	0x5487b4
000000000054881c	ldr	x0, [x20, #0x58]
0000000000548820	add	x8, sp, #0x128
0000000000548824	add	x1, sp, #0x1d8
0000000000548828	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
000000000054882c	sub	x0, x29, #0xf0
0000000000548830	add	x1, sp, #0x128
0000000000548834	bl	__ZN5ccSetpLERKS_
0000000000548838	add	x0, sp, #0x128
000000000054883c	bl	__ZN5ccSetD1Ev
0000000000548840	ldr	x0, [x20, #0x58]
0000000000548844	ldr	x8, [x0, #0x440]
0000000000548848	ldr	x9, [x0, #0x438]
000000000054884c	sub	x8, x8, x9
0000000000548850	lsr	x8, x8, #3
0000000000548854	mov	w24, #0x8ba3
0000000000548858	movk	w24, #0xba2e, lsl #16
000000000054885c	mul	w8, w8, w24
0000000000548860	cmp	w8, #0x1
0000000000548864	b.lt	0x5489a8
0000000000548868	mov	w21, #0x0
000000000054886c	add	x8, sp, #0x128
0000000000548870	mov	x1, x21
0000000000548874	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
0000000000548878	add	x0, sp, #0x128
000000000054887c	sub	x1, x29, #0xf0
0000000000548880	bl	__ZNK5ccSet10IntersectsERKS_
0000000000548884	mov	x22, x0
0000000000548888	add	x0, sp, #0x128
000000000054888c	bl	__ZN5ccSetD1Ev
0000000000548890	cbz	w22, 0x548984
0000000000548894	ldr	x8, [x20, #0x58]
0000000000548898	add	x0, x8, #0x1b8
000000000054889c	add	x8, sp, #0xd0
00000000005488a0	sub	x1, x29, #0xf0
00000000005488a4	bl	__ZNK5ccSetanERKS_
00000000005488a8	ldr	x0, [x20, #0x58]
00000000005488ac	add	x8, sp, #0x78
00000000005488b0	mov	x1, x21
00000000005488b4	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
00000000005488b8	add	x8, sp, #0x128
00000000005488bc	add	x0, sp, #0xd0
00000000005488c0	add	x1, sp, #0x78
00000000005488c4	bl	__ZNK5ccSetanERKS_
00000000005488c8	add	x0, sp, #0x78
00000000005488cc	bl	__ZN5ccSetD1Ev
00000000005488d0	add	x0, sp, #0xd0
00000000005488d4	bl	__ZN5ccSetD1Ev
00000000005488d8	ldr	w0, [sp, #0x17c]
00000000005488dc	tbz	w0, #0x1f, 0x5488ec
00000000005488e0	add	x0, sp, #0x128
00000000005488e4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005488e8	str	w0, [sp, #0x17c]
00000000005488ec	cmp	w0, #0x2
00000000005488f0	b.lt	0x54897c
00000000005488f4	ldr	x0, [x20, #0x38]
00000000005488f8	add	x8, sp, #0x78
00000000005488fc	add	x1, sp, #0x128
0000000000548900	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
0000000000548904	ldr	x0, [x20, #0x30]
0000000000548908	add	x8, sp, #0x20
000000000054890c	add	x1, sp, #0x128
0000000000548910	bl	__ZNK5ccAdj12JoiningAtomsERK5ccSet
0000000000548914	add	x8, sp, #0xd0
0000000000548918	add	x0, sp, #0x78
000000000054891c	add	x1, sp, #0x20
0000000000548920	bl	__ZNK5ccSetmiERKS_
0000000000548924	add	x0, sp, #0x20
0000000000548928	bl	__ZN5ccSetD1Ev
000000000054892c	add	x0, sp, #0x78
0000000000548930	bl	__ZN5ccSetD1Ev
0000000000548934	ldr	w0, [sp, #0x124]
0000000000548938	tbz	w0, #0x1f, 0x548948
000000000054893c	add	x0, sp, #0xd0
0000000000548940	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000548944	str	w0, [sp, #0x124]
0000000000548948	cmp	w0, #0x3
000000000054894c	b.lt	0x548974
0000000000548950	ldr	x0, [x20, #0x58]
0000000000548954	add	x8, sp, #0x78
0000000000548958	mov	x1, x21
000000000054895c	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
0000000000548960	sub	x0, x29, #0xf0
0000000000548964	add	x1, sp, #0x78
0000000000548968	bl	__ZN5ccSetpLERKS_
000000000054896c	add	x0, sp, #0x78
0000000000548970	bl	__ZN5ccSetD1Ev
0000000000548974	add	x0, sp, #0xd0
0000000000548978	bl	__ZN5ccSetD1Ev
000000000054897c	add	x0, sp, #0x128
0000000000548980	bl	__ZN5ccSetD1Ev
0000000000548984	add	w21, w21, #0x1
0000000000548988	ldr	x0, [x20, #0x58]
000000000054898c	ldr	x8, [x0, #0x440]
0000000000548990	ldr	x9, [x0, #0x438]
0000000000548994	sub	x8, x8, x9
0000000000548998	lsr	x8, x8, #3
000000000054899c	mul	w8, w8, w24
00000000005489a0	cmp	w21, w8
00000000005489a4	b.lt	0x54886c
00000000005489a8	add	x0, sp, #0x180
00000000005489ac	sub	x1, x29, #0xf0
00000000005489b0	bl	__ZN5ccSetmIERKS_
00000000005489b4	ldr	x21, [x20, #0x58]
00000000005489b8	add	x8, sp, #0xd0
00000000005489bc	add	x1, sp, #0x180
00000000005489c0	mov	x0, x21
00000000005489c4	mov	w2, #0x0
00000000005489c8	mov	w3, #0x0
; ... (truncated 369 instructions)
```

### `SDG::RD_AttachThing(int, int, int, ccRingTransit&, int, int, int, double, double)`

- **符号原名**：`__ZN3SDG14RD_AttachThingEiiiR13ccRingTransitiiidd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：558 行

```asm
00000000001f35c0	sub	sp, sp, #0x130
00000000001f35c4	stp	d15, d14, [sp, #0x90]
00000000001f35c8	stp	d13, d12, [sp, #0xa0]
00000000001f35cc	stp	d11, d10, [sp, #0xb0]
00000000001f35d0	stp	d9, d8, [sp, #0xc0]
00000000001f35d4	stp	x28, x27, [sp, #0xd0]
00000000001f35d8	stp	x26, x25, [sp, #0xe0]
00000000001f35dc	stp	x24, x23, [sp, #0xf0]
00000000001f35e0	stp	x22, x21, [sp, #0x100]
00000000001f35e4	stp	x20, x19, [sp, #0x110]
00000000001f35e8	stp	x29, x30, [sp, #0x120]
00000000001f35ec	add	x29, sp, #0x120
00000000001f35f0	fmov	d8, d1
00000000001f35f4	fmov	d9, d0
00000000001f35f8	mov	x21, x7
00000000001f35fc	mov	x22, x6
00000000001f3600	mov	x28, x5
00000000001f3604	mov	x19, x4
00000000001f3608	mov	x25, x3
00000000001f360c	mov	x24, x2
00000000001f3610	mov	x23, x1
00000000001f3614	mov	x20, x0
00000000001f3618	ldr	x8, [x0, #0x58]
00000000001f361c	ldr	x8, [x8, #0x420]
00000000001f3620	ldr	x26, [x8, w1, sxtw #3]
00000000001f3624	ldr	w27, [x26, #0x54]
00000000001f3628	tbz	w27, #0x1f, 0x1f363c
00000000001f362c	mov	x0, x26
00000000001f3630	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001f3634	mov	x27, x0
00000000001f3638	str	w0, [x26, #0x54]
00000000001f363c	sxtw	x26, w27
00000000001f3640	add	x0, sp, #0x70
00000000001f3644	mov	x1, x26
00000000001f3648	bl	__ZNSt3__16vectorI9ccPoint2DNS_9allocatorIS1_EEEC2Em
00000000001f364c	add	x0, sp, #0x58
00000000001f3650	mov	x1, x26
00000000001f3654	bl	__ZNSt3__16vectorI8ccSectorNS_9allocatorIS1_EEEC2Em
00000000001f3658	cmp	w27, w21
00000000001f365c	b.ne	0x1f368c
00000000001f3660	ldr	d0, [x20, #0x78]
00000000001f3664	fabd	d0, d9, d0
00000000001f3668	stp	xzr, xzr, [sp, #0x40]
00000000001f366c	stp	xzr, xzr, [sp, #0x30]
00000000001f3670	adrp	x8, 1900 ; 0x95f000
00000000001f3674	ldr	d1, [x8, #0x3e0]
00000000001f3678	fcmp	d0, d1
00000000001f367c	b.pl	0x1f3694
00000000001f3680	mov	x1, x22
00000000001f3684	mov	x2, x21
00000000001f3688	b	0x1f3770
00000000001f368c	stp	xzr, xzr, [sp, #0x40]
00000000001f3690	stp	xzr, xzr, [sp, #0x30]
00000000001f3694	adrp	x8, 2050 ; 0x9f5000
00000000001f3698	add	x8, x8, #0x4c4
00000000001f369c	ldrh	w8, [x8]
00000000001f36a0	mov	w9, #0x401
00000000001f36a4	tst	w8, w9
00000000001f36a8	b.eq	0x1f3704
00000000001f36ac	adrp	x1, 1833 ; 0x91c000
00000000001f36b0	add	x1, x1, #0xd79 ; literal pool for: "Irregular polygon. (numAtsToDraw=%d; RNGSIZ=%d; aOuter_CW=%d; _CCW=%d)\n"
00000000001f36b4	add	x0, sp, #0x18
00000000001f36b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001f36bc	adrp	x0, 2050 ; 0x9f5000
00000000001f36c0	add	x0, x0, #0x968
00000000001f36c4	add	x1, sp, #0x18
00000000001f36c8	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001f36cc	adrp	x0, 2050 ; 0x9f5000
00000000001f36d0	add	x0, x0, #0x968
00000000001f36d4	mov	x1, x21
00000000001f36d8	bl	__ZN8ccOutputlsEi
00000000001f36dc	mov	x1, x27
00000000001f36e0	bl	__ZN8ccOutputlsEi
00000000001f36e4	mov	x1, x28
00000000001f36e8	bl	__ZN8ccOutputlsEi
00000000001f36ec	mov	x1, x22
00000000001f36f0	bl	__ZN8ccOutputlsEi
00000000001f36f4	ldrsb	w8, [sp, #0x2f]
00000000001f36f8	tbz	w8, #0x1f, 0x1f3704
00000000001f36fc	ldr	x0, [sp, #0x18]
00000000001f3700	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f3704	add	x8, sp, #0x18
00000000001f3708	mov	x0, x20
00000000001f370c	mov	x1, x28
00000000001f3710	bl	__ZNK3SDG6GetVXYEi
00000000001f3714	ldur	q0, [sp, #0x18]
00000000001f3718	str	q0, [sp, #0x40]
00000000001f371c	add	x8, sp, #0x18
00000000001f3720	mov	x0, x20
00000000001f3724	mov	x1, x22
00000000001f3728	bl	__ZNK3SDG6GetVXYEi
00000000001f372c	ldur	q0, [sp, #0x18]
00000000001f3730	str	q0, [sp, #0x30]
00000000001f3734	stp	w24, w25, [sp, #0x8]
00000000001f3738	add	x1, sp, #0x40
00000000001f373c	add	x2, sp, #0x30
00000000001f3740	add	x5, sp, #0x70
00000000001f3744	add	x7, sp, #0x58
00000000001f3748	stp	w23, w21, [sp]
00000000001f374c	mov	x0, x20
00000000001f3750	mov	x3, x21
00000000001f3754	fmov	d0, d9
00000000001f3758	mov	w4, #0x2
00000000001f375c	mov	x6, #0x0
00000000001f3760	bl	__ZN3SDG14RD_OpenPolygonERK9ccPoint2DS2_idN2cs8CW_SenseERNSt3__16vectorIS0_NS5_9allocatorIS0_EEEEPdPNS6_I8ccSectorNS7_ISC_EEEEiiii
00000000001f3764	mov	x1, x25
00000000001f3768	mov	x2, x27
00000000001f376c	tbnz	w0, #0x0, 0x1f39e8
00000000001f3770	mov	x21, x2
00000000001f3774	mov	x22, x1
00000000001f3778	add	x8, sp, #0x18
00000000001f377c	mov	x0, x20
00000000001f3780	mov	x1, x24
00000000001f3784	bl	__ZNK3SDG6GetVXYEi
00000000001f3788	ldur	q0, [sp, #0x18]
00000000001f378c	str	q0, [sp, #0x40]
00000000001f3790	add	x8, sp, #0x18
00000000001f3794	mov	x0, x20
00000000001f3798	mov	x1, x25
00000000001f379c	bl	__ZNK3SDG6GetVXYEi
00000000001f37a0	ldur	q0, [sp, #0x18]
00000000001f37a4	mov	w8, #0x11e0
00000000001f37a8	ldrb	w8, [x20, x8]
00000000001f37ac	str	q0, [sp, #0x30]
00000000001f37b0	mov	w9, #0x869f
00000000001f37b4	movk	w9, #0x1, lsl #16
00000000001f37b8	mov	w10, #0x8
00000000001f37bc	cmp	w8, #0x0
00000000001f37c0	csel	w8, w10, w9, eq
00000000001f37c4	cmp	w27, w8
00000000001f37c8	b.gt	0x1f37f8
00000000001f37cc	ldr	w8, [x20, #0x598]
00000000001f37d0	cmn	w8, #0x1
00000000001f37d4	b.eq	0x1f39c8
00000000001f37d8	sxtw	x8, w23
00000000001f37dc	add	x0, x20, #0x548
00000000001f37e0	ldr	x9, [x20, #0x58]
00000000001f37e4	ldr	x9, [x9, #0x420]
00000000001f37e8	ldr	x8, [x9, x8, lsl #3]
00000000001f37ec	add	x1, x8, #0x58
00000000001f37f0	bl	__ZNK5ccSet10IntersectsERKS_
00000000001f37f4	cbz	w0, 0x1f39c8
00000000001f37f8	add	x0, sp, #0x18
00000000001f37fc	mov	x1, x26
00000000001f3800	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
00000000001f3804	ldr	x0, [x20, #0x28]
00000000001f3808	ldp	x8, x9, [sp, #0x18]
00000000001f380c	cmp	x8, x9
00000000001f3810	csel	x2, xzr, x8, eq
00000000001f3814	mov	x1, x23
00000000001f3818	mov	w3, #0x0
00000000001f381c	mov	w4, #0x2
00000000001f3820	bl	__Z10ccCCW_RingRK10ccMoleculeiPi16ccAtomOrBondEnumN2cs8CW_SenseE
00000000001f3824	ldp	x0, x2, [sp, #0x18]
00000000001f3828	mov	x1, x0
00000000001f382c	cmp	x0, x2
00000000001f3830	b.eq	0x1f3850
00000000001f3834	ldr	w8, [x1]
00000000001f3838	cmp	w8, w24
00000000001f383c	b.eq	0x1f3850
00000000001f3840	add	x1, x1, #0x4
00000000001f3844	cmp	x1, x2
00000000001f3848	b.ne	0x1f3834
00000000001f384c	mov	x1, x2
00000000001f3850	bl	__ZNSt3__18__rotateB8ue170006INS_17_ClassicAlgPolicyENS_11__wrap_iterIPiEES4_EENS_4pairIT0_S6_EES6_S6_T1_
00000000001f3854	ldr	x0, [sp, #0x18]
00000000001f3858	ldr	w8, [x0, #0x4]
00000000001f385c	cmp	w8, w25
00000000001f3860	b.eq	0x1f38c8
00000000001f3864	ldr	x2, [sp, #0x20]
00000000001f3868	sub	x8, x2, #0x4
00000000001f386c	cmp	x0, x2
00000000001f3870	ccmp	x8, x0, #0x0, ne
00000000001f3874	b.ls	0x1f389c
00000000001f3878	add	x9, x0, #0x4
00000000001f387c	ldur	w10, [x9, #-0x4]
00000000001f3880	ldr	w11, [x8]
00000000001f3884	stur	w11, [x9, #-0x4]
00000000001f3888	str	w10, [x8], #-0x4
00000000001f388c	add	x10, x9, #0x4
00000000001f3890	cmp	x9, x8
00000000001f3894	mov	x9, x10
00000000001f3898	b.lo	0x1f387c
00000000001f389c	mov	x1, x0
00000000001f38a0	cmp	x0, x2
00000000001f38a4	b.eq	0x1f38c4
00000000001f38a8	ldr	w8, [x1]
00000000001f38ac	cmp	w8, w24
00000000001f38b0	b.eq	0x1f38c4
00000000001f38b4	add	x1, x1, #0x4
00000000001f38b8	cmp	x1, x2
00000000001f38bc	b.ne	0x1f38a8
00000000001f38c0	mov	x1, x2
00000000001f38c4	bl	__ZNSt3__18__rotateB8ue170006INS_17_ClassicAlgPolicyENS_11__wrap_iterIPiEES4_EENS_4pairIT0_S6_EES6_S6_T1_
00000000001f38c8	mov	w8, #-0x1
00000000001f38cc	str	w8, [sp]
00000000001f38d0	add	x2, sp, #0x40
00000000001f38d4	add	x3, sp, #0x30
00000000001f38d8	add	x4, sp, #0x70
00000000001f38dc	add	x5, sp, #0x18
00000000001f38e0	mov	x0, x20
00000000001f38e4	mov	x1, x23
00000000001f38e8	mov	w6, #0x2
00000000001f38ec	mov	x7, #0x0
00000000001f38f0	bl	__ZN3SDG13RD_MacrocycleEiRK9ccPoint2DS2_RNSt3__16vectorIS0_NS3_9allocatorIS0_EEEEPNS4_IiNS5_IiEEEEN2cs8CW_SenseEP8ccSectori
00000000001f38f4	cbz	w0, 0x1f39b8
00000000001f38f8	ldr	x23, [sp, #0x70]
00000000001f38fc	ldp	d12, d13, [x23]
00000000001f3900	ldp	d0, d2, [sp, #0x30]
00000000001f3904	ldp	d11, d10, [sp, #0x40]
00000000001f3908	fsub	d1, d0, d11
00000000001f390c	fsub	d0, d2, d10
00000000001f3910	bl	0x889424 ; symbol stub for: _atan2
00000000001f3914	fmov	d9, d0
00000000001f3918	ldp	d0, d2, [x23, #0x10]
00000000001f391c	fsub	d1, d0, d12
00000000001f3920	fsub	d0, d2, d13
00000000001f3924	bl	0x889424 ; symbol stub for: _atan2
00000000001f3928	fsub	d0, d9, d0
00000000001f392c	bl	0x889388 ; symbol stub for: ___sincos_stret
00000000001f3930	ldr	x8, [sp, #0x78]
00000000001f3934	cmp	x23, x8
00000000001f3938	b.eq	0x1f39a4
00000000001f393c	movi	d4, #0000000000000000
00000000001f3940	fsub	d6, d4, d12
00000000001f3944	fsub	d7, d4, d13
00000000001f3948	fneg	d16, d0
00000000001f394c	fmul	d5, d0, d4
00000000001f3950	fsub	d2, d1, d5
00000000001f3954	fmadd	d3, d1, d4, d0
00000000001f3958	fnmsub	d4, d1, d4, d0
00000000001f395c	fadd	d5, d1, d5
00000000001f3960	fmul	d16, d7, d16
00000000001f3964	fmadd	d16, d1, d6, d16
00000000001f3968	fmul	d0, d6, d0
00000000001f396c	fmadd	d1, d1, d7, d0
00000000001f3970	fadd	d0, d11, d16
00000000001f3974	fadd	d1, d10, d1
00000000001f3978	ldp	d6, d7, [x23]
00000000001f397c	fmul	d16, d4, d7
00000000001f3980	fmadd	d16, d2, d6, d16
00000000001f3984	fadd	d16, d0, d16
00000000001f3988	fmul	d7, d5, d7
00000000001f398c	fmadd	d6, d3, d6, d7
00000000001f3990	fadd	d6, d1, d6
00000000001f3994	stp	d16, d6, [x23], #0x10
00000000001f3998	ldr	x8, [sp, #0x78]
00000000001f399c	cmp	x23, x8
00000000001f39a0	b.ne	0x1f3978
00000000001f39a4	ldr	x0, [sp, #0x18]
; ... (truncated 308 instructions)
```

### `SDG::DefaultFrozenAcyclicSubstituents(ccSet const&, ccSet const&, int)`

- **符号原名**：`__ZN3SDG32DefaultFrozenAcyclicSubstituentsERK5ccSetS2_i`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：547 行

```asm
0000000000098ff8	stp	d15, d14, [sp, #-0xa0]!
0000000000098ffc	stp	d13, d12, [sp, #0x10]
0000000000099000	stp	d11, d10, [sp, #0x20]
0000000000099004	stp	d9, d8, [sp, #0x30]
0000000000099008	stp	x28, x27, [sp, #0x40]
000000000009900c	stp	x26, x25, [sp, #0x50]
0000000000099010	stp	x24, x23, [sp, #0x60]
0000000000099014	stp	x22, x21, [sp, #0x70]
0000000000099018	stp	x20, x19, [sp, #0x80]
000000000009901c	stp	x29, x30, [sp, #0x90]
0000000000099020	add	x29, sp, #0x90
0000000000099024	sub	sp, sp, #0x1f0
0000000000099028	mov	x19, x3
000000000009902c	mov	x22, x2
0000000000099030	mov	x27, x1
0000000000099034	mov	x21, x0
0000000000099038	ldr	x0, [x0, #0x38]
000000000009903c	add	x8, sp, #0xd0
0000000000099040	mov	x1, x2
0000000000099044	bl	__ZNK5ccAlf8Alpha_AAERK5ccSet
0000000000099048	add	x8, sp, #0x128
000000000009904c	add	x1, sp, #0xd0
0000000000099050	mov	x0, x27
0000000000099054	bl	__ZNK5ccSetanERKS_
0000000000099058	sub	x8, x29, #0x100
000000000009905c	add	x0, sp, #0x128
0000000000099060	mov	x1, x22
0000000000099064	bl	__ZNK5ccSetmiERKS_
0000000000099068	add	x0, sp, #0x128
000000000009906c	bl	__ZN5ccSetD1Ev
0000000000099070	add	x0, sp, #0xd0
0000000000099074	bl	__ZN5ccSetD1Ev
0000000000099078	ldur	w8, [x29, #-0xb0]
000000000009907c	cmn	w8, #0x1
0000000000099080	b.eq	0x99758
0000000000099084	mov	x0, x27
0000000000099088	mov	w1, #-0x1
000000000009908c	bl	__ZNK5ccSet7NextMemEi
0000000000099090	mov	x23, x0
0000000000099094	ldr	x0, [x21, #0x28]
0000000000099098	ldr	x8, [x0]
000000000009909c	ldr	x8, [x8, #0x198]
00000000000990a0	mov	x1, x23
00000000000990a4	blr	x8
00000000000990a8	ldp	d9, d8, [x0, #0x18]
00000000000990ac	ldr	x0, [x21, #0x28]
00000000000990b0	ldr	x8, [x0]
00000000000990b4	ldr	x8, [x8, #0x198]
00000000000990b8	mov	x1, x23
00000000000990bc	blr	x8
00000000000990c0	ldp	d11, d10, [x0, #0x18]
00000000000990c4	mov	x0, x27
00000000000990c8	mov	w1, #-0x1
00000000000990cc	bl	__ZNK5ccSet7NextMemEi
00000000000990d0	mov	x23, x0
00000000000990d4	cmn	w23, #0x1
00000000000990d8	b.eq	0x99128
00000000000990dc	ldr	x0, [x21, #0x28]
00000000000990e0	ldr	x8, [x0]
00000000000990e4	ldr	x8, [x8, #0x198]
00000000000990e8	mov	x1, x23
00000000000990ec	blr	x8
00000000000990f0	ldp	d0, d1, [x0, #0x18]
00000000000990f4	fcmp	d8, d1
00000000000990f8	fcsel	d8, d8, d1, mi
00000000000990fc	fcmp	d9, d0
0000000000099100	fcsel	d9, d9, d0, mi
0000000000099104	fcmp	d10, d1
0000000000099108	fcsel	d10, d10, d1, gt
000000000009910c	fcmp	d11, d0
0000000000099110	fcsel	d11, d11, d0, gt
0000000000099114	mov	x0, x27
0000000000099118	mov	x1, x23
000000000009911c	bl	__ZNK5ccSet7NextMemEi
0000000000099120	mov	x23, x0
0000000000099124	b	0x990d4
0000000000099128	ldr	x0, [x21, #0x38]
000000000009912c	add	x8, sp, #0xd0
0000000000099130	sub	x1, x29, #0x100
0000000000099134	bl	__ZNK5ccAlf8Alpha_AAERK5ccSet
0000000000099138	add	x8, sp, #0x128
000000000009913c	add	x1, sp, #0xd0
0000000000099140	mov	x0, x22
0000000000099144	bl	__ZNK5ccSetanERKS_
0000000000099148	add	x0, sp, #0xd0
000000000009914c	bl	__ZN5ccSetD1Ev
0000000000099150	add	x0, sp, #0x128
0000000000099154	mov	w1, #-0x1
0000000000099158	bl	__ZNK5ccSet7NextMemEi
000000000009915c	mov	x22, x0
0000000000099160	fadd	d0, d9, d11
0000000000099164	fmov	d1, #0.50000000
0000000000099168	fmul	d2, d0, d1
000000000009916c	fadd	d0, d8, d10
0000000000099170	fmul	d0, d0, d1
0000000000099174	stp	d2, d0, [sp, #0x8]
0000000000099178	mov	w23, #0x2710
000000000009917c	mov	x24, #0x4059000000000000
0000000000099180	adrp	x8, 2240 ; 0x959000
0000000000099184	ldr	d13, [x8, #0x580]
0000000000099188	adrp	x8, 2240 ; 0x959000
000000000009918c	ldr	d11, [x8, #0x590]
0000000000099190	adrp	x8, 2240 ; 0x959000
0000000000099194	ldr	d12, [x8, #0x588]
0000000000099198	str	x27, [sp]
000000000009919c	cmn	w22, #0x1
00000000000991a0	b.eq	0x99750
00000000000991a4	cmn	w19, #0x1
00000000000991a8	b.eq	0x991b4
00000000000991ac	cmp	w22, w19
00000000000991b0	b.ne	0x9973c
00000000000991b4	ldr	x8, [x21, #0x38]
00000000000991b8	add	x0, x8, #0x38
00000000000991bc	mov	x1, x22
00000000000991c0	bl	__ZNK10ccSetArrayixEi
00000000000991c4	mov	x1, x0
00000000000991c8	add	x8, sp, #0xd0
00000000000991cc	mov	x0, x27
00000000000991d0	bl	__ZNK5ccSetanERKS_
00000000000991d4	ldr	x8, [x21, #0x38]
00000000000991d8	add	x0, x8, #0x38
00000000000991dc	mov	x1, x22
00000000000991e0	bl	__ZNK10ccSetArrayixEi
00000000000991e4	add	x8, sp, #0x78
00000000000991e8	mov	x1, x27
00000000000991ec	bl	__ZNK5ccSetmiERKS_
00000000000991f0	ldrb	w8, [x21, #0x69]
00000000000991f4	tbnz	w8, #0x1, 0x99204
00000000000991f8	adrp	x4, 2396 ; 0x9f5000
00000000000991fc	add	x4, x4, #0xca0
0000000000099200	b	0x9921c
0000000000099204	ldr	w8, [sp, #0xc8]
0000000000099208	cmn	w8, #0x1
000000000009920c	add	x8, sp, #0x78
0000000000099210	adrp	x9, 2396 ; 0x9f5000
0000000000099214	add	x9, x9, #0xca0
0000000000099218	csel	x4, x9, x8, eq
000000000009921c	ldr	x1, [x21, #0x28]
0000000000099220	add	x0, sp, #0x50
0000000000099224	mov	x2, x22
0000000000099228	mov	w3, #0x0
000000000009922c	bl	__ZN31ccCircularlyOrderedSubstituentsC2ERK10ccMoleculeiN2cs8CW_SenseEPK5ccSet
0000000000099230	ldr	x1, [x21, #0x28]
0000000000099234	add	x0, sp, #0x28
0000000000099238	add	x4, sp, #0xd0
000000000009923c	mov	x2, x22
0000000000099240	mov	w3, #0x0
0000000000099244	bl	__ZN31ccCircularlyOrderedSubstituentsC2ERK10ccMoleculeiN2cs8CW_SenseEPK5ccSet
0000000000099248	ldp	x9, x8, [sp, #0x30]
000000000009924c	sub	x8, x8, x9
0000000000099250	lsr	x8, x8, #5
0000000000099254	cmp	w8, #0x1
0000000000099258	b.lt	0x9970c
000000000009925c	mov	w27, #0x0
0000000000099260	mov	w26, #-0x1
0000000000099264	add	x8, sp, #0x18
0000000000099268	add	x0, sp, #0x28
000000000009926c	mov	x1, x27
0000000000099270	bl	__ZNK31ccCircularlyOrderedSubstituents6SectorEi
0000000000099274	add	x0, sp, #0x18
0000000000099278	mov	w1, #0x1
000000000009927c	bl	__ZNK8ccSector4SizeENS_13BisectorSenseE
0000000000099280	fmov	d8, d0
0000000000099284	ldp	x9, x8, [sp, #0x30]
0000000000099288	sub	x8, x8, x9
000000000009928c	lsr	x8, x8, #5
0000000000099290	add	w10, w27, w8
0000000000099294	sdiv	w11, w10, w8
0000000000099298	msub	w8, w11, w8, w10
000000000009929c	sbfiz	x8, x8, #5, #32
00000000000992a0	ldr	w1, [x9, x8]
00000000000992a4	sub	x0, x29, #0x100
00000000000992a8	bl	__ZNK5ccSet5IsMemEi
00000000000992ac	tbnz	w0, #0x0, 0x992e0
00000000000992b0	add	w20, w27, #0x1
00000000000992b4	ldp	x9, x8, [sp, #0x30]
00000000000992b8	sub	x8, x8, x9
00000000000992bc	lsr	x8, x8, #5
00000000000992c0	add	w10, w20, w8
00000000000992c4	sdiv	w11, w10, w8
00000000000992c8	msub	w8, w11, w8, w10
00000000000992cc	sbfiz	x8, x8, #5, #32
00000000000992d0	ldr	w1, [x9, x8]
00000000000992d4	sub	x0, x29, #0x100
00000000000992d8	bl	__ZNK5ccSet5IsMemEi
00000000000992dc	cbz	w0, 0x99628
00000000000992e0	ldp	x9, x8, [sp, #0x58]
00000000000992e4	sub	x8, x8, x9
00000000000992e8	lsr	x8, x8, #5
00000000000992ec	cmp	w8, #0x1
00000000000992f0	b.lt	0x99370
00000000000992f4	mov	w25, #0x0
00000000000992f8	mov	w20, #0x0
00000000000992fc	add	x8, sp, #0x18
0000000000099300	add	x0, sp, #0x28
0000000000099304	mov	x1, x27
0000000000099308	bl	__ZNK31ccCircularlyOrderedSubstituents6SectorEi
000000000009930c	ldp	x9, x8, [sp, #0x58]
0000000000099310	sub	x8, x8, x9
0000000000099314	lsr	x8, x8, #5
0000000000099318	add	w10, w25, w8
000000000009931c	sdiv	w11, w10, w8
0000000000099320	msub	w10, w11, w8, w10
0000000000099324	sxtw	x10, w10
0000000000099328	add	x9, x9, x10, lsl #5
000000000009932c	ldr	d0, [x9, #0x8]
0000000000099330	ldp	d2, d1, [sp, #0x18]
0000000000099334	fcmp	d0, d2
0000000000099338	b.ge	0x99350
000000000009933c	fcmp	d2, d1
0000000000099340	b.le	0x99360
0000000000099344	fcmp	d0, d1
0000000000099348	b.ls	0x9935c
000000000009934c	b	0x99360
0000000000099350	fcmp	d0, d1
0000000000099354	fccmp	d2, d1, #0x0, hi
0000000000099358	b.le	0x99360
000000000009935c	add	w20, w20, #0x1
0000000000099360	add	w25, w25, #0x1
0000000000099364	cmp	w25, w8
0000000000099368	b.lt	0x992fc
000000000009936c	b	0x99374
0000000000099370	mov	w20, #0x0
0000000000099374	add	x8, sp, #0x18
0000000000099378	add	x0, sp, #0x28
000000000009937c	mov	x1, x27
0000000000099380	bl	__ZNK31ccCircularlyOrderedSubstituents6SectorEi
0000000000099384	ldp	d0, d1, [sp, #0x18]
0000000000099388	stp	d1, d0, [x29, #-0xa8]
000000000009938c	sub	x0, x29, #0xa0
0000000000099390	sub	x1, x29, #0xa8
0000000000099394	mov	w2, #0x1
0000000000099398	bl	__ZN8ccSector8BisectorERKdS1_NS_13BisectorSenseE
000000000009939c	fmov	d9, d0
00000000000993a0	mul	w8, w20, w23
00000000000993a4	scvtf	d0, w8
00000000000993a8	fmov	d1, x24
00000000000993ac	fmadd	d10, d8, d1, d0
00000000000993b0	fmov	d0, d9
00000000000993b4	bl	0x889934 ; symbol stub for: _sin
00000000000993b8	fmov	d8, d0
00000000000993bc	fabs	d15, d0
00000000000993c0	fcmp	d15, d13
00000000000993c4	b.gt	0x993dc
00000000000993c8	fmov	d0, d9
00000000000993cc	bl	0x88949c ; symbol stub for: _cos
00000000000993d0	fabs	d0, d0
00000000000993d4	fcmp	d0, d13
00000000000993d8	b.le	0x99484
00000000000993dc	mov	x8, #0x4049000000000000
; ... (truncated 297 instructions)
```

### `SDG::RD_OpenPolygon(ccPoint2D const&, ccPoint2D const&, int, double, cs::CW_Sense, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>>&, double*, std::__1::vector<ccSector, std::__1::allocator<ccSector>>*, int, int, int, int)`

- **符号原名**：`__ZN3SDG14RD_OpenPolygonERK9ccPoint2DS2_idN2cs8CW_SenseERNSt3__16vectorIS0_NS5_9allocatorIS0_EEEEPdPNS6_I8ccSectorNS7_ISC_EEEEiiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：544 行

```asm
00000000004bab58	sub	sp, sp, #0x1b0
00000000004bab5c	stp	d15, d14, [sp, #0x110]
00000000004bab60	stp	d13, d12, [sp, #0x120]
00000000004bab64	stp	d11, d10, [sp, #0x130]
00000000004bab68	stp	d9, d8, [sp, #0x140]
00000000004bab6c	stp	x28, x27, [sp, #0x150]
00000000004bab70	stp	x26, x25, [sp, #0x160]
00000000004bab74	stp	x24, x23, [sp, #0x170]
00000000004bab78	stp	x22, x21, [sp, #0x180]
00000000004bab7c	stp	x20, x19, [sp, #0x190]
00000000004bab80	stp	x29, x30, [sp, #0x1a0]
00000000004bab84	add	x29, sp, #0x1a0
00000000004bab88	mov	x24, x6
00000000004bab8c	mov	x19, x5
00000000004bab90	str	w4, [sp, #0x34]
00000000004bab94	fmov	d13, d0
00000000004bab98	mov	x20, x3
00000000004bab9c	str	x2, [sp, #0x28]
00000000004baba0	str	x1, [sp, #0x38]
00000000004baba4	ldr	w28, [x29, #0x10]
00000000004baba8	cmn	w28, #0x1
00000000004babac	b.eq	0x4baf80
00000000004babb0	mov	x25, x7
00000000004babb4	mov	x26, x0
00000000004babb8	ldr	w27, [x29, #0x14]
00000000004babbc	ldr	x8, [x0, #0x58]
00000000004babc0	ldr	x8, [x8, #0x420]
00000000004babc4	ldr	x21, [x8, w28, sxtw #3]
00000000004babc8	ldr	w0, [x21, #0x54]
00000000004babcc	tbz	w0, #0x1f, 0x4babdc
00000000004babd0	mov	x0, x21
00000000004babd4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004babd8	str	w0, [x21, #0x54]
00000000004babdc	mov	w8, #0x11e0
00000000004babe0	ldrb	w8, [x26, x8]
00000000004babe4	mov	w9, #0x869f
00000000004babe8	movk	w9, #0x1, lsl #16
00000000004babec	mov	w10, #0x8
00000000004babf0	cmp	w8, #0x0
00000000004babf4	csel	w8, w10, w9, eq
00000000004babf8	cmp	w27, #0x7
00000000004babfc	ccmp	w0, w8, #0x4, ge
00000000004bac00	b.le	0x4baf80
00000000004bac04	sxtw	x8, w28
00000000004bac08	ldr	x9, [x26, #0x58]
00000000004bac0c	ldr	x9, [x9, #0x420]
00000000004bac10	ldr	x21, [x9, x8, lsl #3]
00000000004bac14	ldr	w0, [x21, #0x54]
00000000004bac18	tbz	w0, #0x1f, 0x4bac28
00000000004bac1c	mov	x0, x21
00000000004bac20	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004bac24	str	w0, [x21, #0x54]
00000000004bac28	sxtw	x23, w0
00000000004bac2c	sub	x0, x29, #0xb0
00000000004bac30	mov	x1, x23
00000000004bac34	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
00000000004bac38	ldr	x0, [x26, #0x28]
00000000004bac3c	ldp	x8, x9, [x29, #-0xb0]
00000000004bac40	cmp	x8, x9
00000000004bac44	csel	x2, xzr, x8, eq
00000000004bac48	mov	x1, x28
00000000004bac4c	mov	w3, #0x0
00000000004bac50	ldr	w4, [sp, #0x34]
00000000004bac54	bl	__Z10ccCCW_RingRK10ccMoleculeiPi16ccAtomOrBondEnumN2cs8CW_SenseE
00000000004bac58	ldr	w21, [x29, #0x18]
00000000004bac5c	ldp	x0, x2, [x29, #-0xb0]
00000000004bac60	mov	x8, x0
00000000004bac64	cmp	x0, x2
00000000004bac68	b.eq	0x4bac88
00000000004bac6c	ldr	w9, [x8]
00000000004bac70	cmp	w9, w21
00000000004bac74	b.eq	0x4bac88
00000000004bac78	add	x8, x8, #0x4
00000000004bac7c	cmp	x8, x2
00000000004bac80	b.ne	0x4bac6c
00000000004bac84	mov	x8, x2
00000000004bac88	sub	x8, x8, x0
00000000004bac8c	lsl	x8, x8, #30
00000000004bac90	add	x1, x0, x8, asr #30
00000000004bac94	bl	__ZNSt3__18__rotateB8ue170006INS_17_ClassicAlgPolicyENS_11__wrap_iterIPiEES4_EENS_4pairIT0_S6_EES6_S6_T1_
00000000004bac98	add	x0, x26, #0xec0
00000000004bac9c	ldur	x8, [x29, #-0xb0]
00000000004baca0	ldr	w1, [x8, #0x4]
00000000004baca4	bl	__ZNK5ccSet5IsMemEi
00000000004baca8	tbnz	w0, #0x0, 0x4bad20
00000000004bacac	ldp	x0, x2, [x29, #-0xb0]
00000000004bacb0	cmp	x0, x2
00000000004bacb4	b.eq	0x4bace8
00000000004bacb8	sub	x8, x2, #0x4
00000000004bacbc	cmp	x8, x0
00000000004bacc0	b.ls	0x4bace8
00000000004bacc4	add	x9, x0, #0x4
00000000004bacc8	ldur	w10, [x9, #-0x4]
00000000004baccc	ldr	w11, [x8]
00000000004bacd0	stur	w11, [x9, #-0x4]
00000000004bacd4	str	w10, [x8], #-0x4
00000000004bacd8	add	x10, x9, #0x4
00000000004bacdc	cmp	x9, x8
00000000004bace0	mov	x9, x10
00000000004bace4	b.lo	0x4bacc8
00000000004bace8	mov	x8, x0
00000000004bacec	cmp	x0, x2
00000000004bacf0	b.eq	0x4bad10
00000000004bacf4	ldr	w9, [x8]
00000000004bacf8	cmp	w9, w21
00000000004bacfc	b.eq	0x4bad10
00000000004bad00	add	x8, x8, #0x4
00000000004bad04	cmp	x8, x2
00000000004bad08	b.ne	0x4bacf4
00000000004bad0c	mov	x8, x2
00000000004bad10	sub	x8, x8, x0
00000000004bad14	lsl	x8, x8, #30
00000000004bad18	add	x1, x0, x8, asr #30
00000000004bad1c	bl	__ZNSt3__18__rotateB8ue170006INS_17_ClassicAlgPolicyENS_11__wrap_iterIPiEES4_EENS_4pairIT0_S6_EES6_S6_T1_
00000000004bad20	cmp	w23, #0x1
00000000004bad24	b.lt	0x4bad5c
00000000004bad28	mov	x21, #0x0
00000000004bad2c	and	x22, x23, #0xffffffff
00000000004bad30	ldur	x8, [x29, #-0xb0]
00000000004bad34	ldr	w1, [x8, x21, lsl #2]
00000000004bad38	add	x8, sp, #0xc0
00000000004bad3c	mov	x0, x26
00000000004bad40	bl	__ZNK3SDG6GetVXYEi
00000000004bad44	ldr	x8, [x19]
00000000004bad48	ldr	q0, [sp, #0xc0]
00000000004bad4c	str	q0, [x8, x21, lsl #4]
00000000004bad50	add	x21, x21, #0x1
00000000004bad54	cmp	x21, x22
00000000004bad58	b.ne	0x4bad30
00000000004bad5c	add	x8, x26, #0x78
00000000004bad60	ldr	x9, [sp, #0x38]
00000000004bad64	ldr	q0, [x9]
00000000004bad68	movi.2d	v1, #0000000000000000
00000000004bad6c	ld1.d	{ v1 }[1], [x8]
00000000004bad70	fadd.2d	v0, v0, v1
00000000004bad74	str	q0, [sp, #0xc0]
00000000004bad78	cbz	x25, 0x4bad8c
00000000004bad7c	ldp	x8, x9, [x25]
00000000004bad80	cmp	x8, x9
00000000004bad84	csel	x7, xzr, x8, eq
00000000004bad88	b	0x4bad90
00000000004bad8c	mov	x7, #0x0
00000000004bad90	str	w27, [sp]
00000000004bad94	add	x3, sp, #0xc0
00000000004bad98	sub	x5, x29, #0xb0
00000000004bad9c	mov	x0, x26
00000000004bada0	mov	x1, x28
00000000004bada4	ldr	x2, [sp, #0x38]
00000000004bada8	mov	x4, x19
00000000004badac	ldr	w6, [sp, #0x34]
00000000004badb0	bl	__ZN3SDG13RD_MacrocycleEiRK9ccPoint2DS2_RNSt3__16vectorIS0_NS3_9allocatorIS0_EEEEPNS4_IiNS5_IiEEEEN2cs8CW_SenseEP8ccSectori
00000000004badb4	mov	x22, x0
00000000004badb8	cbz	w0, 0x4baf6c
00000000004badbc	ldr	x21, [x19]
00000000004badc0	ldp	d0, d2, [x21]
00000000004badc4	movi	d8, #0000000000000000
00000000004badc8	fsub	d9, d8, d0
00000000004badcc	fsub	d10, d8, d2
00000000004badd0	sub	x8, x23, w27, sxtw
00000000004badd4	add	x28, x8, #0x1
00000000004badd8	add	x8, x21, x28, lsl #4
00000000004baddc	ldp	d1, d3, [x8]
00000000004bade0	fsub	d1, d1, d0
00000000004bade4	fsub	d0, d3, d2
00000000004bade8	bl	0x889424 ; symbol stub for: _atan2
00000000004badec	bl	0x889388 ; symbol stub for: ___sincos_stret
00000000004badf0	fneg	d2, d0
00000000004badf4	fmul	d3, d0, d8
00000000004badf8	fadd	d11, d1, d3
00000000004badfc	fnmsub	d4, d1, d8, d0
00000000004bae00	fmadd	d8, d1, d8, d0
00000000004bae04	fsub	d3, d1, d3
00000000004bae08	fmul	d0, d10, d0
00000000004bae0c	fmadd	d12, d1, d9, d0
00000000004bae10	fmul	d0, d9, d2
00000000004bae14	fmadd	d0, d1, d10, d0
00000000004bae18	ldr	d1, [x26, #0x78]
00000000004bae1c	str	d13, [sp, #0xb8]
00000000004bae20	fdiv	d1, d13, d1
00000000004bae24	fmul	d9, d4, d1
00000000004bae28	fmul	d10, d3, d1
00000000004bae2c	fmul	d13, d0, d1
00000000004bae30	ldr	x8, [sp, #0x28]
00000000004bae34	ldp	d0, d2, [x8]
00000000004bae38	ldr	x8, [sp, #0x38]
00000000004bae3c	ldp	d14, d15, [x8]
00000000004bae40	fsub	d1, d0, d14
00000000004bae44	fsub	d0, d2, d15
00000000004bae48	bl	0x889424 ; symbol stub for: _atan2
00000000004bae4c	bl	0x889388 ; symbol stub for: ___sincos_stret
00000000004bae50	fneg	d2, d0
00000000004bae54	fmul	d3, d9, d2
00000000004bae58	fmadd	d3, d1, d11, d3
00000000004bae5c	fmul	d4, d11, d0
00000000004bae60	fmadd	d4, d1, d9, d4
00000000004bae64	stp	d3, d4, [sp, #0xc0]
00000000004bae68	fmul	d3, d10, d2
00000000004bae6c	fmadd	d3, d1, d8, d3
00000000004bae70	fmul	d4, d8, d0
00000000004bae74	fmadd	d4, d1, d10, d4
00000000004bae78	stp	d3, d4, [sp, #0xd0]
00000000004bae7c	fmul	d2, d13, d2
00000000004bae80	fmadd	d2, d1, d12, d2
00000000004bae84	fmul	d0, d12, d0
00000000004bae88	fmadd	d0, d1, d13, d0
00000000004bae8c	fadd	d1, d14, d2
00000000004bae90	fadd	d0, d15, d0
00000000004bae94	stp	d1, d0, [sp, #0xe0]
00000000004bae98	ldr	x8, [x19, #0x8]
00000000004bae9c	cmp	x8, x21
00000000004baea0	b.eq	0x4baf28
00000000004baea4	str	w22, [sp, #0xa8]
00000000004baea8	str	x23, [sp, #0xb0]
00000000004baeac	mov	x22, #0x0
00000000004baeb0	mov	x23, #0x0
00000000004baeb4	ldr	d13, [sp, #0xb8]
00000000004baeb8	cbz	x25, 0x4baee0
00000000004baebc	cmp	x23, x28
00000000004baec0	b.le	0x4baee0
00000000004baec4	add	x2, x21, x22
00000000004baec8	ldr	x8, [x25]
00000000004baecc	add	x3, x8, x22
00000000004baed0	add	x1, sp, #0xc0
00000000004baed4	mov	x0, x26
00000000004baed8	bl	__ZN3SDG12TransformCFSERKN2cs16MatrixTemplate2DIdEER9ccPoint2DR8ccSector
00000000004baedc	ldr	x21, [x19]
00000000004baee0	add	x8, x21, x22
00000000004baee4	ld1r.2d	{ v0 }, [x8], #8
00000000004baee8	ldr	d1, [x8]
00000000004baeec	ldp	q2, q3, [sp, #0xc0]
00000000004baef0	fmul.2d	v1, v3, v1[0]
00000000004baef4	fmla.2d	v1, v0, v2
00000000004baef8	ldr	q0, [sp, #0xe0]
00000000004baefc	fadd.2d	v0, v0, v1
00000000004baf00	str	q0, [x21, x22]
00000000004baf04	add	x23, x23, #0x1
00000000004baf08	ldp	x21, x2, [x19]
00000000004baf0c	sub	x8, x2, x21
00000000004baf10	add	x22, x22, #0x10
00000000004baf14	cmp	x23, x8, asr #4
00000000004baf18	b.lo	0x4baeb8
00000000004baf1c	ldr	x23, [sp, #0xb0]
00000000004baf20	ldr	w22, [sp, #0xa8]
00000000004baf24	b	0x4baf30
00000000004baf28	mov	x2, x21
00000000004baf2c	ldr	d13, [sp, #0xb8]
00000000004baf30	add	x8, x21, x23, lsl #4
00000000004baf34	sub	x1, x8, w27, uxtw #4
00000000004baf38	mov	x0, x21
00000000004baf3c	bl	__ZNSt3__18__rotateB8ue170006INS_17_ClassicAlgPolicyENS_11__wrap_iterIP9ccPoint2DEES5_EENS_4pairIT0_S7_EES7_S7_T1_
; ... (truncated 294 instructions)
```

### `SDG::CleanUp(ccMolecule*, unsigned int, ccSet const*, ccSet const*, double, SdgStyles*, csTimeout_Base*, ccSet const*)`

- **符号原名**：`__ZN3SDG7CleanUpEP10ccMoleculejPK5ccSetS4_dP9SdgStylesP14csTimeout_BaseS4_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：526 行

```asm
000000000014e6a0	sub	sp, sp, #0x1c0
000000000014e6a4	stp	d9, d8, [sp, #0x150]
000000000014e6a8	stp	x28, x27, [sp, #0x160]
000000000014e6ac	stp	x26, x25, [sp, #0x170]
000000000014e6b0	stp	x24, x23, [sp, #0x180]
000000000014e6b4	stp	x22, x21, [sp, #0x190]
000000000014e6b8	stp	x20, x19, [sp, #0x1a0]
000000000014e6bc	stp	x29, x30, [sp, #0x1b0]
000000000014e6c0	add	x29, sp, #0x1b0
000000000014e6c4	mov	x28, x6
000000000014e6c8	mov	x20, x5
000000000014e6cc	mov	x22, x4
000000000014e6d0	fmov	d8, d0
000000000014e6d4	mov	x24, x3
000000000014e6d8	mov	x25, x2
000000000014e6dc	mov	x21, x1
000000000014e6e0	mov	x19, x0
000000000014e6e4	ldr	x8, [x0]
000000000014e6e8	ldr	x8, [x8, #0x128]
000000000014e6ec	blr	x8
000000000014e6f0	tbnz	w0, #0x0, 0x14eac8
000000000014e6f4	adrp	x23, 2215 ; 0x9f5000
000000000014e6f8	ldrh	w8, [x23, #0x4c4]
000000000014e6fc	tbnz	w8, #0xc, 0x14eac8
000000000014e700	str	x20, [sp, #0x20]
000000000014e704	mov	w9, #-0x3e8
000000000014e708	adrp	x10, 2215 ; 0x9f5000
000000000014e70c	str	w9, [x10, #0x4c0]
000000000014e710	and	w9, w21, #0x80000
000000000014e714	mov	w10, #0xfbfe
000000000014e718	and	w8, w8, w10
000000000014e71c	orr	w8, w8, w9, lsr #9
000000000014e720	strh	w8, [x23, #0x4c4]
000000000014e724	tbz	w21, #0x13, 0x14e7e4
000000000014e728	adrp	x1, 1996 ; 0x91a000
000000000014e72c	add	x1, x1, #0xf3d ; literal pool for: "Given mode = 0x%X; deNovo=%c; cleanup=%c; tidy=%c; redraw=%c; autoTest=%c; stdBndLen = %7.3lf\n"
000000000014e730	add	x0, sp, #0x28
000000000014e734	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014e738	adrp	x0, 2215 ; 0x9f5000
000000000014e73c	add	x0, x0, #0x968
000000000014e740	add	x1, sp, #0x28
000000000014e744	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014e748	adrp	x0, 2215 ; 0x9f5000
000000000014e74c	add	x0, x0, #0x968
000000000014e750	mov	x1, x21
000000000014e754	bl	__ZN8ccOutputlsEj
000000000014e758	and	w26, w21, #0xfff7ffff
000000000014e75c	sub	w8, w26, #0x242, lsl #12
000000000014e760	mov	w20, #0x46
000000000014e764	mov	w27, #0x54
000000000014e768	cmp	w8, #0x871
000000000014e76c	csel	w1, w27, w20, eq
000000000014e770	bl	__ZN8ccOutputlsEc
000000000014e774	mov	w8, #0x4600
000000000014e778	cmp	w26, w8
000000000014e77c	csel	w1, w27, w20, eq
000000000014e780	bl	__ZN8ccOutputlsEc
000000000014e784	mov	w20, #0x46
000000000014e788	mov	w27, #0x54
000000000014e78c	cmp	w26, #0x600
000000000014e790	csel	w1, w27, w20, eq
000000000014e794	bl	__ZN8ccOutputlsEc
000000000014e798	mov	w8, #0x2810
000000000014e79c	movk	w8, #0x20, lsl #16
000000000014e7a0	cmp	w26, w8
000000000014e7a4	csel	w1, w27, w20, eq
000000000014e7a8	bl	__ZN8ccOutputlsEc
000000000014e7ac	mov	w8, #0x4630
000000000014e7b0	movk	w8, #0x2000, lsl #16
000000000014e7b4	mov	w9, #0x46
000000000014e7b8	mov	w10, #0x54
000000000014e7bc	cmp	w26, w8
000000000014e7c0	csel	w1, w10, w9, eq
000000000014e7c4	bl	__ZN8ccOutputlsEc
000000000014e7c8	fmov	d0, d8
000000000014e7cc	bl	__ZN8ccOutputlsEd
000000000014e7d0	ldrsb	w8, [sp, #0x3f]
000000000014e7d4	tbz	w8, #0x1f, 0x14e7e0
000000000014e7d8	ldr	x0, [sp, #0x28]
000000000014e7dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014e7e0	ldrh	w8, [x23, #0x4c4]
000000000014e7e4	mov	w27, #0x401
000000000014e7e8	tst	w8, w27
000000000014e7ec	b.eq	0x14e8a0
000000000014e7f0	adrp	x0, 2215 ; 0x9f5000
000000000014e7f4	add	x0, x0, #0x968
000000000014e7f8	adrp	x1, 1996 ; 0x91a000
000000000014e7fc	add	x1, x1, #0xf9c ; literal pool for: "mode = "
000000000014e800	bl	__ZN8ccOutputlsEPKc
000000000014e804	mov	x26, x0
000000000014e808	stur	w21, [x29, #-0xa8]
000000000014e80c	adrp	x0, 2203 ; 0x9e9000
000000000014e810	add	x0, x0, #0xb28
000000000014e814	add	x20, sp, #0x28
000000000014e818	add	x8, sp, #0x28
000000000014e81c	sub	x1, x29, #0xa8
000000000014e820	mov	x2, #0x0
000000000014e824	bl	__ZNK2cs19csCodeNamesMapFlags12GetFlagsTextERKjPKc
000000000014e828	ldrsb	w8, [sp, #0x3f]
000000000014e82c	ldr	x9, [sp, #0x28]
000000000014e830	cmp	w8, #0x0
000000000014e834	csel	x1, x9, x20, lt
000000000014e838	mov	x0, x26
000000000014e83c	bl	__ZN8ccOutputlsEPKc
000000000014e840	mov	w1, #0xa
000000000014e844	bl	__ZN8ccOutputlsEc
000000000014e848	ldrsb	w8, [sp, #0x3f]
000000000014e84c	tbz	w8, #0x1f, 0x14e858
000000000014e850	ldr	x0, [sp, #0x28]
000000000014e854	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014e858	ldrh	w8, [x23, #0x4c4]
000000000014e85c	mov	w9, #0x401
000000000014e860	tst	w8, w9
000000000014e864	b.eq	0x14e8a0
000000000014e868	adrp	x0, 2215 ; 0x9f5000
000000000014e86c	add	x0, x0, #0x968
000000000014e870	adrp	x1, 1996 ; 0x91a000
000000000014e874	add	x1, x1, #0xfa4 ; literal pool for: "cfragA = "
000000000014e878	bl	__ZN8ccOutputlsEPKc
000000000014e87c	cbz	x25, 0x14e88c
000000000014e880	mov	x0, x25
000000000014e884	bl	__ZNK5ccSet4DumpEv
000000000014e888	b	0x14e8a0
000000000014e88c	adrp	x0, 2215 ; 0x9f5000
000000000014e890	add	x0, x0, #0x968
000000000014e894	adrp	x1, 1996 ; 0x91a000
000000000014e898	add	x1, x1, #0xfae ; literal pool for: "<null>\n"
000000000014e89c	bl	__ZN8ccOutputlsEPKc
000000000014e8a0	ldrh	w8, [x23, #0x4c4]
000000000014e8a4	tst	w8, w27
000000000014e8a8	b.eq	0x14e8cc
000000000014e8ac	adrp	x0, 2215 ; 0x9f5000
000000000014e8b0	add	x0, x0, #0x968
000000000014e8b4	adrp	x1, 1996 ; 0x91a000
000000000014e8b8	add	x1, x1, #0xfb6 ; literal pool for: "cfragB = "
000000000014e8bc	bl	__ZN8ccOutputlsEPKc
000000000014e8c0	cbz	x24, 0x14e944
000000000014e8c4	mov	x0, x24
000000000014e8c8	bl	__ZNK5ccSet4DumpEv
000000000014e8cc	cbz	x22, 0x14e970
000000000014e8d0	ldr	w8, [x22, #0xc]
000000000014e8d4	cmp	w8, #0x1
000000000014e8d8	b.eq	0x14e960
000000000014e8dc	cmp	w8, #0x2
000000000014e8e0	b.ne	0x14e970
000000000014e8e4	sub	x0, x29, #0xa8
000000000014e8e8	mov	w1, #0x3e8
000000000014e8ec	mov	w2, #0x0
000000000014e8f0	bl	__ZN9csTimeoutC2Eib
000000000014e8f4	add	x0, sp, #0x28
000000000014e8f8	sub	x3, x29, #0xa8
000000000014e8fc	mov	x1, x19
000000000014e900	mov	w2, #0xc
000000000014e904	mov	w4, #0x0
000000000014e908	bl	__ZN11ccDekekInfoC1ER10ccMoleculejP9csTimeoutb
000000000014e90c	add	x0, sp, #0x28
000000000014e910	bl	__Z12ccDekekulizeR11ccDekekInfo
000000000014e914	add	x0, sp, #0x28
000000000014e918	bl	__ZN11ccDekekInfoD1Ev
000000000014e91c	adrp	x8, 2135 ; 0x9a5000
000000000014e920	add	x8, x8, #0xb20
000000000014e924	add	x8, x8, #0x10
000000000014e928	stur	x8, [x29, #-0xa8]
000000000014e92c	ldur	x0, [x29, #-0x70]
000000000014e930	cbz	x0, 0x14e970
000000000014e934	ldr	x8, [x0]
000000000014e938	ldr	x8, [x8, #0x8]
000000000014e93c	blr	x8
000000000014e940	b	0x14e970
000000000014e944	adrp	x0, 2215 ; 0x9f5000
000000000014e948	add	x0, x0, #0x968
000000000014e94c	adrp	x1, 1996 ; 0x91a000
000000000014e950	add	x1, x1, #0xfae ; literal pool for: "<null>\n"
000000000014e954	bl	__ZN8ccOutputlsEPKc
000000000014e958	cbnz	x22, 0x14e8d0
000000000014e95c	b	0x14e970
000000000014e960	mov	x0, x19
000000000014e964	mov	x1, #0x0
000000000014e968	mov	x2, #0x0
000000000014e96c	bl	__Z10ccKekulizeR10ccMoleculePK5ccSetPb
000000000014e970	ldr	x8, [x19]
000000000014e974	ldr	x8, [x8, #0x60]
000000000014e978	mov	x0, x19
000000000014e97c	mov	w1, #0x2
000000000014e980	mov	x2, #0x0
000000000014e984	blr	x8
000000000014e988	cbz	w0, 0x14eac8
000000000014e98c	mov	x0, x19
000000000014e990	bl	__ZNK10ccMolecule9GetStereoEv
000000000014e994	str	x28, [sp, #0x18]
000000000014e998	ldrh	w8, [x23, #0x4c4]
000000000014e99c	mov	w9, #0x401
000000000014e9a0	tst	w8, w9
000000000014e9a4	b.eq	0x14e9d4
000000000014e9a8	adrp	x0, 2215 ; 0x9f5000
000000000014e9ac	add	x0, x0, #0x968
000000000014e9b0	adrp	x1, 1996 ; 0x91a000
000000000014e9b4	add	x1, x1, #0xfc0 ; literal pool for: "Starting molecule is:\n"
000000000014e9b8	bl	__ZN8ccOutputlsEPKc
000000000014e9bc	ldr	x8, [x19]
000000000014e9c0	ldr	x8, [x8, #0xe0]
000000000014e9c4	mov	x0, x19
000000000014e9c8	mov	w1, #0x8
000000000014e9cc	mov	w2, #0x5
000000000014e9d0	blr	x8
000000000014e9d4	mov	x0, x19
000000000014e9d8	mov	w1, #0x0
000000000014e9dc	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000014e9e0	ldr	w8, [x0, #0x260]
000000000014e9e4	cmn	w8, #0x1
000000000014e9e8	b.eq	0x14eb2c
000000000014e9ec	mov	x26, x0
000000000014e9f0	ldr	x8, [x0, #0x440]
000000000014e9f4	ldr	x9, [x0, #0x438]
000000000014e9f8	sub	x8, x8, x9
000000000014e9fc	lsr	x8, x8, #3
000000000014ea00	mov	w28, #0x8ba3
000000000014ea04	movk	w28, #0xba2e, lsl #16
000000000014ea08	mul	w8, w8, w28
000000000014ea0c	cmp	w8, #0x1
000000000014ea10	b.lt	0x14ea7c
000000000014ea14	mov	w27, #0x0
000000000014ea18	mov	w20, #0x0
000000000014ea1c	add	x8, sp, #0x28
000000000014ea20	mov	x0, x26
000000000014ea24	mov	x1, x27
000000000014ea28	mov	w2, #0x4
000000000014ea2c	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
000000000014ea30	ldr	w0, [sp, #0x7c]
000000000014ea34	tbz	w0, #0x1f, 0x14ea44
000000000014ea38	add	x0, sp, #0x28
000000000014ea3c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000014ea40	str	w0, [sp, #0x7c]
000000000014ea44	cmp	w0, #0x64
000000000014ea48	cset	w23, gt
000000000014ea4c	add	x0, sp, #0x28
000000000014ea50	bl	__ZN5ccSetD1Ev
000000000014ea54	orr	w20, w23, w20
000000000014ea58	add	w27, w27, #0x1
000000000014ea5c	ldr	x8, [x26, #0x440]
000000000014ea60	ldr	x9, [x26, #0x438]
000000000014ea64	sub	x8, x8, x9
000000000014ea68	lsr	x8, x8, #3
000000000014ea6c	mul	w8, w8, w28
000000000014ea70	cmp	w27, w8
000000000014ea74	b.lt	0x14ea1c
000000000014ea78	tbnz	w20, #0x0, 0x14eb2c
000000000014ea7c	add	x8, sp, #0x28
000000000014ea80	mov	x0, x26
000000000014ea84	bl	__ZNK10ccRingInfo16GetNecklaceRingsEv
; ... (truncated 276 instructions)
```

### `SDG::PMM::RestoreRotation()`

- **符号原名**：`__ZN3SDG3PMM15RestoreRotationEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：516 行

```asm
00000000004a8b54	sub	sp, sp, #0x180
00000000004a8b58	stp	d15, d14, [sp, #0xe0]
00000000004a8b5c	stp	d13, d12, [sp, #0xf0]
00000000004a8b60	stp	d11, d10, [sp, #0x100]
00000000004a8b64	stp	d9, d8, [sp, #0x110]
00000000004a8b68	stp	x28, x27, [sp, #0x120]
00000000004a8b6c	stp	x26, x25, [sp, #0x130]
00000000004a8b70	stp	x24, x23, [sp, #0x140]
00000000004a8b74	stp	x22, x21, [sp, #0x150]
00000000004a8b78	stp	x20, x19, [sp, #0x160]
00000000004a8b7c	stp	x29, x30, [sp, #0x170]
00000000004a8b80	add	x29, sp, #0x170
00000000004a8b84	mov	x19, x0
00000000004a8b88	strb	wzr, [x0, #0xd8]
00000000004a8b8c	ldr	w8, [x0, #0x78]
00000000004a8b90	cmn	w8, #0x1
00000000004a8b94	b.eq	0x4a8eb4
00000000004a8b98	adrp	x8, 1357 ; 0x9f5000
00000000004a8b9c	add	x8, x8, #0x4c4
00000000004a8ba0	ldrh	w8, [x8]
00000000004a8ba4	tbnz	w8, #0x2, 0x4a8eb4
00000000004a8ba8	ldr	x8, [x19, #0xe0]
00000000004a8bac	ldrb	w9, [x8, #0x940]
00000000004a8bb0	cbnz	w9, 0x4a8ebc
00000000004a8bb4	ldrb	w8, [x8, #0x68]
00000000004a8bb8	tbnz	w8, #0x0, 0x4a8ebc
00000000004a8bbc	add	x25, sp, #0xb0
00000000004a8bc0	add	x0, sp, #0xb0
00000000004a8bc4	mov	w1, #0x24
00000000004a8bc8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
00000000004a8bcc	ldr	x8, [x19, #0xe0]
00000000004a8bd0	ldrsw	x1, [x8, #0x1c]
00000000004a8bd4	add	x0, sp, #0x98
00000000004a8bd8	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEEC2Em
00000000004a8bdc	add	x20, x19, #0x80
00000000004a8be0	ldr	w21, [x19, #0xd4]
00000000004a8be4	tbz	w21, #0x1f, 0x4a8bf8
00000000004a8be8	mov	x0, x20
00000000004a8bec	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004a8bf0	mov	x21, x0
00000000004a8bf4	str	w0, [x19, #0xd4]
00000000004a8bf8	add	x0, sp, #0x50
00000000004a8bfc	bl	__ZN12ccStatisticsC2Ev
00000000004a8c00	cmp	w21, #0x0
00000000004a8c04	str	w21, [sp, #0x8]
00000000004a8c08	cinc	w8, w21, lt
00000000004a8c0c	asr	w28, w8, #1
00000000004a8c10	movi	d0, #0000000000000000
00000000004a8c14	mov	w27, #0x1
00000000004a8c18	adrp	x8, 1200 ; 0x958000
00000000004a8c1c	ldr	d13, [x8, #0x3d0]
00000000004a8c20	adrp	x8, 1200 ; 0x958000
00000000004a8c24	ldr	d9, [x8, #0x3c8]
00000000004a8c28	adrp	x8, 1200 ; 0x958000
00000000004a8c2c	ldr	d1, [x8, #0x3d8]
00000000004a8c30	str	d1, [sp, #0x10]
00000000004a8c34	fmov	d14, #-5.00000000
00000000004a8c38	fmov	d15, #5.00000000
00000000004a8c3c	adrp	x8, 1205 ; 0x95d000
00000000004a8c40	ldr	d12, [x8, #0x328]
00000000004a8c44	fmov	d10, #10.00000000
00000000004a8c48	adrp	x8, 1200 ; 0x958000
00000000004a8c4c	ldr	d11, [x8, #0x598]
00000000004a8c50	mov	w26, #0x1
00000000004a8c54	str	d0, [sp, #0x18]
00000000004a8c58	ldr	x8, [sp, #0x58]
00000000004a8c5c	str	x8, [sp, #0x60]
00000000004a8c60	add	x0, sp, #0x50
00000000004a8c64	bl	__ZN12ccStatistics4InitEv
00000000004a8c68	ldp	x0, x8, [x25]
00000000004a8c6c	sub	x8, x8, x0
00000000004a8c70	cmp	x8, #0x1
00000000004a8c74	b.lt	0x4a8c94
00000000004a8c78	lsr	x9, x8, #2
00000000004a8c7c	cmp	x8, #0x3
00000000004a8c80	cset	w8, hi
00000000004a8c84	sub	x8, x9, x8
00000000004a8c88	lsl	x8, x8, #2
00000000004a8c8c	add	x1, x8, #0x4
00000000004a8c90	bl	0x889454 ; symbol stub for: _bzero
00000000004a8c94	mov	x0, x20
00000000004a8c98	mov	w1, #-0x1
00000000004a8c9c	bl	__ZNK5ccSet7NextMemEi
00000000004a8ca0	mov	x22, x0
00000000004a8ca4	mov	w21, #0x0
00000000004a8ca8	cmn	w22, #0x1
00000000004a8cac	b.eq	0x4a8dbc
00000000004a8cb0	ldr	x8, [x19, #0xe0]
00000000004a8cb4	ldr	x8, [x8, #0x38]
00000000004a8cb8	add	x0, x8, #0xa8
00000000004a8cbc	mov	x1, x22
00000000004a8cc0	bl	__ZNK10ccSetArrayixEi
00000000004a8cc4	mov	x24, x0
00000000004a8cc8	mov	w1, #-0x1
00000000004a8ccc	bl	__ZNK5ccSet7NextMemEi
00000000004a8cd0	mov	x23, x0
00000000004a8cd4	mov	x0, x24
00000000004a8cd8	mov	x1, x23
00000000004a8cdc	bl	__ZNK5ccSet7NextMemEi
00000000004a8ce0	mov	x24, x0
00000000004a8ce4	ldr	x0, [x19, #0xe0]
00000000004a8ce8	mov	x1, x23
00000000004a8cec	mov	x2, x24
00000000004a8cf0	bl	__ZNK3SDG10AtoA_AngleEii
00000000004a8cf4	fmov	d8, d0
00000000004a8cf8	ldr	x0, [x19, #0xe0]
00000000004a8cfc	mov	x1, x23
00000000004a8d00	mov	x2, x24
00000000004a8d04	mov	x3, x22
00000000004a8d08	bl	__ZNK3SDG19GetPreexistingAngleEiii
00000000004a8d0c	fsub	d0, d0, d8
00000000004a8d10	ldr	d1, [sp, #0x18]
00000000004a8d14	fadd	d0, d1, d0
00000000004a8d18	fadd	d1, d0, d9
00000000004a8d1c	fcmp	d0, #0.0
00000000004a8d20	fcsel	d0, d1, d0, mi
00000000004a8d24	ldr	d1, [sp, #0x10]
00000000004a8d28	fadd	d1, d0, d1
00000000004a8d2c	fcmp	d0, d13
00000000004a8d30	fcsel	d0, d1, d0, gt
00000000004a8d34	str	d0, [sp, #0x30]
00000000004a8d38	ldr	x8, [sp, #0x98]
00000000004a8d3c	str	d0, [x8, w22, sxtw #3]
00000000004a8d40	ldr	d0, [sp, #0x30]
00000000004a8d44	fcmp	d0, #0.0
00000000004a8d48	cset	w23, eq
00000000004a8d4c	fdiv	d1, d0, d13
00000000004a8d50	fcsel	d2, d15, d14, ge
00000000004a8d54	fmadd	d1, d1, d12, d2
00000000004a8d58	fdiv	d1, d1, d10
00000000004a8d5c	fcvtzs	w8, d1
00000000004a8d60	cmn	w8, #0x12
00000000004a8d64	b.ne	0x4a8d74
00000000004a8d68	fadd	d0, d0, d9
00000000004a8d6c	str	d0, [sp, #0x30]
00000000004a8d70	mov	w8, #0x12
00000000004a8d74	add	w8, w8, #0x11
00000000004a8d78	ldr	x9, [x25]
00000000004a8d7c	ldr	w10, [x9, w8, sxtw #2]
00000000004a8d80	add	w10, w10, #0x1
00000000004a8d84	str	w10, [x9, w8, sxtw #2]
00000000004a8d88	add	x0, sp, #0x50
00000000004a8d8c	add	x1, sp, #0x30
00000000004a8d90	bl	__ZN12ccStatistics8AddDatumERKd
00000000004a8d94	and	w27, w23, w27
00000000004a8d98	ldr	d0, [sp, #0x30]
00000000004a8d9c	fabs	d0, d0
00000000004a8da0	fcmp	d0, d11
00000000004a8da4	cinc	w21, w21, gt
00000000004a8da8	mov	x0, x20
00000000004a8dac	mov	x1, x22
00000000004a8db0	bl	__ZNK5ccSet7NextMemEi
00000000004a8db4	mov	x22, x0
00000000004a8db8	b	0x4a8ca8
00000000004a8dbc	cmp	w21, w28
00000000004a8dc0	cset	w8, gt
00000000004a8dc4	and	w8, w8, w26
00000000004a8dc8	fmov	d0, d13
00000000004a8dcc	mov	w26, #0x0
00000000004a8dd0	tbnz	w8, #0x0, 0x4a8c54
00000000004a8dd4	tbnz	w27, #0x0, 0x4a9160
00000000004a8dd8	ldr	w0, [sp, #0x90]
00000000004a8ddc	add	x8, sp, #0x50
00000000004a8de0	add	x22, x8, #0x20
00000000004a8de4	add	x23, x8, #0x28
00000000004a8de8	mov	x1, x22
00000000004a8dec	mov	x2, x23
00000000004a8df0	mov	w3, #0x1
00000000004a8df4	bl	__ZN12ccStatistics17StandardDeviationEiRKdS1_b
00000000004a8df8	adrp	x8, 1201 ; 0x959000
00000000004a8dfc	ldr	d8, [x8, #0x478]
00000000004a8e00	fmul	d0, d0, d8
00000000004a8e04	fcmp	d0, #0.0
00000000004a8e08	fmov	d1, #-0.50000000
00000000004a8e0c	fmov	d2, #0.50000000
00000000004a8e10	fcsel	d1, d2, d1, gt
00000000004a8e14	fadd	d0, d0, d1
00000000004a8e18	fcvtzs	w8, d0
00000000004a8e1c	cmp	w8, #0xa
00000000004a8e20	cset	w8, gt
00000000004a8e24	strb	w8, [x19, #0xd8]
00000000004a8e28	ldr	d0, [sp, #0x70]
00000000004a8e2c	ldr	w8, [sp, #0x8]
00000000004a8e30	scvtf	d1, w8
00000000004a8e34	fdiv	d0, d0, d1
00000000004a8e38	str	d0, [sp, #0x48]
00000000004a8e3c	ldr	x8, [x19, #0xe0]
00000000004a8e40	ldrb	w8, [x8, #0x68]
00000000004a8e44	tbnz	w8, #0x3, 0x4a9128
00000000004a8e48	ldr	w0, [sp, #0x90]
00000000004a8e4c	mov	x1, x22
00000000004a8e50	mov	x2, x23
00000000004a8e54	mov	w3, #0x1
00000000004a8e58	bl	__ZN12ccStatistics17StandardDeviationEiRKdS1_b
00000000004a8e5c	adrp	x8, 1205 ; 0x95d000
00000000004a8e60	ldr	d1, [x8, #0x288]
00000000004a8e64	fcmp	d0, d1
00000000004a8e68	b.le	0x4a9128
00000000004a8e6c	mov	x8, #0x0
00000000004a8e70	mov	w24, #0x0
00000000004a8e74	ldr	x9, [x25]
00000000004a8e78	add	w10, w24, #0x11
00000000004a8e7c	ldr	w11, [x9, x8, lsl #2]
00000000004a8e80	ldr	w10, [x9, w10, sxtw #2]
00000000004a8e84	sub	w12, w8, #0x11
00000000004a8e88	cmp	w11, w10
00000000004a8e8c	csel	w24, w12, w24, gt
00000000004a8e90	add	x8, x8, #0x1
00000000004a8e94	cmp	x8, #0x24
00000000004a8e98	b.ne	0x4a8e78
00000000004a8e9c	add	w8, w24, #0x11
00000000004a8ea0	ldr	w8, [x9, w8, sxtw #2]
00000000004a8ea4	cmp	w8, #0x2
00000000004a8ea8	b.ge	0x4a8eec
00000000004a8eac	str	xzr, [sp, #0x48]
00000000004a8eb0	b	0x4a9128
00000000004a8eb4	mov	w8, #0x1
00000000004a8eb8	strb	w8, [x19, #0xd8]
00000000004a8ebc	ldp	x29, x30, [sp, #0x170]
00000000004a8ec0	ldp	x20, x19, [sp, #0x160]
00000000004a8ec4	ldp	x22, x21, [sp, #0x150]
00000000004a8ec8	ldp	x24, x23, [sp, #0x140]
00000000004a8ecc	ldp	x26, x25, [sp, #0x130]
00000000004a8ed0	ldp	x28, x27, [sp, #0x120]
00000000004a8ed4	ldp	d9, d8, [sp, #0x110]
00000000004a8ed8	ldp	d11, d10, [sp, #0x100]
00000000004a8edc	ldp	d13, d12, [sp, #0xf0]
00000000004a8ee0	ldp	d15, d14, [sp, #0xe0]
00000000004a8ee4	add	sp, sp, #0x180
00000000004a8ee8	ret
00000000004a8eec	str	d8, [sp, #0x8]
00000000004a8ef0	add	x8, sp, #0x30
00000000004a8ef4	stp	xzr, xzr, [sp, #0x38]
00000000004a8ef8	add	x8, x8, #0x8
00000000004a8efc	str	x8, [sp, #0x30]
00000000004a8f00	mov	x0, x20
00000000004a8f04	mov	w1, #-0x1
00000000004a8f08	bl	__ZNK5ccSet7NextMemEi
00000000004a8f0c	mov	x21, x0
00000000004a8f10	adrp	x8, 1205 ; 0x95d000
00000000004a8f14	add	x8, x8, #0x294
00000000004a8f18	ldr	w8, [x8]
00000000004a8f1c	scvtf	d8, w8
00000000004a8f20	adrp	x8, 1200 ; 0x958000
00000000004a8f24	ldr	d10, [x8, #0x3d0]
00000000004a8f28	fmov	d14, #-5.00000000
00000000004a8f2c	fmov	d11, #5.00000000
00000000004a8f30	fmov	d15, #10.00000000
00000000004a8f34	mov	w27, #0x12
00000000004a8f38	fmov	d13, #0.50000000
; ... (truncated 266 instructions)
```

### `SDG::CfsRing(int, int, cs::CW_Sense, int*, ccSector*, ccSet&, ccSet&, ccSet&)`

- **符号原名**：`__ZN3SDG7CfsRingEiiN2cs8CW_SenseEPiP8ccSectorR5ccSetS6_S6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：510 行

```asm
0000000000019d3c	stp	d9, d8, [sp, #-0x70]!
0000000000019d40	stp	x28, x27, [sp, #0x10]
0000000000019d44	stp	x26, x25, [sp, #0x20]
0000000000019d48	stp	x24, x23, [sp, #0x30]
0000000000019d4c	stp	x22, x21, [sp, #0x40]
0000000000019d50	stp	x20, x19, [sp, #0x50]
0000000000019d54	stp	x29, x30, [sp, #0x60]
0000000000019d58	add	x29, sp, #0x60
0000000000019d5c	sub	sp, sp, #0x230
0000000000019d60	mov	x22, x7
0000000000019d64	mov	x23, x6
0000000000019d68	mov	x19, x5
0000000000019d6c	mov	x20, x4
0000000000019d70	mov	x26, x3
0000000000019d74	mov	x28, x2
0000000000019d78	str	w1, [sp, #0xc]
0000000000019d7c	mov	x21, x0
0000000000019d80	ldr	x27, [x29, #0x10]
0000000000019d84	ldr	w1, [x0, #0x18]
0000000000019d88	add	x0, sp, #0x178
0000000000019d8c	bl	__ZN5ccSetC1Ei
0000000000019d90	ldr	w1, [x21, #0x1c]
0000000000019d94	mov	x0, x27
0000000000019d98	bl	__ZN5ccSet14EmptyAndResizeEi
0000000000019d9c	str	x21, [sp, #0x10]
0000000000019da0	ldr	x8, [x21, #0x58]
0000000000019da4	ldr	x8, [x8, #0x420]
0000000000019da8	ldr	x21, [x8, w28, sxtw #3]
0000000000019dac	ldr	w25, [x21, #0x54]
0000000000019db0	tbz	w25, #0x1f, 0x19dc4
0000000000019db4	mov	x0, x21
0000000000019db8	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000019dbc	mov	x25, x0
0000000000019dc0	str	w0, [x21, #0x54]
0000000000019dc4	mov	x0, x23
0000000000019dc8	mov	x1, x25
0000000000019dcc	bl	__ZN5ccSet14EmptyAndResizeEi
0000000000019dd0	mov	x0, x22
0000000000019dd4	mov	x1, x25
0000000000019dd8	bl	__ZN5ccSet14EmptyAndResizeEi
0000000000019ddc	ldr	x8, [sp, #0x10]
0000000000019de0	ldr	x1, [x8, #0x28]
0000000000019de4	add	x0, sp, #0xc8
0000000000019de8	mov	x2, x28
0000000000019dec	mov	w3, #0x2
0000000000019df0	bl	__ZN11Transit_CFSC2ERK10ccMoleculeiN2cs8CW_SenseE
0000000000019df4	mov	w8, #0x1
0000000000019df8	strb	w8, [sp, #0x114]
0000000000019dfc	ldr	x8, [sp, #0xf8]
0000000000019e00	ldr	w1, [x8]
0000000000019e04	add	x0, sp, #0xc8
0000000000019e08	bl	__ZN13ccRingTransit6MoveToEi
0000000000019e0c	adrp	x8, 2367 ; 0x958000
0000000000019e10	ldr	d8, [x8, #0x3d0]
0000000000019e14	ldrb	w8, [sp, #0x114]
0000000000019e18	cbz	w8, 0x19e28
0000000000019e1c	strb	wzr, [sp, #0x114]
0000000000019e20	ldr	w1, [sp, #0xe8]
0000000000019e24	b	0x19e38
0000000000019e28	add	x0, sp, #0xc8
0000000000019e2c	bl	__ZN13ccRingTransit7AdvanceEv
0000000000019e30	ldr	w1, [sp, #0xe8]
0000000000019e34	cbz	w1, 0x19e6c
0000000000019e38	ldr	w28, [sp, #0xdc]
0000000000019e3c	sub	x8, x29, #0xc0
0000000000019e40	add	x0, sp, #0xc8
0000000000019e44	bl	__ZNK11Transit_CFS11CFS_ByIndexEi
0000000000019e48	sub	x0, x29, #0xc0
0000000000019e4c	mov	w1, #0x1
0000000000019e50	bl	__ZNK8ccSector4SizeENS_13BisectorSenseE
0000000000019e54	fcmp	d0, d8
0000000000019e58	csel	x0, x23, x22, mi
0000000000019e5c	mov	x1, x28
0000000000019e60	mov	w2, #0x1
0000000000019e64	bl	__ZN5ccSet6SetMemEib
0000000000019e68	b	0x19e14
0000000000019e6c	mov	w8, #0x1
0000000000019e70	strb	w8, [sp, #0x114]
0000000000019e74	ldr	x8, [sp, #0xf8]
0000000000019e78	ldr	w1, [x8]
0000000000019e7c	add	x0, sp, #0xc8
0000000000019e80	bl	__ZN13ccRingTransit6MoveToEi
0000000000019e84	ldrb	w8, [sp, #0x114]
0000000000019e88	cbz	w8, 0x19e94
0000000000019e8c	strb	wzr, [sp, #0x114]
0000000000019e90	b	0x19ea4
0000000000019e94	add	x0, sp, #0xc8
0000000000019e98	bl	__ZN13ccRingTransit7AdvanceEv
0000000000019e9c	ldr	w8, [sp, #0xe8]
0000000000019ea0	cbz	w8, 0x19f18
0000000000019ea4	ldr	w1, [sp, #0xdc]
0000000000019ea8	mov	x0, x23
0000000000019eac	bl	__ZNK5ccSet5IsMemEi
0000000000019eb0	mov	x21, x0
0000000000019eb4	ldr	w1, [sp, #0xd8]
0000000000019eb8	mov	x0, x23
0000000000019ebc	bl	__ZNK5ccSet5IsMemEi
0000000000019ec0	cmp	w21, w0
0000000000019ec4	b.eq	0x19e84
0000000000019ec8	ldr	w1, [sp, #0xd8]
0000000000019ecc	add	x0, sp, #0x178
0000000000019ed0	mov	w2, #0x1
0000000000019ed4	bl	__ZN5ccSet6SetMemEib
0000000000019ed8	ldr	w1, [sp, #0xdc]
0000000000019edc	add	x0, sp, #0x178
0000000000019ee0	mov	w2, #0x1
0000000000019ee4	bl	__ZN5ccSet6SetMemEib
0000000000019ee8	ldr	w8, [sp, #0xe8]
0000000000019eec	ldr	w9, [sp, #0xf0]
0000000000019ef0	add	w8, w8, w9
0000000000019ef4	sub	w8, w8, #0x1
0000000000019ef8	sdiv	w10, w8, w9
0000000000019efc	msub	w8, w10, w9, w8
0000000000019f00	ldr	x9, [sp, #0x118]
0000000000019f04	ldr	w1, [x9, w8, sxtw #2]
0000000000019f08	mov	x0, x27
0000000000019f0c	mov	w2, #0x1
0000000000019f10	bl	__ZN5ccSet6SetMemEib
0000000000019f14	b	0x19e84
0000000000019f18	ldr	w27, [sp, #0x1cc]
0000000000019f1c	tbz	w27, #0x1f, 0x19f30
0000000000019f20	add	x0, sp, #0x178
0000000000019f24	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000019f28	mov	x27, x0
0000000000019f2c	str	w0, [sp, #0x1cc]
0000000000019f30	sub	x8, x29, #0xc0
0000000000019f34	add	x1, sp, #0x178
0000000000019f38	mov	x0, x23
0000000000019f3c	bl	__ZNK5ccSetmiERKS_
0000000000019f40	ldur	w28, [x29, #-0x6c]
0000000000019f44	tbz	w28, #0x1f, 0x19f58
0000000000019f48	sub	x0, x29, #0xc0
0000000000019f4c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000019f50	mov	x28, x0
0000000000019f54	stur	w0, [x29, #-0x6c]
0000000000019f58	sub	w21, w25, w27
0000000000019f5c	sub	x0, x29, #0xc0
0000000000019f60	bl	__ZN5ccSetD1Ev
0000000000019f64	cbz	w21, 0x19f7c
0000000000019f68	cmp	w21, #0x0
0000000000019f6c	cinc	w8, w21, lt
0000000000019f70	cmp	w28, w8, asr #1
0000000000019f74	b.gt	0x19f98
0000000000019f78	b	0x1a034
0000000000019f7c	ldr	w0, [x23, #0x54]
0000000000019f80	tbz	w0, #0x1f, 0x19f90
0000000000019f84	mov	x0, x23
0000000000019f88	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000019f8c	str	w0, [x23, #0x54]
0000000000019f90	cmp	w25, w0, lsl #1
0000000000019f94	b.ge	0x1a034
0000000000019f98	mov	w8, #0x1
0000000000019f9c	strb	w8, [sp, #0x114]
0000000000019fa0	ldr	x8, [sp, #0xf8]
0000000000019fa4	ldr	w1, [x8]
0000000000019fa8	add	x0, sp, #0xc8
0000000000019fac	bl	__ZN13ccRingTransit6MoveToEi
0000000000019fb0	mov	w27, #0x1
0000000000019fb4	ldrb	w8, [sp, #0x114]
0000000000019fb8	cbz	w8, 0x19fc8
0000000000019fbc	strb	wzr, [sp, #0x114]
0000000000019fc0	ldr	w8, [sp, #0xe8]
0000000000019fc4	b	0x19fd8
0000000000019fc8	add	x0, sp, #0xc8
0000000000019fcc	bl	__ZN13ccRingTransit7AdvanceEv
0000000000019fd0	ldr	w8, [sp, #0xe8]
0000000000019fd4	cbz	w8, 0x1a008
0000000000019fd8	sxtw	x8, w8
0000000000019fdc	ldr	x9, [sp, #0x160]
0000000000019fe0	lsr	x10, x8, #3
0000000000019fe4	and	x10, x10, #0x1ffffffffffffff8
0000000000019fe8	lsl	x8, x27, x8
0000000000019fec	ldr	x11, [x9, x10]
0000000000019ff0	bic	x12, x11, x8
0000000000019ff4	orr	x13, x8, x11
0000000000019ff8	tst	x8, x11
0000000000019ffc	csel	x8, x13, x12, eq
000000000001a000	str	x8, [x9, x10]
000000000001a004	b	0x19fb4
000000000001a008	sub	x0, x29, #0xc0
000000000001a00c	mov	x1, x23
000000000001a010	bl	__ZN5ccSetC1ERKS_
000000000001a014	mov	x0, x23
000000000001a018	mov	x1, x22
000000000001a01c	bl	__ZN5ccSetaSERKS_
000000000001a020	sub	x1, x29, #0xc0
000000000001a024	mov	x0, x22
000000000001a028	bl	__ZN5ccSetaSERKS_
000000000001a02c	sub	x0, x29, #0xc0
000000000001a030	bl	__ZN5ccSetD1Ev
000000000001a034	sub	x8, x29, #0xc0
000000000001a038	add	x1, sp, #0x178
000000000001a03c	mov	x0, x23
000000000001a040	bl	__ZNK5ccSetmiERKS_
000000000001a044	ldur	w27, [x29, #-0x6c]
000000000001a048	tbz	w27, #0x1f, 0x1a05c
000000000001a04c	sub	x0, x29, #0xc0
000000000001a050	bl	__ZNK5ccSet14CountTotalBitsEv
000000000001a054	mov	x27, x0
000000000001a058	stur	w0, [x29, #-0x6c]
000000000001a05c	sub	x0, x29, #0xc0
000000000001a060	bl	__ZN5ccSetD1Ev
000000000001a064	cmp	w21, w27, lsl #1
000000000001a068	b.ne	0x1a08c
000000000001a06c	ldr	w27, [x23, #0x54]
000000000001a070	mov	x21, x25
000000000001a074	tbz	w27, #0x1f, 0x1a08c
000000000001a078	mov	x0, x23
000000000001a07c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000001a080	mov	x27, x0
000000000001a084	str	w0, [x23, #0x54]
000000000001a088	mov	x21, x25
000000000001a08c	lsl	w8, w27, #1
000000000001a090	cmp	w8, w21
000000000001a094	b.eq	0x1a0b4
000000000001a098	cset	w8, le
000000000001a09c	cmp	w26, #0x1
000000000001a0a0	cset	w9, eq
000000000001a0a4	eor	w8, w9, w8
000000000001a0a8	tbnz	w8, #0x0, 0x1a0b4
000000000001a0ac	add	x0, sp, #0xc8
000000000001a0b0	bl	__ZN11Transit_CFS12ReverseSenseEv
000000000001a0b4	ldr	w8, [sp, #0xc]
000000000001a0b8	tbz	w8, #0x1, 0x1a32c
000000000001a0bc	ldr	w8, [x23, #0x50]
000000000001a0c0	cmn	w8, #0x1
000000000001a0c4	b.eq	0x1a32c
000000000001a0c8	ldr	x8, [sp, #0x10]
000000000001a0cc	ldr	w1, [x8, #0x1c]
000000000001a0d0	sub	x0, x29, #0xc0
000000000001a0d4	bl	__ZN5ccSetC1Ei
000000000001a0d8	add	x8, sp, #0x70
000000000001a0dc	add	x1, sp, #0x178
000000000001a0e0	mov	x0, x22
000000000001a0e4	bl	__ZNK5ccSetmiERKS_
000000000001a0e8	add	x0, sp, #0x70
000000000001a0ec	mov	w1, #-0x1
000000000001a0f0	bl	__ZNK5ccSet7NextMemEi
000000000001a0f4	mov	x24, x0
000000000001a0f8	add	x0, sp, #0x70
000000000001a0fc	bl	__ZN5ccSetD1Ev
000000000001a100	cmn	w24, #0x1
000000000001a104	b.eq	0x1a164
000000000001a108	add	x0, sp, #0xc8
000000000001a10c	mov	x1, x24
000000000001a110	bl	__ZN13ccRingTransit6MoveToEi
000000000001a114	cmp	w25, #0x1
000000000001a118	b.lt	0x1a1b4
000000000001a11c	mov	w27, #-0x1
000000000001a120	mov	w28, #-0x1
; ... (truncated 260 instructions)
```

### `SDG::FindPrimaryRingBlock()`

- **符号原名**：`__ZN3SDG20FindPrimaryRingBlockEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：507 行

```asm
00000000004a94e8	stp	x28, x27, [sp, #-0x60]!
00000000004a94ec	stp	x26, x25, [sp, #0x10]
00000000004a94f0	stp	x24, x23, [sp, #0x20]
00000000004a94f4	stp	x22, x21, [sp, #0x30]
00000000004a94f8	stp	x20, x19, [sp, #0x40]
00000000004a94fc	stp	x29, x30, [sp, #0x50]
00000000004a9500	add	x29, sp, #0x50
00000000004a9504	sub	sp, sp, #0x1a0
00000000004a9508	mov	x19, x0
00000000004a950c	ldr	x0, [x0, #0x58]
00000000004a9510	ldr	x8, [x0, #0x440]
00000000004a9514	ldr	x9, [x0, #0x438]
00000000004a9518	sub	x8, x8, x9
00000000004a951c	lsr	x8, x8, #3
00000000004a9520	mov	w9, #0x8ba3
00000000004a9524	movk	w9, #0xba2e, lsl #16
00000000004a9528	mul	w8, w8, w9
00000000004a952c	str	w8, [sp, #0x1c]
00000000004a9530	cbz	w8, 0x4a9990
00000000004a9534	ldr	w1, [x19, #0x11d0]
00000000004a9538	cmn	w1, #0x1
00000000004a953c	b.eq	0x4a9574
00000000004a9540	bl	__ZNK10ccRingInfo14GetAtomsRBlockEi
00000000004a9544	cmn	w0, #0x1
00000000004a9548	b.eq	0x4a9574
00000000004a954c	ldr	x0, [x19, #0x58]
00000000004a9550	ldr	w1, [x19, #0x11d0]
00000000004a9554	add	sp, sp, #0x1a0
00000000004a9558	ldp	x29, x30, [sp, #0x50]
00000000004a955c	ldp	x20, x19, [sp, #0x40]
00000000004a9560	ldp	x22, x21, [sp, #0x30]
00000000004a9564	ldp	x24, x23, [sp, #0x20]
00000000004a9568	ldp	x26, x25, [sp, #0x10]
00000000004a956c	ldp	x28, x27, [sp], #0x60
00000000004a9570	b	__ZNK10ccRingInfo14GetAtomsRBlockEi
00000000004a9574	mov	w26, #0x869f
00000000004a9578	movk	w26, #0x1, lsl #16
00000000004a957c	sub	x0, x29, #0xb0
00000000004a9580	mov	w1, #-0x1
00000000004a9584	bl	__ZN5ccSetC1Ei
00000000004a9588	sub	x8, x29, #0xc8
00000000004a958c	stp	xzr, xzr, [x29, #-0xc0]
00000000004a9590	add	x8, x8, #0x8
00000000004a9594	str	x8, [sp, #0x10]
00000000004a9598	stur	x8, [x29, #-0xc8]
00000000004a959c	ldr	w8, [sp, #0x1c]
00000000004a95a0	cmp	w8, #0x1
00000000004a95a4	b.lt	0x4a9920
00000000004a95a8	mov	w21, #0x0
00000000004a95ac	mov	w8, #0x11e0
00000000004a95b0	add	x28, x19, x8
00000000004a95b4	add	x9, x19, #0x7d8
00000000004a95b8	add	x8, sp, #0x78
00000000004a95bc	add	x8, x8, #0x8
00000000004a95c0	stp	x9, x8, [sp]
00000000004a95c4	mov	w22, #0x9
00000000004a95c8	mov	w20, #0x5556
00000000004a95cc	movk	w20, #0x5555, lsl #16
00000000004a95d0	ldr	x0, [x19, #0x58]
00000000004a95d4	add	x8, sp, #0xd0
00000000004a95d8	mov	x1, x21
00000000004a95dc	mov	w2, #0x0
00000000004a95e0	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
00000000004a95e4	ldr	w25, [sp, #0x124]
00000000004a95e8	tbz	w25, #0x1f, 0x4a95fc
00000000004a95ec	add	x0, sp, #0xd0
00000000004a95f0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004a95f4	mov	x25, x0
00000000004a95f8	str	w0, [sp, #0x124]
00000000004a95fc	ldr	x0, [x19, #0x58]
00000000004a9600	add	x8, sp, #0x20
00000000004a9604	mov	x1, x21
00000000004a9608	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
00000000004a960c	ldr	x8, [x19, #0x58]
00000000004a9610	add	x1, x8, #0x210
00000000004a9614	add	x8, sp, #0x78
00000000004a9618	add	x0, sp, #0x20
00000000004a961c	bl	__ZNK5ccSetanERKS_
00000000004a9620	ldr	w0, [sp, #0xcc]
00000000004a9624	tbz	w0, #0x1f, 0x4a9634
00000000004a9628	add	x0, sp, #0x78
00000000004a962c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004a9630	str	w0, [sp, #0xcc]
00000000004a9634	add	w8, w0, #0x1
00000000004a9638	add	w9, w0, #0x2
00000000004a963c	cmp	w8, #0x0
00000000004a9640	csinc	w23, w9, w0, lt
00000000004a9644	add	x0, sp, #0x78
00000000004a9648	bl	__ZN5ccSetD1Ev
00000000004a964c	add	x0, sp, #0x20
00000000004a9650	bl	__ZN5ccSetD1Ev
00000000004a9654	add	x0, sp, #0xd0
00000000004a9658	mov	w1, #-0x1
00000000004a965c	bl	__ZNK5ccSet7NextMemEi
00000000004a9660	mov	x24, x0
00000000004a9664	asr	w23, w23, #1
00000000004a9668	sub	w27, w25, w23
00000000004a966c	cmn	w24, #0x1
00000000004a9670	b.eq	0x4a96f4
00000000004a9674	ldr	x8, [x19, #0x58]
00000000004a9678	ldr	x8, [x8, #0x420]
00000000004a967c	ldr	x25, [x8, w24, sxtw #3]
00000000004a9680	ldr	w0, [x25, #0x54]
00000000004a9684	tbz	w0, #0x1f, 0x4a9694
00000000004a9688	mov	x0, x25
00000000004a968c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004a9690	str	w0, [x25, #0x54]
00000000004a9694	ldrb	w8, [x28]
00000000004a9698	cmp	w8, #0x0
00000000004a969c	csel	w8, w22, w26, eq
00000000004a96a0	cmp	w0, w8
00000000004a96a4	b.lt	0x4a96e0
00000000004a96a8	sxtw	x8, w24
00000000004a96ac	ldr	x9, [x19, #0x58]
00000000004a96b0	ldr	x9, [x9, #0x420]
00000000004a96b4	ldr	x25, [x9, x8, lsl #3]
00000000004a96b8	ldr	w0, [x25, #0x54]
00000000004a96bc	tbz	w0, #0x1f, 0x4a96cc
00000000004a96c0	mov	x0, x25
00000000004a96c4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004a96c8	str	w0, [x25, #0x54]
00000000004a96cc	smull	x8, w0, w20
00000000004a96d0	lsr	x9, x8, #63
00000000004a96d4	lsr	x8, x8, #32
00000000004a96d8	add	w8, w8, w9
00000000004a96dc	add	w27, w8, w27
00000000004a96e0	add	x0, sp, #0xd0
00000000004a96e4	mov	x1, x24
00000000004a96e8	bl	__ZNK5ccSet7NextMemEi
00000000004a96ec	mov	x24, x0
00000000004a96f0	b	0x4a966c
00000000004a96f4	ldur	x8, [x29, #-0xb8]
00000000004a96f8	cmp	x8, w27, sxtw
00000000004a96fc	b.hi	0x4a9908
00000000004a9700	ldr	x24, [x19, #0x58]
00000000004a9704	add	x0, sp, #0xd0
00000000004a9708	mov	w1, #-0x1
00000000004a970c	bl	__ZNK5ccSet7NextMemEi
00000000004a9710	ldr	x8, [x24, #0x420]
00000000004a9714	ldr	x0, [x8, w0, sxtw #3]
00000000004a9718	add	x8, sp, #0x78
00000000004a971c	ldr	x1, [sp]
00000000004a9720	bl	__ZNK5ccSetanERKS_
00000000004a9724	ldr	w24, [sp, #0xc8]
00000000004a9728	add	x0, sp, #0x78
00000000004a972c	bl	__ZN5ccSetD1Ev
00000000004a9730	cmn	w24, #0x1
00000000004a9734	b.eq	0x4a9908
00000000004a9738	sxtw	x8, w27
00000000004a973c	ldur	x9, [x29, #-0xb8]
00000000004a9740	cmp	x9, x8
00000000004a9744	b.hs	0x4a976c
00000000004a9748	ldur	x1, [x29, #-0xc0]
00000000004a974c	sub	x0, x29, #0xc8
00000000004a9750	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000004a9754	stp	xzr, xzr, [x29, #-0xc0]
00000000004a9758	ldr	x8, [sp, #0x10]
00000000004a975c	stur	x8, [x29, #-0xc8]
00000000004a9760	sub	x0, x29, #0xb0
00000000004a9764	bl	__ZN5ccSet5clearEv
00000000004a9768	b	0x4a9770
00000000004a976c	b.hi	0x4a9908
00000000004a9770	ldur	w8, [x29, #-0x60]
00000000004a9774	cmn	w8, #0x1
00000000004a9778	b.eq	0x4a97ec
00000000004a977c	ldr	x24, [x19, #0x58]
00000000004a9780	sub	x0, x29, #0xb0
00000000004a9784	mov	w1, #-0x1
00000000004a9788	bl	__ZNK5ccSet7NextMemEi
00000000004a978c	mov	x1, x0
00000000004a9790	add	x8, sp, #0x20
00000000004a9794	mov	x0, x24
00000000004a9798	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
00000000004a979c	ldr	x8, [x19, #0x58]
00000000004a97a0	add	x1, x8, #0x210
00000000004a97a4	add	x8, sp, #0x78
00000000004a97a8	add	x0, sp, #0x20
00000000004a97ac	bl	__ZNK5ccSetanERKS_
00000000004a97b0	ldr	w0, [sp, #0xcc]
00000000004a97b4	tbz	w0, #0x1f, 0x4a97c4
00000000004a97b8	add	x0, sp, #0x78
00000000004a97bc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004a97c0	str	w0, [sp, #0xcc]
00000000004a97c4	add	w8, w0, #0x1
00000000004a97c8	add	w9, w0, #0x2
00000000004a97cc	cmp	w8, #0x0
00000000004a97d0	csinc	w8, w9, w0, lt
00000000004a97d4	asr	w24, w8, #1
00000000004a97d8	add	x0, sp, #0x78
00000000004a97dc	bl	__ZN5ccSetD1Ev
00000000004a97e0	add	x0, sp, #0x20
00000000004a97e4	bl	__ZN5ccSetD1Ev
00000000004a97e8	b	0x4a97f0
00000000004a97ec	mov	w24, #0x0
00000000004a97f0	cmp	w23, w24
00000000004a97f4	b.le	0x4a981c
00000000004a97f8	ldur	x1, [x29, #-0xc0]
00000000004a97fc	sub	x0, x29, #0xc8
00000000004a9800	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000004a9804	stp	xzr, xzr, [x29, #-0xc0]
00000000004a9808	ldr	x8, [sp, #0x10]
00000000004a980c	stur	x8, [x29, #-0xc8]
00000000004a9810	sub	x0, x29, #0xb0
00000000004a9814	bl	__ZN5ccSet5clearEv
00000000004a9818	b	0x4a9820
00000000004a981c	b.lt	0x4a9908
00000000004a9820	ldr	x8, [sp, #0x8]
00000000004a9824	stp	xzr, xzr, [x8]
00000000004a9828	str	x8, [sp, #0x78]
00000000004a982c	add	x0, sp, #0xd0
00000000004a9830	mov	w1, #-0x1
00000000004a9834	bl	__ZNK5ccSet7NextMemEi
00000000004a9838	mov	x24, x0
00000000004a983c	cmn	w24, #0x1
00000000004a9840	b.eq	0x4a9888
00000000004a9844	ldr	x8, [x19, #0x58]
00000000004a9848	ldr	x8, [x8, #0x420]
00000000004a984c	ldr	x25, [x8, w24, sxtw #3]
00000000004a9850	ldr	w0, [x25, #0x54]
00000000004a9854	tbz	w0, #0x1f, 0x4a9864
00000000004a9858	mov	x0, x25
00000000004a985c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004a9860	str	w0, [x25, #0x54]
00000000004a9864	str	w0, [sp, #0x20]
00000000004a9868	add	x0, sp, #0x78
00000000004a986c	add	x1, sp, #0x20
00000000004a9870	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE15__emplace_multiIJiEEENS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEDpOT_
00000000004a9874	add	x0, sp, #0xd0
00000000004a9878	mov	x1, x24
00000000004a987c	bl	__ZNK5ccSet7NextMemEi
00000000004a9880	mov	x24, x0
00000000004a9884	b	0x4a983c
00000000004a9888	ldur	x0, [x29, #-0xc8]
00000000004a988c	ldr	x2, [sp, #0x78]
00000000004a9890	add	x4, sp, #0x20
00000000004a9894	ldp	x3, x1, [sp, #0x8]
00000000004a9898	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_21__tree_const_iteratorIiPNS_11__tree_nodeIiPvEElEES9_EEbT0_SA_T1_SB_T_
00000000004a989c	cbz	w0, 0x4a98c4
00000000004a98a0	ldur	x1, [x29, #-0xc0]
00000000004a98a4	sub	x0, x29, #0xc8
00000000004a98a8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000004a98ac	stp	xzr, xzr, [x29, #-0xc0]
00000000004a98b0	ldr	x8, [sp, #0x10]
00000000004a98b4	stur	x8, [x29, #-0xc8]
00000000004a98b8	sub	x0, x29, #0xb0
00000000004a98bc	bl	__ZN5ccSet5clearEv
00000000004a98c0	b	0x4a98dc
00000000004a98c4	ldr	x0, [sp, #0x78]
00000000004a98c8	ldur	x2, [x29, #-0xc8]
00000000004a98cc	add	x4, sp, #0x20
; ... (truncated 257 instructions)
```

### `SDG::PMM::PMM(SDG*)`

- **符号原名**：`__ZN3SDG3PMMC2EPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：506 行

```asm
00000000004a8368	stp	d9, d8, [sp, #-0x70]!
00000000004a836c	stp	x28, x27, [sp, #0x10]
00000000004a8370	stp	x26, x25, [sp, #0x20]
00000000004a8374	stp	x24, x23, [sp, #0x30]
00000000004a8378	stp	x22, x21, [sp, #0x40]
00000000004a837c	stp	x20, x19, [sp, #0x50]
00000000004a8380	stp	x29, x30, [sp, #0x60]
00000000004a8384	add	x29, sp, #0x60
00000000004a8388	sub	sp, sp, #0x1a0
00000000004a838c	mov	x22, x1
00000000004a8390	mov	x19, x0
00000000004a8394	bl	__ZN8ccObjectC2Ev
00000000004a8398	adrp	x8, 1305 ; 0x9c1000
00000000004a839c	add	x8, x8, #0xef8
00000000004a83a0	add	x8, x8, #0x10
00000000004a83a4	str	x8, [x0]
00000000004a83a8	mov	x24, x0
00000000004a83ac	str	xzr, [x24, #0x18]!
00000000004a83b0	str	xzr, [x0, #0x20]
00000000004a83b4	add	x25, x0, #0x28
00000000004a83b8	ldr	w1, [x22, #0x18]
00000000004a83bc	mov	x0, x25
00000000004a83c0	bl	__ZN5ccSetC1Ei
00000000004a83c4	add	x27, x19, #0x80
00000000004a83c8	ldr	w1, [x22, #0x1c]
00000000004a83cc	mov	x0, x27
00000000004a83d0	bl	__ZN5ccSetC1Ei
00000000004a83d4	strb	wzr, [x19, #0xd8]
00000000004a83d8	str	x22, [x19, #0xe0]
00000000004a83dc	ldrb	w8, [x22, #0x80]
00000000004a83e0	cbz	w8, 0x4a83ec
00000000004a83e4	ldrb	w8, [x22, #0x6a]
00000000004a83e8	tbnz	w8, #0x2, 0x4a8564
00000000004a83ec	adrp	x28, 1357 ; 0x9f5000
00000000004a83f0	add	x28, x28, #0x4c4
00000000004a83f4	ldrh	w8, [x28]
00000000004a83f8	tbnz	w8, #0x2, 0x4a88b4
00000000004a83fc	ldrb	w8, [x22, #0xc08]
00000000004a8400	cbz	w8, 0x4a86e4
00000000004a8404	stp	xzr, xzr, [x29, #-0xd8]
00000000004a8408	stur	xzr, [x29, #-0xc8]
00000000004a840c	add	x23, x22, #0xa50
00000000004a8410	ldr	x22, [x22, #0x38]
00000000004a8414	add	x8, sp, #0x18
00000000004a8418	mov	x0, x22
00000000004a841c	mov	x1, x23
00000000004a8420	bl	__ZNK5ccAlf8Alpha_ABERK5ccSet
00000000004a8424	ldr	x8, [x19, #0xe0]
00000000004a8428	add	x1, x8, #0xaa8
00000000004a842c	add	x8, sp, #0x70
00000000004a8430	add	x0, sp, #0x18
00000000004a8434	bl	__ZNK5ccSetanERKS_
00000000004a8438	sub	x8, x29, #0xc0
00000000004a843c	add	x1, sp, #0x70
00000000004a8440	mov	x0, x22
00000000004a8444	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
00000000004a8448	add	x8, sp, #0xd0
00000000004a844c	sub	x1, x29, #0xc0
00000000004a8450	mov	x0, x23
00000000004a8454	bl	__ZNK5ccSetorERKS_
00000000004a8458	sub	x0, x29, #0xc0
00000000004a845c	bl	__ZN5ccSetD1Ev
00000000004a8460	add	x0, sp, #0x70
00000000004a8464	bl	__ZN5ccSetD1Ev
00000000004a8468	add	x0, sp, #0x18
00000000004a846c	bl	__ZN5ccSetD1Ev
00000000004a8470	ldr	w8, [sp, #0x120]
00000000004a8474	cmn	w8, #0x1
00000000004a8478	b.ne	0x4a84e4
00000000004a847c	ldr	x8, [x19, #0xe0]
00000000004a8480	ldr	x0, [x8, #0x38]
00000000004a8484	add	x1, x8, #0xaa8
00000000004a8488	sub	x8, x29, #0xc0
00000000004a848c	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
00000000004a8490	add	x0, sp, #0xd0
00000000004a8494	sub	x1, x29, #0xc0
00000000004a8498	bl	__ZN5ccSetaSERKS_
00000000004a849c	sub	x0, x29, #0xc0
00000000004a84a0	bl	__ZN5ccSetD1Ev
00000000004a84a4	ldr	w8, [sp, #0x120]
00000000004a84a8	cmn	w8, #0x1
00000000004a84ac	b.ne	0x4a84e4
00000000004a84b0	ldr	x8, [x19, #0xe0]
00000000004a84b4	add	x0, x8, #0x1a8
00000000004a84b8	add	x1, x8, #0x7d8
00000000004a84bc	sub	x8, x29, #0xc0
00000000004a84c0	bl	__ZNK5ccSetanERKS_
00000000004a84c4	add	x0, sp, #0xd0
00000000004a84c8	sub	x1, x29, #0xc0
00000000004a84cc	bl	__ZN5ccSetaSERKS_
00000000004a84d0	sub	x0, x29, #0xc0
00000000004a84d4	bl	__ZN5ccSetD1Ev
00000000004a84d8	ldr	w8, [sp, #0x120]
00000000004a84dc	cmn	w8, #0x1
00000000004a84e0	b.eq	0x4a89b8
00000000004a84e4	add	x0, sp, #0x70
00000000004a84e8	add	x1, sp, #0xd0
00000000004a84ec	bl	__ZN5ccSetC1ERKS_
00000000004a84f0	ldr	w8, [sp, #0xc0]
00000000004a84f4	cmn	w8, #0x1
00000000004a84f8	b.eq	0x4a8578
00000000004a84fc	add	x0, sp, #0x70
00000000004a8500	mov	w1, #-0x1
00000000004a8504	bl	__ZNK5ccSet7NextMemEi
00000000004a8508	mov	x22, x0
00000000004a850c	ldr	x8, [x19, #0xe0]
00000000004a8510	ldr	x23, [x8, #0x30]
00000000004a8514	add	x8, sp, #0x18
00000000004a8518	add	x0, sp, #0xd0
00000000004a851c	bl	__ZNK5ccSetcoEv
00000000004a8520	sub	x8, x29, #0xc0
00000000004a8524	add	x2, sp, #0x18
00000000004a8528	mov	x0, x23
00000000004a852c	mov	x1, x22
00000000004a8530	bl	__ZNK5ccAdj7Path_AAEiRK5ccSet
00000000004a8534	sub	x0, x29, #0xd8
00000000004a8538	sub	x1, x29, #0xc0
00000000004a853c	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
00000000004a8540	sub	x0, x29, #0xc0
00000000004a8544	bl	__ZN5ccSetD1Ev
00000000004a8548	add	x0, sp, #0x18
00000000004a854c	bl	__ZN5ccSetD1Ev
00000000004a8550	ldur	x8, [x29, #-0xd0]
00000000004a8554	sub	x1, x8, #0x58
00000000004a8558	add	x0, sp, #0x70
00000000004a855c	bl	__ZN5ccSetmIERKS_
00000000004a8560	b	0x4a84f0
00000000004a8564	mov	x0, x25
00000000004a8568	bl	__ZN5ccSet5clearEv
00000000004a856c	mov	x0, x27
00000000004a8570	bl	__ZN5ccSet5clearEv
00000000004a8574	b	0x4a88b4
00000000004a8578	ldp	x22, x8, [x29, #-0xd8]
00000000004a857c	sub	x8, x8, x22
00000000004a8580	asr	x8, x8, #3
00000000004a8584	mov	x9, #0x8ba3
00000000004a8588	movk	x9, #0xba2e, lsl #16
00000000004a858c	movk	x9, #0xa2e8, lsl #32
00000000004a8590	movk	x9, #0x2e8b, lsl #48
00000000004a8594	mul	x26, x8, x9
00000000004a8598	cmp	w26, #0x1
00000000004a859c	b.eq	0x4a86ac
00000000004a85a0	cmp	w26, #0x2
00000000004a85a4	b.lt	0x4a8664
00000000004a85a8	stp	x27, x25, [sp, #0x8]
00000000004a85ac	and	x27, x26, #0xffffffff
00000000004a85b0	mov	w20, #0x1
00000000004a85b4	mov	w25, #0x58
00000000004a85b8	mov	x21, #0x0
00000000004a85bc	mov	x28, x20
00000000004a85c0	ldur	x8, [x29, #-0xd8]
00000000004a85c4	madd	x23, x20, x25, x8
00000000004a85c8	ldr	w22, [x23, #0x54]!
00000000004a85cc	tbz	w22, #0x1f, 0x4a85e4
00000000004a85d0	madd	x0, x20, x25, x8
00000000004a85d4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004a85d8	mov	x22, x0
00000000004a85dc	str	w0, [x23]
00000000004a85e0	ldur	x8, [x29, #-0xd8]
00000000004a85e4	add	x23, x8, x21
00000000004a85e8	ldr	w0, [x23, #0x54]
00000000004a85ec	tbz	w0, #0x1f, 0x4a85fc
00000000004a85f0	mov	x0, x23
00000000004a85f4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004a85f8	str	w0, [x23, #0x54]
00000000004a85fc	cmp	w22, w0
00000000004a8600	b.ge	0x4a863c
00000000004a8604	ldur	x23, [x29, #-0xd8]
00000000004a8608	madd	x22, x20, x25, x23
00000000004a860c	sub	x0, x29, #0xc0
00000000004a8610	mov	x1, x22
00000000004a8614	bl	__ZN5ccSetC1ERKS_
00000000004a8618	add	x23, x23, x21
00000000004a861c	mov	x0, x22
00000000004a8620	mov	x1, x23
00000000004a8624	bl	__ZN5ccSetaSERKS_
00000000004a8628	sub	x1, x29, #0xc0
00000000004a862c	mov	x0, x23
00000000004a8630	bl	__ZN5ccSetaSERKS_
00000000004a8634	sub	x0, x29, #0xc0
00000000004a8638	bl	__ZN5ccSetD1Ev
00000000004a863c	add	x21, x21, #0x58
00000000004a8640	subs	x28, x28, #0x1
00000000004a8644	b.ne	0x4a85c0
00000000004a8648	add	x20, x20, #0x1
00000000004a864c	cmp	x20, x27
00000000004a8650	b.ne	0x4a85b8
00000000004a8654	ldur	x22, [x29, #-0xd8]
00000000004a8658	ldp	x27, x25, [sp, #0x8]
00000000004a865c	adrp	x28, 1357 ; 0x9f5000
00000000004a8660	add	x28, x28, #0x4c4
00000000004a8664	ldr	w23, [x22, #0x54]
00000000004a8668	tbz	w23, #0x1f, 0x4a8680
00000000004a866c	mov	x0, x22
00000000004a8670	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004a8674	mov	x23, x0
00000000004a8678	str	w0, [x22, #0x54]
00000000004a867c	ldur	x22, [x29, #-0xd8]
00000000004a8680	ldr	w0, [x22, #0xac]
00000000004a8684	tbz	w0, #0x1f, 0x4a8694
00000000004a8688	add	x0, x22, #0x58
00000000004a868c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004a8690	str	w0, [x22, #0xac]
00000000004a8694	scvtf	d0, w23
00000000004a8698	scvtf	d1, w0
00000000004a869c	fmov	d2, #1.75000000
00000000004a86a0	fmul	d1, d1, d2
00000000004a86a4	fcmp	d1, d0
00000000004a86a8	b.pl	0x4a88dc
00000000004a86ac	mov	w26, #0x0
00000000004a86b0	ldur	x8, [x29, #-0xd8]
00000000004a86b4	mov	w9, #0x58
00000000004a86b8	umaddl	x1, w26, w9, x8
00000000004a86bc	mov	x0, x25
00000000004a86c0	bl	__ZN5ccSetaSERKS_
00000000004a86c4	add	x0, sp, #0x70
00000000004a86c8	bl	__ZN5ccSetD1Ev
00000000004a86cc	add	x0, sp, #0xd0
00000000004a86d0	bl	__ZN5ccSetD1Ev
00000000004a86d4	sub	x8, x29, #0xd8
00000000004a86d8	stur	x8, [x29, #-0xc0]
00000000004a86dc	sub	x0, x29, #0xc0
00000000004a86e0	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004a86e4	ldr	w8, [x19, #0x78]
00000000004a86e8	cmn	w8, #0x1
00000000004a86ec	b.ne	0x4a8798
00000000004a86f0	ldr	x8, [x19, #0xe0]
00000000004a86f4	ldrb	w9, [x8, #0x80]
00000000004a86f8	cbz	w9, 0x4a8704
00000000004a86fc	ldrb	w9, [x8, #0x6a]
00000000004a8700	tbnz	w9, #0x2, 0x4a8798
00000000004a8704	ldr	x0, [x8, #0x778]
00000000004a8708	ldr	x8, [x8, #0x58]
00000000004a870c	add	x1, x8, #0x468
00000000004a8710	add	x8, sp, #0x70
00000000004a8714	bl	__ZNK5ccSetorERKS_
00000000004a8718	ldr	x8, [x19, #0xe0]
00000000004a871c	add	x1, x8, #0x7d8
00000000004a8720	add	x8, sp, #0xd0
00000000004a8724	add	x0, sp, #0x70
00000000004a8728	bl	__ZNK5ccSetanERKS_
00000000004a872c	ldr	x8, [x19, #0xe0]
00000000004a8730	add	x1, x8, #0xf8
00000000004a8734	sub	x8, x29, #0xc0
00000000004a8738	add	x0, sp, #0xd0
00000000004a873c	bl	__ZNK5ccSetanERKS_
00000000004a8740	sub	x1, x29, #0xc0
00000000004a8744	mov	x0, x25
00000000004a8748	bl	__ZN5ccSetaSERKS_
00000000004a874c	sub	x0, x29, #0xc0
; ... (truncated 256 instructions)
```

### `SDG::RD_Macrocycle(int, ccPoint2D const&, ccPoint2D const&, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>>&, std::__1::vector<int, std::__1::allocator<int>>*, cs::CW_Sense, ccSector*, int)`

- **符号原名**：`__ZN3SDG13RD_MacrocycleEiRK9ccPoint2DS2_RNSt3__16vectorIS0_NS3_9allocatorIS0_EEEEPNS4_IiNS5_IiEEEEN2cs8CW_SenseEP8ccSectori`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：501 行

```asm
00000000001e7af8	stp	d15, d14, [sp, #-0xa0]!
00000000001e7afc	stp	d13, d12, [sp, #0x10]
00000000001e7b00	stp	d11, d10, [sp, #0x20]
00000000001e7b04	stp	d9, d8, [sp, #0x30]
00000000001e7b08	stp	x28, x27, [sp, #0x40]
00000000001e7b0c	stp	x26, x25, [sp, #0x50]
00000000001e7b10	stp	x24, x23, [sp, #0x60]
00000000001e7b14	stp	x22, x21, [sp, #0x70]
00000000001e7b18	stp	x20, x19, [sp, #0x80]
00000000001e7b1c	stp	x29, x30, [sp, #0x90]
00000000001e7b20	add	x29, sp, #0x90
00000000001e7b24	sub	sp, sp, #0x5f0
00000000001e7b28	str	x7, [sp, #0x50]
00000000001e7b2c	mov	x8, x6
00000000001e7b30	mov	x23, x5
00000000001e7b34	mov	x24, x4
00000000001e7b38	mov	x26, x3
00000000001e7b3c	mov	x25, x2
00000000001e7b40	mov	x22, x1
00000000001e7b44	mov	x21, x0
00000000001e7b48	ldr	x1, [x0, #0x28]
00000000001e7b4c	ldr	w9, [x0, #0x68]
00000000001e7b50	tst	w9, #0x200
00000000001e7b54	cset	w6, eq
00000000001e7b58	add	x7, x0, #0x5a0
00000000001e7b5c	add	x9, x0, #0x548
00000000001e7b60	add	x27, x0, #0x300
00000000001e7b64	stp	x9, x27, [sp]
00000000001e7b68	add	x0, sp, #0x1b0
00000000001e7b6c	mov	x2, x22
00000000001e7b70	mov	x3, x25
00000000001e7b74	mov	x4, x26
00000000001e7b78	mov	x5, x8
00000000001e7b7c	bl	__ZN20ConfigurationCheckerC2ERK10ccMoleculeiRK9ccPoint2DS5_N2cs8CW_SenseEbRK5ccSetSA_SA_
00000000001e7b80	ldp	x8, x9, [sp, #0x1d8]
00000000001e7b84	cmp	x8, x9
00000000001e7b88	b.eq	0x1e81d0
00000000001e7b8c	cbz	x23, 0x1e7bac
00000000001e7b90	ldr	w1, [x29, #0x10]
00000000001e7b94	add	x0, sp, #0x1b0
00000000001e7b98	mov	x2, x24
00000000001e7b9c	mov	x3, x23
00000000001e7ba0	bl	__ZN20ConfigurationChecker4InitEiRNSt3__16vectorI9ccPoint2DNS0_9allocatorIS2_EEEERKNS1_IiNS3_IiEEEE
00000000001e7ba4	add	x0, sp, #0x1b0
00000000001e7ba8	bl	__ZN20ConfigurationChecker14CheckAllShapesEv
00000000001e7bac	add	x0, sp, #0x1b0
00000000001e7bb0	bl	__ZN20ConfigurationChecker15FoundValidShapeEv
00000000001e7bb4	cbz	w0, 0x1e81d0
00000000001e7bb8	ldrsw	x8, [sp, #0x1f8]
00000000001e7bbc	str	x8, [sp, #0x30]
00000000001e7bc0	ldr	x20, [sp, #0x1f0]
00000000001e7bc4	stp	xzr, xzr, [sp, #0x180]
00000000001e7bc8	str	xzr, [sp, #0x178]
00000000001e7bcc	ldp	x1, x2, [x20]
00000000001e7bd0	sub	x8, x2, x1
00000000001e7bd4	asr	x3, x8, #3
00000000001e7bd8	add	x19, sp, #0x178
00000000001e7bdc	add	x0, sp, #0x178
00000000001e7be0	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE16__init_with_sizeB8ue170006IPdS5_EEvT_T0_m
00000000001e7be4	add	x0, x19, #0x18
00000000001e7be8	stp	xzr, xzr, [sp, #0x198]
00000000001e7bec	str	xzr, [sp, #0x190]
00000000001e7bf0	ldp	x1, x2, [x20, #0x18]
00000000001e7bf4	sub	x8, x2, x1
00000000001e7bf8	asr	x3, x8, #3
00000000001e7bfc	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE16__init_with_sizeB8ue170006IPdS5_EEvT_T0_m
00000000001e7c00	ldrb	w8, [x20, #0x30]
00000000001e7c04	strb	w8, [sp, #0x1a8]
00000000001e7c08	ldr	x8, [x21, #0x58]
00000000001e7c0c	ldr	x8, [x8, #0x420]
00000000001e7c10	str	x22, [sp, #0x18]
00000000001e7c14	ldr	x22, [x8, w22, sxtw #3]
00000000001e7c18	ldr	w28, [x22, #0x54]
00000000001e7c1c	tbz	w28, #0x1f, 0x1e7c30
00000000001e7c20	mov	x0, x22
00000000001e7c24	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001e7c28	mov	x28, x0
00000000001e7c2c	str	w0, [x22, #0x54]
00000000001e7c30	str	x21, [sp, #0x20]
00000000001e7c34	sxtw	x1, w28
00000000001e7c38	add	x0, sp, #0x160
00000000001e7c3c	str	x1, [sp, #0x38]
00000000001e7c40	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEEC2Em
00000000001e7c44	mov	w28, w28
00000000001e7c48	cmp	w28, #0x1
00000000001e7c4c	b.lt	0x1e7d14
00000000001e7c50	mov	x20, #0x0
00000000001e7c54	ldr	x8, [sp, #0x30]
00000000001e7c58	sub	w21, w28, w8
00000000001e7c5c	sub	w22, w28, #0x1
00000000001e7c60	movi	d8, #0000000000000000
00000000001e7c64	add	w8, w21, w20
00000000001e7c68	sdiv	w9, w8, w28
00000000001e7c6c	msub	w8, w9, w28, w8
00000000001e7c70	ldr	x9, [x23]
00000000001e7c74	ldr	w1, [x9, w8, sxtw #2]
00000000001e7c78	mov	x0, x27
00000000001e7c7c	bl	__ZNK5ccSet5IsMemEi
00000000001e7c80	cbz	w0, 0x1e7cc4
00000000001e7c84	add	w8, w22, w20
00000000001e7c88	sdiv	w9, w8, w28
00000000001e7c8c	msub	w8, w9, w28, w8
00000000001e7c90	ldp	x10, x9, [sp, #0x178]
00000000001e7c94	sub	x9, x9, x10
00000000001e7c98	asr	x11, x9, #3
00000000001e7c9c	add	x8, x11, w8, sxtw
00000000001e7ca0	udiv	x12, x8, x11
00000000001e7ca4	msub	x8, x12, x11, x8
00000000001e7ca8	ldr	d0, [x10, x8, lsl #3]
00000000001e7cac	add	x8, x20, x9, asr #3
00000000001e7cb0	udiv	x9, x8, x11
00000000001e7cb4	msub	x8, x9, x11, x8
00000000001e7cb8	ldr	d1, [x10, x8, lsl #3]
00000000001e7cbc	fsub	d0, d0, d1
00000000001e7cc0	fadd	d8, d8, d0
00000000001e7cc4	ldr	x8, [sp, #0x160]
00000000001e7cc8	str	d8, [x8, x20, lsl #3]
00000000001e7ccc	add	x20, x20, #0x1
00000000001e7cd0	cmp	x28, x20
00000000001e7cd4	b.ne	0x1e7c64
00000000001e7cd8	ldr	x8, [sp, #0x160]
00000000001e7cdc	ldp	x9, x10, [sp, #0x178]
00000000001e7ce0	sub	x10, x10, x9
00000000001e7ce4	asr	x10, x10, #3
00000000001e7ce8	mov	x11, x28
00000000001e7cec	mov	x12, x10
00000000001e7cf0	ldr	d0, [x8], #0x8
00000000001e7cf4	udiv	x13, x12, x10
00000000001e7cf8	msub	x13, x13, x10, x12
00000000001e7cfc	ldr	d1, [x9, x13, lsl #3]
00000000001e7d00	fadd	d0, d0, d1
00000000001e7d04	str	d0, [x9, x13, lsl #3]
00000000001e7d08	add	x12, x12, #0x1
00000000001e7d0c	subs	x11, x11, #0x1
00000000001e7d10	b.ne	0x1e7cf0
00000000001e7d14	str	x24, [sp, #0x28]
00000000001e7d18	str	x23, [sp, #0x40]
00000000001e7d1c	cmp	w28, #0x1
00000000001e7d20	b.lt	0x1e7eac
00000000001e7d24	mov	x22, #0x0
00000000001e7d28	ldp	d0, d1, [x26]
00000000001e7d2c	ldp	d2, d3, [x25]
00000000001e7d30	fsub	d0, d0, d2
00000000001e7d34	fsub	d1, d1, d3
00000000001e7d38	fmul	d1, d1, d1
00000000001e7d3c	fmadd	d0, d0, d0, d1
00000000001e7d40	fsqrt	d9, d0
00000000001e7d44	ldp	x25, x8, [sp, #0x178]
00000000001e7d48	sub	x8, x8, x25
00000000001e7d4c	asr	x26, x8, #3
00000000001e7d50	ldr	x9, [sp, #0x28]
00000000001e7d54	ldr	x27, [x9]
00000000001e7d58	ldp	x24, x9, [sp, #0x190]
00000000001e7d5c	sub	x9, x9, x24
00000000001e7d60	asr	x23, x9, #3
00000000001e7d64	ldr	x10, [sp, #0x38]
00000000001e7d68	sub	w9, w10, #0x1
00000000001e7d6c	add	x8, x9, x8, asr #3
00000000001e7d70	udiv	x9, x8, x26
00000000001e7d74	msub	x8, x9, x26, x8
00000000001e7d78	str	x8, [sp, #0x48]
00000000001e7d7c	adrp	x8, 1909 ; 0x95c000
00000000001e7d80	ldr	d10, [x8, #0x810]
00000000001e7d84	adrp	x8, 1905 ; 0x958000
00000000001e7d88	ldr	d11, [x8, #0x3c8]
00000000001e7d8c	adrp	x8, 1905 ; 0x958000
00000000001e7d90	ldr	d12, [x8, #0x3d8]
00000000001e7d94	and	x21, x10, #0xffffffff
00000000001e7d98	cbz	x22, 0x1e7e0c
00000000001e7d9c	sub	x8, x22, #0x1
00000000001e7da0	add	x9, x26, x8
00000000001e7da4	udiv	x10, x9, x26
00000000001e7da8	msub	x9, x10, x26, x9
00000000001e7dac	ldr	d8, [x25, x9, lsl #3]
00000000001e7db0	add	x20, x27, w8, uxtw #4
00000000001e7db4	ldr	d14, [x20]
00000000001e7db8	fmov	d0, d8
00000000001e7dbc	bl	0x88949c ; symbol stub for: _cos
00000000001e7dc0	fmov	d13, #1.00000000
00000000001e7dc4	fmov	d1, #1.00000000
00000000001e7dc8	cmp	x23, x22
00000000001e7dcc	b.ls	0x1e7dd4
00000000001e7dd0	ldr	d1, [x24, x22, lsl #3]
00000000001e7dd4	fmul	d0, d9, d0
00000000001e7dd8	fmadd	d0, d0, d1, d14
00000000001e7ddc	add	x19, x27, x22, lsl #4
00000000001e7de0	str	d0, [x19]
00000000001e7de4	ldr	d14, [x20, #0x8]
00000000001e7de8	fmov	d0, d8
00000000001e7dec	bl	0x889934 ; symbol stub for: _sin
00000000001e7df0	cmp	x23, x22
00000000001e7df4	b.ls	0x1e7dfc
00000000001e7df8	ldr	d13, [x24, x22, lsl #3]
00000000001e7dfc	fmul	d0, d9, d0
00000000001e7e00	fmadd	d0, d0, d13, d14
00000000001e7e04	str	d0, [x19, #0x8]
00000000001e7e08	b	0x1e7e14
00000000001e7e0c	ldr	x8, [sp, #0x48]
00000000001e7e10	ldr	d8, [x25, x8, lsl #3]
00000000001e7e14	ldr	x8, [sp, #0x50]
00000000001e7e18	cbz	x8, 0x1e7ea0
00000000001e7e1c	fadd	d13, d8, d10
00000000001e7e20	fcmp	d13, d11
00000000001e7e24	b.lt	0x1e7e34
00000000001e7e28	fadd	d13, d13, d12
00000000001e7e2c	b	0x1e7e20
00000000001e7e30	fadd	d13, d13, d11
00000000001e7e34	fcmp	d13, #0.0
00000000001e7e38	b.mi	0x1e7e30
00000000001e7e3c	ldr	x8, [sp, #0x50]
00000000001e7e40	add	x20, x8, x22, lsl #4
00000000001e7e44	str	d13, [x20]
00000000001e7e48	add	x8, x26, x22
00000000001e7e4c	udiv	x9, x8, x26
00000000001e7e50	msub	x8, x9, x26, x8
00000000001e7e54	ldr	d14, [x25, x8, lsl #3]
00000000001e7e58	fcmp	d14, d11
00000000001e7e5c	b.lt	0x1e7e6c
00000000001e7e60	fadd	d14, d14, d12
00000000001e7e64	b	0x1e7e58
00000000001e7e68	fadd	d14, d14, d11
00000000001e7e6c	fcmp	d14, #0.0
00000000001e7e70	b.mi	0x1e7e68
00000000001e7e74	ldr	x9, [sp, #0x50]
00000000001e7e78	add	x9, x9, x22, lsl #4
00000000001e7e7c	add	x19, x9, #0x8
00000000001e7e80	str	d14, [x19]
00000000001e7e84	ldr	d0, [x25, x8, lsl #3]
00000000001e7e88	fsub	d0, d0, d8
00000000001e7e8c	bl	0x889934 ; symbol stub for: _sin
00000000001e7e90	fcmp	d0, #0.0
00000000001e7e94	b.pl	0x1e7ea0
00000000001e7e98	str	d14, [x20]
00000000001e7e9c	str	d13, [x19]
00000000001e7ea0	add	x22, x22, #0x1
00000000001e7ea4	cmp	x22, x21
00000000001e7ea8	b.ne	0x1e7d98
00000000001e7eac	ldp	x8, x21, [sp, #0x28]
00000000001e7eb0	ldp	x0, x2, [x8]
00000000001e7eb4	add	x1, x0, x21, lsl #4
00000000001e7eb8	bl	__ZNSt3__18__rotateB8ue170006INS_17_ClassicAlgPolicyENS_11__wrap_iterIP9ccPoint2DEES5_EENS_4pairIT0_S7_EES7_S7_T1_
00000000001e7ebc	ldr	x8, [sp, #0x50]
00000000001e7ec0	ldr	x20, [sp, #0x20]
00000000001e7ec4	cbz	x8, 0x1e8198
00000000001e7ec8	cmp	w28, #0x1
00000000001e7ecc	b.lt	0x1e8174
00000000001e7ed0	mov	x25, #0x0
00000000001e7ed4	ldr	x8, [sp, #0x18]
00000000001e7ed8	sxtw	x27, w8
00000000001e7edc	add	x8, sp, #0x1b0
; ... (truncated 251 instructions)
```

### `SDG::ApplySp3Stereochemistry()`

- **符号原名**：`__ZN3SDG23ApplySp3StereochemistryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：466 行

```asm
00000000001f8668	stp	x26, x25, [sp, #-0x50]!
00000000001f866c	stp	x24, x23, [sp, #0x10]
00000000001f8670	stp	x22, x21, [sp, #0x20]
00000000001f8674	stp	x20, x19, [sp, #0x30]
00000000001f8678	stp	x29, x30, [sp, #0x40]
00000000001f867c	add	x29, sp, #0x40
00000000001f8680	sub	sp, sp, #0x220
00000000001f8684	mov	x20, x0
00000000001f8688	ldr	x0, [x0, #0x28]
00000000001f868c	mov	w1, #0x0
00000000001f8690	bl	__ZNK10ccMolecule5CloneEj
00000000001f8694	mov	x19, x0
00000000001f8698	ldr	w8, [x20, #0x68]
00000000001f869c	tst	w8, #0x400
00000000001f86a0	mov	w8, #0x6
00000000001f86a4	mov	w9, #0x2
00000000001f86a8	csel	w21, w9, w8, eq
00000000001f86ac	ldr	w1, [x20, #0x1c]
00000000001f86b0	sub	x0, x29, #0x98
00000000001f86b4	bl	__ZN5ccSetC1Ei
00000000001f86b8	sub	x0, x29, #0x98
00000000001f86bc	mov	w1, #-0x1
00000000001f86c0	bl	__ZN5ccSet4FillEi
00000000001f86c4	ldr	w22, [x20, #0x68]
00000000001f86c8	tbz	w22, #0x0, 0x1f86dc
00000000001f86cc	add	x1, x20, #0x150
00000000001f86d0	sub	x0, x29, #0x98
00000000001f86d4	bl	__ZN5ccSetmIERKS_
00000000001f86d8	ldr	w22, [x20, #0x68]
00000000001f86dc	add	x0, x20, #0xf8
00000000001f86e0	add	x1, x20, #0x948
00000000001f86e4	sub	x8, x29, #0xf0
00000000001f86e8	bl	__ZNK5ccSetorERKS_
00000000001f86ec	bfi	w21, w22, #6, #1
00000000001f86f0	adrp	x25, 2045 ; 0x9f5000
00000000001f86f4	add	x25, x25, #0x4c4
00000000001f86f8	ldrh	w8, [x25]
00000000001f86fc	tbz	w8, #0xa, 0x1f87c4
00000000001f8700	adrp	x0, 2045 ; 0x9f5000
00000000001f8704	add	x0, x0, #0x968
00000000001f8708	adrp	x1, 1828 ; 0x91c000
00000000001f870c	add	x1, x1, #0xedd ; literal pool for: "ApplySp3Stereochemistry: options="
00000000001f8710	bl	__ZN8ccOutputlsEPKc
00000000001f8714	mov	x1, x21
00000000001f8718	bl	__ZN8ccOutputlsEj
00000000001f871c	adrp	x1, 1828 ; 0x91c000
00000000001f8720	add	x1, x1, #0xeff ; literal pool for: "; atoms = "
00000000001f8724	bl	__ZN8ccOutputlsEPKc
00000000001f8728	mov	x22, x0
00000000001f872c	add	x23, sp, #0x100
00000000001f8730	add	x8, sp, #0x100
00000000001f8734	sub	x0, x29, #0xf0
00000000001f8738	bl	__ZNK5ccSet9SetToTextEv
00000000001f873c	ldrsb	w8, [sp, #0x117]
00000000001f8740	ldr	x9, [sp, #0x100]
00000000001f8744	cmp	w8, #0x0
00000000001f8748	csel	x1, x9, x23, lt
00000000001f874c	mov	x0, x22
00000000001f8750	bl	__ZN8ccOutputlsEPKc
00000000001f8754	mov	x22, x0
00000000001f8758	ldr	w8, [x0, #0x74]
00000000001f875c	cbnz	w8, 0x1f87b4
00000000001f8760	ldr	x8, [x22, #0x78]!
00000000001f8764	ldur	x8, [x8, #-0x18]
00000000001f8768	add	x0, x22, x8
00000000001f876c	add	x8, sp, #0xa8
00000000001f8770	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000001f8774	adrp	x1, 1964 ; 0x9a4000
00000000001f8778	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000001f877c	add	x0, sp, #0xa8
00000000001f8780	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000001f8784	ldr	x8, [x0]
00000000001f8788	ldr	x8, [x8, #0x38]
00000000001f878c	mov	w1, #0xa
00000000001f8790	blr	x8
00000000001f8794	mov	x23, x0
00000000001f8798	add	x0, sp, #0xa8
00000000001f879c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000001f87a0	mov	x0, x22
00000000001f87a4	mov	x1, x23
00000000001f87a8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000001f87ac	mov	x0, x22
00000000001f87b0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000001f87b4	ldrsb	w8, [sp, #0x117]
00000000001f87b8	tbz	w8, #0x1f, 0x1f87c4
00000000001f87bc	ldr	x0, [sp, #0x100]
00000000001f87c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f87c4	stp	xzr, xzr, [sp, #0x158]
00000000001f87c8	str	xzr, [sp, #0x168]
00000000001f87cc	ldr	x1, [x20, #0x3c8]
00000000001f87d0	ldr	x2, [x20, #0x3d0]
00000000001f87d4	sub	x8, x2, x1
00000000001f87d8	asr	x3, x8, #2
00000000001f87dc	add	x0, sp, #0x158
00000000001f87e0	bl	__ZNSt3__16vectorI14ccStereoCodeNGNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000001f87e4	ldrb	w8, [x20, #0x68]
00000000001f87e8	tbnz	w8, #0x6, 0x1f8820
00000000001f87ec	add	x22, x20, #0x4a8
00000000001f87f0	mov	x0, x22
00000000001f87f4	mov	w1, #-0x1
00000000001f87f8	bl	__ZNK5ccSet7NextMemEi
00000000001f87fc	mov	x1, x0
00000000001f8800	cmn	w1, #0x1
00000000001f8804	b.eq	0x1f8820
00000000001f8808	ldr	x8, [sp, #0x158]
00000000001f880c	str	wzr, [x8, w1, sxtw #2]
00000000001f8810	mov	x0, x22
00000000001f8814	bl	__ZNK5ccSet7NextMemEi
00000000001f8818	mov	x1, x0
00000000001f881c	b	0x1f8800
00000000001f8820	ldr	w1, [x20, #0x18]
00000000001f8824	add	x0, sp, #0x100
00000000001f8828	bl	__ZN5ccSetC1Ei
00000000001f882c	ldr	w8, [x20, #0x944]
00000000001f8830	cmn	w8, #0x1
00000000001f8834	b.eq	0x1f88a8
00000000001f8838	ldr	x0, [x20, #0x30]
00000000001f883c	adrp	x1, 2045 ; 0x9f5000
00000000001f8840	add	x1, x1, #0xca0
00000000001f8844	tbnz	w8, #0x1f, 0x1f8880
00000000001f8848	ldr	x9, [x20, #0x778]
00000000001f884c	ldp	x9, x10, [x9, #0x58]
00000000001f8850	sub	x10, x10, x9
00000000001f8854	asr	x10, x10, #3
00000000001f8858	mov	x11, #0x7bdf
00000000001f885c	movk	x11, #0xbdef, lsl #16
00000000001f8860	movk	x11, #0xdef7, lsl #32
00000000001f8864	movk	x11, #0xef7b, lsl #48
00000000001f8868	mul	x10, x10, x11
00000000001f886c	mov	w11, #0xf8
00000000001f8870	madd	x9, x8, x11, x9
00000000001f8874	add	x9, x9, #0x58
00000000001f8878	cmp	x10, x8
00000000001f887c	csel	x1, x9, x1, hi
00000000001f8880	add	x8, sp, #0xa8
00000000001f8884	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
00000000001f8888	add	x0, sp, #0x100
00000000001f888c	mov	w1, #-0x1
00000000001f8890	bl	__ZN5ccSet4FillEi
00000000001f8894	add	x0, sp, #0x100
00000000001f8898	add	x1, sp, #0xa8
00000000001f889c	bl	__ZN5ccSetmIERKS_
00000000001f88a0	add	x0, sp, #0xa8
00000000001f88a4	bl	__ZN5ccSetD1Ev
00000000001f88a8	ldr	x0, [x20, #0x28]
00000000001f88ac	ldr	w8, [sp, #0x150]
00000000001f88b0	cmn	w8, #0x1
00000000001f88b4	add	x8, sp, #0x100
00000000001f88b8	csel	x4, xzr, x8, eq
00000000001f88bc	add	x3, sp, #0x158
00000000001f88c0	sub	x6, x29, #0x98
00000000001f88c4	mov	x1, #0x0
00000000001f88c8	mov	x2, x21
00000000001f88cc	mov	x5, #0x0
00000000001f88d0	mov	w7, #0x1
00000000001f88d4	bl	__Z14ccSetBondMarksR10ccMoleculePK5ccSetjPNSt3__16vectorI14ccStereoCodeNGNS4_9allocatorIS6_EEEES3_S3_S3_22BondMarkMarkAsModified
00000000001f88d8	ldr	x0, [x20, #0x38]
00000000001f88dc	add	x21, x20, #0x3f8
00000000001f88e0	add	x8, sp, #0x50
00000000001f88e4	mov	x1, x21
00000000001f88e8	bl	__ZNK5ccAlf8Alpha_BBERK5ccSet
00000000001f88ec	ldr	x8, [x20, #0x48]
00000000001f88f0	add	x1, x8, #0x9c8
00000000001f88f4	add	x8, sp, #0xa8
00000000001f88f8	add	x0, sp, #0x50
00000000001f88fc	bl	__ZNK5ccSetanERKS_
00000000001f8900	add	x0, sp, #0x50
00000000001f8904	bl	__ZN5ccSetD1Ev
00000000001f8908	add	x22, x20, #0x150
00000000001f890c	mov	x0, x22
00000000001f8910	mov	w1, #-0x1
00000000001f8914	bl	__ZNK5ccSet7NextMemEi
00000000001f8918	mov	x23, x0
00000000001f891c	cmn	w23, #0x1
00000000001f8920	b.eq	0x1f8a64
00000000001f8924	ldr	x8, [x20, #0x3e0]
00000000001f8928	ldr	w8, [x8, w23, sxtw #2]
00000000001f892c	cmp	w8, #0x3
00000000001f8930	b.ne	0x1f8a50
00000000001f8934	ldr	x0, [x20, #0x28]
00000000001f8938	ldr	x8, [x0]
00000000001f893c	ldr	x8, [x8, #0x1a0]
00000000001f8940	mov	x1, x23
00000000001f8944	blr	x8
00000000001f8948	ldr	w8, [x0, #0x20]
00000000001f894c	cmp	w8, #0x3
00000000001f8950	b.eq	0x1f8a50
00000000001f8954	ldr	x8, [x20, #0x38]
00000000001f8958	add	x0, x8, #0xe0
00000000001f895c	mov	x1, x23
00000000001f8960	bl	__ZNK10ccSetArrayixEi
00000000001f8964	mov	x24, x0
00000000001f8968	ldr	x8, [x20, #0x38]
00000000001f896c	add	x0, x8, #0xe0
00000000001f8970	mov	x1, x23
00000000001f8974	bl	__ZNK10ccSetArrayixEi
00000000001f8978	mov	x0, x24
00000000001f897c	mov	w1, #-0x1
00000000001f8980	bl	__ZNK5ccSet7NextMemEi
00000000001f8984	mov	x24, x0
00000000001f8988	cmn	w24, #0x1
00000000001f898c	b.eq	0x1f89d0
00000000001f8990	ldr	x0, [x20, #0x28]
00000000001f8994	ldr	x8, [x0]
00000000001f8998	ldr	x8, [x8, #0x1a0]
00000000001f899c	mov	x1, x24
00000000001f89a0	blr	x8
00000000001f89a4	ldr	w8, [x0, #0x20]
00000000001f89a8	cmp	w8, #0x3
00000000001f89ac	b.eq	0x1f8a50
00000000001f89b0	ldr	x8, [x20, #0x38]
00000000001f89b4	add	x0, x8, #0xe0
00000000001f89b8	mov	x1, x23
00000000001f89bc	bl	__ZNK10ccSetArrayixEi
00000000001f89c0	mov	x1, x24
00000000001f89c4	bl	__ZNK5ccSet7NextMemEi
00000000001f89c8	mov	x24, x0
00000000001f89cc	b	0x1f8988
00000000001f89d0	ldr	x8, [x20, #0x38]
00000000001f89d4	add	x0, x8, #0xe0
00000000001f89d8	mov	x1, x23
00000000001f89dc	bl	__ZNK10ccSetArrayixEi
00000000001f89e0	add	x8, sp, #0x50
00000000001f89e4	mov	x1, x21
00000000001f89e8	bl	__ZNK5ccSetanERKS_
00000000001f89ec	ldr	w8, [sp, #0xa0]
00000000001f89f0	cmn	w8, #0x1
00000000001f89f4	b.eq	0x1f8a28
00000000001f89f8	add	x0, sp, #0x50
00000000001f89fc	mov	w1, #-0x1
00000000001f8a00	bl	__ZNK5ccSet7NextMemEi
00000000001f8a04	mov	x1, x0
00000000001f8a08	ldr	x0, [x20, #0x28]
00000000001f8a0c	ldr	x8, [x0]
00000000001f8a10	ldr	x8, [x8, #0x1a0]
00000000001f8a14	blr	x8
00000000001f8a18	mov	w1, #0x3
00000000001f8a1c	mov	w2, #-0x1
00000000001f8a20	bl	__ZN6ccBond10SetGStereoE13ccGStereoCodei
00000000001f8a24	b	0x1f8a48
00000000001f8a28	ldr	x0, [x20, #0x28]
00000000001f8a2c	ldr	x8, [x0]
00000000001f8a30	ldr	x8, [x8, #0x1a0]
00000000001f8a34	mov	x1, x23
00000000001f8a38	blr	x8
00000000001f8a3c	mov	w1, #0x3
00000000001f8a40	mov	w2, #-0x1
00000000001f8a44	bl	__ZN6ccBond10SetGStereoE13ccGStereoCodei
00000000001f8a48	add	x0, sp, #0x50
00000000001f8a4c	bl	__ZN5ccSetD1Ev
; ... (truncated 216 instructions)
```

### `SDG::Reposition_Analytic(ccSet const*)`

- **符号原名**：`__ZN3SDG19Reposition_AnalyticEPK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：431 行

```asm
000000000056208c	stp	d15, d14, [sp, #-0x90]!
0000000000562090	stp	d13, d12, [sp, #0x10]
0000000000562094	stp	d11, d10, [sp, #0x20]
0000000000562098	stp	d9, d8, [sp, #0x30]
000000000056209c	stp	x28, x27, [sp, #0x40]
00000000005620a0	stp	x24, x23, [sp, #0x50]
00000000005620a4	stp	x22, x21, [sp, #0x60]
00000000005620a8	stp	x20, x19, [sp, #0x70]
00000000005620ac	stp	x29, x30, [sp, #0x80]
00000000005620b0	add	x29, sp, #0x80
00000000005620b4	sub	sp, sp, #0x200
00000000005620b8	mov	x20, x1
00000000005620bc	mov	x19, x0
00000000005620c0	ldr	x0, [x0, #0x28]
00000000005620c4	ldr	x8, [x0]
00000000005620c8	ldr	x8, [x8, #0x138]
00000000005620cc	blr	x8
00000000005620d0	cbz	w0, 0x5620f4
00000000005620d4	ldr	x0, [x19, #0x28]
00000000005620d8	ldr	x8, [x0]
00000000005620dc	ldr	x8, [x8, #0xc0]
00000000005620e0	mov	x1, #0x0
00000000005620e4	mov	w2, #0x0
00000000005620e8	blr	x8
00000000005620ec	fmov	d8, d0
00000000005620f0	b	0x562110
00000000005620f4	ldr	d0, [x19, #0x70]
00000000005620f8	mov	x8, #0x4059000000000000
00000000005620fc	fmov	d1, x8
0000000000562100	adrp	x8, 1030 ; 0x968000
0000000000562104	ldr	d2, [x8, #0x540]
0000000000562108	fcmp	d0, d2
000000000056210c	fcsel	d8, d1, d0, mi
0000000000562110	ldr	x0, [x19, #0x30]
0000000000562114	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000562118	ldr	w1, [x0, #0x48]
000000000056211c	sub	x0, x29, #0xd8
0000000000562120	bl	__ZN5ccSetC1Ei
0000000000562124	ldr	x0, [x19, #0x30]
0000000000562128	bl	__ZNK5ccAdj11GetFragInfoEv
000000000056212c	ldr	w1, [x0, #0x48]
0000000000562130	add	x0, sp, #0x150
0000000000562134	bl	__ZN5ccSetC1Ei
0000000000562138	ldr	x0, [x19, #0x30]
000000000056213c	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000562140	ldr	w1, [x0, #0x48]
0000000000562144	add	x0, sp, #0xf8
0000000000562148	bl	__ZN5ccSetC1Ei
000000000056214c	cbz	x20, 0x56215c
0000000000562150	sub	x0, x29, #0xd8
0000000000562154	mov	x1, x20
0000000000562158	bl	__ZN5ccSetaSERKS_
000000000056215c	ldr	x8, [x19, #0x28]
0000000000562160	ldr	x21, [x8, #0x90]
0000000000562164	ldr	x8, [x8, #0x98]
0000000000562168	cmp	x21, x8
000000000056216c	b.eq	0x5621e0
0000000000562170	mov	w20, #0x0
0000000000562174	ldr	x0, [x19, #0x30]
0000000000562178	bl	__ZNK5ccAdj11GetFragInfoEv
000000000056217c	ldr	w8, [x0, #0x48]
0000000000562180	cmp	w20, w8
0000000000562184	b.ge	0x5621d4
0000000000562188	ldr	x0, [x19, #0x30]
000000000056218c	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000562190	add	x0, x0, #0x18
0000000000562194	mov	x1, x20
0000000000562198	bl	__ZNK10ccSetArrayixEi
000000000056219c	ldr	x8, [x21]
00000000005621a0	add	x1, x8, #0x10
00000000005621a4	bl	__ZNK5ccSet10IntersectsERKS_
00000000005621a8	cbz	w0, 0x5621cc
00000000005621ac	add	x0, sp, #0xf8
00000000005621b0	mov	x1, x20
00000000005621b4	mov	w2, #0x1
00000000005621b8	bl	__ZN5ccSet6SetMemEib
00000000005621bc	sub	x0, x29, #0xd8
00000000005621c0	mov	x1, x20
00000000005621c4	mov	w2, #0x0
00000000005621c8	bl	__ZN5ccSet6SetMemEib
00000000005621cc	add	w20, w20, #0x1
00000000005621d0	b	0x562174
00000000005621d4	add	x21, x21, #0x8
00000000005621d8	ldr	x8, [x19, #0x28]
00000000005621dc	b	0x562164
00000000005621e0	mov	w20, #0x0
00000000005621e4	add	x22, sp, #0x78
00000000005621e8	add	x23, sp, #0xf8
00000000005621ec	add	x24, sp, #0x150
00000000005621f0	ldr	x0, [x19, #0x30]
00000000005621f4	bl	__ZNK5ccAdj11GetFragInfoEv
00000000005621f8	ldr	w8, [x0, #0x48]
00000000005621fc	cmp	w20, w8
0000000000562200	b.ge	0x562260
0000000000562204	sub	x0, x29, #0xd8
0000000000562208	mov	x1, x20
000000000056220c	bl	__ZNK5ccSet5IsMemEi
0000000000562210	tbnz	w0, #0x0, 0x562258
0000000000562214	add	x0, sp, #0xf8
0000000000562218	mov	x1, x20
000000000056221c	bl	__ZNK5ccSet5IsMemEi
0000000000562220	tbnz	w0, #0x0, 0x562258
0000000000562224	ldp	x21, x0, [x19, #0x28]
0000000000562228	bl	__ZNK5ccAdj11GetFragInfoEv
000000000056222c	add	x0, x0, #0x18
0000000000562230	mov	x1, x20
0000000000562234	bl	__ZNK10ccSetArrayixEi
0000000000562238	mov	x1, x0
000000000056223c	mov	x0, x21
0000000000562240	bl	__ZL11TotalChargeRK10ccMoleculeRK5ccSet
0000000000562244	cmp	w0, #0x0
0000000000562248	csel	x0, x23, x24, eq
000000000056224c	mov	x1, x20
0000000000562250	mov	w2, #0x1
0000000000562254	bl	__ZN5ccSet6SetMemEib
0000000000562258	add	w20, w20, #0x1
000000000056225c	b	0x5621f0
0000000000562260	movi.2d	v0, #0000000000000000
0000000000562264	stp	q0, q0, [sp, #0xd0]
0000000000562268	ldur	w8, [x29, #-0x88]
000000000056226c	cmn	w8, #0x1
0000000000562270	b.eq	0x5622cc
0000000000562274	ldr	w8, [sp, #0x148]
0000000000562278	ldr	w9, [sp, #0x1a0]
000000000056227c	cmn	w8, #0x1
0000000000562280	ccmn	w9, #0x1, #0x0, eq
0000000000562284	b.ne	0x5622a8
0000000000562288	ldur	w0, [x29, #-0x84]
000000000056228c	tbz	w0, #0x1f, 0x56229c
0000000000562290	sub	x0, x29, #0xd8
0000000000562294	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000562298	stur	w0, [x29, #-0x84]
000000000056229c	movi	d0, #0000000000000000
00000000005622a0	cmp	w0, #0x4
00000000005622a4	b.lt	0x5622ac
00000000005622a8	fadd	d0, d8, d8
00000000005622ac	add	x8, sp, #0x78
00000000005622b0	sub	x1, x29, #0xd8
00000000005622b4	mov	x0, x19
00000000005622b8	fmov	d1, d8
00000000005622bc	bl	__ZN3SDG19Reposition_AnalyticERK5ccSetdd
00000000005622c0	ldur	q0, [sp, #0x78]
00000000005622c4	ldr	q1, [x22, #0x10]
00000000005622c8	stp	q0, q1, [sp, #0xd0]
00000000005622cc	ldr	w8, [sp, #0x1a0]
00000000005622d0	cmn	w8, #0x1
00000000005622d4	b.eq	0x562408
00000000005622d8	ldr	x0, [x19, #0x30]
00000000005622dc	bl	__ZNK5ccAdj11GetFragInfoEv
00000000005622e0	add	x0, x0, #0x18
00000000005622e4	add	x8, sp, #0x78
00000000005622e8	sub	x1, x29, #0xd8
00000000005622ec	bl	__ZNK10ccSetArray11UnionOfSetsERK5ccSet
00000000005622f0	ldr	x0, [x19, #0x30]
00000000005622f4	bl	__ZNK5ccAdj11GetFragInfoEv
00000000005622f8	add	x0, x0, #0x18
00000000005622fc	add	x8, sp, #0x20
0000000000562300	add	x1, sp, #0x150
0000000000562304	bl	__ZNK10ccSetArray11UnionOfSetsERK5ccSet
0000000000562308	ldr	d14, [sp, #0xe0]
000000000056230c	ldr	d9, [sp, #0xd0]
0000000000562310	fsub	d15, d14, d9
0000000000562314	ldr	w8, [sp, #0xc8]
0000000000562318	cmn	w8, #0x1
000000000056231c	b.ne	0x56234c
0000000000562320	ldr	w8, [sp, #0x148]
0000000000562324	cmn	w8, #0x1
0000000000562328	b.ne	0x56234c
000000000056232c	ldr	w0, [sp, #0x1a4]
0000000000562330	tbz	w0, #0x1f, 0x562340
0000000000562334	add	x0, sp, #0x150
0000000000562338	bl	__ZNK5ccSet14CountTotalBitsEv
000000000056233c	str	w0, [sp, #0x1a4]
0000000000562340	fmov	d0, d15
0000000000562344	cmp	w0, #0x4
0000000000562348	b.lt	0x56235c
000000000056234c	fmov	d0, #1.50000000
0000000000562350	fmul	d0, d8, d0
0000000000562354	fcmp	d0, d15
0000000000562358	fcsel	d0, d15, d0, mi
000000000056235c	mov	x8, sp
0000000000562360	add	x1, sp, #0x150
0000000000562364	mov	x0, x19
0000000000562368	fmov	d1, d8
000000000056236c	bl	__ZN3SDG19Reposition_AnalyticERK5ccSetdd
0000000000562370	ldp	d13, d12, [sp]
0000000000562374	ldp	d11, d10, [sp, #0x10]
0000000000562378	ldr	w8, [sp, #0xc8]
000000000056237c	cmn	w8, #0x1
0000000000562380	b.eq	0x562494
0000000000562384	ldr	d0, [sp, #0xe8]
0000000000562388	ldr	d1, [sp, #0xd8]
000000000056238c	fsub	d2, d0, d1
0000000000562390	fcmp	d2, d15
0000000000562394	b.le	0x56241c
0000000000562398	fsub	d3, d10, d12
000000000056239c	fsub	d5, d11, d13
00000000005623a0	fcmp	d3, d5
00000000005623a4	b.le	0x56241c
00000000005623a8	fcmp	d2, d3
00000000005623ac	fcsel	d4, d3, d2, mi
00000000005623b0	fadd	d5, d5, d15
00000000005623b4	fadd	d5, d8, d5
00000000005623b8	fdiv	d5, d4, d5
00000000005623bc	adrp	x8, 1025 ; 0x963000
00000000005623c0	ldr	d6, [x8, #0x750]
00000000005623c4	fcmp	d5, d6
00000000005623c8	b.le	0x56241c
00000000005623cc	fcmp	d3, d2
00000000005623d0	fcsel	d2, d3, d2, mi
00000000005623d4	fdiv	d2, d4, d2
00000000005623d8	fmov	d3, #2.00000000
00000000005623dc	fcmp	d2, d3
00000000005623e0	b.pl	0x56241c
00000000005623e4	fadd	d0, d0, d1
00000000005623e8	fmov	d1, #0.50000000
00000000005623ec	fmul	d0, d0, d1
00000000005623f0	fadd	d2, d12, d10
00000000005623f4	fmul	d1, d2, d1
00000000005623f8	fsub	d14, d0, d1
00000000005623fc	fsub	d0, d9, d11
0000000000562400	fsub	d9, d0, d8
0000000000562404	b	0x56243c
0000000000562408	movi	d10, #0000000000000000
000000000056240c	movi	d11, #0000000000000000
0000000000562410	movi	d12, #0000000000000000
0000000000562414	movi	d13, #0000000000000000
0000000000562418	b	0x5624a4
000000000056241c	fadd	d1, d14, d9
0000000000562420	fmov	d2, #0.50000000
0000000000562424	fmul	d1, d1, d2
0000000000562428	fadd	d3, d13, d11
000000000056242c	fmul	d2, d3, d2
0000000000562430	fsub	d0, d0, d12
0000000000562434	fsub	d9, d1, d2
0000000000562438	fadd	d14, d8, d0
000000000056243c	add	x0, sp, #0x150
0000000000562440	mov	w1, #-0x1
0000000000562444	bl	__ZNK5ccSet7NextMemEi
0000000000562448	mov	x20, x0
000000000056244c	cmn	w20, #0x1
0000000000562450	b.eq	0x562494
0000000000562454	stp	d14, d9, [sp]
0000000000562458	str	xzr, [sp, #0x10]
000000000056245c	ldp	x21, x0, [x19, #0x28]
0000000000562460	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000562464	add	x0, x0, #0x18
0000000000562468	mov	x1, x20
000000000056246c	bl	__ZNK10ccSetArrayixEi
0000000000562470	mov	x2, x0
; ... (truncated 181 instructions)
```

### `SDG::RD_AttachPeeledTrypticeneBridge(int, int, int, ccRingTransit&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN3SDG31RD_AttachPeeledTrypticeneBridgeEiiiR13ccRingTransitRK5ccSetRKNSt3__16vectorIiNS5_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：426 行

```asm
00000000001f2f18	stp	d15, d14, [sp, #-0xa0]!
00000000001f2f1c	stp	d13, d12, [sp, #0x10]
00000000001f2f20	stp	d11, d10, [sp, #0x20]
00000000001f2f24	stp	d9, d8, [sp, #0x30]
00000000001f2f28	stp	x28, x27, [sp, #0x40]
00000000001f2f2c	stp	x26, x25, [sp, #0x50]
00000000001f2f30	stp	x24, x23, [sp, #0x60]
00000000001f2f34	stp	x22, x21, [sp, #0x70]
00000000001f2f38	stp	x20, x19, [sp, #0x80]
00000000001f2f3c	stp	x29, x30, [sp, #0x90]
00000000001f2f40	add	x29, sp, #0x90
00000000001f2f44	sub	sp, sp, #0x1e0
00000000001f2f48	mov	x27, x6
00000000001f2f4c	mov	x22, x5
00000000001f2f50	mov	x23, x4
00000000001f2f54	mov	x21, x3
00000000001f2f58	mov	x26, x2
00000000001f2f5c	mov	x28, x1
00000000001f2f60	mov	x20, x0
00000000001f2f64	ldr	w25, [x5, #0x54]
00000000001f2f68	tbz	w25, #0x1f, 0x1f2f7c
00000000001f2f6c	mov	x0, x22
00000000001f2f70	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001f2f74	mov	x25, x0
00000000001f2f78	str	w0, [x22, #0x54]
00000000001f2f7c	cmp	w25, #0x2
00000000001f2f80	b.lt	0x1f3320
00000000001f2f84	ldp	x9, x8, [x27]
00000000001f2f88	sub	x8, x8, x9
00000000001f2f8c	cmp	x8, #0x5
00000000001f2f90	b.lo	0x1f3320
00000000001f2f94	add	w19, w25, #0x3
00000000001f2f98	ldr	x8, [x20, #0x58]
00000000001f2f9c	ldr	x8, [x8, #0x420]
00000000001f2fa0	ldr	x24, [x8, w28, sxtw #3]
00000000001f2fa4	ldr	w0, [x24, #0x54]
00000000001f2fa8	tbz	w0, #0x1f, 0x1f2fb8
00000000001f2fac	mov	x0, x24
00000000001f2fb0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001f2fb4	str	w0, [x24, #0x54]
00000000001f2fb8	cmp	w19, w0
00000000001f2fbc	b.ge	0x1f3320
00000000001f2fc0	stp	x28, x26, [sp, #0x30]
00000000001f2fc4	add	w25, w25, #0x2
00000000001f2fc8	sxtw	x19, w28
00000000001f2fcc	mov	x0, x23
00000000001f2fd0	str	x21, [sp, #0x28]
00000000001f2fd4	mov	x1, x21
00000000001f2fd8	bl	__ZN13ccRingTransit6MoveToEi
00000000001f2fdc	mov	w28, #0x0
00000000001f2fe0	add	x26, x20, #0xec0
00000000001f2fe4	mov	w21, #0x2
00000000001f2fe8	mov	x0, x23
00000000001f2fec	bl	__ZN13ccRingTransit7AdvanceEv
00000000001f2ff0	ldr	w1, [x23, #0x14]
00000000001f2ff4	mov	x0, x26
00000000001f2ff8	bl	__ZNK5ccSet5IsMemEi
00000000001f2ffc	tbnz	w0, #0x0, 0x1f309c
00000000001f3000	ldr	x0, [x20, #0x28]
00000000001f3004	ldp	w1, w2, [x23, #0x14]
00000000001f3008	bl	__Z10ccFindBondRK10ccMoleculeii
00000000001f300c	cmn	w0, #0x1
00000000001f3010	b.eq	0x1f309c
00000000001f3014	mov	x1, x0
00000000001f3018	ldr	x8, [x20, #0x58]
00000000001f301c	add	x0, x8, #0x1b8
00000000001f3020	bl	__ZNK5ccSet5IsMemEi
00000000001f3024	cbz	w0, 0x1f309c
00000000001f3028	ldr	x8, [x20, #0x58]
00000000001f302c	add	x24, x8, #0x4c0
00000000001f3030	ldr	x0, [x20, #0x30]
00000000001f3034	ldr	w1, [x23, #0x14]
00000000001f3038	add	x8, sp, #0x48
00000000001f303c	bl	__ZNK5ccAdj8Alpha_ABEi
00000000001f3040	add	x1, sp, #0x48
00000000001f3044	mov	x0, x24
00000000001f3048	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000001f304c	cmp	w0, #0x2
00000000001f3050	b.le	0x1f3094
00000000001f3054	ldr	x24, [x20, #0x58]
00000000001f3058	ldr	x0, [x20, #0x30]
00000000001f305c	ldr	w1, [x23, #0x18]
00000000001f3060	sub	x8, x29, #0xf0
00000000001f3064	bl	__ZNK5ccAdj8Alpha_ABEi
00000000001f3068	add	x0, x24, #0x4c0
00000000001f306c	sub	x1, x29, #0xf0
00000000001f3070	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000001f3074	mov	x24, x0
00000000001f3078	sub	x0, x29, #0xf0
00000000001f307c	bl	__ZN5ccSetD1Ev
00000000001f3080	add	x0, sp, #0x48
00000000001f3084	bl	__ZN5ccSetD1Ev
00000000001f3088	cmp	w24, #0x2
00000000001f308c	csinc	w28, w28, wzr, le
00000000001f3090	b	0x1f309c
00000000001f3094	add	x0, sp, #0x48
00000000001f3098	bl	__ZN5ccSetD1Ev
00000000001f309c	tbnz	w28, #0x0, 0x1f30b0
00000000001f30a0	add	w8, w21, #0x1
00000000001f30a4	cmp	w21, w25
00000000001f30a8	mov	x21, x8
00000000001f30ac	b.lt	0x1f2fe8
00000000001f30b0	tbz	w28, #0x0, 0x1f3170
00000000001f30b4	mov	w28, #0x0
00000000001f30b8	ldr	x8, [x27]
00000000001f30bc	add	x21, x8, #0x8
00000000001f30c0	ldr	x8, [x27, #0x8]
00000000001f30c4	cmp	x21, x8
00000000001f30c8	b.eq	0x1f3170
00000000001f30cc	ldr	x0, [x20, #0x28]
00000000001f30d0	ldp	w1, w2, [x21, #-0x4]
00000000001f30d4	bl	__Z10ccFindBondRK10ccMoleculeii
00000000001f30d8	cmn	w0, #0x1
00000000001f30dc	b.eq	0x1f3168
00000000001f30e0	mov	x1, x0
00000000001f30e4	ldr	x8, [x20, #0x58]
00000000001f30e8	add	x0, x8, #0x1b8
00000000001f30ec	bl	__ZNK5ccSet5IsMemEi
00000000001f30f0	cbz	w0, 0x1f3168
00000000001f30f4	ldr	x8, [x20, #0x58]
00000000001f30f8	add	x24, x8, #0x4c0
00000000001f30fc	ldr	x0, [x20, #0x30]
00000000001f3100	ldur	w1, [x21, #-0x4]
00000000001f3104	add	x8, sp, #0x48
00000000001f3108	bl	__ZNK5ccAdj8Alpha_ABEi
00000000001f310c	add	x1, sp, #0x48
00000000001f3110	mov	x0, x24
00000000001f3114	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000001f3118	cmp	w0, #0x2
00000000001f311c	b.le	0x1f3160
00000000001f3120	ldr	x24, [x20, #0x58]
00000000001f3124	ldr	x0, [x20, #0x30]
00000000001f3128	ldr	w1, [x21]
00000000001f312c	sub	x8, x29, #0xf0
00000000001f3130	bl	__ZNK5ccAdj8Alpha_ABEi
00000000001f3134	add	x0, x24, #0x4c0
00000000001f3138	sub	x1, x29, #0xf0
00000000001f313c	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000001f3140	mov	x24, x0
00000000001f3144	sub	x0, x29, #0xf0
00000000001f3148	bl	__ZN5ccSetD1Ev
00000000001f314c	add	x0, sp, #0x48
00000000001f3150	bl	__ZN5ccSetD1Ev
00000000001f3154	cmp	w24, #0x2
00000000001f3158	csinc	w28, w28, wzr, le
00000000001f315c	b	0x1f3168
00000000001f3160	add	x0, sp, #0x48
00000000001f3164	bl	__ZN5ccSetD1Ev
00000000001f3168	add	x21, x21, #0x4
00000000001f316c	tbz	w28, #0x0, 0x1f30c0
00000000001f3170	tbz	w28, #0x0, 0x1f3320
00000000001f3174	ldr	x8, [x20, #0x58]
00000000001f3178	ldr	x8, [x8, #0x420]
00000000001f317c	ldr	x8, [x8, x19, lsl #3]
00000000001f3180	add	x0, x8, #0x58
00000000001f3184	mov	w1, #-0x1
00000000001f3188	bl	__ZNK5ccSet7NextMemEi
00000000001f318c	cmn	w0, #0x1
00000000001f3190	b.eq	0x1f3320
00000000001f3194	mov	x27, x0
00000000001f3198	ldr	x21, [sp, #0x28]
00000000001f319c	ldr	x8, [x20, #0x58]
00000000001f31a0	add	x0, x8, #0x1b8
00000000001f31a4	mov	x1, x27
00000000001f31a8	bl	__ZNK5ccSet5IsMemEi
00000000001f31ac	cbz	w0, 0x1f31f8
00000000001f31b0	ldr	x0, [x20, #0x28]
00000000001f31b4	ldr	x8, [x0]
00000000001f31b8	ldr	x8, [x8, #0x1a0]
00000000001f31bc	mov	x1, x27
00000000001f31c0	blr	x8
00000000001f31c4	ldr	w28, [x0, #0x14]
00000000001f31c8	ldr	x0, [x20, #0x28]
00000000001f31cc	ldr	x8, [x0]
00000000001f31d0	ldr	x8, [x8, #0x1a0]
00000000001f31d4	mov	x1, x27
00000000001f31d8	blr	x8
00000000001f31dc	ldr	w24, [x0, #0x18]
00000000001f31e0	ldr	x8, [sp, #0x38]
00000000001f31e4	cmp	w28, w8
00000000001f31e8	ccmp	w28, w21, #0x4, ne
00000000001f31ec	ccmp	w24, w8, #0x4, ne
00000000001f31f0	ccmp	w24, w21, #0x4, ne
00000000001f31f4	b.ne	0x1f3220
00000000001f31f8	ldr	x8, [x20, #0x58]
00000000001f31fc	ldr	x8, [x8, #0x420]
00000000001f3200	ldr	x8, [x8, x19, lsl #3]
00000000001f3204	add	x0, x8, #0x58
00000000001f3208	mov	x1, x27
00000000001f320c	bl	__ZNK5ccSet7NextMemEi
00000000001f3210	mov	x27, x0
00000000001f3214	cmn	w0, #0x1
00000000001f3218	b.ne	0x1f319c
00000000001f321c	b	0x1f3320
00000000001f3220	mov	x0, x26
00000000001f3224	mov	x1, x28
00000000001f3228	bl	__ZNK5ccSet5IsMemEi
00000000001f322c	cbz	w0, 0x1f31f8
00000000001f3230	mov	x0, x26
00000000001f3234	mov	x1, x24
00000000001f3238	bl	__ZNK5ccSet5IsMemEi
00000000001f323c	tbz	w0, #0x0, 0x1f31f8
00000000001f3240	sub	x8, x29, #0xf0
00000000001f3244	mov	x0, x20
00000000001f3248	ldr	x19, [sp, #0x38]
00000000001f324c	mov	x1, x19
00000000001f3250	bl	__ZNK3SDG6GetVXYEi
00000000001f3254	sub	x8, x29, #0x100
00000000001f3258	mov	x0, x20
00000000001f325c	mov	x1, x21
00000000001f3260	bl	__ZNK3SDG6GetVXYEi
00000000001f3264	add	x8, sp, #0x48
00000000001f3268	ldp	d0, d2, [x8, #0x138]
00000000001f326c	ldp	d1, d3, [x8, #0x128]
00000000001f3270	fsub	d1, d0, d1
00000000001f3274	ldr	x8, [x20, #0x788]
00000000001f3278	sxtw	x11, w19
00000000001f327c	add	x9, x8, w19, sxtw #4
00000000001f3280	sxtw	x10, w21
00000000001f3284	stp	x10, x11, [sp, #0x10]
00000000001f3288	add	x8, x8, w21, sxtw #4
00000000001f328c	fsub	d0, d2, d3
00000000001f3290	fmul	d2, d0, d0
00000000001f3294	fmadd	d2, d1, d1, d2
00000000001f3298	fsqrt	d2, d2
00000000001f329c	fcmp	d2, #0.0
00000000001f32a0	b.le	0x1f32ac
00000000001f32a4	fdiv	d1, d1, d2
00000000001f32a8	fdiv	d0, d0, d2
00000000001f32ac	ldr	d3, [x9]
00000000001f32b0	ldr	d2, [x9, #0x8]
00000000001f32b4	stp	d2, d3, [sp]
00000000001f32b8	ldp	d11, d12, [x8]
00000000001f32bc	fneg	d1, d1
00000000001f32c0	ldr	d2, [x20, #0x78]
00000000001f32c4	fmov	d3, #-0.50000000
00000000001f32c8	fmul	d2, d2, d3
00000000001f32cc	fmul	d13, d0, d2
00000000001f32d0	fmul	d14, d2, d1
00000000001f32d4	ldr	x8, [x20, #0x30]
00000000001f32d8	ldr	x8, [x8, #0x38]
00000000001f32dc	mov	w9, #0x38
00000000001f32e0	ldp	x11, x10, [sp, #0x10]
00000000001f32e4	smull	x10, w10, w9
00000000001f32e8	ldr	w10, [x8, x10]
00000000001f32ec	smull	x9, w11, w9
00000000001f32f0	ldr	w8, [x8, x9]
00000000001f32f4	cmp	w10, w8
00000000001f32f8	b.le	0x1f3354
00000000001f32fc	ldr	x8, [x23]
; ... (truncated 176 instructions)
```

### `SDG::RD_CalcToughCFS(ccSet const&)`

- **符号原名**：`__ZN3SDG15RD_CalcToughCFSERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：412 行

```asm
000000000009892c	stp	d13, d12, [sp, #-0x90]!
0000000000098930	stp	d11, d10, [sp, #0x10]
0000000000098934	stp	d9, d8, [sp, #0x20]
0000000000098938	stp	x28, x27, [sp, #0x30]
000000000009893c	stp	x26, x25, [sp, #0x40]
0000000000098940	stp	x24, x23, [sp, #0x50]
0000000000098944	stp	x22, x21, [sp, #0x60]
0000000000098948	stp	x20, x19, [sp, #0x70]
000000000009894c	stp	x29, x30, [sp, #0x80]
0000000000098950	add	x29, sp, #0x80
0000000000098954	sub	sp, sp, #0x270
0000000000098958	mov	x19, x1
000000000009895c	mov	x20, x0
0000000000098960	ldrsw	x1, [x0, #0x18]
0000000000098964	sub	x0, x29, #0xb0
0000000000098968	bl	__ZNSt3__16vectorI8ccSectorNS_9allocatorIS1_EEEC2Em
000000000009896c	ldr	x0, [x20, #0x58]
0000000000098970	add	x8, sp, #0x1e8
0000000000098974	str	x19, [sp, #0x10]
0000000000098978	mov	x1, x19
000000000009897c	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
0000000000098980	add	x1, sp, #0x1e8
0000000000098984	mov	x0, x20
0000000000098988	bl	__ZN3SDG26CopyRealToLocalCoordinatesERK5ccSet
000000000009898c	ldr	w1, [x20, #0x18]
0000000000098990	add	x0, sp, #0x190
0000000000098994	bl	__ZN5ccSetC1Ei
0000000000098998	ldr	w1, [x20, #0x18]
000000000009899c	add	x0, sp, #0x138
00000000000989a0	bl	__ZN5ccSetC1Ei
00000000000989a4	ldr	w1, [x20, #0x1c]
00000000000989a8	add	x0, sp, #0xe0
00000000000989ac	bl	__ZN5ccSetC1Ei
00000000000989b0	ldr	x0, [sp, #0x10]
00000000000989b4	mov	w1, #-0x1
00000000000989b8	bl	__ZNK5ccSet7NextMemEi
00000000000989bc	mov	x21, x0
00000000000989c0	adrp	x8, 2240 ; 0x958000
00000000000989c4	ldr	d9, [x8, #0x3c8]
00000000000989c8	mov	w27, #0x1
00000000000989cc	adrp	x8, 2240 ; 0x958000
00000000000989d0	ldr	d10, [x8, #0x3d0]
00000000000989d4	fmov	d11, #0.50000000
00000000000989d8	fmov	d12, #-0.50000000
00000000000989dc	adrp	x8, 2240 ; 0x958000
00000000000989e0	ldr	d13, [x8, #0x3d8]
00000000000989e4	cmn	w21, #0x1
00000000000989e8	b.eq	0x98e74
00000000000989ec	ldr	x8, [x20, #0x58]
00000000000989f0	ldr	x8, [x8, #0x420]
00000000000989f4	ldr	x23, [x8, w21, sxtw #3]
00000000000989f8	ldr	w22, [x23, #0x54]
00000000000989fc	tbz	w22, #0x1f, 0x98a10
0000000000098a00	mov	x0, x23
0000000000098a04	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000098a08	mov	x22, x0
0000000000098a0c	str	w0, [x23, #0x54]
0000000000098a10	sxtw	x1, w22
0000000000098a14	add	x0, sp, #0xc8
0000000000098a18	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
0000000000098a1c	ldp	x8, x9, [sp, #0xc8]
0000000000098a20	cmp	x8, x9
0000000000098a24	csel	x4, xzr, x8, eq
0000000000098a28	ldp	x8, x9, [x29, #-0xb0]
0000000000098a2c	cmp	x8, x9
0000000000098a30	csel	x5, xzr, x8, eq
0000000000098a34	add	x8, sp, #0xe0
0000000000098a38	str	x8, [sp]
0000000000098a3c	add	x6, sp, #0x190
0000000000098a40	add	x7, sp, #0x138
0000000000098a44	mov	x0, x20
0000000000098a48	mov	w1, #0x2
0000000000098a4c	mov	x2, x21
0000000000098a50	mov	w3, #0x2
0000000000098a54	bl	__ZN3SDG7CfsRingEiiN2cs8CW_SenseEPiP8ccSectorR5ccSetS6_S6_
0000000000098a58	cmp	w22, #0x1
0000000000098a5c	b.lt	0x98e50
0000000000098a60	mov	x28, #0x0
0000000000098a64	sxtw	x26, w21
0000000000098a68	mov	w19, w22
0000000000098a6c	ldr	x8, [sp, #0xc8]
0000000000098a70	ldr	w23, [x8, x28, lsl #2]
0000000000098a74	sxtw	x22, w23
0000000000098a78	ldrb	w8, [x20, #0x68]
0000000000098a7c	tbnz	w8, #0x6, 0x98bc4
0000000000098a80	ldr	x0, [x20, #0x28]
0000000000098a84	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
0000000000098a88	tbnz	w22, #0x1f, 0x98aa8
0000000000098a8c	ldp	x8, x9, [x0, #0x20]
0000000000098a90	sub	x9, x9, x8
0000000000098a94	cmp	x23, x9, asr #2
0000000000098a98	b.hs	0x98aa8
0000000000098a9c	ldr	w8, [x8, x23, lsl #2]
0000000000098aa0	cmp	w8, #0x3
0000000000098aa4	b.eq	0x98ad0
0000000000098aa8	ldr	x0, [x20, #0x28]
0000000000098aac	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
0000000000098ab0	tbnz	w23, #0x1f, 0x98bc4
0000000000098ab4	ldp	x8, x9, [x0, #0x20]
0000000000098ab8	sub	x9, x9, x8
0000000000098abc	cmp	x23, x9, asr #2
0000000000098ac0	b.hs	0x98bc4
0000000000098ac4	ldr	w8, [x8, x23, lsl #2]
0000000000098ac8	cmp	w8, #0x4
0000000000098acc	b.ne	0x98bc4
0000000000098ad0	ldr	x0, [x20, #0x30]
0000000000098ad4	add	x8, sp, #0x18
0000000000098ad8	mov	x1, x22
0000000000098adc	bl	__ZNK5ccAdj8Alpha_AAEi
0000000000098ae0	ldr	x8, [x20, #0x58]
0000000000098ae4	ldr	x8, [x8, #0x420]
0000000000098ae8	ldr	x1, [x8, x26, lsl #3]
0000000000098aec	add	x8, sp, #0x70
0000000000098af0	add	x0, sp, #0x18
0000000000098af4	bl	__ZNK5ccSetmiERKS_
0000000000098af8	add	x0, sp, #0x18
0000000000098afc	bl	__ZN5ccSetD1Ev
0000000000098b00	ldr	w0, [sp, #0xc4]
0000000000098b04	tbz	w0, #0x1f, 0x98b14
0000000000098b08	add	x0, sp, #0x70
0000000000098b0c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000098b10	str	w0, [sp, #0xc4]
0000000000098b14	cmp	w0, #0x2
0000000000098b18	b.ne	0x98cf0
0000000000098b1c	add	x0, sp, #0x70
0000000000098b20	mov	w1, #-0x1
0000000000098b24	bl	__ZNK5ccSet7NextMemEi
0000000000098b28	mov	x25, x0
0000000000098b2c	add	x0, sp, #0x70
0000000000098b30	mov	x1, x25
0000000000098b34	bl	__ZNK5ccSet7NextMemEi
0000000000098b38	mov	x24, x0
0000000000098b3c	mov	x0, x20
0000000000098b40	mov	x1, x25
0000000000098b44	mov	x2, x23
0000000000098b48	bl	__ZNK3SDG10AtoA_AngleEii
0000000000098b4c	fmov	d8, d0
0000000000098b50	fcmp	d8, d9
0000000000098b54	b.lt	0x98b64
0000000000098b58	fadd	d8, d8, d13
0000000000098b5c	b	0x98b50
0000000000098b60	fadd	d8, d8, d9
0000000000098b64	fcmp	d8, #0.0
0000000000098b68	b.mi	0x98b60
0000000000098b6c	mov	x0, x20
0000000000098b70	mov	x1, x24
0000000000098b74	mov	x2, x22
0000000000098b78	bl	__ZNK3SDG10AtoA_AngleEii
0000000000098b7c	b	0x98b84
0000000000098b80	fadd	d0, d0, d13
0000000000098b84	fcmp	d0, d9
0000000000098b88	b.ge	0x98b80
0000000000098b8c	b	0x98b94
0000000000098b90	fadd	d0, d0, d9
0000000000098b94	fcmp	d0, #0.0
0000000000098b98	b.mi	0x98b90
0000000000098b9c	stp	d8, d0, [sp, #0x18]
0000000000098ba0	add	x0, sp, #0x18
0000000000098ba4	mov	w1, #0x1
0000000000098ba8	bl	__ZNK8ccSector4SizeENS_13BisectorSenseE
0000000000098bac	ldp	d2, d1, [sp, #0x18]
0000000000098bb0	fcmp	d0, d10
0000000000098bb4	b.le	0x98d80
0000000000098bb8	stp	d1, d2, [sp, #0x18]
0000000000098bbc	fmov	d0, d2
0000000000098bc0	b	0x98d88
0000000000098bc4	ldr	x8, [x20, #0x798]
0000000000098bc8	ldrb	w8, [x8, x22]
0000000000098bcc	cbz	w8, 0x98be0
0000000000098bd0	ldr	x8, [x20, #0x788]
0000000000098bd4	add	x0, x8, x22, lsl #4
0000000000098bd8	bl	__ZNK8ccSector6IsFullEv
0000000000098bdc	cbz	w0, 0x98c4c
0000000000098be0	ldur	x8, [x29, #-0xb0]
0000000000098be4	add	x8, x8, x22, lsl #4
0000000000098be8	ldr	x9, [x20, #0x788]
0000000000098bec	add	x9, x9, x22, lsl #4
0000000000098bf0	ldr	d0, [x8]
0000000000098bf4	str	d0, [x9]
0000000000098bf8	ldr	d0, [x8, #0x8]
0000000000098bfc	str	d0, [x9, #0x8]
0000000000098c00	add	x0, sp, #0x190
0000000000098c04	mov	x1, x23
0000000000098c08	bl	__ZNK5ccSet5IsMemEi
0000000000098c0c	cbz	w0, 0x98e3c
0000000000098c10	ldr	x24, [x20, #0x58]
0000000000098c14	ldr	x8, [x20, #0x38]
0000000000098c18	add	x0, x8, #0x70
0000000000098c1c	mov	x1, x23
0000000000098c20	bl	__ZNK10ccSetArrayixEi
0000000000098c24	mov	x1, x0
0000000000098c28	add	x0, x24, #0x4c0
0000000000098c2c	bl	__ZNK5ccSet16IntersectionSizeERKS_
0000000000098c30	cmp	w0, #0x2
0000000000098c34	b.ne	0x98e3c
0000000000098c38	ldr	x8, [x20, #0x788]
0000000000098c3c	ldr	q0, [x8, x22, lsl #4]
0000000000098c40	ext.16b	v0, v0, v0, #0x8
0000000000098c44	str	q0, [x8, x22, lsl #4]
0000000000098c48	b	0x98e3c
0000000000098c4c	ldr	x8, [x20, #0x788]
0000000000098c50	add	x0, x8, x22, lsl #4
0000000000098c54	ldur	x8, [x29, #-0xb0]
0000000000098c58	add	x1, x8, x22, lsl #4
0000000000098c5c	bl	__ZNK8ccSector14IsComplementOfERKS_
0000000000098c60	cbz	w0, 0x98cb4
0000000000098c64	ldur	x8, [x29, #-0xb0]
0000000000098c68	add	x0, x8, x22, lsl #4
0000000000098c6c	mov	w1, #0x1
0000000000098c70	bl	__ZNK8ccSector4SizeENS_13BisectorSenseE
0000000000098c74	fmov	d8, d0
0000000000098c78	ldr	x8, [x20, #0x788]
0000000000098c7c	add	x0, x8, x22, lsl #4
0000000000098c80	mov	w1, #0x1
0000000000098c84	bl	__ZNK8ccSector4SizeENS_13BisectorSenseE
0000000000098c88	fcmp	d8, d0
0000000000098c8c	b.le	0x98e3c
0000000000098c90	ldur	x8, [x29, #-0xb0]
0000000000098c94	add	x8, x8, x22, lsl #4
0000000000098c98	ldr	x9, [x20, #0x788]
0000000000098c9c	add	x9, x9, x22, lsl #4
0000000000098ca0	ldr	d0, [x8]
0000000000098ca4	str	d0, [x9]
0000000000098ca8	ldr	d0, [x8, #0x8]
0000000000098cac	str	d0, [x9, #0x8]
0000000000098cb0	b	0x98e3c
0000000000098cb4	stp	xzr, xzr, [sp, #0x70]
0000000000098cb8	ldr	x8, [x20, #0x788]
0000000000098cbc	add	x0, x8, x22, lsl #4
0000000000098cc0	ldur	x8, [x29, #-0xb0]
0000000000098cc4	add	x1, x8, x22, lsl #4
0000000000098cc8	add	x2, sp, #0x70
0000000000098ccc	bl	__ZN8ccSector13SectorOverlapERKS_S1_RS_
0000000000098cd0	cbz	w0, 0x98e3c
0000000000098cd4	ldr	x8, [x20, #0x788]
0000000000098cd8	add	x8, x8, x22, lsl #4
0000000000098cdc	ldr	d0, [sp, #0x70]
0000000000098ce0	str	d0, [x8]
0000000000098ce4	ldr	d0, [sp, #0x78]
0000000000098ce8	str	d0, [x8, #0x8]
0000000000098cec	b	0x98e3c
0000000000098cf0	tbz	w0, #0x1f, 0x98d00
0000000000098cf4	add	x0, sp, #0x70
0000000000098cf8	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000098cfc	str	w0, [sp, #0xc4]
0000000000098d00	cmp	w0, #0x1
0000000000098d04	b.ne	0x98d5c
0000000000098d08	add	x0, sp, #0x70
0000000000098d0c	mov	w1, #-0x1
0000000000098d10	bl	__ZNK5ccSet7NextMemEi
; ... (truncated 162 instructions)
```

### `SDG::DoChainAtom()`

- **符号原名**：`__ZN3SDG11DoChainAtomEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：408 行

```asm
00000000005b53fc	sub	sp, sp, #0x180
00000000005b5400	stp	d11, d10, [sp, #0x100]
00000000005b5404	stp	d9, d8, [sp, #0x110]
00000000005b5408	stp	x28, x27, [sp, #0x120]
00000000005b540c	stp	x26, x25, [sp, #0x130]
00000000005b5410	stp	x24, x23, [sp, #0x140]
00000000005b5414	stp	x22, x21, [sp, #0x150]
00000000005b5418	stp	x20, x19, [sp, #0x160]
00000000005b541c	stp	x29, x30, [sp, #0x170]
00000000005b5420	add	x29, sp, #0x170
00000000005b5424	mov	x19, x0
00000000005b5428	ldr	x8, [x0, #0x38]
00000000005b542c	ldr	w1, [x0, #0xc0c]
00000000005b5430	add	x0, x8, #0x38
00000000005b5434	bl	__ZNK10ccSetArrayixEi
00000000005b5438	add	x20, x19, #0xb58
00000000005b543c	add	x8, sp, #0xa8
00000000005b5440	mov	x1, x20
00000000005b5444	bl	__ZNK5ccSetmiERKS_
00000000005b5448	ldr	x0, [x19, #0x778]
00000000005b544c	ldr	w1, [x19, #0xc0c]
00000000005b5450	add	x2, sp, #0x88
00000000005b5454	bl	__ZN11sdgChainMgr17DescribeChainAtomEiP14sdgChainPacket
00000000005b5458	ldrb	w8, [x19, #0x69]
00000000005b545c	tbnz	w8, #0x1, 0x5b5724
00000000005b5460	ldr	w0, [sp, #0xfc]
00000000005b5464	tbz	w0, #0x1f, 0x5b5474
00000000005b5468	add	x0, sp, #0xa8
00000000005b546c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005b5470	str	w0, [sp, #0xfc]
00000000005b5474	ldr	x8, [x19, #0x30]
00000000005b5478	ldrsw	x1, [x19, #0xc0c]
00000000005b547c	ldr	x8, [x8, #0x38]
00000000005b5480	mov	w9, #0x38
00000000005b5484	smull	x9, w1, w9
00000000005b5488	ldr	w8, [x8, x9]
00000000005b548c	sub	w8, w8, #0x1
00000000005b5490	cmp	w0, w8
00000000005b5494	b.ne	0x5b5724
00000000005b5498	ldr	x8, [x19, #0x38]
00000000005b549c	add	x0, x8, #0x38
00000000005b54a0	bl	__ZNK10ccSetArrayixEi
00000000005b54a4	add	x8, sp, #0x30
00000000005b54a8	add	x1, sp, #0xa8
00000000005b54ac	bl	__ZNK5ccSetmiERKS_
00000000005b54b0	add	x0, sp, #0x30
00000000005b54b4	mov	w1, #-0x1
00000000005b54b8	bl	__ZNK5ccSet7NextMemEi
00000000005b54bc	mov	x21, x0
00000000005b54c0	add	x0, sp, #0x30
00000000005b54c4	bl	__ZN5ccSetD1Ev
00000000005b54c8	cmn	w21, #0x1
00000000005b54cc	b.eq	0x5b5724
00000000005b54d0	ldr	w8, [sp, #0x88]
00000000005b54d4	cmp	w8, w21
00000000005b54d8	b.eq	0x5b54e8
00000000005b54dc	ldr	w8, [sp, #0x8c]
00000000005b54e0	cmp	w8, w21
00000000005b54e4	b.ne	0x5b5724
00000000005b54e8	ldr	x8, [x19, #0x58]
00000000005b54ec	add	x0, x8, #0x468
00000000005b54f0	mov	x1, x21
00000000005b54f4	bl	__ZNK5ccSet5IsMemEi
00000000005b54f8	tbnz	w0, #0x0, 0x5b5574
00000000005b54fc	tbnz	w21, #0x1f, 0x5b5520
00000000005b5500	ldr	x9, [x19, #0x778]
00000000005b5504	mov	w8, w21
00000000005b5508	ldp	x9, x10, [x9, #0x120]
00000000005b550c	sub	x10, x10, x9
00000000005b5510	cmp	x8, x10, asr #2
00000000005b5514	b.hs	0x5b5520
00000000005b5518	ldr	w8, [x9, x8, lsl #2]
00000000005b551c	b	0x5b5524
00000000005b5520	mov	w8, #-0x1
00000000005b5524	ldr	w9, [sp, #0xa0]
00000000005b5528	cmp	w8, w9
00000000005b552c	b.ne	0x5b5574
00000000005b5530	ldrb	w8, [x19, #0x69]
00000000005b5534	tbz	w8, #0x5, 0x5b5724
00000000005b5538	add	x0, sp, #0xa8
00000000005b553c	mov	w1, #-0x1
00000000005b5540	bl	__ZNK5ccSet7NextMemEi
00000000005b5544	mov	x22, x0
00000000005b5548	cmn	w22, #0x1
00000000005b554c	b.eq	0x5b5724
00000000005b5550	mov	x0, x19
00000000005b5554	mov	x1, x22
00000000005b5558	bl	__ZN3SDG38IsVerticallyDesiringCarbonylHeteroatomEi
00000000005b555c	tbnz	w0, #0x0, 0x5b5574
00000000005b5560	add	x0, sp, #0xa8
00000000005b5564	mov	x1, x22
00000000005b5568	bl	__ZNK5ccSet7NextMemEi
00000000005b556c	mov	x22, x0
00000000005b5570	b	0x5b5548
00000000005b5574	ldr	w2, [x19, #0xc0c]
00000000005b5578	mov	x0, x19
00000000005b557c	mov	x1, x21
00000000005b5580	bl	__ZNK3SDG10AtoA_AngleEii
00000000005b5584	bl	0x889388 ; symbol stub for: ___sincos_stret
00000000005b5588	fmov	d8, d0
00000000005b558c	fabs	d2, d0
00000000005b5590	adrp	x8, 934 ; 0x95b000
00000000005b5594	ldr	d0, [x8, #0xbd0]
00000000005b5598	fcmp	d2, d0
00000000005b559c	b.le	0x5b5724
00000000005b55a0	fabs	d2, d1
00000000005b55a4	fcmp	d2, d0
00000000005b55a8	b.le	0x5b55bc
00000000005b55ac	fmul	d0, d8, d1
00000000005b55b0	fcmp	d0, #0.0
00000000005b55b4	cset	w23, mi
00000000005b55b8	b	0x5b56c4
00000000005b55bc	fcmp	d8, #0.0
00000000005b55c0	cset	w23, mi
00000000005b55c4	ldr	w8, [x19, #0xba8]
00000000005b55c8	cmn	w8, #0x1
00000000005b55cc	b.eq	0x5b56c4
00000000005b55d0	ldr	x22, [x19, #0x28]
00000000005b55d4	mov	x0, x20
00000000005b55d8	mov	w1, #-0x1
00000000005b55dc	bl	__ZNK5ccSet7NextMemEi
00000000005b55e0	mov	x1, x0
00000000005b55e4	ldr	x8, [x22]
00000000005b55e8	ldr	x8, [x8, #0x198]
00000000005b55ec	mov	x0, x22
00000000005b55f0	blr	x8
00000000005b55f4	ldr	d9, [x0, #0x18]
00000000005b55f8	ldr	x22, [x19, #0x28]
00000000005b55fc	mov	x0, x20
00000000005b5600	mov	w1, #-0x1
00000000005b5604	bl	__ZNK5ccSet7NextMemEi
00000000005b5608	mov	x1, x0
00000000005b560c	ldr	x8, [x22]
00000000005b5610	ldr	x8, [x8, #0x198]
00000000005b5614	mov	x0, x22
00000000005b5618	blr	x8
00000000005b561c	ldr	d10, [x0, #0x18]
00000000005b5620	mov	x0, x20
00000000005b5624	mov	w1, #-0x1
00000000005b5628	bl	__ZNK5ccSet7NextMemEi
00000000005b562c	mov	x22, x0
00000000005b5630	ldr	x0, [x19, #0x28]
00000000005b5634	ldr	x8, [x0]
00000000005b5638	ldr	x8, [x8, #0x198]
00000000005b563c	cmn	w22, #0x1
00000000005b5640	b.eq	0x5b568c
00000000005b5644	mov	x1, x22
00000000005b5648	blr	x8
00000000005b564c	ldr	d11, [x0, #0x18]
00000000005b5650	ldr	x0, [x19, #0x28]
00000000005b5654	ldr	x8, [x0]
00000000005b5658	ldr	x8, [x8, #0x198]
00000000005b565c	mov	x1, x22
00000000005b5660	blr	x8
00000000005b5664	fcmp	d11, d9
00000000005b5668	fcsel	d9, d11, d9, mi
00000000005b566c	ldr	d0, [x0, #0x18]
00000000005b5670	fcmp	d10, d0
00000000005b5674	fcsel	d10, d0, d10, mi
00000000005b5678	mov	x0, x20
00000000005b567c	mov	x1, x22
00000000005b5680	bl	__ZNK5ccSet7NextMemEi
00000000005b5684	mov	x22, x0
00000000005b5688	b	0x5b5630
00000000005b568c	mov	x1, x21
00000000005b5690	blr	x8
00000000005b5694	ldr	d0, [x0, #0x18]
00000000005b5698	fadd	d1, d9, d10
00000000005b569c	fmov	d2, #0.50000000
00000000005b56a0	fmul	d1, d1, d2
00000000005b56a4	ldr	d2, [x19, #0x78]
00000000005b56a8	fmov	d3, #-10.00000000
00000000005b56ac	fdiv	d2, d2, d3
00000000005b56b0	fadd	d1, d1, d2
00000000005b56b4	fcmp	d0, d1
00000000005b56b8	b.pl	0x5b56c4
00000000005b56bc	fcmp	d8, #0.0
00000000005b56c0	cset	w23, pl
00000000005b56c4	ldr	w24, [sp, #0x8c]
00000000005b56c8	cmp	w21, w24
00000000005b56cc	cset	w22, eq
00000000005b56d0	add	x0, x19, #0x300
00000000005b56d4	ldr	w1, [x19, #0xc0c]
00000000005b56d8	bl	__ZNK5ccSet5IsMemEi
00000000005b56dc	tbnz	w0, #0x0, 0x5b56f0
00000000005b56e0	add	x0, x19, #0x358
00000000005b56e4	ldr	w1, [x19, #0xc0c]
00000000005b56e8	bl	__ZNK5ccSet5IsMemEi
00000000005b56ec	cbz	w0, 0x5b56f8
00000000005b56f0	cmp	w21, w24
00000000005b56f4	cset	w22, ne
00000000005b56f8	cmp	w23, w22
00000000005b56fc	b.eq	0x5b5724
00000000005b5700	ldr	x0, [x19, #0x778]
00000000005b5704	ldr	w1, [sp, #0xa0]
00000000005b5708	ldr	w2, [x19, #0xc0c]
00000000005b570c	mov	x3, x21
00000000005b5710	bl	__ZN11sdgChainMgr18ToggleTurnsOfChainEiii
00000000005b5714	ldr	x0, [x19, #0x778]
00000000005b5718	ldr	w1, [x19, #0xc0c]
00000000005b571c	add	x2, sp, #0x88
00000000005b5720	bl	__ZN11sdgChainMgr17DescribeChainAtomEiP14sdgChainPacket
00000000005b5724	stp	xzr, xzr, [sp, #0x18]
00000000005b5728	str	xzr, [sp, #0x28]
00000000005b572c	ldr	x8, [x19, #0x30]
00000000005b5730	ldrsw	x9, [x19, #0xc0c]
00000000005b5734	ldr	x8, [x8, #0x38]
00000000005b5738	mov	w10, #0x38
00000000005b573c	smull	x9, w9, w10
00000000005b5740	ldrsw	x1, [x8, x9]
00000000005b5744	mov	x0, sp
00000000005b5748	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
00000000005b574c	ldr	w1, [x19, #0xc0c]
00000000005b5750	mov	x2, sp
00000000005b5754	add	x3, sp, #0x18
00000000005b5758	mov	x0, x19
00000000005b575c	bl	__ZN3SDG20SequenceSubstituentsEiRNSt3__16vectorIiNS0_9allocatorIiEEEERNS1_IdNS2_IdEEEE
00000000005b5760	ldp	x8, x9, [sp]
00000000005b5764	cmp	x9, x8
00000000005b5768	b.eq	0x5b595c
00000000005b576c	mov	x23, #0x0
00000000005b5770	ldr	x24, [sp, #0x18]
00000000005b5774	adrp	x9, 936 ; 0x95d000
00000000005b5778	add	x9, x9, #0x294
00000000005b577c	ldr	w9, [x9]
00000000005b5780	scvtf	d8, w9
00000000005b5784	add	x21, x19, #0x1a8
00000000005b5788	mov	w25, #0x38
00000000005b578c	adrp	x9, 931 ; 0x958000
00000000005b5790	ldr	d9, [x9, #0x3c8]
00000000005b5794	adrp	x9, 931 ; 0x958000
00000000005b5798	ldr	d10, [x9, #0x3d8]
00000000005b579c	ldr	w22, [x8, x23, lsl #2]
00000000005b57a0	mov	x0, x20
00000000005b57a4	mov	x1, x22
00000000005b57a8	bl	__ZNK5ccSet5IsMemEi
00000000005b57ac	tbnz	w0, #0x0, 0x5b587c
00000000005b57b0	sxtw	x22, w22
00000000005b57b4	ldr	x8, [x19, #0x790]
00000000005b57b8	ldrsw	x1, [x19, #0xc0c]
00000000005b57bc	ldrb	w8, [x8, x1]
00000000005b57c0	cbz	w8, 0x5b5870
00000000005b57c4	ldr	w8, [sp, #0x8c]
00000000005b57c8	cmp	w22, w8
00000000005b57cc	b.ne	0x5b57f8
00000000005b57d0	cbz	x23, 0x5b57ec
00000000005b57d4	ldr	x8, [sp]
00000000005b57d8	add	x8, x8, x23, lsl #2
00000000005b57dc	ldur	w8, [x8, #-0x4]
00000000005b57e0	ldr	w9, [sp, #0x88]
; ... (truncated 158 instructions)
```

### `SDG::DoNonRingAtom()`

- **符号原名**：`__ZN3SDG13DoNonRingAtomEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：407 行

```asm
00000000005b5a5c	sub	sp, sp, #0x1b0
00000000005b5a60	stp	d15, d14, [sp, #0x110]
00000000005b5a64	stp	d13, d12, [sp, #0x120]
00000000005b5a68	stp	d11, d10, [sp, #0x130]
00000000005b5a6c	stp	d9, d8, [sp, #0x140]
00000000005b5a70	stp	x28, x27, [sp, #0x150]
00000000005b5a74	stp	x26, x25, [sp, #0x160]
00000000005b5a78	stp	x24, x23, [sp, #0x170]
00000000005b5a7c	stp	x22, x21, [sp, #0x180]
00000000005b5a80	stp	x20, x19, [sp, #0x190]
00000000005b5a84	stp	x29, x30, [sp, #0x1a0]
00000000005b5a88	add	x29, sp, #0x1a0
00000000005b5a8c	mov	x19, x0
00000000005b5a90	ldr	x8, [x0, #0x38]
00000000005b5a94	ldr	w1, [x0, #0xc0c]
00000000005b5a98	add	x0, x8, #0x38
00000000005b5a9c	bl	__ZNK10ccSetArrayixEi
00000000005b5aa0	mov	x20, x0
00000000005b5aa4	add	x21, x19, #0xb58
00000000005b5aa8	add	x8, sp, #0xb0
00000000005b5aac	mov	x1, x21
00000000005b5ab0	bl	__ZNK5ccSetmiERKS_
00000000005b5ab4	ldr	w8, [sp, #0x100]
00000000005b5ab8	cmn	w8, #0x1
00000000005b5abc	b.eq	0x5b5fe4
00000000005b5ac0	ldr	x8, [x19, #0x30]
00000000005b5ac4	ldrsw	x9, [x19, #0xc0c]
00000000005b5ac8	ldr	x8, [x8, #0x38]
00000000005b5acc	mov	w10, #0x38
00000000005b5ad0	smull	x9, w9, w10
00000000005b5ad4	ldr	w23, [x8, x9]
00000000005b5ad8	mov	x0, x20
00000000005b5adc	mov	x1, x21
00000000005b5ae0	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000005b5ae4	mov	x22, x0
00000000005b5ae8	stp	xzr, xzr, [sp, #0x98]
00000000005b5aec	str	xzr, [sp, #0xa8]
00000000005b5af0	ldr	x8, [x19, #0x30]
00000000005b5af4	ldrsw	x9, [x19, #0xc0c]
00000000005b5af8	ldr	x8, [x8, #0x38]
00000000005b5afc	mov	w10, #0x38
00000000005b5b00	smull	x9, w9, w10
00000000005b5b04	ldrsw	x1, [x8, x9]
00000000005b5b08	add	x0, sp, #0x80
00000000005b5b0c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
00000000005b5b10	ldr	w1, [x19, #0xc0c]
00000000005b5b14	add	x2, sp, #0x80
00000000005b5b18	add	x3, sp, #0x98
00000000005b5b1c	mov	x0, x19
00000000005b5b20	bl	__ZN3SDG20SequenceSubstituentsEiRNSt3__16vectorIiNS0_9allocatorIiEEEERNS1_IdNS2_IdEEEE
00000000005b5b24	ldr	x25, [sp, #0x98]
00000000005b5b28	cmp	w23, #0x2
00000000005b5b2c	b.ne	0x5b5b40
00000000005b5b30	add	x0, x19, #0x300
00000000005b5b34	ldr	w1, [x19, #0xc0c]
00000000005b5b38	bl	__ZNK5ccSet5IsMemEi
00000000005b5b3c	tbz	w0, #0x0, 0x5b5b48
00000000005b5b40	mov	w26, #0x0
00000000005b5b44	b	0x5b5b88
00000000005b5b48	ldr	x8, [x19, #0x48]
00000000005b5b4c	add	x0, x8, #0x9c8
00000000005b5b50	add	x1, x8, #0xbd8
00000000005b5b54	add	x8, sp, #0x28
00000000005b5b58	bl	__ZNK5ccSetorERKS_
00000000005b5b5c	ldr	x8, [x19, #0x38]
00000000005b5b60	ldr	w1, [x19, #0xc0c]
00000000005b5b64	add	x0, x8, #0x70
00000000005b5b68	bl	__ZNK10ccSetArrayixEi
00000000005b5b6c	mov	x1, x0
00000000005b5b70	add	x0, sp, #0x28
00000000005b5b74	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000005b5b78	cmp	w0, #0x2
00000000005b5b7c	cset	w26, ne
00000000005b5b80	add	x0, sp, #0x28
00000000005b5b84	bl	__ZN5ccSetD1Ev
00000000005b5b88	add	x0, x19, #0x1a8
00000000005b5b8c	ldr	w1, [x19, #0xc0c]
00000000005b5b90	bl	__ZNK5ccSet5IsMemEi
00000000005b5b94	tbnz	w0, #0x0, 0x5b5c44
00000000005b5b98	cmp	w22, #0x2
00000000005b5b9c	b.lt	0x5b5c08
00000000005b5ba0	ldr	x8, [x19, #0x780]
00000000005b5ba4	ldrsw	x9, [x19, #0xc0c]
00000000005b5ba8	add	x0, x8, x9, lsl #4
00000000005b5bac	mov	w1, #0x1
00000000005b5bb0	bl	__ZNK8ccSector4SizeENS_13BisectorSenseE
00000000005b5bb4	fmov	d8, d0
00000000005b5bb8	ldp	x22, x23, [sp, #0x98]
00000000005b5bbc	ldr	w0, [sp, #0x104]
00000000005b5bc0	tbz	w0, #0x1f, 0x5b5bd0
00000000005b5bc4	add	x0, sp, #0xb0
00000000005b5bc8	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005b5bcc	str	w0, [sp, #0x104]
00000000005b5bd0	sub	x8, x23, x22
00000000005b5bd4	cmp	x8, #0x1
00000000005b5bd8	b.lt	0x5b5c00
00000000005b5bdc	add	w9, w0, #0x1
00000000005b5be0	scvtf	d0, w9
00000000005b5be4	fdiv	d0, d8, d0
00000000005b5be8	lsr	x8, x8, #3
00000000005b5bec	add	x8, x8, #0x1
00000000005b5bf0	str	d0, [x22], #0x8
00000000005b5bf4	sub	x8, x8, #0x1
00000000005b5bf8	cmp	x8, #0x1
00000000005b5bfc	b.hi	0x5b5bf0
00000000005b5c00	mov	w26, #0x0
00000000005b5c04	b	0x5b5c44
00000000005b5c08	cbz	w26, 0x5b5c44
00000000005b5c0c	ldp	x22, x23, [sp, #0x98]
00000000005b5c10	ldr	w1, [x19, #0xc0c]
00000000005b5c14	mov	x0, x19
00000000005b5c18	bl	__ZN3SDG13GetChainAngleEi
00000000005b5c1c	sub	x8, x23, x22
00000000005b5c20	cmp	x8, #0x1
00000000005b5c24	b.lt	0x5b5c40
00000000005b5c28	lsr	x8, x8, #3
00000000005b5c2c	add	x8, x8, #0x1
00000000005b5c30	str	d0, [x22], #0x8
00000000005b5c34	sub	x8, x8, #0x1
00000000005b5c38	cmp	x8, #0x1
00000000005b5c3c	b.hi	0x5b5c30
00000000005b5c40	mov	w26, #0x1
00000000005b5c44	ldr	x0, [x19, #0x38]
00000000005b5c48	ldr	x8, [x19, #0x60]
00000000005b5c4c	add	x1, x8, #0x1c8
00000000005b5c50	add	x8, sp, #0x28
00000000005b5c54	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
00000000005b5c58	ldr	w1, [x19, #0xc0c]
00000000005b5c5c	add	x0, sp, #0x28
00000000005b5c60	bl	__ZNK5ccSet5IsMemEi
00000000005b5c64	mov	x22, x0
00000000005b5c68	add	x0, sp, #0x28
00000000005b5c6c	bl	__ZN5ccSetD1Ev
00000000005b5c70	ldp	x8, x9, [sp, #0x80]
00000000005b5c74	cmp	x9, x8
00000000005b5c78	b.eq	0x5b5fa4
00000000005b5c7c	mov	x27, #0x0
00000000005b5c80	adrp	x9, 936 ; 0x95d000
00000000005b5c84	add	x9, x9, #0x294
00000000005b5c88	ldr	w9, [x9]
00000000005b5c8c	scvtf	d8, w9
00000000005b5c90	adrp	x9, 931 ; 0x958000
00000000005b5c94	ldr	d12, [x9, #0x3c8]
00000000005b5c98	adrp	x9, 931 ; 0x958000
00000000005b5c9c	ldr	d13, [x9, #0x3d8]
00000000005b5ca0	adrp	x28, 932 ; 0x959000
00000000005b5ca4	str	d8, [sp, #0x8]
00000000005b5ca8	ldr	w23, [x8, x27, lsl #2]
00000000005b5cac	mov	x0, x21
00000000005b5cb0	mov	x1, x23
00000000005b5cb4	bl	__ZNK5ccSet5IsMemEi
00000000005b5cb8	tbnz	w0, #0x0, 0x5b5f48
00000000005b5cbc	ldr	x0, [x19, #0x30]
00000000005b5cc0	ldr	w2, [x19, #0xc0c]
00000000005b5cc4	mov	x1, x23
00000000005b5cc8	bl	__ZNK5ccAdj8FindBondEii
00000000005b5ccc	mov	x1, x0
00000000005b5cd0	cbz	w22, 0x5b5ce4
00000000005b5cd4	ldr	x8, [x19, #0x48]
00000000005b5cd8	add	x0, x8, #0x970
00000000005b5cdc	bl	__ZNK5ccSet5IsMemEi
00000000005b5ce0	b	0x5b5ce8
00000000005b5ce4	mov	w0, #0x0
00000000005b5ce8	ldrb	w8, [x19, #0xc20]
00000000005b5cec	cbnz	w8, 0x5b5f38
00000000005b5cf0	ldrb	w8, [x19, #0x69]
00000000005b5cf4	orr	w8, w0, w8, lsr #1
00000000005b5cf8	and	w8, w8, w26
00000000005b5cfc	cmp	w8, #0x1
00000000005b5d00	b.ne	0x5b5d3c
00000000005b5d04	add	x8, sp, #0x28
00000000005b5d08	mov	x0, x20
00000000005b5d0c	mov	x1, x21
00000000005b5d10	bl	__ZNK5ccSetanERKS_
00000000005b5d14	add	x0, sp, #0x28
00000000005b5d18	mov	w1, #-0x1
00000000005b5d1c	bl	__ZNK5ccSet7NextMemEi
00000000005b5d20	mov	x24, x0
00000000005b5d24	add	x0, sp, #0x28
00000000005b5d28	bl	__ZN5ccSetD1Ev
00000000005b5d2c	ldrb	w8, [x19, #0x69]
00000000005b5d30	tbnz	w8, #0x1, 0x5b5e60
00000000005b5d34	ldrsw	x8, [x19, #0xc0c]
00000000005b5d38	b	0x5b5e74
00000000005b5d3c	ldr	x8, [x19, #0x780]
00000000005b5d40	ldrsw	x1, [x19, #0xc0c]
00000000005b5d44	lsl	x9, x1, #4
00000000005b5d48	ldr	d0, [x8, x9]
00000000005b5d4c	ldr	d1, [x25]
00000000005b5d50	fadd	d0, d0, d1
00000000005b5d54	fcmp	d0, d12
00000000005b5d58	b.lt	0x5b5d68
00000000005b5d5c	fadd	d0, d0, d13
00000000005b5d60	b	0x5b5d54
00000000005b5d64	fadd	d0, d0, d12
00000000005b5d68	fcmp	d0, #0.0
00000000005b5d6c	b.mi	0x5b5d64
00000000005b5d70	fadd	d1, d0, d13
00000000005b5d74	fcmp	d0, d12
00000000005b5d78	fcsel	d0, d0, d1, lt
00000000005b5d7c	str	d0, [sp, #0x20]
00000000005b5d80	ldr	x0, [x19, #0x28]
00000000005b5d84	ldr	x8, [x0]
00000000005b5d88	ldr	x8, [x8, #0x198]
00000000005b5d8c	blr	x8
00000000005b5d90	ldp	d15, d14, [x0, #0x18]
00000000005b5d94	ldr	d10, [x19, #0x78]
00000000005b5d98	ldr	d9, [sp, #0x20]
00000000005b5d9c	fmov	d0, d9
00000000005b5da0	bl	0x889388 ; symbol stub for: ___sincos_stret
00000000005b5da4	fmadd	d1, d10, d1, d15
00000000005b5da8	fmadd	d0, d10, d0, d14
00000000005b5dac	stp	d1, d0, [sp, #0x28]
00000000005b5db0	cbz	w26, 0x5b5ef4
00000000005b5db4	fmov	d0, #4.00000000
00000000005b5db8	fmul	d0, d10, d0
00000000005b5dbc	add	x1, sp, #0x28
00000000005b5dc0	mov	x0, x19
00000000005b5dc4	mov	x2, x21
00000000005b5dc8	bl	__ZNK3SDG10RedCongestERK9ccPoint2DRK5ccSetd
00000000005b5dcc	fmov	d9, d0
00000000005b5dd0	ldr	x8, [x19, #0x780]
00000000005b5dd4	ldrsw	x9, [x19, #0xc0c]
00000000005b5dd8	lsl	x9, x9, #4
00000000005b5ddc	ldr	d0, [x8, x9]
00000000005b5de0	ldr	d1, [x25]
00000000005b5de4	fsub	d0, d0, d1
00000000005b5de8	fcmp	d0, d12
00000000005b5dec	b.lt	0x5b5dfc
00000000005b5df0	fadd	d0, d0, d13
00000000005b5df4	b	0x5b5de8
00000000005b5df8	fadd	d0, d0, d12
00000000005b5dfc	fcmp	d0, #0.0
00000000005b5e00	b.mi	0x5b5df8
00000000005b5e04	fadd	d1, d0, d12
00000000005b5e08	fcmp	d0, #0.0
00000000005b5e0c	fcsel	d10, d1, d0, mi
00000000005b5e10	ldr	d8, [x19, #0x78]
00000000005b5e14	fmov	d0, d10
00000000005b5e18	bl	0x889388 ; symbol stub for: ___sincos_stret
00000000005b5e1c	fmov	d11, d0
00000000005b5e20	fmadd	d0, d8, d1, d15
00000000005b5e24	fmadd	d1, d8, d11, d14
00000000005b5e28	stp	d0, d1, [sp, #0x10]
00000000005b5e2c	fmov	d0, #4.00000000
00000000005b5e30	fmul	d0, d8, d0
00000000005b5e34	add	x1, sp, #0x10
00000000005b5e38	mov	x0, x19
00000000005b5e3c	mov	x2, x21
00000000005b5e40	bl	__ZNK3SDG10RedCongestERK9ccPoint2DRK5ccSetd
; ... (truncated 157 instructions)
```

### `SDG::RD_DesignRings()`

- **符号原名**：`__ZN3SDG14RD_DesignRingsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：398 行

```asm
00000000001e4208	stp	x28, x27, [sp, #-0x60]!
00000000001e420c	stp	x26, x25, [sp, #0x10]
00000000001e4210	stp	x24, x23, [sp, #0x20]
00000000001e4214	stp	x22, x21, [sp, #0x30]
00000000001e4218	stp	x20, x19, [sp, #0x40]
00000000001e421c	stp	x29, x30, [sp, #0x50]
00000000001e4220	add	x29, sp, #0x50
00000000001e4224	sub	sp, sp, #0x230
00000000001e4228	mov	x19, x0
00000000001e422c	add	x0, x0, #0xe68
00000000001e4230	str	x0, [sp, #0x10]
00000000001e4234	bl	__ZN5ccSet5clearEv
00000000001e4238	ldr	x8, [x19, #0x58]
00000000001e423c	add	x0, x8, #0x468
00000000001e4240	add	x1, x19, #0x7d8
00000000001e4244	sub	x8, x29, #0xb0
00000000001e4248	bl	__ZNK5ccSetanERKS_
00000000001e424c	sub	x0, x29, #0xb0
00000000001e4250	mov	w1, #-0x1
00000000001e4254	bl	__ZNK5ccSet7NextMemEi
00000000001e4258	mov	x1, x0
00000000001e425c	cmn	w1, #0x1
00000000001e4260	b.eq	0x1e427c
00000000001e4264	ldr	x8, [x19, #0x798]
00000000001e4268	strb	wzr, [x8, w1, sxtw]
00000000001e426c	sub	x0, x29, #0xb0
00000000001e4270	bl	__ZNK5ccSet7NextMemEi
00000000001e4274	mov	x1, x0
00000000001e4278	b	0x1e425c
00000000001e427c	ldr	x9, [x19, #0xf58]
00000000001e4280	ldr	x8, [x19, #0xf50]
00000000001e4284	cmp	x9, x8
00000000001e4288	b.eq	0x1e461c
00000000001e428c	mov	x26, #0x0
00000000001e4290	add	x21, x19, #0xec0
00000000001e4294	add	x9, x19, #0xca0
00000000001e4298	str	x9, [sp, #0x8]
00000000001e429c	mov	w25, #0x58
00000000001e42a0	ldr	x20, [x19, #0x58]
00000000001e42a4	mov	w9, #0x30
00000000001e42a8	madd	x8, x26, x9, x8
00000000001e42ac	ldr	x0, [x8, #0x18]
00000000001e42b0	mov	w1, #-0x1
00000000001e42b4	bl	__ZNK5ccSet7NextMemEi
00000000001e42b8	ldr	x8, [x20, #0x450]
00000000001e42bc	ldr	w8, [x8, w0, sxtw #2]
00000000001e42c0	str	w8, [x19, #0xf48]
00000000001e42c4	ldr	w1, [x19, #0x20]
00000000001e42c8	add	x0, sp, #0x178
00000000001e42cc	bl	__ZN5ccSetC1Ei
00000000001e42d0	ldr	w1, [x19, #0xf48]
00000000001e42d4	mov	x0, x19
00000000001e42d8	bl	__ZN3SDG25RD_DesignInorganicComplexEi
00000000001e42dc	cbz	w0, 0x1e436c
00000000001e42e0	ldr	x8, [x19, #0xf50]
00000000001e42e4	mov	w9, #0x30
00000000001e42e8	madd	x8, x26, x9, x8
00000000001e42ec	ldp	x8, x9, [x8]
00000000001e42f0	sub	x8, x9, x8
00000000001e42f4	lsr	x9, x8, #2
00000000001e42f8	cmp	w9, #0x1
00000000001e42fc	b.lt	0x1e44e4
00000000001e4300	ubfx	x8, x8, #2, #32
00000000001e4304	add	x20, x8, #0x1
00000000001e4308	sub	w8, w20, #0x2
00000000001e430c	ldr	x9, [x19, #0xf50]
00000000001e4310	mov	w10, #0x30
00000000001e4314	madd	x9, x26, x10, x9
00000000001e4318	ldr	x9, [x9, #0x18]
00000000001e431c	umaddl	x23, w8, w25, x9
00000000001e4320	ldr	x0, [sp, #0x10]
00000000001e4324	mov	x1, x23
00000000001e4328	bl	__ZN5ccSetpLERKS_
00000000001e432c	add	x0, sp, #0x178
00000000001e4330	mov	x1, x23
00000000001e4334	bl	__ZN5ccSetpLERKS_
00000000001e4338	ldr	x0, [x19, #0x58]
00000000001e433c	add	x8, sp, #0x120
00000000001e4340	mov	x1, x23
00000000001e4344	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
00000000001e4348	add	x1, sp, #0x120
00000000001e434c	mov	x0, x21
00000000001e4350	bl	__ZN5ccSetpLERKS_
00000000001e4354	add	x0, sp, #0x120
00000000001e4358	bl	__ZN5ccSetD1Ev
00000000001e435c	sub	x20, x20, #0x1
00000000001e4360	cmp	x20, #0x1
00000000001e4364	b.hi	0x1e4308
00000000001e4368	b	0x1e44e4
00000000001e436c	mov	x0, x21
00000000001e4370	bl	__ZN5ccSet5clearEv
00000000001e4374	ldr	x8, [x19, #0xf50]
00000000001e4378	mov	w9, #0x30
00000000001e437c	madd	x8, x26, x9, x8
00000000001e4380	ldp	x8, x9, [x8]
00000000001e4384	sub	x8, x9, x8
00000000001e4388	lsr	x9, x8, #2
00000000001e438c	subs	w24, w9, #0x1
00000000001e4390	b.lt	0x1e44e4
00000000001e4394	ubfx	x8, x8, #2, #32
00000000001e4398	add	x22, x8, #0x1
00000000001e439c	mov	w27, #0x1
00000000001e43a0	ldr	x8, [x19, #0xf50]
00000000001e43a4	mov	w9, #0x30
00000000001e43a8	madd	x8, x26, x9, x8
00000000001e43ac	ldr	x8, [x8, #0x18]
00000000001e43b0	umaddl	x23, w24, w25, x8
00000000001e43b4	mov	x0, x23
00000000001e43b8	mov	w1, #-0x1
00000000001e43bc	bl	__ZNK5ccSet7NextMemEi
00000000001e43c0	mov	x25, x0
00000000001e43c4	ldr	x8, [x19, #0x58]
00000000001e43c8	ldr	x8, [x8, #0x420]
00000000001e43cc	ldr	x1, [x8, w0, sxtw #3]
00000000001e43d0	mov	x0, x21
00000000001e43d4	bl	__ZNK5ccSet8ContainsERKS_
00000000001e43d8	mov	w28, w24
00000000001e43dc	tbnz	w0, #0x0, 0x1e4464
00000000001e43e0	mov	w20, #0x0
00000000001e43e4	ldr	x8, [x19, #0xf50]
00000000001e43e8	mov	w9, #0x30
00000000001e43ec	mul	x9, x26, x9
00000000001e43f0	ldr	x8, [x8, x9]
00000000001e43f4	ldr	w8, [x8, x28, lsl #2]
00000000001e43f8	mov	w24, #0x1
00000000001e43fc	sub	w8, w8, #0x1
00000000001e4400	cmp	w8, #0x7
00000000001e4404	b.hi	0x1e446c
00000000001e4408	adrp	x11, 1913 ; 0x95d000
00000000001e440c	add	x11, x11, #0x838
00000000001e4410	adr	x9, #16
00000000001e4414	ldrb	w10, [x11, x8]
00000000001e4418	add	x9, x9, x10, lsl #2
00000000001e441c	br	x9
00000000001e4420	mov	x0, x19
00000000001e4424	mov	x1, x23
00000000001e4428	bl	__ZN3SDG11RD_DynamicsERK5ccSet
00000000001e442c	b	0x1e4464
00000000001e4430	mov	x0, x19
00000000001e4434	mov	x1, x25
00000000001e4438	bl	__ZN3SDG19RD_AttachSimpleRingEi
00000000001e443c	b	0x1e4464
00000000001e4440	mov	x0, x19
00000000001e4444	mov	x1, x23
00000000001e4448	bl	__ZN3SDG15RD_CalcToughCFSERK5ccSet
00000000001e444c	mov	w20, #0x0
00000000001e4450	mov	w24, #0x1
00000000001e4454	b	0x1e446c
00000000001e4458	mov	x0, x19
00000000001e445c	mov	x1, x25
00000000001e4460	bl	__ZN3SDG17RD_MakeSimpleCoreEi
00000000001e4464	mov	w24, #0x1
00000000001e4468	mov	x20, x27
00000000001e446c	ldr	x0, [sp, #0x10]
00000000001e4470	mov	x1, x23
00000000001e4474	bl	__ZN5ccSetpLERKS_
00000000001e4478	add	x0, sp, #0x178
00000000001e447c	mov	x1, x23
00000000001e4480	bl	__ZN5ccSetpLERKS_
00000000001e4484	mov	w25, #0x58
00000000001e4488	cbz	w24, 0x1e44b0
00000000001e448c	ldr	x0, [x19, #0x58]
00000000001e4490	add	x8, sp, #0x120
00000000001e4494	mov	x1, x23
00000000001e4498	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
00000000001e449c	add	x1, sp, #0x120
00000000001e44a0	mov	x0, x21
00000000001e44a4	bl	__ZN5ccSetpLERKS_
00000000001e44a8	add	x0, sp, #0x120
00000000001e44ac	bl	__ZN5ccSetD1Ev
00000000001e44b0	sub	x22, x22, #0x1
00000000001e44b4	sub	w24, w28, #0x1
00000000001e44b8	mov	x27, x20
00000000001e44bc	cmp	x22, #0x1
00000000001e44c0	b.gt	0x1e43a0
00000000001e44c4	b	0x1e44e8
00000000001e44c8	mov	x0, x19
00000000001e44cc	mov	x1, x25
00000000001e44d0	mov	w2, #0x1
00000000001e44d4	bl	__ZN3SDG21RD_AttachPeeledBridgeEib
00000000001e44d8	mov	x24, x0
00000000001e44dc	and	w20, w0, w27
00000000001e44e0	b	0x1e446c
00000000001e44e4	mov	w20, #0x1
00000000001e44e8	ldr	x0, [x19, #0x58]
00000000001e44ec	add	x8, sp, #0x120
00000000001e44f0	add	x1, sp, #0x178
00000000001e44f4	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
00000000001e44f8	ldr	x0, [x19, #0x58]
00000000001e44fc	add	x8, sp, #0xc8
00000000001e4500	add	x1, sp, #0x178
00000000001e4504	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
00000000001e4508	and	w3, w20, #0x1
00000000001e450c	add	x1, sp, #0x120
00000000001e4510	add	x2, sp, #0xc8
00000000001e4514	ldr	x0, [sp, #0x8]
00000000001e4518	bl	__ZN13GlobOrganizer5StoreERK5ccSetS2_b
00000000001e451c	add	x0, sp, #0xc8
00000000001e4520	bl	__ZN5ccSetD1Ev
00000000001e4524	add	x0, sp, #0x120
00000000001e4528	bl	__ZN5ccSetD1Ev
00000000001e452c	ldr	x23, [x19, #0x58]
00000000001e4530	add	x8, sp, #0xc8
00000000001e4534	add	x1, sp, #0x178
00000000001e4538	mov	x0, x23
00000000001e453c	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
00000000001e4540	add	x8, sp, #0x120
00000000001e4544	add	x1, sp, #0xc8
00000000001e4548	mov	x0, x23
00000000001e454c	bl	__ZNK5ccSetanERKS_
00000000001e4550	ldr	x23, [x19, #0x58]
00000000001e4554	add	x8, sp, #0x18
00000000001e4558	add	x1, sp, #0x178
00000000001e455c	mov	x0, x23
00000000001e4560	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
00000000001e4564	add	x8, sp, #0x70
00000000001e4568	add	x1, sp, #0x18
00000000001e456c	mov	x0, x23
00000000001e4570	bl	__ZNK5ccSetanERKS_
00000000001e4574	add	x0, sp, #0x120
00000000001e4578	mov	w1, #-0x1
00000000001e457c	bl	__ZNK5ccSet7NextMemEi
00000000001e4580	mov	x23, x0
00000000001e4584	add	x0, sp, #0x70
00000000001e4588	bl	__ZN5ccSetD1Ev
00000000001e458c	add	x0, sp, #0x18
00000000001e4590	bl	__ZN5ccSetD1Ev
00000000001e4594	add	x0, sp, #0x120
00000000001e4598	bl	__ZN5ccSetD1Ev
00000000001e459c	add	x0, sp, #0xc8
00000000001e45a0	bl	__ZN5ccSetD1Ev
00000000001e45a4	cmn	w23, #0x1
00000000001e45a8	b.eq	0x1e45ec
00000000001e45ac	ldr	x8, [x19, #0x798]
00000000001e45b0	strb	wzr, [x8, w23, sxtw]
00000000001e45b4	ldr	x24, [x19, #0x58]
00000000001e45b8	add	x8, sp, #0xc8
00000000001e45bc	add	x1, sp, #0x178
00000000001e45c0	mov	x0, x24
00000000001e45c4	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
00000000001e45c8	add	x8, sp, #0x120
00000000001e45cc	add	x1, sp, #0xc8
00000000001e45d0	mov	x0, x24
00000000001e45d4	bl	__ZNK5ccSetanERKS_
00000000001e45d8	add	x0, sp, #0x120
00000000001e45dc	mov	x1, x23
00000000001e45e0	bl	__ZNK5ccSet7NextMemEi
00000000001e45e4	mov	x23, x0
00000000001e45e8	b	0x1e4594
00000000001e45ec	add	x0, sp, #0x178
; ... (truncated 148 instructions)
```

### `SDG::CleanFragmentDeluxe(int)`

- **符号原名**：`__ZN3SDG19CleanFragmentDeluxeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：397 行

```asm
000000000014ef10	sub	sp, sp, #0x170
000000000014ef14	stp	d9, d8, [sp, #0x100]
000000000014ef18	stp	x28, x27, [sp, #0x110]
000000000014ef1c	stp	x26, x25, [sp, #0x120]
000000000014ef20	stp	x24, x23, [sp, #0x130]
000000000014ef24	stp	x22, x21, [sp, #0x140]
000000000014ef28	stp	x20, x19, [sp, #0x150]
000000000014ef2c	stp	x29, x30, [sp, #0x160]
000000000014ef30	add	x29, sp, #0x160
000000000014ef34	mov	x21, x1
000000000014ef38	mov	x20, x0
000000000014ef3c	mov	x19, x0
000000000014ef40	ldr	w8, [x19, #0x68]!
000000000014ef44	str	w8, [sp, #0xc]
000000000014ef48	str	w1, [x0, #0xc24]
000000000014ef4c	ldr	x0, [x0, #0x30]
000000000014ef50	bl	__ZNK5ccAdj11GetFragInfoEv
000000000014ef54	add	x0, x0, #0x18
000000000014ef58	mov	x1, x21
000000000014ef5c	bl	__ZNK10ccSetArrayixEi
000000000014ef60	mov	x1, x0
000000000014ef64	add	x21, x20, #0x7d8
000000000014ef68	mov	x0, x21
000000000014ef6c	bl	__ZN5ccSetaSERKS_
000000000014ef70	ldr	x0, [x20, #0x30]
000000000014ef74	ldr	w22, [x20, #0xc24]
000000000014ef78	bl	__ZNK5ccAdj11GetFragInfoEv
000000000014ef7c	add	x0, x0, #0x50
000000000014ef80	mov	x1, x22
000000000014ef84	bl	__ZNK10ccSetArrayixEi
000000000014ef88	mov	x1, x0
000000000014ef8c	add	x23, x20, #0x830
000000000014ef90	mov	x0, x23
000000000014ef94	bl	__ZN5ccSetaSERKS_
000000000014ef98	mov	x0, x20
000000000014ef9c	bl	__ZN3SDG20FindPrimaryRingBlockEv
000000000014efa0	mov	x22, x0
000000000014efa4	stp	xzr, xzr, [x29, #-0x88]
000000000014efa8	stur	xzr, [x29, #-0x78]
000000000014efac	ldr	w8, [x19]
000000000014efb0	mov	w9, #0x4004
000000000014efb4	tst	w8, w9
000000000014efb8	b.eq	0x14f02c
000000000014efbc	sub	x2, x29, #0x88
000000000014efc0	mov	x0, x20
000000000014efc4	mov	x1, x21
000000000014efc8	bl	__ZNK3SDG15SaveCoordinatesERK5ccSetRNSt3__16vectorI9ccPoint2DNS3_9allocatorIS5_EEEE
000000000014efcc	ldr	w8, [x19]
000000000014efd0	tbz	w8, #0x2, 0x14f02c
000000000014efd4	adrp	x9, 2215 ; 0x9f5000
000000000014efd8	ldrh	w9, [x9, #0x4c4]
000000000014efdc	mov	w10, #0x401
000000000014efe0	tst	w9, w10
000000000014efe4	b.eq	0x14f02c
000000000014efe8	adrp	x1, 1997 ; 0x91b000
000000000014efec	add	x1, x1, #0xaa ; literal pool for: "Old AeF is %d\n"
000000000014eff0	add	x0, sp, #0x80
000000000014eff4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014eff8	adrp	x0, 2215 ; 0x9f5000
000000000014effc	add	x0, x0, #0x968
000000000014f000	add	x1, sp, #0x80
000000000014f004	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014f008	adrp	x0, 2214 ; 0x9f5000
000000000014f00c	add	x0, x0, #0x968
000000000014f010	mov	w1, #0x0
000000000014f014	bl	__ZN8ccOutputlsEi
000000000014f018	ldrsb	w8, [sp, #0x97]
000000000014f01c	tbz	w8, #0x1f, 0x14f028
000000000014f020	ldr	x0, [sp, #0x80]
000000000014f024	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014f028	ldr	w8, [x19]
000000000014f02c	mov	w9, #0x4030
000000000014f030	and	w8, w8, w9
000000000014f034	cmp	w8, #0x4, lsl #12
000000000014f038	b.ne	0x14f168
000000000014f03c	ldr	w8, [x20, #0x18]
000000000014f040	cmp	w8, #0x1f3
000000000014f044	b.gt	0x14f168
000000000014f048	ldr	x8, [x20, #0x58]
000000000014f04c	add	x0, x8, #0x468
000000000014f050	add	x8, sp, #0x28
000000000014f054	mov	x1, x21
000000000014f058	bl	__ZNK5ccSetanERKS_
000000000014f05c	add	x1, x20, #0xf8
000000000014f060	add	x8, sp, #0x80
000000000014f064	add	x0, sp, #0x28
000000000014f068	bl	__ZNK5ccSetanERKS_
000000000014f06c	add	x0, sp, #0x28
000000000014f070	bl	__ZN5ccSetD1Ev
000000000014f074	ldr	w8, [sp, #0xd0]
000000000014f078	cmn	w8, #0x1
000000000014f07c	b.eq	0x14f160
000000000014f080	ldr	x0, [x20, #0x30]
000000000014f084	add	x8, sp, #0x28
000000000014f088	add	x1, sp, #0x80
000000000014f08c	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
000000000014f090	ldr	x0, [x20, #0x28]
000000000014f094	ldr	x8, [x0]
000000000014f098	ldr	x8, [x8, #0xb8]
000000000014f09c	add	x1, sp, #0x28
000000000014f0a0	mov	w2, #0x0
000000000014f0a4	blr	x8
000000000014f0a8	str	d0, [x20, #0x78]
000000000014f0ac	stur	wzr, [x29, #-0x6c]
000000000014f0b0	add	x1, sp, #0x80
000000000014f0b4	add	x2, sp, #0x80
000000000014f0b8	sub	x3, x29, #0x6c
000000000014f0bc	fmov	d0, #0.50000000
000000000014f0c0	mov	x0, x20
000000000014f0c4	mov	x4, #0x0
000000000014f0c8	bl	__ZNK3SDG10Red_PotentERK5ccSetS2_RidPNSt3__16vectorI13OverlapPacketNS4_9allocatorIS6_EEEE
000000000014f0cc	fmov	d8, d0
000000000014f0d0	ldr	w0, [sp, #0xd4]
000000000014f0d4	tbz	w0, #0x1f, 0x14f0e4
000000000014f0d8	add	x0, sp, #0x80
000000000014f0dc	bl	__ZNK5ccSet14CountTotalBitsEv
000000000014f0e0	str	w0, [sp, #0xd4]
000000000014f0e4	scvtf	d0, w0
000000000014f0e8	fdiv	d8, d8, d0
000000000014f0ec	fmov	d0, #10.00000000
000000000014f0f0	fcmp	d8, d0
000000000014f0f4	b.le	0x14f158
000000000014f0f8	ldr	w8, [x19]
000000000014f0fc	orr	w8, w8, #0x30
000000000014f100	str	w8, [x19]
000000000014f104	adrp	x8, 2214 ; 0x9f5000
000000000014f108	ldrh	w8, [x8, #0x4c4]
000000000014f10c	mov	w9, #0x401
000000000014f110	tst	w8, w9
000000000014f114	b.eq	0x14f158
000000000014f118	adrp	x1, 1996 ; 0x91b000
000000000014f11c	add	x1, x1, #0xb9 ; literal pool for: "Augmenting mode to redesign (simple + complex) rings due to high congestion at outset (congest density = %6.3lf)\n"
000000000014f120	add	x0, sp, #0x10
000000000014f124	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014f128	adrp	x0, 2214 ; 0x9f5000
000000000014f12c	add	x0, x0, #0x968
000000000014f130	add	x1, sp, #0x10
000000000014f134	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014f138	adrp	x0, 2214 ; 0x9f5000
000000000014f13c	add	x0, x0, #0x968
000000000014f140	fmov	d0, d8
000000000014f144	bl	__ZN8ccOutputlsEd
000000000014f148	ldrsb	w8, [sp, #0x27]
000000000014f14c	tbz	w8, #0x1f, 0x14f158
000000000014f150	ldr	x0, [sp, #0x10]
000000000014f154	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014f158	add	x0, sp, #0x28
000000000014f15c	bl	__ZN5ccSetD1Ev
000000000014f160	add	x0, sp, #0x80
000000000014f164	bl	__ZN5ccSetD1Ev
000000000014f168	ldr	x0, [x20, #0x28]
000000000014f16c	ldr	x8, [x0]
000000000014f170	ldr	x8, [x8, #0xb8]
000000000014f174	mov	x1, x23
000000000014f178	mov	w2, #0x0
000000000014f17c	blr	x8
000000000014f180	fmov	d8, d0
000000000014f184	add	x23, x20, #0x150
000000000014f188	add	x0, sp, #0x80
000000000014f18c	mov	x1, x23
000000000014f190	bl	__ZN5ccSetC1ERKS_
000000000014f194	add	x24, x20, #0x8e8
000000000014f198	adrp	x8, 2062 ; 0x95d000
000000000014f19c	ldr	d0, [x8, #0x280]
000000000014f1a0	mov	w28, #-0x1
000000000014f1a4	fmul	d8, d8, d0
000000000014f1a8	adrp	x27, 2202 ; 0x9e9000
000000000014f1ac	add	x27, x27, #0xb28
000000000014f1b0	ldr	x0, [x20, #0x88]
000000000014f1b4	ldr	w1, [x0, #0x10]
000000000014f1b8	cbz	w1, 0x14f1cc
000000000014f1bc	ldr	x8, [x0]
000000000014f1c0	ldr	x8, [x8, #0x20]
000000000014f1c4	blr	x8
000000000014f1c8	tbnz	w0, #0x0, 0x14f384
000000000014f1cc	str	w22, [x20, #0x888]
000000000014f1d0	cmn	w22, #0x1
000000000014f1d4	b.eq	0x14f200
000000000014f1d8	ldr	x0, [x20, #0x58]
000000000014f1dc	add	x8, sp, #0x28
000000000014f1e0	mov	x1, x22
000000000014f1e4	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
000000000014f1e8	add	x1, sp, #0x28
000000000014f1ec	mov	x0, x24
000000000014f1f0	bl	__ZN5ccSetaSERKS_
000000000014f1f4	add	x0, sp, #0x28
000000000014f1f8	bl	__ZN5ccSetD1Ev
000000000014f1fc	b	0x14f208
000000000014f200	mov	x0, x24
000000000014f204	bl	__ZN5ccSet5clearEv
000000000014f208	strb	wzr, [x20, #0x940]
000000000014f20c	str	w28, [x20, #0x944]
000000000014f210	mov	x0, x20
000000000014f214	bl	__ZN3SDG23AdjustRingBondsToRedrawEv
000000000014f218	mov	x0, x20
000000000014f21c	bl	__ZN3SDG13CleanFragmentEv
000000000014f220	ldrb	w8, [x19, #0x1]
000000000014f224	tbz	w8, #0x6, 0x14f384
000000000014f228	sub	x2, x29, #0x88
000000000014f22c	mov	x0, x20
000000000014f230	mov	x1, x21
000000000014f234	fmov	d0, d8
000000000014f238	mov	w3, #0x1
000000000014f23c	bl	__ZNK3SDG18CoordinatesEqualToERK5ccSetRKNSt3__16vectorI9ccPoint2DNS3_9allocatorIS5_EEEEdb
000000000014f240	cbz	w0, 0x14f384
000000000014f244	ldr	w25, [x20, #0x68]
000000000014f248	ldr	x1, [x20, #0x58]
000000000014f24c	ldr	x3, [x20, #0x778]
000000000014f250	mov	x0, x19
000000000014f254	mov	x2, x21
000000000014f258	bl	__ZN3SDG11AugmentModeERjRK10ccRingInfoPK5ccSetP11sdgChainMgr
000000000014f25c	adrp	x8, 2214 ; 0x9f5000
000000000014f260	ldrh	w8, [x8, #0x4c4]
000000000014f264	mov	w9, #0x401
000000000014f268	and	w8, w8, w9
000000000014f26c	cbz	w0, 0x14f360
000000000014f270	cbz	w8, 0x14f334
000000000014f274	adrp	x0, 2214 ; 0x9f5000
000000000014f278	add	x0, x0, #0x968
000000000014f27c	adrp	x1, 1996 ; 0x91b000
000000000014f280	add	x1, x1, #0x12b ; literal pool for: "\n\n\n---------\nAugmenting Mode  Old: "
000000000014f284	bl	__ZN8ccOutputlsEPKc
000000000014f288	mov	x26, x0
000000000014f28c	str	w25, [sp, #0x10]
000000000014f290	add	x8, sp, #0x28
000000000014f294	add	x1, sp, #0x10
000000000014f298	mov	x0, x27
000000000014f29c	mov	x2, #0x0
000000000014f2a0	bl	__ZNK2cs19csCodeNamesMapFlags12GetFlagsTextERKjPKc
000000000014f2a4	ldrsb	w8, [sp, #0x3f]
000000000014f2a8	ldr	x9, [sp, #0x28]
000000000014f2ac	cmp	w8, #0x0
000000000014f2b0	add	x8, sp, #0x28
000000000014f2b4	csel	x1, x9, x8, lt
000000000014f2b8	mov	x0, x26
000000000014f2bc	bl	__ZN8ccOutputlsEPKc
000000000014f2c0	adrp	x1, 1996 ; 0x91b000
000000000014f2c4	add	x1, x1, #0x14f ; literal pool for: "\n                 New: "
000000000014f2c8	bl	__ZN8ccOutputlsEPKc
000000000014f2cc	mov	x26, x0
000000000014f2d0	ldr	w8, [x19]
000000000014f2d4	stur	w8, [x29, #-0x6c]
000000000014f2d8	add	x8, sp, #0x10
000000000014f2dc	sub	x1, x29, #0x6c
000000000014f2e0	mov	x0, x27
000000000014f2e4	mov	x2, #0x0
000000000014f2e8	bl	__ZNK2cs19csCodeNamesMapFlags12GetFlagsTextERKjPKc
000000000014f2ec	ldrsb	w8, [sp, #0x27]
000000000014f2f0	ldr	x9, [sp, #0x10]
000000000014f2f4	cmp	w8, #0x0
; ... (truncated 147 instructions)
```

### `SDG::VerifyStereochemistry()`

- **符号原名**：`__ZN3SDG21VerifyStereochemistryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：378 行

```asm
00000000001f8db0	sub	sp, sp, #0x130
00000000001f8db4	stp	x28, x27, [sp, #0xd0]
00000000001f8db8	stp	x26, x25, [sp, #0xe0]
00000000001f8dbc	stp	x24, x23, [sp, #0xf0]
00000000001f8dc0	stp	x22, x21, [sp, #0x100]
00000000001f8dc4	stp	x20, x19, [sp, #0x110]
00000000001f8dc8	stp	x29, x30, [sp, #0x120]
00000000001f8dcc	add	x29, sp, #0x120
00000000001f8dd0	mov	x19, x0
00000000001f8dd4	adrp	x8, 1964 ; 0x9a4000
00000000001f8dd8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001f8ddc	ldr	x8, [x8]
00000000001f8de0	stur	x8, [x29, #-0x60]
00000000001f8de4	add	x20, x0, #0x150
00000000001f8de8	mov	x0, x20
00000000001f8dec	mov	w1, #-0x1
00000000001f8df0	bl	__ZNK5ccSet7NextMemEi
00000000001f8df4	cmn	w0, #0x1
00000000001f8df8	b.eq	0x1f8ed0
00000000001f8dfc	mov	x21, x0
00000000001f8e00	mov	w24, #0x38
00000000001f8e04	ldr	x0, [x19, #0x28]
00000000001f8e08	ldr	x8, [x0]
00000000001f8e0c	ldr	x8, [x8, #0x1a0]
00000000001f8e10	mov	x1, x21
00000000001f8e14	blr	x8
00000000001f8e18	mov	x22, x0
00000000001f8e1c	ldrb	w8, [x0, #0x29]
00000000001f8e20	tst	w8, #0x70
00000000001f8e24	b.ne	0x1f8e30
00000000001f8e28	ldr	w8, [x22, #0x20]
00000000001f8e2c	cbz	w8, 0x1f8ec8
00000000001f8e30	mov	w23, #0x1
00000000001f8e34	ldr	w8, [x22, #0x1c]
00000000001f8e38	cmp	w8, #0x2
00000000001f8e3c	b.ne	0x1f8ea0
00000000001f8e40	ldr	x0, [x19, #0x28]
00000000001f8e44	mov	w1, #0x20
00000000001f8e48	mov	w2, #0x10
00000000001f8e4c	mov	w3, #0x0
00000000001f8e50	mov	x4, #0x0
00000000001f8e54	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000001f8e58	ldrsw	x8, [x22, #0x14]
00000000001f8e5c	ldr	x9, [x0, #0x38]
00000000001f8e60	smull	x8, w8, w24
00000000001f8e64	ldr	w8, [x9, x8]
00000000001f8e68	cmp	w8, #0x1
00000000001f8e6c	b.gt	0x1f8f38
00000000001f8e70	ldr	x0, [x19, #0x28]
00000000001f8e74	mov	w1, #0x20
00000000001f8e78	mov	w2, #0x10
00000000001f8e7c	mov	w3, #0x0
00000000001f8e80	mov	x4, #0x0
00000000001f8e84	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000001f8e88	ldrsw	x8, [x22, #0x18]
00000000001f8e8c	ldr	x9, [x0, #0x38]
00000000001f8e90	smull	x8, w8, w24
00000000001f8e94	ldr	w8, [x9, x8]
00000000001f8e98	cmp	w8, #0x2
00000000001f8e9c	b.ge	0x1f8f38
00000000001f8ea0	mov	x0, x20
00000000001f8ea4	mov	x1, x21
00000000001f8ea8	bl	__ZNK5ccSet7NextMemEi
00000000001f8eac	mov	x21, x0
00000000001f8eb0	cmn	w0, #0x1
00000000001f8eb4	cset	w8, ne
00000000001f8eb8	eor	w9, w23, #0x1
00000000001f8ebc	and	w8, w8, w9
00000000001f8ec0	tbnz	w8, #0x0, 0x1f8e04
00000000001f8ec4	b	0x1f8ed4
00000000001f8ec8	mov	w23, #0x0
00000000001f8ecc	b	0x1f8e34
00000000001f8ed0	mov	w23, #0x0
00000000001f8ed4	add	x24, x19, #0xf8
00000000001f8ed8	mov	x0, x24
00000000001f8edc	mov	w1, #-0x1
00000000001f8ee0	bl	__ZNK5ccSet7NextMemEi
00000000001f8ee4	cmn	w0, #0x1
00000000001f8ee8	b.eq	0x1f8f30
00000000001f8eec	tbnz	w23, #0x0, 0x1f8f30
00000000001f8ef0	mov	x21, x0
00000000001f8ef4	ldr	x0, [x19, #0x28]
00000000001f8ef8	ldr	x8, [x0]
00000000001f8efc	ldr	x8, [x8, #0x190]
00000000001f8f00	mov	x1, x21
00000000001f8f04	blr	x8
00000000001f8f08	ldr	w8, [x0, #0x48]
00000000001f8f0c	ands	w22, w8, #0x3800
00000000001f8f10	cset	w23, ne
00000000001f8f14	mov	x0, x24
00000000001f8f18	mov	x1, x21
00000000001f8f1c	bl	__ZNK5ccSet7NextMemEi
00000000001f8f20	cmn	w0, #0x1
00000000001f8f24	b.eq	0x1f8f30
00000000001f8f28	mov	x21, x0
00000000001f8f2c	cbz	w22, 0x1f8ef4
00000000001f8f30	cbnz	w23, 0x1f8f54
00000000001f8f34	b	0x1f9318
00000000001f8f38	mov	x0, x20
00000000001f8f3c	mov	x1, x21
00000000001f8f40	bl	__ZNK5ccSet7NextMemEi
00000000001f8f44	add	x24, x19, #0xf8
00000000001f8f48	mov	x0, x24
00000000001f8f4c	mov	w1, #-0x1
00000000001f8f50	bl	__ZNK5ccSet7NextMemEi
00000000001f8f54	ldr	x0, [x19, #0x28]
00000000001f8f58	bl	__ZN10ccMolecule14OnChangeCoordsEv
00000000001f8f5c	ldr	x0, [x19, #0x28]
00000000001f8f60	mov	x1, #0x0
00000000001f8f64	bl	__ZNK10ccMolecule23GetAromaticityInfo_SafeEPP5ccErr
00000000001f8f68	cbz	x0, 0x1f9320
00000000001f8f6c	ldr	x0, [x19, #0x28]
00000000001f8f70	bl	__ZNK10ccMolecule18GetAromaticityInfoEv
00000000001f8f74	str	x0, [sp, #0x28]
00000000001f8f78	ldr	x0, [x19, #0x28]
00000000001f8f7c	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
00000000001f8f80	str	x0, [sp, #0x30]
00000000001f8f84	ldr	x0, [x19, #0x28]
00000000001f8f88	bl	__ZNK10ccMolecule9GetStereoEv
00000000001f8f8c	mov	x23, x0
00000000001f8f90	ldr	w8, [x19, #0x68]
00000000001f8f94	str	w8, [sp, #0x24]
00000000001f8f98	and	w8, w8, #0x3fffffff
00000000001f8f9c	and	w8, w8, #0xe0000001
00000000001f8fa0	str	w8, [sp, #0x20]
00000000001f8fa4	mov	x0, x24
00000000001f8fa8	mov	w1, #-0x1
00000000001f8fac	bl	__ZNK5ccSet7NextMemEi
00000000001f8fb0	cmn	w0, #0x1
00000000001f8fb4	b.eq	0x1f9150
00000000001f8fb8	sxtw	x28, w0
00000000001f8fbc	tbnz	w0, #0x1f, 0x1f8fdc
00000000001f8fc0	and	x8, x28, #0xffffffff
00000000001f8fc4	ldp	x9, x10, [x23, #0x8]
00000000001f8fc8	sub	x10, x10, x9
00000000001f8fcc	cmp	x8, x10, asr #2
00000000001f8fd0	b.hs	0x1f8fdc
00000000001f8fd4	ldr	w21, [x9, x8, lsl #2]
00000000001f8fd8	b	0x1f8fe0
00000000001f8fdc	mov	w21, #0x4
00000000001f8fe0	ldr	x8, [sp, #0x30]
00000000001f8fe4	ldr	x8, [x8, #0x330]
00000000001f8fe8	ldr	w22, [x8, w0, sxtw #2]
00000000001f8fec	ldr	x8, [x19, #0x3c8]
00000000001f8ff0	ldr	w27, [x8, x28, lsl #2]
00000000001f8ff4	ldr	x0, [x19, #0x28]
00000000001f8ff8	ldr	x8, [x0]
00000000001f8ffc	ldr	x8, [x8, #0x190]
00000000001f9000	mov	x1, x28
00000000001f9004	blr	x8
00000000001f9008	mov	x26, x0
00000000001f900c	sub	w8, w21, #0x3
00000000001f9010	sub	w9, w27, #0x1
00000000001f9014	sub	w10, w22, #0x1
00000000001f9018	cmp	w10, #0x2
00000000001f901c	ccmp	w9, #0x2, #0x2, lo
00000000001f9020	ccmp	w21, w27, #0x4, lo
00000000001f9024	mov	w9, #-0x2
00000000001f9028	ccmp	w8, w9, #0x2, ne
00000000001f902c	csel	w25, w22, w21, lo
00000000001f9030	cmp	w25, w27
00000000001f9034	b.ne	0x1f9058
00000000001f9038	ldr	w8, [sp, #0x24]
00000000001f903c	tbnz	w8, #0x1c, 0x1f9144
00000000001f9040	cmp	w27, #0x0
00000000001f9044	ccmp	w22, w27, #0x0, ne
00000000001f9048	b.ne	0x1f9144
00000000001f904c	ldr	w8, [x26, #0x48]
00000000001f9050	and	w8, w8, #0xffffc7ff
00000000001f9054	b	0x1f9140
00000000001f9058	mov	x0, x27
00000000001f905c	bl	__Z13ccStereoChars12ccStereoCode
00000000001f9060	mov	x21, x0
00000000001f9064	mov	x0, x25
00000000001f9068	bl	__Z13ccStereoChars12ccStereoCode
00000000001f906c	stp	x21, x0, [sp, #0x8]
00000000001f9070	add	x0, sp, #0x40
00000000001f9074	str	x28, [sp]
00000000001f9078	mov	w1, #0x80
00000000001f907c	adrp	x2, 1827 ; 0x91c000
00000000001f9080	add	x2, x2, #0xf23 ; literal pool for: "SDG corrupted stereo at atom %2d (old = %s; new = %s)"
00000000001f9084	bl	0x889940 ; symbol stub for: _snprintf
00000000001f9088	adrp	x8, 2044 ; 0x9f5000
00000000001f908c	add	x8, x8, #0x4c4
00000000001f9090	ldrh	w8, [x8]
00000000001f9094	tbz	w8, #0xa, 0x1f9108
00000000001f9098	add	x1, sp, #0x40
00000000001f909c	adrp	x0, 2044 ; 0x9f5000
00000000001f90a0	add	x0, x0, #0x968
00000000001f90a4	bl	__ZN8ccOutputlsEPKc
00000000001f90a8	ldr	w8, [x0, #0x74]
00000000001f90ac	cbnz	w8, 0x1f9108
00000000001f90b0	mov	x27, x0
00000000001f90b4	ldr	x8, [x27, #0x78]!
00000000001f90b8	ldur	x8, [x8, #-0x18]
00000000001f90bc	add	x0, x27, x8
00000000001f90c0	add	x8, sp, #0x38
00000000001f90c4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000001f90c8	add	x0, sp, #0x38
00000000001f90cc	adrp	x1, 1963 ; 0x9a4000
00000000001f90d0	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000001f90d4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000001f90d8	ldr	x8, [x0]
00000000001f90dc	ldr	x8, [x8, #0x38]
00000000001f90e0	mov	w1, #0xa
00000000001f90e4	blr	x8
00000000001f90e8	mov	x21, x0
00000000001f90ec	add	x0, sp, #0x38
00000000001f90f0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000001f90f4	mov	x0, x27
00000000001f90f8	mov	x1, x21
00000000001f90fc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000001f9100	mov	x0, x27
00000000001f9104	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000001f9108	sub	w8, w25, #0x1
00000000001f910c	cmp	w8, #0x1
00000000001f9110	b.hi	0x1f9124
00000000001f9114	ldr	x0, [x19, #0x28]
00000000001f9118	mov	x1, x28
00000000001f911c	bl	__Z17ccToggleTetStereoR10ccMoleculei
00000000001f9120	tbnz	w0, #0x0, 0x1f9144
00000000001f9124	ldr	w8, [sp, #0x20]
00000000001f9128	cbz	w8, 0x1f9320
00000000001f912c	ldr	x8, [x19, #0x3c8]
00000000001f9130	ldr	w8, [x8, x28, lsl #2]
00000000001f9134	ldr	w9, [x26, #0x48]
00000000001f9138	and	w9, w9, #0xffffc7ff
00000000001f913c	orr	w8, w9, w8, lsl #11
00000000001f9140	str	w8, [x26, #0x48]
00000000001f9144	mov	x0, x24
00000000001f9148	mov	x1, x28
00000000001f914c	b	0x1f8fac
00000000001f9150	mov	x0, x20
00000000001f9154	mov	w1, #-0x1
00000000001f9158	bl	__ZNK5ccSet7NextMemEi
00000000001f915c	cmn	w0, #0x1
00000000001f9160	b.eq	0x1f9318
00000000001f9164	mov	x24, x0
00000000001f9168	add	x22, x19, #0x3f8
00000000001f916c	mov	w25, #0x3000
00000000001f9170	ldr	x0, [sp, #0x28]
00000000001f9174	mov	x1, x24
00000000001f9178	bl	__ZNK17ccAromaticityInfo32IsBondAromaticOrGraphicallyDelocEi
00000000001f917c	tbnz	w0, #0x0, 0x1f9300
00000000001f9180	tbnz	w24, #0x1f, 0x1f91a0
00000000001f9184	mov	w8, w24
00000000001f9188	ldp	x9, x10, [x23, #0x198]
00000000001f918c	sub	x10, x10, x9
00000000001f9190	cmp	x8, x10, asr #2
00000000001f9194	b.hs	0x1f91a0
; ... (truncated 128 instructions)
```

### `SDG::AlignPrimaryRingBlock(int, ccSet const&)`

- **符号原名**：`__ZN3SDG21AlignPrimaryRingBlockEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：375 行

```asm
00000000004a9d24	stp	d15, d14, [sp, #-0x80]!
00000000004a9d28	stp	d13, d12, [sp, #0x10]
00000000004a9d2c	stp	d11, d10, [sp, #0x20]
00000000004a9d30	stp	d9, d8, [sp, #0x30]
00000000004a9d34	stp	x28, x27, [sp, #0x40]
00000000004a9d38	stp	x22, x21, [sp, #0x50]
00000000004a9d3c	stp	x20, x19, [sp, #0x60]
00000000004a9d40	stp	x29, x30, [sp, #0x70]
00000000004a9d44	add	x29, sp, #0x70
00000000004a9d48	sub	sp, sp, #0x220
00000000004a9d4c	cmn	w1, #0x1
00000000004a9d50	b.eq	0x4a9d64
00000000004a9d54	mov	x19, x0
00000000004a9d58	mov	w9, #0x11e0
00000000004a9d5c	ldrb	w9, [x0, x9]
00000000004a9d60	cbz	w9, 0x4a9d90
00000000004a9d64	mov	w0, #0x0
00000000004a9d68	add	sp, sp, #0x220
00000000004a9d6c	ldp	x29, x30, [sp, #0x70]
00000000004a9d70	ldp	x20, x19, [sp, #0x60]
00000000004a9d74	ldp	x22, x21, [sp, #0x50]
00000000004a9d78	ldp	x28, x27, [sp, #0x40]
00000000004a9d7c	ldp	d9, d8, [sp, #0x30]
00000000004a9d80	ldp	d11, d10, [sp, #0x20]
00000000004a9d84	ldp	d13, d12, [sp, #0x10]
00000000004a9d88	ldp	d15, d14, [sp], #0x80
00000000004a9d8c	ret
00000000004a9d90	mov	x8, x1
00000000004a9d94	ldr	w1, [x19, #0x11d0]
00000000004a9d98	cmn	w1, #0x1
00000000004a9d9c	b.eq	0x4a9f64
00000000004a9da0	ldr	w9, [x19, #0x11d4]
00000000004a9da4	cmn	w9, #0x1
00000000004a9da8	b.eq	0x4a9f64
00000000004a9dac	ldr	w9, [x19, #0x11d8]
00000000004a9db0	cmn	w9, #0x1
00000000004a9db4	b.ne	0x4a9dc4
00000000004a9db8	ldr	w9, [x19, #0x11dc]
00000000004a9dbc	cmn	w9, #0x1
00000000004a9dc0	b.eq	0x4a9f64
00000000004a9dc4	ldr	x0, [x19, #0x28]
00000000004a9dc8	ldr	x8, [x0]
00000000004a9dcc	ldr	x8, [x8, #0x198]
00000000004a9dd0	blr	x8
00000000004a9dd4	ldp	d10, d15, [x0, #0x18]
00000000004a9dd8	ldr	w1, [x19, #0x11d4]
00000000004a9ddc	ldr	x0, [x19, #0x28]
00000000004a9de0	ldr	x8, [x0]
00000000004a9de4	ldr	x8, [x8, #0x198]
00000000004a9de8	blr	x8
00000000004a9dec	ldp	d3, d4, [x0, #0x18]
00000000004a9df0	fadd	d0, d10, d3
00000000004a9df4	fadd	d1, d15, d4
00000000004a9df8	fmov	d2, #0.50000000
00000000004a9dfc	fmul	d9, d0, d2
00000000004a9e00	fmul	d8, d1, d2
00000000004a9e04	stp	d4, d3, [sp, #0x8]
00000000004a9e08	fsub	d0, d4, d15
00000000004a9e0c	str	d10, [sp, #0x28]
00000000004a9e10	fsub	d1, d3, d10
00000000004a9e14	bl	0x889424 ; symbol stub for: _atan2
00000000004a9e18	movi	d11, #0000000000000000
00000000004a9e1c	stp	d9, d8, [sp, #0x18]
00000000004a9e20	fsub	d13, d11, d9
00000000004a9e24	fsub	d14, d11, d8
00000000004a9e28	stp	d13, d14, [x29, #-0x80]
00000000004a9e2c	adrp	x8, 1199 ; 0x958000
00000000004a9e30	ldr	d1, [x8, #0x598]
00000000004a9e34	fsub	d0, d1, d0
00000000004a9e38	bl	0x889388 ; symbol stub for: ___sincos_stret
00000000004a9e3c	fneg	d2, d0
00000000004a9e40	mov	x8, #-0x8000000000000000
00000000004a9e44	fmov	d3, x8
00000000004a9e48	fmul	d3, d0, d3
00000000004a9e4c	fadd	d8, d1, d3
00000000004a9e50	fmadd	d9, d1, d11, d0
00000000004a9e54	stp	d8, d9, [x29, #-0xa0]
00000000004a9e58	fnmsub	d10, d1, d11, d0
00000000004a9e5c	fmul	d3, d0, d11
00000000004a9e60	fadd	d12, d1, d3
00000000004a9e64	stp	d10, d12, [x29, #-0x90]
00000000004a9e68	fmul	d2, d14, d2
00000000004a9e6c	fmadd	d11, d1, d13, d2
00000000004a9e70	fmul	d0, d0, d13
00000000004a9e74	fmadd	d13, d1, d14, d0
00000000004a9e78	ldr	w1, [x19, #0x11dc]
00000000004a9e7c	cmn	w1, #0x1
00000000004a9e80	b.eq	0x4a9ebc
00000000004a9e84	fmul	d0, d15, d10
00000000004a9e88	ldr	d1, [sp, #0x28]
00000000004a9e8c	fmadd	d0, d8, d1, d0
00000000004a9e90	fadd	d14, d11, d0
00000000004a9e94	ldr	x0, [x19, #0x28]
00000000004a9e98	ldr	x8, [x0]
00000000004a9e9c	ldr	x8, [x8, #0x198]
00000000004a9ea0	blr	x8
00000000004a9ea4	ldp	d0, d1, [x0, #0x18]
00000000004a9ea8	fmul	d1, d1, d10
00000000004a9eac	fmadd	d0, d8, d0, d1
00000000004a9eb0	fadd	d0, d11, d0
00000000004a9eb4	fcmp	d14, d0
00000000004a9eb8	b.gt	0x4a9f00
00000000004a9ebc	ldr	w1, [x19, #0x11d8]
00000000004a9ec0	cmn	w1, #0x1
00000000004a9ec4	b.eq	0x4a9f14
00000000004a9ec8	fmul	d0, d15, d10
00000000004a9ecc	ldr	d1, [sp, #0x28]
00000000004a9ed0	fmadd	d0, d8, d1, d0
00000000004a9ed4	fadd	d14, d11, d0
00000000004a9ed8	ldr	x0, [x19, #0x28]
00000000004a9edc	ldr	x8, [x0]
00000000004a9ee0	ldr	x8, [x8, #0x198]
00000000004a9ee4	blr	x8
00000000004a9ee8	ldp	d0, d1, [x0, #0x18]
00000000004a9eec	fmul	d1, d1, d10
00000000004a9ef0	fmadd	d0, d8, d0, d1
00000000004a9ef4	fadd	d0, d11, d0
00000000004a9ef8	fcmp	d14, d0
00000000004a9efc	b.pl	0x4a9f14
00000000004a9f00	fneg	d8, d8
00000000004a9f04	fneg	d10, d10
00000000004a9f08	stur	d8, [x29, #-0xa0]
00000000004a9f0c	stur	d10, [x29, #-0x90]
00000000004a9f10	fneg	d11, d11
00000000004a9f14	fmul	d0, d15, d12
00000000004a9f18	ldr	d1, [sp, #0x28]
00000000004a9f1c	fmadd	d0, d9, d1, d0
00000000004a9f20	fadd	d0, d13, d0
00000000004a9f24	ldp	d1, d2, [sp, #0x8]
00000000004a9f28	fmul	d1, d1, d12
00000000004a9f2c	fmadd	d1, d9, d2, d1
00000000004a9f30	fadd	d1, d13, d1
00000000004a9f34	fcmp	d0, d1
00000000004a9f38	b.pl	0x4a9f50
00000000004a9f3c	fneg	d9, d9
00000000004a9f40	fneg	d12, d12
00000000004a9f44	stur	d9, [x29, #-0x98]
00000000004a9f48	stur	d12, [x29, #-0x88]
00000000004a9f4c	fneg	d13, d13
00000000004a9f50	ldp	d0, d1, [sp, #0x18]
00000000004a9f54	fadd	d0, d0, d11
00000000004a9f58	fadd	d1, d1, d13
00000000004a9f5c	stp	d0, d1, [x29, #-0x80]
00000000004a9f60	b	0x4aa1a8
00000000004a9f64	ldr	x1, [x19, #0x28]
00000000004a9f68	ldr	w9, [x2, #0x50]
00000000004a9f6c	cmn	w9, #0x1
00000000004a9f70	csel	x3, xzr, x2, eq
00000000004a9f74	add	x20, sp, #0x30
00000000004a9f78	add	x0, sp, #0x30
00000000004a9f7c	mov	x2, x8
00000000004a9f80	mov	w4, #0x1
00000000004a9f84	bl	__ZN14OuterAtomsListC1ERK10ccMoleculeiPK5ccSetb
00000000004a9f88	add	x0, sp, #0x30
00000000004a9f8c	bl	__ZN14OuterAtomsList40GetAllOuterAtomsFromLongestChainsOfRingsEv
00000000004a9f90	ldp	x9, x8, [sp, #0x148]
00000000004a9f94	sub	x8, x8, x9
00000000004a9f98	lsr	x8, x8, #5
00000000004a9f9c	mov	w9, #0xaaab
00000000004a9fa0	movk	w9, #0xaaaa, lsl #16
00000000004a9fa4	mul	w8, w8, w9
00000000004a9fa8	cbz	w8, 0x4a9ffc
00000000004a9fac	add	x0, sp, #0x30
00000000004a9fb0	bl	__ZN14OuterAtomsList4SortEv
00000000004a9fb4	add	x0, sp, #0x30
00000000004a9fb8	bl	__ZN14OuterAtomsList16RemoveDuplicatesEv
00000000004a9fbc	ldp	x9, x8, [sp, #0x148]
00000000004a9fc0	sub	x8, x8, x9
00000000004a9fc4	lsr	x8, x8, #5
00000000004a9fc8	mov	w21, #0xaaab
00000000004a9fcc	movk	w21, #0xaaaa, lsl #16
00000000004a9fd0	mul	w8, w8, w21
00000000004a9fd4	cmp	w8, #0x2
00000000004a9fd8	b.lt	0x4aa0bc
00000000004a9fdc	ldr	w0, [sp, #0x144]
00000000004a9fe0	tbz	w0, #0x1f, 0x4a9ff4
00000000004a9fe4	add	x8, sp, #0x30
00000000004a9fe8	add	x0, x8, #0xc0
00000000004a9fec	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004a9ff0	str	w0, [sp, #0x144]
00000000004a9ff4	cmp	w0, #0x1
00000000004a9ff8	b.ne	0x4aa008
00000000004a9ffc	add	x0, sp, #0x30
00000000004aa000	bl	__ZN14OuterAtomsListD2Ev
00000000004aa004	b	0x4a9d64
00000000004aa008	ldp	x9, x8, [sp, #0x148]
00000000004aa00c	sub	x8, x8, x9
00000000004aa010	lsr	x8, x8, #5
00000000004aa014	mov	w9, #0xaaab
00000000004aa018	movk	w9, #0xaaaa, lsl #16
00000000004aa01c	mul	w8, w8, w9
00000000004aa020	cmp	w8, #0x2
00000000004aa024	b.lt	0x4aa0bc
00000000004aa028	ldrb	w8, [x19, #0x68]
00000000004aa02c	tbnz	w8, #0x0, 0x4aa058
00000000004aa030	add	x0, sp, #0x30
00000000004aa034	bl	__ZN14OuterAtomsList36DetermineExistingCoordinatesPriorityEv
00000000004aa038	ldp	x9, x8, [sp, #0x148]
00000000004aa03c	sub	x8, x8, x9
00000000004aa040	lsr	x8, x8, #5
00000000004aa044	mov	w9, #0xaaab
00000000004aa048	movk	w9, #0xaaaa, lsl #16
00000000004aa04c	mul	w8, w8, w9
00000000004aa050	cmp	w8, #0x2
00000000004aa054	b.lt	0x4aa0bc
00000000004aa058	ldr	w0, [sp, #0x144]
00000000004aa05c	tbz	w0, #0x1f, 0x4aa070
00000000004aa060	add	x8, sp, #0x30
00000000004aa064	add	x0, x8, #0xc0
00000000004aa068	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004aa06c	str	w0, [sp, #0x144]
00000000004aa070	cmp	w0, #0x2
00000000004aa074	b.ne	0x4aa084
00000000004aa078	add	x0, sp, #0x30
00000000004aa07c	bl	__ZN14OuterAtomsList33DetermineTwoRingFusionOrientationEv
00000000004aa080	b	0x4aa0bc
00000000004aa084	add	x0, sp, #0x30
00000000004aa088	mov	w1, #0x0
00000000004aa08c	bl	__ZN14OuterAtomsList28DetermineSharedAtomsPriorityEb
00000000004aa090	ldp	x9, x8, [sp, #0x148]
00000000004aa094	sub	x8, x8, x9
00000000004aa098	lsr	x8, x8, #5
00000000004aa09c	mov	w9, #0xaaab
00000000004aa0a0	movk	w9, #0xaaaa, lsl #16
00000000004aa0a4	mul	w8, w8, w9
00000000004aa0a8	cmp	w8, #0x2
00000000004aa0ac	b.lt	0x4aa0bc
00000000004aa0b0	add	x0, sp, #0x30
00000000004aa0b4	mov	w1, #0x1
00000000004aa0b8	bl	__ZN14OuterAtomsList28DetermineSharedAtomsPriorityEb
00000000004aa0bc	ldp	x8, x9, [sp, #0x148]
00000000004aa0c0	sub	x10, x9, x8
00000000004aa0c4	lsr	x10, x10, #5
00000000004aa0c8	mul	w10, w10, w21
00000000004aa0cc	cmp	w10, #0x2
00000000004aa0d0	b.lt	0x4aa130
00000000004aa0d4	add	x0, sp, #0x30
00000000004aa0d8	bl	__ZN14OuterAtomsList27DetermineHeteroAtomPriorityEv
00000000004aa0dc	ldp	x8, x9, [sp, #0x148]
00000000004aa0e0	sub	x10, x9, x8
00000000004aa0e4	lsr	x10, x10, #5
00000000004aa0e8	mov	w11, #0xaaab
00000000004aa0ec	movk	w11, #0xaaaa, lsl #16
00000000004aa0f0	mul	w10, w10, w11
00000000004aa0f4	cmp	w10, #0x2
00000000004aa0f8	b.lt	0x4aa130
00000000004aa0fc	add	x0, sp, #0x30
00000000004aa100	bl	__ZN14OuterAtomsList29DetermineHydrogenAtomPriorityEv
00000000004aa104	ldp	x8, x9, [sp, #0x148]
00000000004aa108	sub	x10, x9, x8
; ... (truncated 125 instructions)
```

### `SDG::Sp2StereoFix(int)`

- **符号原名**：`__ZN3SDG12Sp2StereoFixEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：374 行

```asm
00000000001f93d4	stp	x28, x27, [sp, #-0x50]!
00000000001f93d8	stp	x24, x23, [sp, #0x10]
00000000001f93dc	stp	x22, x21, [sp, #0x20]
00000000001f93e0	stp	x20, x19, [sp, #0x30]
00000000001f93e4	stp	x29, x30, [sp, #0x40]
00000000001f93e8	add	x29, sp, #0x40
00000000001f93ec	sub	sp, sp, #0x1e0
00000000001f93f0	adrp	x24, 2044 ; 0x9f5000
00000000001f93f4	add	x24, x24, #0x4c4
00000000001f93f8	ldrh	w8, [x24]
00000000001f93fc	tbnz	w8, #0x9, 0x1f98fc
00000000001f9400	mov	x23, x1
00000000001f9404	mov	x19, x0
00000000001f9408	sub	x0, x29, #0x98
00000000001f940c	mov	w1, #-0x1
00000000001f9410	bl	__ZN5ccSetC1Ei
00000000001f9414	cmn	w23, #0x1
00000000001f9418	b.eq	0x1f9484
00000000001f941c	ldr	x8, [x19, #0x30]
00000000001f9420	ldr	x0, [x8, #0x18]
00000000001f9424	ldr	x8, [x0]
00000000001f9428	ldr	x8, [x8, #0x1a8]
00000000001f942c	mov	x1, x23
00000000001f9430	blr	x8
00000000001f9434	ldp	w21, w22, [x0, #0x14]
00000000001f9438	ldr	x8, [x19, #0x38]
00000000001f943c	add	x0, x8, #0x38
00000000001f9440	mov	x1, x21
00000000001f9444	bl	__ZNK10ccSetArrayixEi
00000000001f9448	mov	x20, x0
00000000001f944c	ldr	x8, [x19, #0x38]
00000000001f9450	add	x0, x8, #0x38
00000000001f9454	mov	x1, x22
00000000001f9458	bl	__ZNK10ccSetArrayixEi
00000000001f945c	mov	x1, x0
00000000001f9460	sub	x8, x29, #0xf0
00000000001f9464	mov	x0, x20
00000000001f9468	bl	__ZNK5ccSetorERKS_
00000000001f946c	sub	x0, x29, #0x98
00000000001f9470	sub	x1, x29, #0xf0
00000000001f9474	bl	__ZN5ccSetaSERKS_
00000000001f9478	sub	x0, x29, #0xf0
00000000001f947c	bl	__ZN5ccSetD1Ev
00000000001f9480	b	0x1f950c
00000000001f9484	ldr	w21, [x19, #0xc0c]
00000000001f9488	ldr	x8, [x19, #0x38]
00000000001f948c	add	x0, x8, #0x70
00000000001f9490	mov	x1, x21
00000000001f9494	bl	__ZNK10ccSetArrayixEi
00000000001f9498	ldr	x8, [x19, #0x48]
00000000001f949c	add	x1, x8, #0x9c8
00000000001f94a0	sub	x8, x29, #0xf0
00000000001f94a4	bl	__ZNK5ccSetanERKS_
00000000001f94a8	sub	x0, x29, #0xf0
00000000001f94ac	mov	w1, #-0x1
00000000001f94b0	bl	__ZNK5ccSet7NextMemEi
00000000001f94b4	mov	x23, x0
00000000001f94b8	sub	x0, x29, #0xf0
00000000001f94bc	bl	__ZN5ccSetD1Ev
00000000001f94c0	cmn	w23, #0x1
00000000001f94c4	b.eq	0x1f98f4
00000000001f94c8	ldr	x8, [x19, #0x30]
00000000001f94cc	ldr	x0, [x8, #0x18]
00000000001f94d0	ldr	x8, [x0]
00000000001f94d4	ldr	x8, [x8, #0x1a8]
00000000001f94d8	mov	x1, x23
00000000001f94dc	blr	x8
00000000001f94e0	ldr	w22, [x0, #0x14]
00000000001f94e4	cmp	w22, w21
00000000001f94e8	b.ne	0x1f94f0
00000000001f94ec	ldr	w22, [x0, #0x18]
00000000001f94f0	ldr	x8, [x19, #0x38]
00000000001f94f4	add	x0, x8, #0x38
00000000001f94f8	mov	x1, x22
00000000001f94fc	bl	__ZNK10ccSetArrayixEi
00000000001f9500	mov	x1, x0
00000000001f9504	sub	x0, x29, #0x98
00000000001f9508	bl	__ZN5ccSetaSERKS_
00000000001f950c	add	x20, x19, #0xb58
00000000001f9510	sub	x1, x29, #0x98
00000000001f9514	mov	x0, x20
00000000001f9518	bl	__ZNK5ccSet8ContainsERKS_
00000000001f951c	cbz	w0, 0x1f98f4
00000000001f9520	ldr	x0, [x19, #0x28]
00000000001f9524	ldr	x8, [x0]
00000000001f9528	ldr	x8, [x8, #0x1a0]
00000000001f952c	mov	x1, x23
00000000001f9530	blr	x8
00000000001f9534	ldr	w8, [x0, #0x1c]
00000000001f9538	cmp	w8, #0x2
00000000001f953c	b.ne	0x1f98f4
00000000001f9540	ldr	x1, [x19, #0x28]
00000000001f9544	sub	x0, x29, #0xf0
00000000001f9548	mov	x2, x23
00000000001f954c	mov	x3, #0x0
00000000001f9550	bl	__ZN12ccStereo_sp2C1ERK10ccMoleculeiPK10ccRingInfo
00000000001f9554	ldursw	x23, [x29, #-0xd4]
00000000001f9558	ldur	w1, [x29, #-0xe8]
00000000001f955c	cmn	w1, #0x1
00000000001f9560	b.eq	0x1f9570
00000000001f9564	mov	x0, x20
00000000001f9568	bl	__ZNK5ccSet5IsMemEi
00000000001f956c	tbnz	w0, #0x0, 0x1f9588
00000000001f9570	ldur	w1, [x29, #-0xe4]
00000000001f9574	cmn	w1, #0x1
00000000001f9578	b.eq	0x1f98ec
00000000001f957c	mov	x0, x20
00000000001f9580	bl	__ZNK5ccSet5IsMemEi
00000000001f9584	tbz	w0, #0x0, 0x1f98ec
00000000001f9588	ldur	w1, [x29, #-0xe0]
00000000001f958c	cmn	w1, #0x1
00000000001f9590	b.eq	0x1f95a0
00000000001f9594	mov	x0, x20
00000000001f9598	bl	__ZNK5ccSet5IsMemEi
00000000001f959c	tbnz	w0, #0x0, 0x1f95b8
00000000001f95a0	ldur	w1, [x29, #-0xdc]
00000000001f95a4	cmn	w1, #0x1
00000000001f95a8	b.eq	0x1f98ec
00000000001f95ac	mov	x0, x20
00000000001f95b0	bl	__ZNK5ccSet5IsMemEi
00000000001f95b4	cbz	w0, 0x1f98ec
00000000001f95b8	ldr	x8, [x19, #0x3e0]
00000000001f95bc	ldr	w9, [x8, x23, lsl #2]
00000000001f95c0	ldur	w8, [x29, #-0xd0]
00000000001f95c4	cmp	w8, w9
00000000001f95c8	b.eq	0x1f98ec
00000000001f95cc	cmp	w8, #0x0
00000000001f95d0	b.le	0x1f98ec
00000000001f95d4	sub	w9, w9, #0x1
00000000001f95d8	cmp	w9, #0x2
00000000001f95dc	b.hs	0x1f96bc
00000000001f95e0	cmp	w8, #0x2
00000000001f95e4	b.hi	0x1f98ec
00000000001f95e8	ldrh	w8, [x24]
00000000001f95ec	mov	w9, #0x401
00000000001f95f0	tst	w8, w9
00000000001f95f4	b.eq	0x1f9624
00000000001f95f8	adrp	x0, 2044 ; 0x9f5000
00000000001f95fc	add	x0, x0, #0x968
00000000001f9600	adrp	x1, 1827 ; 0x91c000
00000000001f9604	add	x1, x1, #0xf8f ; literal pool for: "Sp2StereoFix: Toggling stereo of bond "
00000000001f9608	bl	__ZN8ccOutputlsEPKc
00000000001f960c	mov	x1, x23
00000000001f9610	bl	__ZN8ccOutputlsEi
00000000001f9614	ldr	w8, [x0, #0x74]
00000000001f9618	cbnz	w8, 0x1f9624
00000000001f961c	add	x0, x0, #0x78
00000000001f9620	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
00000000001f9624	add	x0, sp, #0xb0
00000000001f9628	mov	x1, x19
00000000001f962c	mov	x2, x23
00000000001f9630	bl	__ZN3SDG13sdg_ReflectorC1EPS_i
00000000001f9634	ldr	x23, [x19, #0x30]
00000000001f9638	add	x8, sp, #0x58
00000000001f963c	mov	x0, x22
00000000001f9640	bl	__Z9ccMakeSeti
00000000001f9644	add	x8, sp, #0xd8
00000000001f9648	add	x2, sp, #0x58
00000000001f964c	mov	x0, x23
00000000001f9650	mov	x1, x21
00000000001f9654	bl	__ZNK5ccAdj7Path_AAEiRK5ccSet
00000000001f9658	add	x0, sp, #0x58
00000000001f965c	bl	__ZN5ccSetD1Ev
00000000001f9660	ldr	x23, [x19, #0x30]
00000000001f9664	mov	x8, sp
00000000001f9668	mov	x0, x21
00000000001f966c	bl	__Z9ccMakeSeti
00000000001f9670	add	x8, sp, #0x58
00000000001f9674	mov	x2, sp
00000000001f9678	mov	x0, x23
00000000001f967c	mov	x1, x22
00000000001f9680	bl	__ZNK5ccAdj7Path_AAEiRK5ccSet
00000000001f9684	mov	x0, sp
00000000001f9688	bl	__ZN5ccSetD1Ev
00000000001f968c	add	x0, sp, #0xd8
00000000001f9690	mov	x1, x22
00000000001f9694	bl	__ZNK5ccSet5IsMemEi
00000000001f9698	cbz	w0, 0x1f9710
00000000001f969c	ldrh	w8, [x24]
00000000001f96a0	mov	w9, #0x401
00000000001f96a4	tst	w8, w9
00000000001f96a8	b.eq	0x1f98dc
00000000001f96ac	adrp	x0, 1827 ; 0x91c000
00000000001f96b0	add	x0, x0, #0xfb6 ; literal pool for: "Sp2StereoFix failed"
00000000001f96b4	bl	__Z7ccEventPKc
00000000001f96b8	b	0x1f98dc
00000000001f96bc	ldr	x0, [x19, #0x60]
00000000001f96c0	add	x8, sp, #0xd8
00000000001f96c4	bl	__ZNK32ccCommonStereoAnalysis_Interface17GetIncapableBondsEv
00000000001f96c8	add	x0, sp, #0xd8
00000000001f96cc	mov	x1, x23
00000000001f96d0	bl	__ZNK5ccSet5IsMemEi
00000000001f96d4	mov	x20, x0
00000000001f96d8	add	x0, sp, #0xd8
00000000001f96dc	bl	__ZN5ccSetD1Ev
00000000001f96e0	tbnz	w20, #0x0, 0x1f98ec
00000000001f96e4	ldrb	w8, [x19, #0x6b]
00000000001f96e8	tbnz	w8, #0x0, 0x1f98ec
00000000001f96ec	ldr	x0, [x19, #0x28]
00000000001f96f0	ldr	x8, [x0]
00000000001f96f4	ldr	x8, [x8, #0x1a0]
00000000001f96f8	mov	x1, x23
00000000001f96fc	blr	x8
00000000001f9700	mov	w1, #0x3
00000000001f9704	mov	w2, #-0x1
00000000001f9708	bl	__ZN6ccBond10SetGStereoE13ccGStereoCodei
00000000001f970c	b	0x1f98ec
00000000001f9710	add	x23, x19, #0x8e8
00000000001f9714	add	x0, sp, #0xd8
00000000001f9718	mov	x1, x23
00000000001f971c	bl	__ZNK5ccSet10IntersectsERKS_
00000000001f9720	cbz	w0, 0x1f9734
00000000001f9724	add	x0, sp, #0xd8
00000000001f9728	add	x1, sp, #0x58
00000000001f972c	bl	__ZN5ccSetaSERKS_
00000000001f9730	b	0x1f98b4
00000000001f9734	add	x0, sp, #0x58
00000000001f9738	mov	x1, x23
00000000001f973c	bl	__ZNK5ccSet10IntersectsERKS_
00000000001f9740	tbnz	w0, #0x0, 0x1f98b4
00000000001f9744	ldr	w1, [x19, #0x944]
00000000001f9748	cmn	w1, #0x1
00000000001f974c	b.eq	0x1f9884
00000000001f9750	ldr	x0, [x19, #0x778]
00000000001f9754	tbnz	w21, #0x1f, 0x1f9774
00000000001f9758	mov	w8, w21
00000000001f975c	ldp	x9, x10, [x0, #0x120]
00000000001f9760	sub	x10, x10, x9
00000000001f9764	cmp	x8, x10, asr #2
00000000001f9768	b.hs	0x1f9774
00000000001f976c	ldr	w8, [x9, x8, lsl #2]
00000000001f9770	b	0x1f9778
00000000001f9774	mov	w8, #-0x1
00000000001f9778	cmp	w8, w1
00000000001f977c	b.ne	0x1f97ac
00000000001f9780	tbnz	w22, #0x1f, 0x1f97a0
00000000001f9784	mov	w8, w22
00000000001f9788	ldp	x9, x10, [x0, #0x120]
00000000001f978c	sub	x10, x10, x9
00000000001f9790	cmp	x8, x10, asr #2
00000000001f9794	b.hs	0x1f97a0
00000000001f9798	ldr	w8, [x9, x8, lsl #2]
00000000001f979c	b	0x1f97a4
00000000001f97a0	mov	w8, #-0x1
00000000001f97a4	cmp	w8, w1
00000000001f97a8	b.eq	0x1f9884
00000000001f97ac	bl	__ZN11sdgChainMgr11ChainLengthEi
00000000001f97b0	cmp	w0, #0x4
00000000001f97b4	b.lt	0x1f9810
00000000001f97b8	ldr	w8, [x19, #0x944]
; ... (truncated 124 instructions)
```

### `SDG::IsLargestRingInBridgedSystem(int)`

- **符号原名**：`__ZN3SDG28IsLargestRingInBridgedSystemEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：359 行

```asm
00000000005467bc	stp	x28, x27, [sp, #-0x60]!
00000000005467c0	stp	x26, x25, [sp, #0x10]
00000000005467c4	stp	x24, x23, [sp, #0x20]
00000000005467c8	stp	x22, x21, [sp, #0x30]
00000000005467cc	stp	x20, x19, [sp, #0x40]
00000000005467d0	stp	x29, x30, [sp, #0x50]
00000000005467d4	add	x29, sp, #0x50
00000000005467d8	sub	sp, sp, #0x220
00000000005467dc	mov	x21, x1
00000000005467e0	mov	x19, x0
00000000005467e4	ldr	x8, [x0, #0x58]
00000000005467e8	ldr	x8, [x8, #0x420]
00000000005467ec	ldr	x22, [x8, w1, sxtw #3]
00000000005467f0	ldr	w20, [x22, #0x54]
00000000005467f4	tbz	w20, #0x1f, 0x546808
00000000005467f8	mov	x0, x22
00000000005467fc	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000546800	mov	x20, x0
0000000000546804	str	w0, [x22, #0x54]
0000000000546808	mov	w25, #0x869f
000000000054680c	movk	w25, #0x1, lsl #16
0000000000546810	mov	w8, #0x11e0
0000000000546814	add	x26, x19, x8
0000000000546818	ldrb	w8, [x26]
000000000054681c	mov	w9, #0x8
0000000000546820	cmp	w8, #0x0
0000000000546824	csel	w8, w9, w25, eq
0000000000546828	cmp	w20, #0x9
000000000054682c	ccmp	w20, w8, #0x8, le
0000000000546830	b.ge	0x546c94
0000000000546834	and	w8, w20, #0xfffffffe
0000000000546838	cmp	w8, #0xa
000000000054683c	b.ne	0x546854
0000000000546840	ldr	x8, [x19, #0x58]
0000000000546844	add	x0, x8, #0x5f8
0000000000546848	mov	x1, x21
000000000054684c	bl	__ZNK5ccSet5IsMemEi
0000000000546850	cbz	w0, 0x546c98
0000000000546854	ldr	x8, [x19, #0x58]
0000000000546858	ldr	w9, [x8, #0x260]
000000000054685c	cmn	w9, #0x1
0000000000546860	b.eq	0x546c84
0000000000546864	sxtw	x27, w21
0000000000546868	add	x0, x8, #0x210
000000000054686c	ldr	x8, [x8, #0x420]
0000000000546870	ldr	x1, [x8, x27, lsl #3]
0000000000546874	sub	x8, x29, #0xb0
0000000000546878	bl	__ZNK5ccSetanERKS_
000000000054687c	ldur	w8, [x29, #-0x60]
0000000000546880	cmn	w8, #0x1
0000000000546884	b.eq	0x546c8c
0000000000546888	ldrb	w8, [x26]
000000000054688c	mov	w9, #0x9
0000000000546890	cmp	w8, #0x0
0000000000546894	csel	w9, w9, w25, eq
0000000000546898	cmp	w20, w9
000000000054689c	b.lt	0x5468bc
00000000005468a0	ldur	w0, [x29, #-0x5c]
00000000005468a4	tbz	w0, #0x1f, 0x5468b4
00000000005468a8	sub	x0, x29, #0xb0
00000000005468ac	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005468b0	stur	w0, [x29, #-0x5c]
00000000005468b4	tbz	w0, #0x0, 0x5468ec
00000000005468b8	ldrb	w8, [x26]
00000000005468bc	mov	w9, #0x8
00000000005468c0	cmp	w8, #0x0
00000000005468c4	csel	w8, w9, w25, eq
00000000005468c8	cmp	w20, w8
00000000005468cc	b.gt	0x546c8c
00000000005468d0	ldur	w0, [x29, #-0x5c]
00000000005468d4	tbz	w0, #0x1f, 0x5468e4
00000000005468d8	sub	x0, x29, #0xb0
00000000005468dc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005468e0	stur	w0, [x29, #-0x5c]
00000000005468e4	cmp	w0, #0x2
00000000005468e8	b.ne	0x546c8c
00000000005468ec	ldr	x8, [x19, #0x58]
00000000005468f0	add	x0, x8, #0x1b8
00000000005468f4	mov	w1, #-0x1
00000000005468f8	bl	__ZNK5ccSet7NextMemEi
00000000005468fc	mov	x22, x0
0000000000546900	mov	w28, #0x8
0000000000546904	cmn	w22, #0x1
0000000000546908	b.eq	0x546ba0
000000000054690c	ldr	x0, [x19, #0x28]
0000000000546910	ldr	x8, [x0]
0000000000546914	ldr	x8, [x8, #0x1a0]
0000000000546918	mov	x1, x22
000000000054691c	blr	x8
0000000000546920	ldr	w24, [x0, #0x14]
0000000000546924	ldr	x0, [x19, #0x28]
0000000000546928	ldr	x8, [x0]
000000000054692c	ldr	x8, [x8, #0x1a0]
0000000000546930	mov	x1, x22
0000000000546934	blr	x8
0000000000546938	ldr	w23, [x0, #0x18]
000000000054693c	ldr	x8, [x19, #0x58]
0000000000546940	ldr	x8, [x8, #0x420]
0000000000546944	ldr	x0, [x8, x27, lsl #3]
0000000000546948	mov	x1, x24
000000000054694c	bl	__ZNK5ccSet5IsMemEi
0000000000546950	cbz	w0, 0x546b88
0000000000546954	ldr	x8, [x19, #0x58]
0000000000546958	ldr	x8, [x8, #0x420]
000000000054695c	ldr	x0, [x8, x27, lsl #3]
0000000000546960	mov	x1, x23
0000000000546964	bl	__ZNK5ccSet5IsMemEi
0000000000546968	cbz	w0, 0x546b88
000000000054696c	ldr	x8, [x19, #0x58]
0000000000546970	ldr	x8, [x8, #0x420]
0000000000546974	ldr	x8, [x8, x27, lsl #3]
0000000000546978	add	x0, x8, #0x58
000000000054697c	mov	x1, x22
0000000000546980	bl	__ZNK5ccSet5IsMemEi
0000000000546984	tbz	w0, #0x0, 0x546c8c
0000000000546988	ldrb	w8, [x26]
000000000054698c	cmp	w8, #0x0
0000000000546990	csel	w8, w28, w25, eq
0000000000546994	cmp	w20, w8
0000000000546998	b.gt	0x546a88
000000000054699c	sub	x0, x29, #0xb0
00000000005469a0	mov	x1, x24
00000000005469a4	bl	__ZNK5ccSet5IsMemEi
00000000005469a8	cbz	w0, 0x546a88
00000000005469ac	ldr	x0, [x19, #0x30]
00000000005469b0	add	x8, sp, #0x110
00000000005469b4	mov	x1, x24
00000000005469b8	bl	__ZNK5ccAdj8Alpha_ABEi
00000000005469bc	ldr	x8, [x19, #0x58]
00000000005469c0	add	x1, x8, #0x1b8
00000000005469c4	add	x8, sp, #0x168
00000000005469c8	add	x0, sp, #0x110
00000000005469cc	bl	__ZNK5ccSetanERKS_
00000000005469d0	ldr	w0, [sp, #0x1bc]
00000000005469d4	tbz	w0, #0x1f, 0x5469e4
00000000005469d8	add	x0, sp, #0x168
00000000005469dc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005469e0	str	w0, [sp, #0x1bc]
00000000005469e4	cmp	w0, #0x2
00000000005469e8	b.lt	0x546a78
00000000005469ec	ldr	x0, [x19, #0x30]
00000000005469f0	add	x8, sp, #0x8
00000000005469f4	mov	x1, x24
00000000005469f8	bl	__ZNK5ccAdj8Alpha_ABEi
00000000005469fc	ldr	x8, [x19, #0x58]
0000000000546a00	add	x1, x8, #0x1b8
0000000000546a04	add	x8, sp, #0x60
0000000000546a08	add	x0, sp, #0x8
0000000000546a0c	bl	__ZNK5ccSetanERKS_
0000000000546a10	ldr	x8, [x19, #0x58]
0000000000546a14	ldr	x8, [x8, #0x420]
0000000000546a18	ldr	x8, [x8, x27, lsl #3]
0000000000546a1c	add	x1, x8, #0x58
0000000000546a20	add	x8, sp, #0xb8
0000000000546a24	add	x0, sp, #0x60
0000000000546a28	bl	__ZNK5ccSetanERKS_
0000000000546a2c	ldr	w24, [sp, #0x10c]
0000000000546a30	tbz	w24, #0x1f, 0x546a44
0000000000546a34	add	x0, sp, #0xb8
0000000000546a38	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000546a3c	mov	x24, x0
0000000000546a40	str	w0, [sp, #0x10c]
0000000000546a44	add	x0, sp, #0xb8
0000000000546a48	bl	__ZN5ccSetD1Ev
0000000000546a4c	add	x0, sp, #0x60
0000000000546a50	bl	__ZN5ccSetD1Ev
0000000000546a54	add	x0, sp, #0x8
0000000000546a58	bl	__ZN5ccSetD1Ev
0000000000546a5c	add	x0, sp, #0x168
0000000000546a60	bl	__ZN5ccSetD1Ev
0000000000546a64	add	x0, sp, #0x110
0000000000546a68	bl	__ZN5ccSetD1Ev
0000000000546a6c	cmp	w24, #0x2
0000000000546a70	b.ge	0x546a88
0000000000546a74	b	0x546c8c
0000000000546a78	add	x0, sp, #0x168
0000000000546a7c	bl	__ZN5ccSetD1Ev
0000000000546a80	add	x0, sp, #0x110
0000000000546a84	bl	__ZN5ccSetD1Ev
0000000000546a88	ldrb	w8, [x26]
0000000000546a8c	cmp	w8, #0x0
0000000000546a90	csel	w8, w28, w25, eq
0000000000546a94	cmp	w20, w8
0000000000546a98	b.gt	0x546b88
0000000000546a9c	sub	x0, x29, #0xb0
0000000000546aa0	mov	x1, x23
0000000000546aa4	bl	__ZNK5ccSet5IsMemEi
0000000000546aa8	cbz	w0, 0x546b88
0000000000546aac	ldr	x0, [x19, #0x30]
0000000000546ab0	add	x8, sp, #0x110
0000000000546ab4	mov	x1, x23
0000000000546ab8	bl	__ZNK5ccAdj8Alpha_ABEi
0000000000546abc	ldr	x8, [x19, #0x58]
0000000000546ac0	add	x1, x8, #0x1b8
0000000000546ac4	add	x8, sp, #0x168
0000000000546ac8	add	x0, sp, #0x110
0000000000546acc	bl	__ZNK5ccSetanERKS_
0000000000546ad0	ldr	w0, [sp, #0x1bc]
0000000000546ad4	tbz	w0, #0x1f, 0x546ae4
0000000000546ad8	add	x0, sp, #0x168
0000000000546adc	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000546ae0	str	w0, [sp, #0x1bc]
0000000000546ae4	cmp	w0, #0x2
0000000000546ae8	b.lt	0x546b78
0000000000546aec	ldr	x0, [x19, #0x30]
0000000000546af0	add	x8, sp, #0x8
0000000000546af4	mov	x1, x23
0000000000546af8	bl	__ZNK5ccAdj8Alpha_ABEi
0000000000546afc	ldr	x8, [x19, #0x58]
0000000000546b00	add	x1, x8, #0x1b8
0000000000546b04	add	x8, sp, #0x60
0000000000546b08	add	x0, sp, #0x8
0000000000546b0c	bl	__ZNK5ccSetanERKS_
0000000000546b10	ldr	x8, [x19, #0x58]
0000000000546b14	ldr	x8, [x8, #0x420]
0000000000546b18	ldr	x8, [x8, x27, lsl #3]
0000000000546b1c	add	x1, x8, #0x58
0000000000546b20	add	x8, sp, #0xb8
0000000000546b24	add	x0, sp, #0x60
0000000000546b28	bl	__ZNK5ccSetanERKS_
0000000000546b2c	ldr	w23, [sp, #0x10c]
0000000000546b30	tbz	w23, #0x1f, 0x546b44
0000000000546b34	add	x0, sp, #0xb8
0000000000546b38	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000546b3c	mov	x23, x0
0000000000546b40	str	w0, [sp, #0x10c]
0000000000546b44	add	x0, sp, #0xb8
0000000000546b48	bl	__ZN5ccSetD1Ev
0000000000546b4c	add	x0, sp, #0x60
0000000000546b50	bl	__ZN5ccSetD1Ev
0000000000546b54	add	x0, sp, #0x8
0000000000546b58	bl	__ZN5ccSetD1Ev
0000000000546b5c	add	x0, sp, #0x168
0000000000546b60	bl	__ZN5ccSetD1Ev
0000000000546b64	add	x0, sp, #0x110
0000000000546b68	bl	__ZN5ccSetD1Ev
0000000000546b6c	cmp	w23, #0x2
0000000000546b70	b.ge	0x546b88
0000000000546b74	b	0x546c8c
0000000000546b78	add	x0, sp, #0x168
0000000000546b7c	bl	__ZN5ccSetD1Ev
0000000000546b80	add	x0, sp, #0x110
0000000000546b84	bl	__ZN5ccSetD1Ev
0000000000546b88	ldr	x8, [x19, #0x58]
0000000000546b8c	add	x0, x8, #0x1b8
0000000000546b90	mov	x1, x22
0000000000546b94	bl	__ZNK5ccSet7NextMemEi
0000000000546b98	mov	x22, x0
0000000000546b9c	b	0x546904
0000000000546ba0	add	w8, w21, #0x1
; ... (truncated 109 instructions)
```

### `SDG::GetCFSAdjustmentForAtom(int, double, double&, double&)`

- **符号原名**：`__ZN3SDG23GetCFSAdjustmentForAtomEidRdS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：352 行

```asm
00000000002f42ec	sub	sp, sp, #0x130
00000000002f42f0	stp	d9, d8, [sp, #0xc0]
00000000002f42f4	stp	x28, x27, [sp, #0xd0]
00000000002f42f8	stp	x26, x25, [sp, #0xe0]
00000000002f42fc	stp	x24, x23, [sp, #0xf0]
00000000002f4300	stp	x22, x21, [sp, #0x100]
00000000002f4304	stp	x20, x19, [sp, #0x110]
00000000002f4308	stp	x29, x30, [sp, #0x120]
00000000002f430c	add	x29, sp, #0x120
00000000002f4310	str	xzr, [x2]
00000000002f4314	str	xzr, [x3]
00000000002f4318	fabs	d8, d0
00000000002f431c	adrp	x8, 1636 ; 0x958000
00000000002f4320	ldr	d0, [x8, #0x3d0]
00000000002f4324	fcmp	d8, d0
00000000002f4328	b.le	0x2f47cc
00000000002f432c	mov	x21, x1
00000000002f4330	mov	x22, x0
00000000002f4334	ldr	x8, [x0, #0x30]
00000000002f4338	ldr	x8, [x8, #0x38]
00000000002f433c	mov	w9, #0x38
00000000002f4340	smull	x9, w1, w9
00000000002f4344	ldr	w8, [x8, x9]
00000000002f4348	cmp	w8, #0x4
00000000002f434c	b.ne	0x2f47cc
00000000002f4350	mov	x19, x3
00000000002f4354	mov	x20, x2
00000000002f4358	ldr	x8, [x22, #0x58]
00000000002f435c	add	x0, x8, #0x468
00000000002f4360	mov	x1, x21
00000000002f4364	bl	__ZNK5ccSet5IsMemEi
00000000002f4368	cbz	w0, 0x2f47cc
00000000002f436c	mov	x0, x22
00000000002f4370	mov	x1, x21
00000000002f4374	mov	x2, #0x0
00000000002f4378	mov	x3, #0x0
00000000002f437c	bl	__ZN3SDG39RingAtomHasOneBigAndOneSmallSubstituentEiPiS0_
00000000002f4380	tbnz	w0, #0x0, 0x2f47cc
00000000002f4384	ldr	x0, [x22, #0x30]
00000000002f4388	add	x8, sp, #0x60
00000000002f438c	mov	x1, x21
00000000002f4390	bl	__ZNK5ccAdj8Alpha_ABEi
00000000002f4394	ldr	x8, [x22, #0x58]
00000000002f4398	add	x1, x8, #0x4c0
00000000002f439c	add	x0, sp, #0x60
00000000002f43a0	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000002f43a4	mov	x23, x0
00000000002f43a8	add	x0, sp, #0x60
00000000002f43ac	bl	__ZN5ccSetD1Ev
00000000002f43b0	cmp	w23, #0x2
00000000002f43b4	b.ne	0x2f47cc
00000000002f43b8	sxtw	x8, w21
00000000002f43bc	adrp	x9, 1640 ; 0x95c000
00000000002f43c0	ldr	d0, [x9, #0x810]
00000000002f43c4	fadd	d0, d8, d0
00000000002f43c8	fmov	d1, #0.50000000
00000000002f43cc	fmul	d0, d0, d1
00000000002f43d0	str	d0, [x20]
00000000002f43d4	str	d0, [x19]
00000000002f43d8	ldr	x9, [x22, #0x30]
00000000002f43dc	ldr	x9, [x9, #0x38]
00000000002f43e0	mov	w10, #0x38
00000000002f43e4	smull	x8, w8, w10
00000000002f43e8	ldr	w8, [x9, x8]
00000000002f43ec	cmp	w8, #0x4
00000000002f43f0	b.ne	0x2f47cc
00000000002f43f4	ldr	d0, [x20]
00000000002f43f8	adrp	x8, 1645 ; 0x961000
00000000002f43fc	ldr	d1, [x8, #0xdb8]
00000000002f4400	fcmp	d0, d1
00000000002f4404	b.le	0x2f47cc
00000000002f4408	ldr	x0, [x22, #0x58]
00000000002f440c	mov	x1, x21
00000000002f4410	bl	__ZNK5ccSet5IsMemEi
00000000002f4414	tbnz	w0, #0x0, 0x2f47cc
00000000002f4418	ldr	x8, [x22, #0x58]
00000000002f441c	add	x0, x8, #0x548
00000000002f4420	mov	w1, #-0x1
00000000002f4424	bl	__ZNK5ccSet7NextMemEi
00000000002f4428	cmn	w0, #0x1
00000000002f442c	b.eq	0x2f46e8
00000000002f4430	mov	x24, x0
00000000002f4434	add	x23, x22, #0x300
00000000002f4438	mov	w27, #0x38
00000000002f443c	ldr	x8, [x22, #0x58]
00000000002f4440	ldr	x8, [x8, #0x420]
00000000002f4444	ldr	x25, [x8, w24, sxtw #3]
00000000002f4448	ldr	w0, [x25, #0x54]
00000000002f444c	tbz	w0, #0x1f, 0x2f445c
00000000002f4450	mov	x0, x25
00000000002f4454	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002f4458	str	w0, [x25, #0x54]
00000000002f445c	cmp	w0, #0x3
00000000002f4460	b.ne	0x2f46e8
00000000002f4464	sxtw	x24, w24
00000000002f4468	ldr	x8, [x22, #0x58]
00000000002f446c	ldr	x8, [x8, #0x420]
00000000002f4470	ldr	x0, [x8, x24, lsl #3]
00000000002f4474	mov	x1, x21
00000000002f4478	bl	__ZNK5ccSet5IsMemEi
00000000002f447c	cbz	w0, 0x2f46cc
00000000002f4480	ldr	x0, [x22, #0x30]
00000000002f4484	add	x8, sp, #0x8
00000000002f4488	mov	x1, x21
00000000002f448c	bl	__ZNK5ccAdj8Alpha_AAEi
00000000002f4490	ldr	x8, [x22, #0x58]
00000000002f4494	ldr	x8, [x8, #0x420]
00000000002f4498	ldr	x1, [x8, x24, lsl #3]
00000000002f449c	add	x8, sp, #0x60
00000000002f44a0	add	x0, sp, #0x8
00000000002f44a4	bl	__ZNK5ccSetmiERKS_
00000000002f44a8	add	x0, sp, #0x8
00000000002f44ac	bl	__ZN5ccSetD1Ev
00000000002f44b0	ldr	w0, [sp, #0xb4]
00000000002f44b4	tbz	w0, #0x1f, 0x2f44c4
00000000002f44b8	add	x0, sp, #0x60
00000000002f44bc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002f44c0	str	w0, [sp, #0xb4]
00000000002f44c4	cmp	w0, #0x2
00000000002f44c8	b.ne	0x2f46c4
00000000002f44cc	ldr	w8, [x22, #0x944]
00000000002f44d0	cmn	w8, #0x1
00000000002f44d4	b.eq	0x2f4534
00000000002f44d8	tbnz	w8, #0x1f, 0x2f4520
00000000002f44dc	ldr	x9, [x22, #0x778]
00000000002f44e0	ldp	x9, x10, [x9, #0x58]
00000000002f44e4	sub	x10, x10, x9
00000000002f44e8	asr	x10, x10, #3
00000000002f44ec	mov	x11, #0x7bdf
00000000002f44f0	movk	x11, #0xbdef, lsl #16
00000000002f44f4	movk	x11, #0xdef7, lsl #32
00000000002f44f8	movk	x11, #0xef7b, lsl #48
00000000002f44fc	mul	x10, x10, x11
00000000002f4500	mov	w11, #0xf8
00000000002f4504	madd	x9, x8, x11, x9
00000000002f4508	add	x9, x9, #0x58
00000000002f450c	cmp	x10, x8
00000000002f4510	adrp	x8, 1793 ; 0x9f5000
00000000002f4514	add	x8, x8, #0xca0
00000000002f4518	csel	x0, x9, x8, hi
00000000002f451c	b	0x2f4528
00000000002f4520	adrp	x0, 1793 ; 0x9f5000
00000000002f4524	add	x0, x0, #0xca0
00000000002f4528	add	x1, sp, #0x60
00000000002f452c	bl	__ZNK5ccSet10IntersectsERKS_
00000000002f4530	tbnz	w0, #0x0, 0x2f4544
00000000002f4534	ldr	x0, [x22, #0x778]
00000000002f4538	add	x1, sp, #0x60
00000000002f453c	bl	__ZNK5ccSet8ContainsERKS_
00000000002f4540	cbz	w0, 0x2f46c4
00000000002f4544	add	x0, sp, #0x60
00000000002f4548	mov	w1, #-0x1
00000000002f454c	bl	__ZNK5ccSet7NextMemEi
00000000002f4550	mov	x26, x0
00000000002f4554	add	x0, sp, #0x60
00000000002f4558	mov	x1, x26
00000000002f455c	bl	__ZNK5ccSet7NextMemEi
00000000002f4560	mov	x25, x0
00000000002f4564	ldr	w8, [x22, #0x944]
00000000002f4568	cmn	w8, #0x1
00000000002f456c	b.eq	0x2f45d8
00000000002f4570	tbnz	w8, #0x1f, 0x2f45b8
00000000002f4574	ldr	x9, [x22, #0x778]
00000000002f4578	ldp	x9, x10, [x9, #0x58]
00000000002f457c	sub	x10, x10, x9
00000000002f4580	asr	x10, x10, #3
00000000002f4584	mov	x11, #0x7bdf
00000000002f4588	movk	x11, #0xbdef, lsl #16
00000000002f458c	movk	x11, #0xdef7, lsl #32
00000000002f4590	movk	x11, #0xef7b, lsl #48
00000000002f4594	mul	x10, x10, x11
00000000002f4598	mov	w11, #0xf8
00000000002f459c	madd	x9, x8, x11, x9
00000000002f45a0	add	x9, x9, #0x58
00000000002f45a4	cmp	x10, x8
00000000002f45a8	adrp	x8, 1793 ; 0x9f5000
00000000002f45ac	add	x8, x8, #0xca0
00000000002f45b0	csel	x0, x9, x8, hi
00000000002f45b4	b	0x2f45c0
00000000002f45b8	adrp	x0, 1793 ; 0x9f5000
00000000002f45bc	add	x0, x0, #0xca0
00000000002f45c0	mov	x1, x25
00000000002f45c4	bl	__ZNK5ccSet5IsMemEi
00000000002f45c8	cmp	w0, #0x0
00000000002f45cc	csel	w8, w25, w26, ne
00000000002f45d0	csel	w25, w26, w25, ne
00000000002f45d4	mov	x26, x8
00000000002f45d8	ldr	x8, [x22, #0x30]
00000000002f45dc	ldr	x8, [x8, #0x38]
00000000002f45e0	smull	x9, w25, w27
00000000002f45e4	ldr	w8, [x8, x9]
00000000002f45e8	cmp	w8, #0x1
00000000002f45ec	b.ne	0x2f4678
00000000002f45f0	ldr	x0, [x22, #0x28]
00000000002f45f4	ldr	x8, [x0]
00000000002f45f8	ldr	x8, [x8, #0x190]
00000000002f45fc	mov	x1, x25
00000000002f4600	blr	x8
00000000002f4604	ldr	w8, [x0, #0x14]
00000000002f4608	cmp	w8, #0x6
00000000002f460c	b.eq	0x2f4678
00000000002f4610	ldr	x0, [x22, #0x38]
00000000002f4614	ldr	x8, [x22, #0x58]
00000000002f4618	ldr	x8, [x8, #0x420]
00000000002f461c	ldr	x1, [x8, x24, lsl #3]
00000000002f4620	add	x8, sp, #0x8
00000000002f4624	bl	__ZNK5ccAlf8Alpha_AAERK5ccSet
00000000002f4628	ldr	w27, [sp, #0x5c]
00000000002f462c	tbz	w27, #0x1f, 0x2f4640
00000000002f4630	add	x0, sp, #0x8
00000000002f4634	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002f4638	mov	x27, x0
00000000002f463c	str	w0, [sp, #0x5c]
00000000002f4640	ldr	x8, [x22, #0x58]
00000000002f4644	ldr	x8, [x8, #0x420]
00000000002f4648	ldr	x28, [x8, x24, lsl #3]
00000000002f464c	ldr	w0, [x28, #0x54]
00000000002f4650	tbz	w0, #0x1f, 0x2f4660
00000000002f4654	mov	x0, x28
00000000002f4658	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002f465c	str	w0, [x28, #0x54]
00000000002f4660	add	w28, w0, #0x2
00000000002f4664	add	x0, sp, #0x8
00000000002f4668	bl	__ZN5ccSetD1Ev
00000000002f466c	cmp	w27, w28
00000000002f4670	mov	w27, #0x38
00000000002f4674	b.ne	0x2f46a4
00000000002f4678	mov	x0, x23
00000000002f467c	mov	x1, x26
00000000002f4680	bl	__ZNK5ccSet5IsMemEi
00000000002f4684	cbz	w0, 0x2f469c
00000000002f4688	mov	x0, x23
00000000002f468c	mov	x1, x25
00000000002f4690	bl	__ZNK5ccSet5IsMemEi
00000000002f4694	eor	w26, w0, #0x1
00000000002f4698	b	0x2f46a8
00000000002f469c	mov	w26, #0x1
00000000002f46a0	b	0x2f46a8
00000000002f46a4	mov	w26, #0x0
00000000002f46a8	ldr	x8, [x22, #0x58]
00000000002f46ac	add	x0, x8, #0x468
00000000002f46b0	mov	x1, x25
00000000002f46b4	bl	__ZNK5ccSet5IsMemEi
00000000002f46b8	bic	w8, w26, w0
00000000002f46bc	cmp	w8, #0x1
00000000002f46c0	b.eq	0x2f47f0
00000000002f46c4	add	x0, sp, #0x60
00000000002f46c8	bl	__ZN5ccSetD1Ev
00000000002f46cc	ldr	x8, [x22, #0x58]
00000000002f46d0	add	x0, x8, #0x548
; ... (truncated 102 instructions)
```

